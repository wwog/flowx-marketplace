import { element, row, button, ticket, when } from './ui.js'

export function linkFor(project, id) {
  return { app: 'tapd', site: '', project, kind: 'bug', id }
}

// Flowx 队列只提供活跃项和最近完成项。完整历史由详情内的事项服务读取。
export function summarize(tasks) {
  const groups = new Map()
  for (const task of tasks) {
    const issue = task.issue
    if (issue?.app !== 'tapd' || issue.site !== '' || issue.kind !== 'bug') continue
    const key = issue.project + '/' + issue.id
    const open = ['queued', 'running'].includes(task.status)
    const before = groups.get(key)
    if (before && (before.open !== open ? before.open : before.created >= task.created)) continue
    const result = task.waiting ? '等待确认' : {
      running: '执行中', queued: '排队中', completed: '执行结束', failed: '执行失败',
      cancelled: '已取消', interrupted: '已中断',
    }[task.status] || '查看会话'
    // 合并中断需优先核对工作区，不能当作普通失败直接重试。
    const uncertain = !!task.workspace?.applying && !open
    const merged = typeof task.workspace?.merged === 'string' ? task.workspace.merged.slice(0, 8) : ''
    groups.set(key, { open, created: task.created, waiting: task.waiting,
      status: task.status, repair: !!task.worktree && !task.undoOf,
      uncertain, title: uncertain ? '需核实合并' : (task.undoOf ? '撤回' : task.worktree ? '修复' : '分析') + ' · ' + result,
      merged, turn: task.turn, failed: uncertain || ['failed', 'interrupted'].includes(task.status) })
  }
  return groups
}

// 仅比较当前轮次末尾连续三条失败活动。命令和输出留在事件内，不写入卡片或用于自动撤销。
export function repeatedFailure(turn) {
  if (turn?.status !== 'running' || !Array.isArray(turn.items)) return false
  const recent = []
  for (let i = turn.items.length - 1; i >= 0 && recent.length < 3; i--) {
    const item = turn.items[i]
    if (item?.type !== 'activity' || !item.id) return false
    if (item.status !== 'failed' || !item.text || !item.detail || !Number.isInteger(item.exitCode) || !item.exitCode) return false
    recent.push(item)
  }
  return recent.length === 3 && new Set(recent.map(item => item.id)).size === 3 &&
    recent.every(item => item.exitCode === recent[0].exitCode && item.text === recent[0].text && item.detail === recent[0].detail)
}

export function observeAgent(ctx, signal, update) {
  const mount = ctx.get('agent.issueTasks')
  let summary = new Map()
  let connected = false
  let next, reading = false, dirty = false
  async function refresh() {
    if (!mount || signal.aborted) return
    if (reading) { dirty = true; return }
    reading = true
    try {
      const response = await fetch('/api/agent', { signal, cache: 'no-store', headers: { 'x-flowx-agent': '1' } })
      if (!response.ok) throw new Error()
      const data = await response.json()
      if (signal.aborted) return
      const current = summarize(data.tasks)
      for (const [key, item] of current) {
        const prior = summary.get(key)
        if (item.open && prior?.turn === item.turn) item.repeated = prior?.repeated
      }
      if (!connected || current.size !== summary.size || [...current].some(([key, item]) => {
        const old = summary.get(key)
        return old?.created !== item.created || old?.turn !== item.turn || old?.title !== item.title || old?.merged !== item.merged
      })) {
        connected = true
        summary = current
        update()
      }
    } catch {
      if (!signal.aborted && connected) {
        connected = false
        summary.clear()
        update()
      }
    } finally {
      reading = false
      if (dirty) { dirty = false; schedule() }
    }
  }
  function schedule() {
    // 连续输出也要刷新等待确认的状态，避免每次事件都把读取推迟。
    if (signal.aborted || next !== undefined) return
    next = setTimeout(() => {
      next = undefined
      void refresh()
    }, 450)
  }
  if (mount && window.EventSource) {
    const stream = new EventSource('/api/agent/events')
    stream.addEventListener('open', schedule)
    stream.addEventListener('refresh', schedule)
    stream.addEventListener('turn', event => {
      if (document.hidden || !summary.size) return
      let turn
      try { turn = JSON.parse(event.data)?.turn } catch { return }
      if (!turn?.id) return
      for (const task of summary.values()) {
        if (!task.open || task.turn !== turn.id) continue
        const repeated = repeatedFailure(turn)
        if (repeated !== Boolean(task.repeated)) {
          task.repeated = repeated
          update()
        }
        break
      }
    })
    signal.addEventListener('abort', () => { clearTimeout(next); stream.close() }, { once: true })
  }
  // 仅导航至项目，不覆盖已有草稿，不创建任务或发送消息。
  function openProject(project) {
    if (!ctx.shell.pages().includes('agent')) throw new Error('Agent 页面未启用，请手动打开项目')
    return ctx.shell.navigate('agent', { project })
  }
  return { mount, refresh, openProject, connected: () => connected, get: (project, id) => summary.get(project + '/' + id) }
}

// 真实执行只影响展示，不会替用户验收或改变提测资格。
export function columnFor(item) {
  if (item.pending || item.agent?.uncertain) return 'attention'
  if (['pending', 'repair', 'attention'].includes(item.stage) && item.agent?.open) return 'repair'
  return item.stage
}

