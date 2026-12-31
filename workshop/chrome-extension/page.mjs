import {buildPackage} from './scope.mjs'

// Runs only in the dedicated Figma tab. The Page must be current, not just in the URL.
// Layers is a virtualized tree. Never infer ownership from shape, position or layer names.
export async function pageUI(action,pageId,position) {
  const page=()=>document.querySelector('[data-page-row-id="'+pageId+'"] [aria-current="page"]')
  const rows=()=>[...document.querySelectorAll('[role="row"][aria-level="0"]')].filter(r=>r.querySelector('[data-testid$="-layers-panel-row"]'))
  const id=r=>r.querySelector('[data-testid$="-layers-panel-row"]').dataset.testid.split('-')[0]
  const settle=()=>new Promise(resolve=>setTimeout(resolve,110))
  if(action==='current')return document.querySelector('[data-page-row-id] [aria-current="page"]')?.closest('[data-page-row-id]')?.getAttribute('data-page-row-id')
  if(action==='probe'){
    if(!page())return null
    return {name:page().innerText.slice(0,180),count:Number(rows()[0]?.getAttribute('aria-setsize'))||0}
  }
  if(!page())throw Error('PAGE_CHANGED · 当前 Page 已切换，本批已停止')
  const list=rows()
  if(!list.length)throw Error('PAGE_EMPTY · 未找到顶层图层，请展开 Layers 并检查页面是否已加载')
  if(action==='selected')return list.find(r=>r.getAttribute('aria-selected')==='true')?.querySelector('[data-testid$="-layers-panel-row"]')?.dataset.testid.split('-')[0]
  if(action==='point'){
    const item=list.find(r=>id(r)===position.id)
    if(!item){
      if(!Number.isFinite(position.top))throw Error('PAGE_ROW · 图层位置已变化')
      let pane=list[0].parentElement
      while(pane && !(pane.scrollHeight>pane.clientHeight && /auto|scroll/.test(getComputedStyle(pane).overflowY)))pane=pane.parentElement
      if(pane)pane.scrollTop=position.top
      await settle()
    }
    const current=rows().find(r=>id(r)===position.id)
    if(!current || Number(current.getAttribute('aria-posinset'))!==position.index)throw Error('PAGE_CHANGED · 顶层顺序发生变化，请刷新后重采')
    current.scrollIntoView({block:'nearest',behavior:'instant'})
    await settle()
    const target=current.querySelector('[data-testid$="-layers-panel-row"]')
    if(!target || !current.isConnected || !page())throw Error('PAGE_ROW · 图层列表正在变化')
    const b=(target.querySelector('[role=gridcell]')||target).getBoundingClientRect(),x=b.left+Math.min(22,b.width/2),y=b.top+b.height/2
    if(!target.contains(document.elementFromPoint(x,y)))throw Error('PAGE_BLOCKED · 图层列表被遮挡，请关闭 Figma 弹窗后重试')
    return {x,y}
  }
  const total=Number(list[0].getAttribute('aria-setsize'))
  const max=action==='catalog'?600:120
  if(!Number.isInteger(total)||total<1||total>max)throw Error('PAGE_COUNT · 无法确定顶层数量或超过 '+max+' 项，请使用分区链接')
  let pane=list[0].parentElement
  while(pane && !(pane.scrollHeight>pane.clientHeight && /auto|scroll/.test(getComputedStyle(pane).overflowY)))pane=pane.parentElement
  const found=new Map()
  if(pane){pane.scrollTop=0;await settle()}
  for(let i=0;i<140;i++){
    if(!page())throw Error('PAGE_CHANGED · 扫描中页面发生变化')
    for(const row of rows()){
      const index=Number(row.getAttribute('aria-posinset'))
      const node=id(row)
      if(!/^\d+:\d+$/.test(node)||!Number.isInteger(index)||index<1||index>total||
        total!==Number(row.getAttribute('aria-setsize'))||found.has(index)&&found.get(index).id!==node)
        throw Error('PAGE_CHANGED · 顶层清单不稳定，请稍后重试')
      if(!found.has(index))found.set(index,{id:node,index,top:pane?.scrollTop||0,name:row.innerText.slice(0,150)})
    }
    if(found.size===total||!pane||pane.scrollTop+pane.clientHeight>=pane.scrollHeight-1)break
    pane.scrollTop+=Math.max(32,Math.floor(pane.clientHeight*.8))
    await settle()
  }
  if(found.size!==total||new Set([...found.values()].map(v=>v.id)).size!==total)
    throw Error('PAGE_INCOMPLETE · 顶层只识别到 '+found.size+'/'+total+' 项，请展开图层面板或改用分区链接')
  return [...found.values()].sort((a,b)=>a.index-b.index)
}

// Informational cards are often taller than a title bar. Restrict matching
// to text-only Frames, without classifying all short UI by a name alone.
export function pagePurpose(document,purpose) {
  if(purpose!=='design')return purpose
  const {width,height}=document.absoluteBoundingBox
  const children=(document.children||[]).filter(c=>c.visible!==false)
  const note=children.length && children.every(c=>c.type==='TEXT') &&
    children.some(c=>/^\s*(?:【|\[)?(?:UI\s*说明|交互说明|设计说明|标注|设计注释)(?:】|\]|\s|$)/i.test(c.characters||''))
  return note||height<220||width<180?'reference':'design'
}

