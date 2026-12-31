export const stages = {
  pending: ['待处理', 'muted'],
  repair: ['修复中', 'purple'],
  verification: ['待验收', 'blue'],
  verified: ['本地已验证', 'green'],
  attention: ['需要处理', 'amber'],
  submitted: ['已提测', 'purple'],
}

export const actions = {
  handling: '异常处置',
  take: '开始修复', defer: '放回待处理', plan: '更新修复计划',
  manual: '已核对人工提测',
  archive: '归档到本机', restore: '恢复卡片', resend: '重新送验', external: '核实为其他批次',
  send: '人工送验', verify: '验收通过', reject: '退回修复', undo: '撤销验收',
  start: '已发起提测', failed: '提测被拒绝', submitted: '已核实提测', reset: '核实未提测，重新验收',
}

export function element(tag, cls = '', text = '') {
  const node = document.createElement(tag)
  if (cls) node.className = cls
  node.textContent = text
  return node
}

export function row(...children) {
  const node = element('div', 'fx-repair-row')
  node.append(...children)
  return node
}

export function button(text, click, variant = '') {
  const node = element('button', 'fx-btn ' + variant, text)
  node.type = 'button'
  node.onclick = click
  return node
}

export function field(name, input) {
  const label = element('label', '', name)
  label.append(input)
  return label
}

export function choice(name, options, value) {
  const select = element('select')
  select.setAttribute('aria-label', name)
  for (const [id, label] of options) select.add(new Option(label, id))
  select.value = value
  return select
}

export function checkbox(label, checked = false) {
  const node = element('label', 'fx-repair-check')
  const box = element('input')
  box.type = 'checkbox'
  box.checked = checked
  node.append(box, document.createTextNode(label))
  return node
}

export function when(time) {
  return new Date(time).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })
}

export function reference(item) {
  return { id: item.id, revision: item.revision ?? 0 }
}

export function ticket(item) {
  return '#' + item.id + ' · ' + (item.title || '未命名缺陷')
}

export function tapdLink(project, id) {
  const link = element('a', 'fx-repair-link', '前往 TAPD 核对 ↗')
  link.href = 'https://www.tapd.cn/tapd_fe/' + encodeURIComponent(project) + '/bug/detail/' + encodeURIComponent(id)
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  return link
}

export function ownersOf(item) {
  return (item.assignee || '').split('、').map(name => name.trim()).filter(Boolean)
}
