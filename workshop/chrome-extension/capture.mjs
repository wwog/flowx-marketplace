import {headingOf,regionPackage} from './region.mjs'
import {pageUI,pagePackage} from './page.mjs'
import { copyUI } from './figma/native-copy.mjs'
import { nativeExportEntry, ENTRY_ADAPTER } from './figma/native-export-entry.mjs'
import { decodeFrame } from './figma/decode-frame.mjs'
import { exportRaw } from './figma/export-raw.mjs'
import { buildPackage, figmaFile, validateSource, pngLimit } from './scope.mjs'

const delay = ms => new Promise(resolve=>setTimeout(resolve,ms))

// Evaluated only in the Figma tab. Copy helpers and arguments are bundled with the extension.
function pageReady(key) {
  const file = location.pathname.match(/^\/(?:design|file)\/([^/]+)/)?.[1]
  return file === key && document.readyState === 'complete' && !!document.querySelector('canvas')
}

function nativeInput(fileKey, node, key, max=3) {
  const size = node.absoluteBoundingBox
  const scale = [3,2].find(s => s<=max && size?.width > 0 && size.height > 0 &&
    size.width * size.height * s*s <= 32000000 && Math.max(size.width,size.height)*s <= 16000)
  if (!scale) throw Error('画板缺少有效尺寸，或超过原生 2× 导出限制')
  return {
    fileKey, nodeId:node.id, key, purpose:'draft-golden', descriptor:{size},
    settings:{ format:'PNG', scales:[scale], colorProfile:'SRGB', preserveContainerBounds:true,
      contentsOnly:true, outlineText:true, svgSimplifyStroke:false },
  }
}

export function checkedImage(input, result) {
  const file = result?.files?.[0], scale = input.settings.scales[0]
  if (result?.provider !== 'figma-web-runtime' || result.nodeId !== input.nodeId ||
      !result.originalExportSettingsUnchanged || result.files?.length !== 1 || file?.format !== 'PNG' ||
      file.scale !== scale || typeof file.base64 !== 'string') throw Error('原生导出来源或倍率不符')
  if (file.size > pngLimit || file.base64.length > Math.ceil(pngLimit/3)*4) throw Error('原图超过 12 MiB')
  const data = atob(file.base64)
  if (data.length !== file.size || data.length < 24 || !data.startsWith('\x89PNG\r\n\x1a\n')) throw Error('PNG 数据不完整')
  const view = new DataView(Uint8Array.from(data.slice(0,24), c=>c.charCodeAt(0)).buffer)
  const { width, height } = input.descriptor.size
  if (Math.abs(view.getUint32(16)-width*scale)>=1 || Math.abs(view.getUint32(20)-height*scale)>=1)
    throw Error('原生 PNG 像素与源节点不一致')
  return { base64:file.base64, scale }
}