export function nextAction(item) {
  if (item.pending || item.archived) return ''
  if (item.preparation || item.hold || item.agent?.uncertain || (item.agent?.open && columnFor(item) === 'repair')) return 'agent'
  return { pending: 'take', repair: 'send', verification: 'verify', verified: 'undo',
    attention: 'take', submitted: 'reject' }[item.stage]
}

// 拖动只提出合法的阶段变化。需要证据的操作依然打开原有表单，远程流转只能通过批次确认。
export function dropAction(item, stage) {
  if (item.preparation || item.hold || item.pending || item.archived || item.missing || item.agent?.uncertain || item.agent?.open) return ''
  const moves = {
    pending: { repair: 'take', verification: 'send' },
    repair: { pending: 'defer', verification: 'send' },
    attention: { repair: 'take', verification: 'send' },
    verification: { verified: 'verify', attention: 'reject' },
    verified: { verification: 'undo', attention: 'reject' },
    submitted: { attention: 'reject' },
  }
  return moves[item.stage]?.[stage] || ''
}

export function orderCards(items, sort) {
  const priority = { urgent: 0, normal: 1, low: 2 }
  const weight = item => priority[item.plan?.priority] ?? 1
  return items.sort((a, b) => {
    const pinned = Number(!!b.plan?.pinned) - Number(!!a.plan?.pinned)
    if (pinned) return pinned
    if (sort === 'priority') return weight(a) - weight(b)
    if (sort === 'recent') return (b.last?.at || 0) - (a.last?.at || 0)
    if (sort === 'oldest') return (a.entered || 0) - (b.entered || 0)
    return 0
  })
}

export function renderSummary(node, items, focus) {
  const choices = [
    ['active', '活跃', items.filter(item => !item.archived), 'muted'],
    ['running', 'Agent 执行中', items.filter(item => !item.archived && item.agent?.open), 'blue'],
    ['verification', '待验收', items.filter(item => !item.archived && columnFor(item) === 'verification'), 'purple'],
    ['verified', '待提测', items.filter(item => !item.archived && columnFor(item) === 'verified'), 'green'],
    ['attention', '需要处理', items.filter(item => !item.archived && columnFor(item) === 'attention'), 'amber'],
  ]
  node.replaceChildren()
  for (const [id, label, group, tone] of choices) {
    const pick = button(label, () => focus(id))
    pick.className = 'fx-repair-metric'
    pick.style.setProperty('--marker', 'var(--fx-' + tone + ')')
    pick.append(element('strong', '', group.length))
    node.append(pick)
  }
}

export function planBadge(item, compact) {
  const plan = item.plan
  const strip = row()
  strip.classList.add('fx-repair-tags')
  if (plan?.pinned) strip.append(element('span', 'fx-repair-badge', '置顶'))
  if (plan && plan.priority !== 'normal') strip.append(element('span', plan.priority === 'urgent' ? 'fx-repair-hot' : 'fx-repair-badge',
    plan.priority === 'urgent' ? '紧急' : '低优先级'))
  for (const tag of plan?.tags || []) strip.append(element('span', 'fx-repair-tag', tag))
  if (plan?.steps.length) {
    const done = plan.steps.filter(step => step.done).length
    strip.append(element('small', '', '检查 ' + done + '/' + plan.steps.length))
    if (!compact) {
      const progress = element('progress')
      progress.max = plan.steps.length
      progress.value = done
      progress.setAttribute('aria-label', ticket(item) + ' · 检查进度')
      strip.append(progress)
    }
  }
  return strip
}

export function decorateCard(node, item, compact, open, supported) {
  if (compact) node.classList.add('fx-repair-tight')
  const meta = node.firstChild
  const details = meta.nextSibling
  const plan = planBadge(item, compact)
  if (plan.childElementCount) details.prepend(plan)
  if (item.plan?.memo && !compact) details.append(element('small', 'fx-repair-excerpt', item.plan.memo))
  if (item.entered) meta.firstElementChild?.after(element('small', 'fx-repair-date', when(item.entered)))
  const footer = node.lastChild
  if (item.agent?.open || item.agent?.uncertain) {
    node.dataset.agent = item.agent.uncertain ? 'failed' : item.agent.waiting ? 'waiting' : 'active'
    meta.append(element('small', 'fx-repair-message', item.agent.title))
  }
  if (supported && nextAction(item) !== 'agent') {
    const control = button(item.agent?.title || 'Agent', () => open(item, 'agent'), 'fx-btn-ghost')
    if (item.agent) {
      control.title = '最近任务 · ' + when(item.agent.created) + (item.agent.merged ? ' · 合并 ' + item.agent.merged : '')
      node.dataset.agent = item.agent.waiting ? 'waiting' : item.agent.open ? 'active' : item.agent.failed ? 'failed' : 'settled'
    }
    footer.append(control)
  }
  if (!item.pending && !item.archived && ['pending', 'attention', 'repair'].includes(item.stage)) {
    footer.append(button('计划', () => open(item, 'plan'), 'fx-btn-ghost'))
  }
  if (item.agent?.merged && !compact) details.append(element('code', 'fx-repair-note', '近期合并 · ' + item.agent.merged))
}

export function groupCards(items, by) {
  const groups = new Map()
  for (const item of items) {
    const key = by === 'owner' ? item.assignee || '未指派' : by === 'status' ? item.status || '未知状态' :
      by === 'tag' ? item.plan?.tags[0] || '未标记' : ''
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(item)
  }
  return groups
}
