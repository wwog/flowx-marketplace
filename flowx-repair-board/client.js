import { demoPage } from './client.modules/demoPage.js'
import { reviewDesk } from './client.modules/desk.js'
import { deskStyles } from './client.modules/deskStyle.js'
import { observeAgent, columnFor, nextAction, orderCards, renderSummary, decorateCard } from './client.modules/activity.js'
import { laneView } from './client.modules/columns.js'
import { styles } from './client.modules/style.js'
import { dialogs } from './client.modules/dialogs.js'
import { element, row, button, choice, checkbox, ticket, when, stages, actions, ownersOf } from './client.modules/ui.js'

export const inject = ['slots', 'shell']

const pinKey = 'pinToNavigation'

// Apps 始终保留页面。导航项只在插件加载时注册，读取不到明确偏好时默认隐藏。
export async function apply(ctx) {
  const pinned = (await ctx.storage.get(pinKey).catch(() => false)) === true
  function mount(props) {
    // 切换时销毁原页面的订阅和请求，避免迟到的响应或快捷键影响另一种模式。
    const node = element('div', 'fx-repair-mount')
    let view
    function show(demo) {
      view?.dispose()
      view = demo ? demoPage(() => show(false)) : page(ctx, props, pinned, () => show(true))
      node.replaceChildren(view.node)
    }
    show(false)
    const dispose = ctx.effect(() => () => view.dispose())
    return { node, dispose, restoreOnReturn: true }
  }
  const render = () => mount({})
  render.openOnConnect = true
  ctx.provide('apps.view.repair-board', render)
  if (pinned) ctx.shell.registerPage({
    id: 'repair-board', label: '修复看板', order: 33, sidebar: true,
    iconPath: 'M3 4h18v16H3zM9 4v16M15 4v16M5.5 8h1M11.5 8h1M11.5 12h1M17.5 8h1',
  }, mount)
}

function navigation(ctx, pinned) {
  const pin = button('', async () => {
    const value = pin.getAttribute('aria-pressed') !== 'true'
    pin.disabled = true
    try {
      await ctx.storage.set(pinKey, value)
      display(value)
    } catch {
      status.textContent = '保存失败，请重新设置'
    } finally {
      pin.disabled = false
    }
  }, 'fx-btn-ghost')
  const status = element('small')
  status.setAttribute('role', 'status')
  const reload = button('重新加载', () => {
    if (window.confirm('将重新加载整个 Flowx 窗口，请先保存其他页面的修改。继续？')) window.location.reload()
  }, 'fx-btn-ghost')
  function display(value) {
    pin.textContent = value ? '取消固定' : '固定到顶部'
    pin.setAttribute('aria-pressed', String(value))
    reload.hidden = value === pinned
    status.textContent = value === pinned ? '' : '重新加载后生效'
  }
  display(pinned)
  return row(pin, status, reload)
}

