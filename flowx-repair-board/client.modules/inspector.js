import { element, row, field, choice, checkbox, button } from './ui.js'
import { linkFor, planBadge } from './activity.js'

// 任务和审核操作交给原生事项组件，保留宿主的权限、工作区、撤销和会话恢复逻辑。
function agentArea(host, issue, mount, project) {
  if (!mount) {
    host.append(element('p', 'fx-repair-message', '请先启用 Flowx Agent，即可从这里分析工单、准备草稿或在独立工作区修复。'))
    return
  }
  const root = element('div', 'fx-repair-agent')
  host.append(root)
  return mount(root, linkFor(project, issue.id))
}

function planEditor(body, card, ref, version, view) {
  const plan = card.plan || { priority: 'normal', tags: [], steps: [], pinned: false, memo: '' }
  const priority = choice('优先级', [['urgent', '紧急'], ['normal', '普通'], ['low', '低']], plan.priority)
  const pinned = checkbox('置顶工单', plan.pinned)
  const tags = element('input')
  tags.placeholder = '用逗号分隔，最多 8 个'
  tags.value = plan.tags.join('，')
  const memo = element('textarea')
  memo.value = plan.memo
  memo.maxLength = 2000
  const steps = element('div', 'fx-repair-steps')
  const count = element('strong')
  function progress() {
    const all = steps.querySelectorAll('input[type=checkbox]')
    count.textContent = '检查清单 · ' + [...all].filter(box => box.checked).length + ' / ' + all.length
  }
  function add(step = { done: false, text: '' }) {
    const box = checkbox('', step.done)
    box.firstChild.setAttribute('aria-label', '标记完成')
    const text = element('input')
    text.value = step.text
    text.maxLength = 180
    text.placeholder = '填写一个可以核对的检查项'
    text.setAttribute('aria-label', '检查项说明')
    const line = row(box, text, button('移除', () => { line.remove(); progress() }, 'fx-btn-ghost'))
    box.onchange = progress
    // 修改已经通过的步骤必须重新勾选。
    text.oninput = () => { box.firstChild.checked = false; progress() }
    steps.append(line)
    progress()
    return text
  }
  for (const step of plan.steps) add(step)
  progress()
  const more = button('添加检查项', () => {
    if (steps.childElementCount < 30) add().focus()
  }, 'fx-btn-ghost')
  body.append(row(field('优先级', priority), pinned), field('标签', tags), field('修复思路与交接事项', memo),
    row(count, more), steps, element('small', '', '操作只写本机。送验前需完成所有检查项，送验时保留本轮清单。'))
  view.action('保存修复计划', () => view.saved('plan', {
    card: ref, version, priority: priority.value, pinned: pinned.firstChild.checked, memo: memo.value,
    tags: tags.value.split(/[,，、]/).map(tag => tag.trim()).filter(Boolean),
    steps: [...steps.children].map(line => ({ done: line.querySelector('input[type=checkbox]').checked,
      text: line.querySelector('input:not([type=checkbox])').value })),
  }, '修复计划已保存'))
}

function showPlan(body, card) {
  if (!card.plan) return
  const block = element('section', 'fx-repair-planned')
  block.append(planBadge(card, false))
  if (card.plan.memo) block.append(element('div', 'fx-repair-note', card.plan.memo))
  for (const step of card.plan.steps) block.append(element('div', '', (step.done ? '✓ ' : '○ ') + step.text))
  body.append(block)
}

// 每个详情面板独立管理草稿和原生视图，在切换工单或离开页面时释放订阅。
export function inspector(view, data, initial, mount, project, history) {
  const { card, issue, version, archived } = data
  const editable = !archived && !card.pending && ['pending', 'attention', 'repair'].includes(card.stage)
  const tabs = element('div', 'fx-repair-tabs')
  const overview = element('div', 'fx-repair-form')
  const plan = element('div', 'fx-repair-form')
  const agent = element('div', 'fx-repair-form')
  const events = element('div', 'fx-repair-form')
  view.body.append(tabs, overview, plan, agent, events)
  const entries = [['detail', '缺陷与验收', overview], ['plan', '修复计划', plan],
    ['agent', 'Agent 会话', agent], ['history', '时间线 · ' + card.history.length, events]]
  const ref = { id: issue.id, revision: card.revision }
  let unsubscribe
  let mounted = false
  function select(id) {
    for (const [key, , node] of entries) node.hidden = key !== id
    for (const option of tabs.children) option.setAttribute('aria-pressed', String(id === option.value))
    for (const control of view.footer.children) control.hidden = control.dataset.tab !== id
    if (id === 'agent' && !mounted) {
      mounted = true
      unsubscribe = agentArea(agent, issue, mount, project)
    }
  }
  for (const [id, label] of entries) {
    const pick = button(label, () => select(id), 'fx-btn-ghost')
    pick.value = id
    tabs.append(pick)
  }
  if (editable) {
    planEditor(plan, card, ref, version, view)
    for (const item of view.footer.children) item.dataset.tab = 'plan'
  } else {
    plan.append(element('small', '', '当前阶段保留送验依据。退回修复后可以编辑。'))
    showPlan(plan, card)
  }
  history(events, card)
  if (card.plan) {
    const summary = element('details')
    summary.append(element('summary', '', '查看修复计划与检查项'))
    showPlan(summary, card)
    overview.append(summary)
  }
  return { info: overview, activate() {
    for (const item of view.footer.children) item.dataset.tab ||= 'detail'
    select(['agent', 'plan', 'history'].includes(initial) ? initial : 'detail')
    return () => unsubscribe?.()
  } }
}
