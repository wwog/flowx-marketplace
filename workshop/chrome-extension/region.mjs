import {pagePackage} from './page.mjs'

const clean=s=>String(s||'').normalize('NFKC').trim().toLowerCase().replace(/[\s【】[\]·]/gu,'')
export function headingOf(node){
  const {width,height}=node?.absoluteBoundingBox??{}
  if(node?.type!=='FRAME'||width<640||height>240||width<height*5)return ''
  const children=node.children?.filter(c=>c.visible!==false)??[]
  if(!children.length||children.length>3||children.some(c=>c.type!=='TEXT'))return ''
  const title=children.map(c=>c.characters?.trim()).filter(Boolean).sort((a,b)=>b.length-a.length)[0]
  return title&&clean(title).length>=2&&title.length<=80?title:''
}

export function candidateRows(rows,anchorId,title){
  if(!rows.some(r=>r.id===anchorId))throw Error('标题不在顶层，请使用其所在的 Section 链接')
  const key=clean(title)
  const matches=rows.filter(r=>r.id!==anchorId&&clean(r.name).includes(key))
  if(!matches.length)throw Error('标题附近没有同名画板，请改用画板或 Section 链接')
  const candidates=rows.filter(r=>r.id!==anchorId&&matches.some(m=>Math.abs(m.index-r.index)<=5))
  if(candidates.length>30)throw Error('同名画板范围过大，请指定具体的 Section 或画板')
  return candidates.map(row=>({...row,named:matches.includes(row)}))
}

// Only top-level, axis-aligned source transforms are comparable. Never use
// zero-based, selection-local bounding boxes as canvas coordinates.
export function chooseRows(header,rows){
  const named=rows.filter(r=>r.named&&r.frame)
  const uncertain=()=>named.filter(r=>!r.box||!header||r.box.x===header.x&&r.box.y===header.y)
  if(!header)return uncertain()
  const bottom=header.y+header.height
  const below=rows.filter(r=>r.box&&r.box.y>=bottom-2&&r.box.x>=header.x-8&&
    r.box.x+r.box.width<=header.x+header.width+8)
  const next=Math.min(...below.filter(r=>r.heading).map(r=>r.box.y))
  const visible=below.filter(r=>r.frame&&r.box.y<next&&r.box.y-bottom<=Math.max(420,header.height*3))
  const matches=visible.filter(r=>r.named)
  if(!matches.length)return uncertain()
  const top=Math.min(...matches.map(r=>r.box.y))
  const sorted=visible.filter(r=>Math.abs(r.box.y-top)<50).sort((a,b)=>a.box.x-b.box.x)
  const selected=new Set(sorted.filter(r=>r.named))
  // Expand horizontally across small gutters, never across the next title.
  for(let i=0;i<sorted.length;i++){
    for(const a of sorted)if(!selected.has(a)&&[...selected].some(b=>{
      const [l,r]=a.box.x<b.box.x?[a.box,b.box]:[b.box,a.box]
      const gap=r.x-l.x-l.width
      return gap>=-1&&gap<=Math.min(100,Math.min(l.width,r.width)*.3)
    }))selected.add(a)
  }
  return [...sorted.filter(r=>selected.has(r)),...uncertain()]
}

export async function regionPackage({sample,renderSlice,source,raw,scan,select,copy,signal,image,progress,mode,pageId}){
  const anchor=raw.nodes[source.rootId].document
  const title=headingOf(anchor)
  const rows=await scan()
  const candidates=candidateRows(rows,source.rootId,title)
  const inspected=[]
  for(const row of candidates){
    signal.throwIfAborted()
    progress('核对标题「'+title+'」附近画板 '+(inspected.length+1)+'/'+candidates.length,'scope',{unit:'候选',current:inspected.length+1,total:candidates.length})
    await select(row)
    const item=await copy({fileKey:source.fileKey,rootId:row.id})
    const doc=item.nodes[row.id].document
    const {width,height}=doc.absoluteBoundingBox||{}
    inspected.push({...row,box:item.canvasBox,version:item.version,heading:headingOf(doc),
      frame:doc.type==='FRAME'&&doc.visible!==false&&width>=180&&height>=220})
  }
  const picked=chooseRows(raw.canvasBox,inspected)
  if(!picked.length)throw Error('仅识别到标题条，无法可靠定位同一区域内的界面，请改用 Section 或画板链接。')
  const before=JSON.stringify(rows.map(r=>[r.id,r.name]))
  let first=true
  async function verify(){
    if(first){first=false;return picked}
    const current=await scan()
    if(JSON.stringify(current.map(r=>[r.id,r.name]))!==before)throw Error('PAGE_CHANGED · 同层画板清单已变更')
    await select(current.find(r=>r.id===source.rootId))
    const last=await copy(source,'verify')
    if(last.version!==raw.version||JSON.stringify(last.canvasBox)!==JSON.stringify(raw.canvasBox))throw Error('PAGE_CHANGED · 标题或坐标已变化')
    return picked
  }
  return pagePackage({sample,renderSlice,source,mode,signal,select,scan:verify,image,progress,
    region:{title,pageId,anchorVersion:raw.version},copy:async (expected,stage)=>{
      const part=await copy(expected,stage)
      const old=picked.find(r=>r.id===expected.rootId)
      if(old.version!==part.version||JSON.stringify(old.box)!==JSON.stringify(part.canvasBox))throw Error('PAGE_CHANGED · 画板位置或内容已变化')
      return part
    }})
}
