import {collectSlices} from './slices.mjs'
const MiB = 1024 * 1024
const group = node => ['SECTION', 'GROUP'].includes(node.type)
const nodePattern = /^\d+:\d+$/
export const modes = ['auto', 'single', 'container','smart']
export const chunkSize = 120000
export const pngLimit = 12 * MiB
const sizeOf = text => new TextEncoder().encode(text).byteLength

function requireValue(value, message) {
  if (!value) throw Error(message)
}

export function figmaFile(url) {
  requireValue(typeof url === 'string' && url.length < 4096, '请打开 Figma 网页设计文件')
  const parsed = new URL(url)
  const key = parsed.pathname.match(/^\/(?:design|file)\/([A-Za-z0-9_-]+)(?:\/[^/]*)?\/?$/)?.[1]
  requireValue(key && key.length <= 128 && parsed.protocol === 'https:' && !parsed.username && !parsed.password &&
    !parsed.port && ['www.figma.com','figma.com'].includes(parsed.hostname), '仅支持 Figma 网页设计文件')
  return key
}

export function parseTarget(url) {
  const fileKey = figmaFile(url)
  const params = new URL(url).searchParams
  const ids = params.getAll('node-id')
  const rootId = ids[0]?.replace('-', ':')
  requireValue(ids.length === 1 && nodePattern.test(rootId), '链接需包含唯一、有效的 Figma node-id')
  const clean = new URL('https://www.figma.com/design/' + fileKey + '/Design')
  clean.searchParams.set('node-id', rootId.replace(':', '-'))
  for (const key of params.keys()) {
    if (/^(branch(-id)?|version(-id)?|branchId|versionId)$/i.test(key)) throw Error('只支持实时节点，暂不支持指定历史版本或分支')
  }
  return { fileKey, rootId, url: clean.href }
}

export function validateSource(raw, source) {
  requireValue(raw?.fileKey === source.fileKey && raw.chromeEvidence?.kind === 'figma-clipboard' &&
    /^local-[a-f0-9]{64}$/.test(raw.version), 'Figma 复制数据来源不符')
  const ids = Object.keys(raw.nodes)
  requireValue(ids.length && ids.every(id => id === raw.nodes[id].document.id && nodePattern.test(id)),
    '没有可验证的选区，请在 Figma 中选择实际画板')
  requireValue(!source.rootId || (ids.length === 1 && ids[0] === source.rootId),
    '实际选区和请求节点不一致，请检查链接与页面加载状态')
  for (const id of ids) {
    const node = raw.nodes[id].document
    requireValue(!['DOCUMENT','CANVAS','PAGE'].includes(node.type), '不支持整页采集，请改用分区或画板链接')
    requireValue(node.visible !== false, '所选根节点不可见，请重新选择')
  }
  return ids
}

// Split only repeated, non-overlapping, page-sized children of a large parent.
// "single" and "container" explicitly override the heuristic for root Frames.
function wideParent(node) {
  const bounds = node.absoluteBoundingBox
  if (!bounds || Math.max(bounds.width,bounds.height) < 640) return false
  const pages = (node.children || []).filter(n => n.type === 'FRAME' && n.visible !== false)
    .map(n => n.absoluteBoundingBox).filter(b => b?.width >= 240 && b.height >= 340)
  if (pages.length < 2 || pages.length > 120) return false
  return pages.every((a,i) => {
    const first = pages[0]
    const likePage = Math.abs(a.width - first.width) <= first.width * 0.15 &&
      Math.abs(a.height - first.height) <= first.height * 0.25
    return likePage && pages.slice(0,i).every(b =>
      a.x >= b.x + b.width || b.x >= a.x + a.width || a.y >= b.y + b.height || b.y >= a.y + a.height)
  })
}