export async function capture(api, { sample, source, tabId, mode, asset, signal, progress, windowId, reuse, scale }) {
  const dedicated = tabId === undefined
  signal.throwIfAborted()
  if (dedicated) {
    progress('正在后台打开 Figma，无需切换标签页','loading')
    const tab = await api.tabs.create({ url:source.url, active:false,...(Number.isInteger(windowId)?{windowId}:{}) })
    if(tab?.id==null)throw Error('PAGE_BACKGROUND · 无法创建 Figma 后台标签，请检查浏览器连接')
    tabId = tab.id
  }
  const target = { tabId }
  let attached = false, emulating = false
  async function checkTab(opening=false) {
    signal.throwIfAborted()
    const tab = await api.tabs.get(tabId)
    if(dedicated && tab.discarded)throw Error('PAGE_BACKGROUND · Figma 后台标签已被浏览器回收，请检查内存或节能设置后重试')
    if(opening && (tab.url==='about:blank'||!tab.url && tab.status!=='complete'))return
    if(!tab.url||tab.url==='about:blank'||tab.url.startsWith('chrome-error:'))throw Error('PAGE_NETWORK · Figma 页面未加载，请检查网络连接后重试')
    if(/^https:\/\/(?:www\.)?figma\.com\/(login|auth|signin|signup)/.test(tab.url))throw Error('PAGE_LOGIN · 请先在 Chrome 登录 Figma，并确认文件可打开')
    if (figmaFile(tab.url) !== source.fileKey || (tab.pendingUrl && figmaFile(tab.pendingUrl) !== source.fileKey))
      throw Error('Figma 文件已变化，请重新采集')
    return tab
  }
  async function evaluate(fn, ...args) {
    const expression = '(() => {if (![' + JSON.stringify('https://www.figma.com') + ',' +
      JSON.stringify('https://figma.com') + '].includes(location.origin)) throw Error("页面来源变化");' +
      'if (!["design","file"].includes(location.pathname.split("/")[1]) || location.pathname.split("/")[2] !== ' +
      JSON.stringify(source.fileKey) + ') throw Error("Figma 文件已变化，请重新采集");' +
      'return (' + fn.toString() + ')(...' + JSON.stringify(args) + ')})()'
    const result = await api.debugger.sendCommand(target,'Runtime.evaluate',{
      expression, awaitPromise:true, returnByValue:true, timeout:35000,
    })
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || 'Figma 网页操作失败')
    return result.result?.value
  }
  async function copy(expected=source,stage='structure') {
    progress('',stage)
    await checkTab()
    await evaluate(copyUI,'start')
    try {
      for (const type of ['keyDown','keyUp']) {
        await api.debugger.sendCommand(target,'Input.dispatchKeyEvent',{
          type, key:'c', code:'KeyC', modifiers:4, windowsVirtualKeyCode:67, nativeVirtualKeyCode:8,
          ...(type==='keyDown'?{commands:['copy']}:{}),
        })
      }
      const end = Date.now()+8000
      while (Date.now() < end) {
        signal.throwIfAborted()
        const received = await evaluate(copyUI,'read')
        if (received?.error) throw Error('COPY_PERMISSION · 浏览器拒绝复制，请检查文件与剪贴板权限。'+received.error)
        if (received?.html) {
          const raw = await exportRaw(decodeFrame(received.html))
          validateSource(raw, expected)
          return raw
        }
        await delay(150)
      }
      throw Error('COPY_EMPTY · 已发送复制指令，8 秒内未收到 Figma 图层数据。请检查页面连接、选区和复制权限')
    } finally {
      await evaluate(copyUI,'finish').catch(()=>{})
    }
  }
  try {
    let end = Date.now()+90000
    // A hidden renderer may defer Figma initialization. Wait for the allowed URL to
    // commit, then emulate focus in this target only, before waiting for the canvas.
    if (dedicated) {
      while (!await checkTab(true)) {
        if(Date.now()>=end)throw Error('PAGE_NETWORK · 后台标签未能加载 Figma，请检查浏览器和网络连接')
        await delay(250)
      }
    } else await checkTab()
    try {
      await api.debugger.attach(target,'1.3')
      attached = true
    } catch {
      throw Error('无法连接目标标签，请检查 Chrome 调试权限并关闭该页开发者工具')
    }
    signal.throwIfAborted()
    if(dedicated){
      try{
        await api.debugger.sendCommand(target,'Emulation.setFocusEmulationEnabled',{enabled:true})
        emulating = true
      }catch{
        signal.throwIfAborted()
        throw Error('PAGE_BACKGROUND · 浏览器无法在后台运行 Figma，请检查浏览器版本和调试权限。未切换到前台')
      }
    }
    const image=async(node,key,max)=>{
      progress('','export')
      await checkTab()
      const data=nativeInput(source.fileKey,node,key,scale==='2x'?2:max)
      const result=await evaluate(nativeExportEntry,data,ENTRY_ADAPTER)
      return checkedImage(data,result)
    }
    const renderSlice=async({nodeId,controlId,rect},locate)=>{
      const render=async id=>{
        const files=[]
        for(const scale of [2,3]){
          await checkTab()
          const input=nativeInput(source.fileKey,{id,absoluteBoundingBox:rect},'',scale)
          input.purpose='slice'
          input.instancePath=locate(id)
          if(id===nodeId&&controlId&&input.instancePath?.parent===controlId)input.alignedParent=controlId
          const result=await evaluate(nativeExportEntry,input,ENTRY_ADAPTER)
          files.push(checkedImage(input,result))
        }
        // A slice in Figma may be a raster crop. Never wrap a PNG in an SVG.
        const output={exportId:id,files}
        await checkTab()
        try{
          const input=nativeInput(source.fileKey,{id,absoluteBoundingBox:rect},'',2)
          input.purpose='slice'
          input.instancePath=locate(id)
          input.settings={...input.settings,format:'SVG',scales:[1]}
          const result=await evaluate(nativeExportEntry,input,ENTRY_ADAPTER)
          const svg=result?.files?.[0]
          if(result?.nodeId!==id||result.provider!=='figma-web-runtime'||!result.originalExportSettingsUnchanged||
            result.files.length!==1||svg.format!=='SVG'||svg.scale!==1||svg.size>1024*1024||atob(svg.base64).length!==svg.size)
            throw Error('SVG 来源或大小不符合要求')
          output.svg=svg.base64
        }catch(e){
          signal.throwIfAborted()
          if(/文件已变化|页面来源变化|PAGE_LOGIN|PAGE_BACKGROUND/.test(e.message))throw e
          output.svgError='Figma 无法导出此图层的 SVG'
        }
        return output
      }
      try{return await render(nodeId)}
      catch(error){
        signal.throwIfAborted()
        // Only an exactly coextensive control in this frame can replace a missing instance slice.
        if(!controlId||controlId===nodeId||!/找不到请求节点|没有原生图片导出方法/.test(error.message))throw error
        return render(controlId)
      }
    }
    let pageId=source.rootId
    const page=(action,row)=>{
      if(action==='catalog'||action==='point')progress('','scope')
      return evaluate(pageUI,action,pageId,row)
    }
    async function select(row){
      await checkTab()
      const point=await page('point',row)
      for(const type of ['mousePressed','mouseReleased'])
        await api.debugger.sendCommand(target,'Input.dispatchMouseEvent',{type,button:'left',clickCount:1,...point})
      for(let n=0;n<15;n++){
        signal.throwIfAborted()
        await delay(100)
        if(await page('selected')===row.id)return
      }
      throw Error('PAGE_SELECTION · 未选中目标图层，请保持临时标签打开，不要切换选区')
    }
    // The managed browser gives large documents their own loading budget.
    if(dedicated && api.waitForEditor){
      await api.waitForEditor()
      end=Date.now()+90000
    }
    progress('等待网页加载，核实本次选区')
    let raw, last
    do {
      const tab=await checkTab()
      if(dedicated && tab.status==='loading'){
        await delay(250)
        continue
      }
      if (await evaluate(pageReady, source.fileKey)) {
        if(dedicated){
          const current=await page('probe')
          if(current){
            if(asset)throw Error('PAGE_MODE · 请用单个图层链接导出切图')
            if(!current.count){last=Error('PAGE_EMPTY · 此页无可见图层，请检查网络、文件权限并展开 Layers');await delay(600);continue}
            progress('正在核对 Page · '+current.name+' · '+current.count+' 个顶层图层')
            await delay(350)
            return await pagePackage({sample,renderSlice,source,mode,signal,progress,scan:()=>page('scan'),select,copy,image,reuse})
          }
        }
        try { raw = await copy(); progress('正在识别设计稿范围','scope'); break }
        catch (error) {
          signal.throwIfAborted()
          if (!dedicated || !/COPY_EMPTY|实际选区和请求节点/.test(error.message)) throw error
          last = error
        }
      }
      progress('等待 Figma 加载并核对选区','loading')
      await delay(650)
    } while (Date.now() < end)
    if (!raw) {
      const cause=await evaluate(function(){
        if(document.querySelector('[aria-label*="Connection issue"],[aria-label*="连接问题"]'))return 'PAGE_NETWORK · Figma 正在报告连接异常，请恢复网络后重新加载'
        if(/request access|you need permission|请求访问权限/i.test(document.body.innerText.slice(0,1500)))return 'PAGE_ACCESS · 当前账号无法打开此文件，请核对文件权限'
      }).catch(()=>null)
      throw cause?Error(cause):last||Error('PAGE_TIMEOUT · Figma 未在 90 秒内准备好画布及选区，请核对网络、登录和文件权限')
    }
    if(dedicated&&mode==='smart'&&headingOf(raw.nodes[source.rootId]?.document)){
      pageId=await page('current')
      if(!/^\d+:\d+$/.test(pageId))throw Error('无法核实标题所在 Page，请展开图层面板或提供分区链接')
      return await regionPackage({sample,renderSlice,source,raw,pageId,mode,signal,progress,select,copy,image,scan:()=>page('catalog')})
    }
    if(dedicated&&reuse?.snapshot?.version===raw.version&&reuse.snapshot.batchId){
      const check=await copy(source,'verify')
      if(check.version!==raw.version)throw Error('复核时画板已变化，请重采')
      return {json:JSON.stringify({schema:'workshop.reuse/1',fileKey:source.fileKey,rootId:source.rootId,
        batchId:reuse.snapshot.batchId,version:raw.version}),summary:'画板版本未变化，复用本地资料'}
    }
    return await buildPackage({
      sample, raw, source, mode, asset, signal, progress, renderSlice, revision:()=>copy(source,'verify'),
      image,
    })
  } finally {
    if (emulating) await api.debugger.sendCommand(target,'Emulation.setFocusEmulationEnabled',{enabled:false}).catch(()=>{})
    if (attached) await api.debugger.detach(target).catch(()=>{})
    // Never close an existing user tab, a login page, or a tab repurposed for another file.
    if (dedicated) {
      try {
        const tab = await api.tabs.get(tabId)
        if (!tab.pendingUrl && figmaFile(tab.url) === source.fileKey) await api.tabs.remove(tabId)
      } catch { /* already closed or redirected */ }
    }
  }
}