function page(ctx, { closeSidebar = () => {} }, pinned, enterDemo) {
  const node = element('section', 'fx-repair-page')
  const side = element('div', 'fx-repair-side')
  const head = element('div', 'fx-repair-head')
  const content = element('div', 'fx-repair-board')
  const modal = element('dialog', 'fx-repair-modal')
  const feedback = element('div')
  feedback.setAttribute('role', 'status')
  node.append(element('style', '', styles + deskStyles), modal)
  const catalog = element('div', 'fx-repair-catalog')
  catalog.append(head, content)
  const lifetime = new AbortController()
  let session, project, writable, board, loading = false
  let view = 'list'
  const selected = new Map()

  async function request(action, data = {}) {
    const response = await fetch('/api/repair-board/' + action, {
      method: 'POST', signal: lifetime.signal,
      headers: { 'content-type': 'application/json', 'x-flowx-apps': '1' },
      body: JSON.stringify({ ...data, project, session }),
    }).catch(() => { throw new Error('连接中断，请刷新并核对上一次操作结果') })
    const result = await response.json().catch(() => null)
    if (result?.reconnect) {
      board = null
      selected.clear()
      content.replaceChildren()
      stamp.textContent = scope.textContent = ''
      controls()
    }
    if (!response.ok || !result || result.problem) throw new Error(result?.problem || '请求失败，请检查主机连接')
    return result
  }

  const agent = observeAgent(ctx, lifetime.signal, () => {
    if (!loading && board && !lanes.dragging() && !modal.open) render()
  })
  modal.addEventListener('close', () => { if (board && !loading && !modal.open && !lifetime.signal.aborted) render() })
  const popups = dialogs(modal, request, async (notice, target) => {
    const before = project
    const refreshed = await load(false, notice)
    if (target && project === before && !lifetime.signal.aborted &&
        board?.items.some(item => item.id === target.id && item.review?.kind === target.kind)) {
      desk.go(target.page, target.id)
    }
    if (before === project) return refreshed
  }, () => selected.clear(), () => project, agent, lifetime.signal)
  const lanes = laneView(content, ctx.storage, popups.detail)
  const metrics = element('div', 'fx-repair-metrics')
  const group = choice('分组', [['', '不分组'], ['owner', '按处理人分组'], ['status', '按远端状态分组'], ['tag', '按首标签分组']], '')
  const sort = choice('顺序', [['priority', '优先级'], ['recent', '最近处理'], ['oldest', '等待最久'], ['catalog', '目录顺序']], 'priority')
  const label = choice('标签', [['', '全部标签']], '')
  const mode = choice('任务范围', [['', '所有任务'], ['running', 'Agent 进行中'], ['waiting', '等待确认'],
    ['failed', '近期执行失败'], ['steps', '检查未完成'], ['mine', '有修复计划'], ['pinned', '已置顶']], '')
  const active = element('div', 'fx-repair-agent-summary')
  for (const pick of [group, sort, label, mode]) pick.onchange = render
  function focus(id) {
    search.value = owners.value = status.value = phase.value = label.value = mode.value = ''
    area.value = id === 'all' ? 'all' : 'active'
    if (id === 'running') mode.value = 'running'
    else if (Object.hasOwn(stages, id)) phase.value = id
    render()
  }
  const projects = choice('TAPD 项目', [], '')
  const settings = button('项目设置', () => popups.settings(board))
  const refresh = button('重新连接', connect)
  const sync = button('同步 TAPD', () => load(true), 'fx-btn-primary')
  const fullSync = button('完整同步', () => { closeSidebar(); void load(true, '', true) })
  const queue = button('分配任务', () => {
    const owner = board.settings.assignee
    const scope = catalog.hidden ? board.items.filter(item => !owner ||
      (owner === '@unassigned' ? !ownersOf(item).length : ownersOf(item).includes(owner))) : visible()
    popups.dispatch(scope)
  }, 'fx-btn-ghost')
  // 早期宿主只提供关联会话，事项分发与项目草稿服务一同提供。
  const canDispatch = agent.mount && ctx.get('agent.projectDraft')
  queue.hidden = !canDispatch
  const batches = button('提测记录', () => popups.batches())
  const area = choice('显示范围', [['active', '活跃缺陷'], ['pending', '待核实'], ['archive', '已归档'], ['all', '全部缺陷']], 'active')
  const scope = element('small')
  side.append(scope, settings, fullSync, navigation(ctx, pinned))
  const heading = element('div', 'fx-repair-grow')
  const title = element('h1', '', '全部工单')
  const stamp = element('small')
  heading.append(title)
  const search = element('input')
  search.type = 'search'
  search.placeholder = '搜索工单、标签、计划、提交或版本'
  search.setAttribute('aria-label', search.placeholder)
  const owners = choice('处理人', [['', '全部处理人']], '')
  const status = choice('TAPD 状态', [['', '全部 TAPD 状态']], '')
  const phase = choice('看板阶段', [['', '全部阶段'], ...Object.entries(stages).map(([id, [name]]) => [id, name])], '')
  const reset = button('清除筛选', () => {
    search.value = status.value = phase.value = label.value = mode.value = ''
    group.value = ''
    sort.value = 'priority'
    owners.value = board.settings.assignee || ''
    area.value = 'active'
    render()
  }, 'fx-btn-ghost')
  const tools = row(search, area, owners, phase, reset)
  const facets = row(status, label, mode, group, sort)
  facets.classList.add('fx-repair-facets')
  const advanced = element('details', 'fx-repair-more')
  advanced.append(element('summary', '', '更多筛选与分组'), facets)
  tools.append(advanced)
  tools.classList.add('fx-repair-tools')
  const switcher = element('div', 'fx-repair-switch')
  for (const [id, label] of [['board', '看板'], ['list', '列表']]) {
    const option = button(label, () => { view = id; render() })
    option.value = id
    switcher.append(option)
  }
  const summary = element('div', 'fx-repair-summary')
  const review = button('集中核实', () => {
    search.value = owners.value = status.value = phase.value = label.value = mode.value = ''
    area.value = 'pending'
    render()
  }, 'fx-btn-ghost')
  const totals = element('span', 'fx-repair-grow')
  const selectAll = button('选中可见已验证（最多 50 张）', () => {
    for (const item of visible()) if (selectable(item) && selected.size < 50) selected.set(item.id, item.revision ?? 0)
    render()
  })
  const clear = button('取消选择', () => { selected.clear(); render() }, 'fx-btn-ghost')
  const preview = button('提测预览', () => {
    const shown = new Set(visible().map(item => item.id))
    const cards = board.items.filter(item => selected.has(item.id))
    popups.preview(cards, shown)
  }, 'fx-btn-primary')
  summary.append(totals, review, clear, selectAll, preview)
  const catalogActions = row()
  catalogActions.classList.add('fx-repair-catalog-actions')
  head.append(row(heading, switcher, catalogActions), metrics, tools, summary)
  const desk = reviewDesk({ node, catalog, side, projects, feedback, sync, refresh, queue, popups,
    modal, render, signal: lifetime.signal, active, stamp, batches, enterDemo, focusCatalog: focus })
  desk.reset()
  area.onchange = render
  search.oninput = render
  owners.onchange = status.onchange = phase.onchange = render
  projects.onchange = async () => {
    project = projects.value
    content.replaceChildren()
    board = null
    area.value = 'active'
    selected.clear()
    search.value = owners.value = status.value = phase.value = label.value = mode.value = ''
    closeSidebar()
    void ctx.storage.set('project', project).catch(() => {})
    await load(false)
  }

  function message(text, cls = '') {
    feedback.className = 'fx-repair-alert ' + cls
    feedback.textContent = text
  }

  function controls() {
    if (!board) { desk.reset(!loading && !project); active.textContent = '' }
    desk.lock(loading || !board, loading)
    projects.disabled = loading || !projects.options.length
    refresh.disabled = loading
    queue.disabled = settings.disabled = loading || !board
    batches.disabled = fullSync.disabled = sync.disabled = loading || !project
    tools.hidden = summary.hidden = metrics.hidden = !board
    metrics.inert = loading
    tools.inert = loading
    switcher.inert = loading
    sync.textContent = loading ? '读取中…' : '同步 TAPD'
    content.inert = loading
    if (board) updateSelection()
  }

  async function connect() {
    if (loading) return
    loading = true
    board = null
    project = ''
    selected.clear()
    area.value = 'active'
    search.value = owners.value = status.value = phase.value = label.value = mode.value = ''
    projects.replaceChildren()
    content.replaceChildren()
    stamp.textContent = scope.textContent = ''
    message('正在读取项目…')
    controls()
    try {
      const data = await request('projects')
      session = data.session
      writable = data.writable
      for (const item of data.items) projects.add(new Option(item.name + ' · ' + item.key, item.key))
      const last = await ctx.storage.get('project').catch(() => undefined)
      if (data.items.some(item => item.key === last)) projects.value = last
      project = projects.value
      if (!project) message('请在 Apps 中核对 TAPD 项目访问权限', 'fx-repair-message')
    } catch (error) {
      message(error.message, 'fx-repair-error')
    } finally {
      loading = false
      controls()
    }
    if (project) await load(false)
  }

  function options(select, values, title) {
    const before = select.value
    select.replaceChildren(new Option(title, ''))
    for (const value of [...new Set(values)].sort((a, b) => a.localeCompare(b))) select.add(new Option(value, value))
    select.value = values.includes(before) ? before : ''
  }

  // 默认打开已有目录。首次同步由用户触发，移卡后刷新本机记录即可。
  async function load(syncNow, notice = '', full = false) {
    if (loading || !project) return
    loading = true
    controls()
    message(syncNow ? '正在同步项目目录…' : '正在读取看板…')
    try {
      const previous = board?.settings.assignee
      board = await request('board', { sync: syncNow, full })
      board.projectLabel = projects.selectedOptions[0]?.text || project
      for (const item of board.items) item.stage ||= 'pending'
      options(label, board.items.flatMap(item => item.plan?.tags || []), '全部标签')
      void agent.refresh()
      for (const item of board.items) {
        if (!selectable(item) || selected.get(item.id) !== item.revision) selected.delete(item.id)
      }
      const before = owners.value
      const preferred = board.settings.assignee || ''
      const people = board.items.flatMap(ownersOf)
      if (preferred && preferred !== '@unassigned') people.push(preferred)
      options(owners, people, '全部处理人')
      owners.add(new Option('未指派', '@unassigned'))
      if (previous === undefined || previous !== board.settings.assignee) owners.value = preferred
      else if (before === '@unassigned') owners.value = before
      options(status, board.items.map(item => item.status).filter(Boolean), '全部 TAPD 状态')
      scope.textContent = ['提测目标 · ' + board.settings.target,
        writable ? '' : '当前授权只读'].filter(Boolean).join('  ·  ')
      stamp.textContent = projects.selectedOptions[0].text + ' · ' +
        (board.syncedAt ? '上次同步 ' + when(board.syncedAt) : '尚未同步')
      const alerts = [...board.warnings]
      if (!writable) alerts.push('当前连接只读，可在本地送验和退回')
      if (board.items.some(item => item.pending)) alerts.push('有提测结果待核实，请打开对应卡片回读')
      if (board.syncing) alerts.push('项目目录正在同步，请稍后刷新')
      message([notice, ...alerts].filter(Boolean).join(' · '), alerts.length ? 'fx-repair-message' : 'fx-repair-ok')
      return board
    } catch (error) {
      // 连接变更时立即清空旧账户内容。普通刷新失败保留上次成功的目录。
      if (!board) {
        content.replaceChildren()
        scope.textContent = stamp.textContent = ''
      }
      message(error.message + (board ? ' · 保留上次列表，请同步后核对' : ''), 'fx-repair-error')
    } finally {
      loading = false
      controls()
      render()
    }
  }

  function visible() {
    const query = search.value.trim().toLowerCase()
    return orderCards(board.items.filter(item =>
      (!label.value || item.plan?.tags.includes(label.value)) &&
      (!mode.value || { running: item.agent?.open, waiting: item.agent?.waiting, failed: item.agent?.failed,
        steps: item.plan?.steps.some(step => !step.done), mine: !!item.plan, pinned: item.plan?.pinned }[mode.value]) &&
      (area.value === 'all' || (area.value === 'pending' ? !!item.pending : !!item.archived === (area.value === 'archive'))) &&
      (!owners.value || (owners.value === '@unassigned' ? !ownersOf(item).length : ownersOf(item).includes(owners.value))) &&
      (!status.value || item.status === status.value) &&
      (!phase.value || columnFor(item) === phase.value) &&
      (!query || [item.title, item.id, item.commit, item.last?.memo, item.rejection, item.release,
        item.plan?.tags.join(' '), item.plan?.memo, item.plan?.steps.map(step => step.text).join(' '),
        item.agent?.title, item.agent?.merged].join(' ').toLowerCase().includes(query))), sort.value)
  }

  // 跨筛选保留已选项，卡片版本或资格变化后清除失效项。确认页逐张列出隐藏项。
  function selectable(item) {
    return item.stage === 'verified' && !item.archived && !item.pending && !item.missing && !item.agent?.uncertain
  }

  function updateSelection(items = visible()) {
    const available = items.filter(selectable)
    const eligible = new Map(board.items.filter(selectable).map(item => [item.id, item.revision ?? 0]))
    for (const [id, revision] of selected) if (eligible.get(id) !== revision) selected.delete(id)
    const hidden = selected.size - available.filter(item => selected.has(item.id)).length
    const archived = board.items.filter(item => item.archived).length
    const pending = board.items.filter(item => item.pending).length
    review.hidden = !pending
    review.textContent = '待核实 ' + pending + ' 张'
    totals.textContent = '显示 ' + items.length + ' / ' + board.items.length + ' 张 · 归档 ' + archived +
      ' 张 · 已选 ' + selected.size + ' / 50 张' + (hidden ? '（含隐藏 ' + hidden + ' 张）' : '')
    clear.disabled = review.disabled = loading
    selectAll.hidden = !available.length
    preview.hidden = !available.length && !selected.size
    selectAll.disabled = loading || !writable || !available.some(item => !selected.has(item.id)) || selected.size >= 50
    clear.hidden = !selected.size
    preview.disabled = loading || !writable || !selected.size
    preview.textContent = selected.size ? '提测预览（' + selected.size + '）' : '提测预览'
    for (const box of content.querySelectorAll('input[type=checkbox]')) {
      box.disabled = !box.checked && selected.size >= 50
    }
  }

  function card(item, compact) {
    const node = element('article', 'fx-repair-card')
    const meta = row(element('small', 'fx-repair-grow', '#' + item.id), element('span', 'fx-repair-badge', item.status || '未知状态'))
    if (selectable(item) && writable) {
      const pick = checkbox('', selected.has(item.id))
      const box = pick.firstChild
      box.setAttribute('aria-label', '选中提测 ' + ticket(item))
      box.onchange = () => {
        if (box.checked) selected.set(item.id, item.revision ?? 0)
        else selected.delete(item.id)
        updateSelection()
      }
      meta.prepend(pick)
    }
    const title = button(item.title || '未命名缺陷', () => popups.detail(item))
    title.className = 'fx-repair-ticket'
    const details = element('div', 'fx-repair-grow')
    details.append(title)
    if (item.pending) details.append(element('div', 'fx-repair-message', '待核实 · ' + item.pending.destination.to))
    else if (item.last) {
      const last = item.last
      const label = [actions[last.action], last.release, last.memo].filter(Boolean).join(' · ')
      details.append(element('small', '', label.length > 88 ? label.slice(0, 88) + '…' : label))
    }
    if (item.archived) details.append(element('small', 'fx-repair-message', item.terminal ? '远端终态 · 已归档' : '本地归档'))
    if (item.agent?.open && ['verification', 'verified'].includes(item.stage)) {
      details.append(element('small', 'fx-repair-message', '仍有关联任务，请先核对最新结果和送验依据'))
    }
    if (item.missing) details.append(element('div', 'fx-repair-message', '目录中缺失，请核对在线详情'))
    const info = element('div')
    if (view === 'list') info.append(element('span', 'fx-repair-badge', stages[columnFor(item)][0]), element('br'))
    info.append(element('small', '', item.assignee || '未指派'))
    if (item.release) info.append(element('div', 'fx-repair-note', '本地版本 · ' + item.release))
    if (item.commit) info.append(element('div', 'fx-repair-note', item.commit))
    const quick = nextAction(item)
    const operation = item.archived ? (item.terminal ? '查看详情' : '恢复卡片') : item.pending ? '核实结果' : quick === 'agent' ? '查看进度' : actions[quick]
    const footer = row(button(operation, () => popups.detail(item, quick)))
    footer.append(button('审阅', () => desk.inspect(item), 'fx-btn-ghost'))
    if (!item.archived && item.stage === 'verification') footer.append(button('退回', () => popups.detail(item, 'reject'), 'fx-btn-ghost'))
    node.append(meta, details, info, footer)
    decorateCard(node, item, compact, popups.detail, !!agent.mount)
    if (item.title) title.title = item.title
    return node
  }

  function render() {
    if (!board) return
    for (const item of board.items) item.agent = agent.get(project, item.id)
    renderSummary(metrics, board.items, focus)
    active.textContent = !agent.mount ? 'Agent 未启用，可人工处理' :
      !agent.connected() ? 'Agent 状态暂不可用' : canDispatch ? 'Agent · 已连接' : 'Agent · 可查看关联会话'
    for (const option of switcher.children) option.setAttribute('aria-pressed', String(option.value === view))
    desk.draw(board)
    if (catalog.hidden) return
    const items = visible()
    if (!items.length) {
      content.className = 'fx-repair-list'
      const why = board.items.length ? '当前筛选没有匹配的工单' :
        board.syncedAt ? '该项目目录暂无缺陷' : '点击「同步 TAPD」读取已有缺陷'
      const empty = element('div', 'fx-repair-empty', why)
      empty.append(board.items.length ? button('查看全部', () => focus('all')) :
        button('同步 TAPD', () => load(true), 'fx-btn-primary'))
      content.replaceChildren(empty)
    } else {
      lanes.draw(items, view, phase.value, group.value, card, render)
    }
    updateSelection(items)
  }

  // 后台执行独立于页面。只在可见且无编辑操作时读变更序号，保留筛选与详情位置。
  let refreshing = false
  const poll = setInterval(async () => {
    const snapshot = board
    // 尚未创建工作流时，也要在设置页接收其他窗口保存的项目选择。
    if (!snapshot || (!snapshot.automation?.workflow && !node.querySelector('.fx-repair-options:not([hidden]),.fx-repair-home:not([hidden])')) || refreshing || loading || modal.open || lanes.dragging() ||
        document.hidden || !node.isConnected || !node.getClientRects().length) return
    refreshing = true
    try {
      const pulse = await request('progress')
      if (snapshot !== board || modal.open || lanes.dragging() || lifetime.signal.aborted ||
          node.querySelector('input:focus,select:focus,textarea:focus')) return
      if (pulse.sequence !== snapshot.automation.sequence) await load(false)
      else if (!loading && snapshot.automation.running && !node.contains(document.activeElement)) desk.draw(board)
    } catch {
      if (!lifetime.signal.aborted && snapshot === board) message('无法刷新调度进度，请重新连接', 'fx-repair-message')
    } finally {
      refreshing = false
    }
  }, 5000)
  lifetime.signal.addEventListener('abort', () => clearInterval(poll), { once: true })
  void lanes.restore().then(() => { if (!lifetime.signal.aborted) void connect() })
  return { node, dispose() {
    lifetime.abort()
    popups.dispose()
    modal.close()
    side.remove()
  } }
}