export function prepare(raw, source, mode, asset = false) {
  const rootIds = validateSource(raw, source)
  requireValue(modes.includes(mode), '未知的采集范围')
  requireValue(rootIds.length === 1 || mode !== 'container', '多稿容器模式只能选择一个父节点')
  const items = [], ids = new Set(), split = [], expectedIds = [], scopeWarnings = []
  const byNode = new Map()
  for (const gap of raw.chromeEvidence.gaps || []) {
    if (!byNode.has(gap.nodeId)) byNode.set(gap.nodeId, [])
    byNode.get(gap.nodeId).push(gap)
  }
  function inspect(node, path) {
    requireValue(nodePattern.test(node.id) && !ids.has(node.id), '选区内存在重复或不可分离的节点，请缩小范围')
    ids.add(node.id)
    const root = path.length === 0
    const frame = node.type === 'FRAME'
    const visible = node.visible !== false
    const open = !asset && rootIds.length === 1 && visible && mode !== 'single' &&
      (group(node) || (frame && (root && mode === 'container' || (mode === 'auto'||mode==='smart') && wideParent(node))))
    if (frame && (mode === 'auto'||mode==='smart') && open) scopeWarnings.push(node.id + ' 根据同尺寸、无重叠子画板自动展开，请核对并使用容器模式确认')
    if (open) {
      requireValue(node.children?.length, '容器没有可读取的子节点，无法核实范围')
      split.push(node.id)
      for (const child of node.children) inspect(child, [...path, node.id])
      return
    }
    if (root && mode === 'container' && !asset) throw Error('请选择 Section、Group 或包含页面的 Frame')
    const purpose = asset ? 'asset' : frame && visible ? 'design' : 'reference'
    requireValue(path.length <= 96, '节点嵌套过深，请选择较小的容器')
    expectedIds.push(node.id)
    requireValue(expectedIds.length <= 120, '超过 120 项，请选择更小的分区')
    const { x, y, width, height } = node.absoluteBoundingBox || {}
    if (![x,y,width,height].every(Number.isFinite) || width<=0 || height<=0 || width>100000 || height>100000) {
      scopeWarnings.push(node.id + ' 缺少可校验的尺寸，请单独核实')
      return
    }
    const gaps = []
    const entry = raw.nodes[path[0] || node.id]
    const styles = Object.create(null), components = Object.create(null)
    function collect(n) {
      for (const key of Object.values(n.styles || {})) {
        if (Object.hasOwn(entry.styles || {},key)) styles[key] = entry.styles[key]
      }
      if (n.componentId && Object.hasOwn(entry.components || {},n.componentId))
        components[n.componentId] = entry.components[n.componentId]
      if (byNode.has(n.id)) gaps.push(...byNode.get(n.id))
      for (const child of n.children || []) collect(child)
    }
    collect(node)
    if (!visible) gaps.push({ nodeId:node.id, field:'visibility', reason:'隐藏层只保留结构' })
    items.push({ nodeId:node.id, purpose, document:node, path, gaps, styles, components })
  }
  for (const id of rootIds) inspect(raw.nodes[id].document, [])
  requireValue(items.length, '没有识别到待采集条目')
  const pack = {
    schema:'workshop.design/1', fileKey:raw.fileKey, rootId:rootIds.length === 1 ? rootIds[0] : '',
    expectedIds, items,
    evidence:{ kind:'figma-clipboard', mode, rootIds, split, scopeWarnings, coordinates:'selected-root',
      version:raw.version, pipelineVersion:'0.10.0', cloudVersionKnown:false },
  }
  const initial = sizeOf(JSON.stringify(pack))
  requireValue(initial <= 64 * MiB && items.every(i => sizeOf(JSON.stringify(i)) <= 24 * MiB - 1024),
    '结构数据太大，请拆分为更小的设计范围')
  return { pack, remaining:64 * MiB - initial }
}

// The expected list always comes from the first copy. A PNG failure cannot shrink it.
export async function buildPackage({ sample, raw, source, mode, asset, image, renderSlice, asDesign, revision, progress, signal }) {
  progress('识别画板和容器','scope')
  let { pack, remaining } = prepare(raw, source, mode, asset)
  const exportable = pack.items.filter(item => item.purpose !== 'reference' &&
    (!sample || !asDesign || asDesign(item.document,item.purpose)==='design'))
  if(sample)exportable.splice(1)
  for (const [i, item] of exportable.entries()) {
    signal.throwIfAborted()
    progress('正在导出原生图 ' + (i+1) + '/' + exportable.length,'export',{unit:'原图',current:i+1,total:exportable.length})
    try {
      const png = await image(item.document, raw.version.slice(6))
      if (png.base64.length > remaining - 512) throw Error('资料包达到 64 MiB，请单独补图')
      remaining -= png.base64.length + 512
      const bytes = Uint8Array.from(atob(png.base64), c=>c.charCodeAt(0))
      const digest = await crypto.subtle.digest('SHA-256',bytes)
      const sha256 = [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('')
      item.png = {...png, sha256}
    } catch (error) {
      signal.throwIfAborted()
      item.gaps.push({ nodeId:item.nodeId, field:'native-png', reason:String(error.message).slice(0,300) })
    }
  }
  signal.throwIfAborted()
  if(!sample&&renderSlice)for(const item of exportable){
    if(item.purpose==='design'&&(!asDesign||asDesign(item.document,item.purpose)==='design'))
      remaining-=await collectSlices(item,renderSlice,signal,progress,remaining)
  }
  progress('正在复核选区与结构','verify',null)
  const after = await revision()
  validateSource(after, source)
  requireValue(after.version === raw.version, '采集期间设计或选区发生变化，结果已丢弃，请重新采集')
  signal.throwIfAborted()
  const json = JSON.stringify(pack)
  requireValue(sizeOf(json) <= 64 * MiB, '资料包超过 64 MiB，请拆分后重试')
  const images = exportable.filter(item=>item.png).length
  const slices=exportable.flatMap(item=>item.slices||[])
  const summary = '结构 ' + pack.items.length + '/' + pack.expectedIds.length + ' 项 · 原生图 ' + images + '/' + exportable.length + (slices.length?' · 切图 '+slices.filter(s=>s.files).length+'/'+slices.length:'') + (pack.evidence.scopeWarnings.length ? ' · 请核对范围' : '')
  return { json, summary }
}