const brief=e=>String(e.message).replace(/^Error:\s*/,'').split('\n')[0].slice(0,155)
const bytes=value=>new TextEncoder().encode(JSON.stringify(value)).length
const limit=64*1024*1024
const cachedCount=p=>Number.isSafeInteger(p.images)?p.images:0
export async function pagePackage({sample,renderSlice,source,mode,signal,scan,select,copy,image,progress,reuse={},region}) {
  if(mode==='single')throw Error('PAGE_MODE · Page 无法作为单张稿复制，请选自动识别或使用具体画板链接')
  progress('核对采集图层清单','scope',null)
  const rows=await scan()
  const rootId=source.rootId
  const ids=rows.map(r=>r.id)
  if(!ids.length||ids.length>120||new Set(ids).size!==ids.length||ids.includes(rootId))throw Error('PAGE_COUNT · 页面清单无效')
  const evidence={kind:'figma-clipboard',mode,rootIds:[rootId],split:[rootId],scopeWarnings:[],
    coordinates:'selected-root',pipelineVersion:'0.10.0',cloudVersionKnown:false,page:{ids,parts:[]}}
  if(region){
    evidence.region=region
    evidence.split=[]
    evidence.scopeWarnings.push('根据标题「'+region.title+'」推断同层画板，请复核范围')
  }
  const pack={schema:'workshop.design/1',fileKey:source.fileKey,rootId,expectedIds:[],items:[],evidence}
  let budget=limit-128*1024,complete=0,images=0,reused=0,failed=0
  for(const [i,row] of rows.entries()){
    const node={fileKey:source.fileKey,rootId:row.id}
    const notify=(msg,stage='scope')=>progress('Page '+(i+1)+'/'+ids.length+' · 已完成 '+complete+'，失败 '+failed+'，原图 '+images+' · '+msg,stage,{unit:region?'候选':'图层',current:i+1,total:ids.length})
    let part,error
    for(let attempt=0;attempt<2;attempt++){
      signal.throwIfAborted()
      try{
        notify((attempt?'重试 ':'选择 ')+row.name)
        await select(row)
        const raw=await copy(node)
        const cached=reuse?.[row.id]
        if(cached?.version===raw.version && cached.batchId && cached.nodes?.length){
          part={cached,version:raw.version}
          break
        }
        const result=await buildPackage({sample,raw,renderSlice,asDesign:pagePurpose,source:node,mode:'auto',signal,progress:notify,
          revision:()=>copy(node,'verify'),image:async(n,key)=>{
            try{return await image(n,key)}
            catch(e){signal.throwIfAborted();if(/签名|入口|权限/.test(e.message))throw e;return image(n,key,2)}
          }})
        part=JSON.parse(result.json)
        break
      }catch(e){
        signal.throwIfAborted()
        if(/PAGE_CHANGED|文件已变化|页面来源变化|超过 120|权限不足|需要登录/.test(e.message))throw e
        error=brief(e)
      }
    }
    if(!part){
      if(i===0 && /COPY_EMPTY|PAGE_BLOCKED|COPY_PERMISSION/.test(error))throw Error(row.id+' · '+error)
      evidence.page.parts.push({id:row.id,error})
      pack.expectedIds.push(row.id)
      failed++
      continue
    }
    if(part.cached){
      const {batchId,nodes}=part.cached
      evidence.page.parts.push({id:row.id,version:part.version,nodes,reuse:batchId})
      pack.expectedIds.push(...nodes)
      reused++
      images+=cachedCount(part.cached)
      complete++
      continue
    }
    const nodes=part.expectedIds
    const entry={id:row.id,version:part.evidence.version,nodes}
    evidence.page.parts.push(entry)
    evidence.split.push(...part.evidence.split)
    evidence.scopeWarnings.push(...part.evidence.scopeWarnings)
    pack.expectedIds.push(...nodes)
    for(const item of part.items){
      if(!region)item.path.unshift(rootId)
      // Small layout banners and notes remain available as references.
      item.purpose=pagePurpose(item.document,item.purpose)
      if(item.slices&&bytes(item)>budget)delete item.slices
      if(bytes(item)>budget && item.png){
        delete item.png
        item.gaps.push({nodeId:item.nodeId,field:'native-png',reason:'整批达到 64 MiB，请分区采集'})
      }
      budget-=bytes(item)
      if(budget<0||pack.expectedIds.length>120)throw Error('PAGE_LIMIT · 超过 120 项或 64 MiB，请拆分为较小的 Section 后采集')
      if(item.png)images++
      pack.items.push(item)
    }
    complete++
    if(sample&&part.items.some(item=>item.purpose==='design'))break
  }
  signal.throwIfAborted()
  if(!complete)throw Error('PAGE_FAILED · 所有图层均未收到结构。'+evidence.page.parts[0].error)
  progress('复核采集前后图层清单','verify',null)
  const final=await scan()
  if(JSON.stringify(final.map(r=>r.id))!==JSON.stringify(ids))throw Error('PAGE_CHANGED · 采集前后顶层清单不一致，本批已丢弃')
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(evidence.page.parts.map(p=>[p.id,p.version||'',p.nodes||[]]))))
  evidence.version='local-'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
  if(bytes(pack)>limit||pack.expectedIds.length>120)throw Error('PAGE_LIMIT · 超过整批容量，请分区采集')
  return {json:JSON.stringify(pack),summary:'Page '+complete+'/'+ids.length+' 项 · 原图 '+images+' · 复用 '+reused+' · 失败 '+failed}
}
