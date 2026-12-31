import { activeLesson } from './lessons.js'
import { manualEligible, runStage } from './automation.js'
import { element, button, row, stages, when, ownersOf, tapdLink, ticket } from './ui.js'
import { decisions } from './review.js'

const pages = ['待我处理', '全部工单', '运行队列', '人工接管', '交付管理', '复盘中心', '设置']
const emptyStates = [
  ['暂无待处理工单', '需要你审阅、确认或验收的工单会显示在这里。'],
  ['暂无工单', '当前项目还没有可查看的工单。'],
  ['运行队列为空', '启动修复后，可以在这里查看任务进度和等待确认的操作。'],
  ['暂无接管任务', '需要人工介入和已接管的工单会显示在这里。'],
  ['暂无交付记录', '认可修复结果后，可以在这里安排集成、验收和提测。'],
  ['暂无复盘记录', '审阅、退回或处理异常后，可以在这里回顾处理过程。'],
]
const paths=['M3 14l4-10h10l4 10v6H3z M3 14h5l2 3h4l2-3h5','M4 5h16M4 12h16M4 19h16','M2 12h5l3-8 4 16 3-8h5','M4 20v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2 M8 7a4 4 0 1 1 8 0a4 4 0 1 1-8 0','M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10','M4 4v16h16 M8 15v-4 M13 15V6 M18 15V9']
paths.push('M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4')

function icon(path) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const stroke = document.createElementNS(svg.namespaceURI, 'path')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  stroke.setAttribute('d', path)
  svg.append(stroke)
  return svg
}

// 队列只提供近期会话。结束不是成功，未知合并或提测回执优先于代码意见。
export function reviewStatus(item) {
  const { agent, review, stage } = item
  if (item.pending || agent?.uncertain || item.missing) return '待核实'
  if (item.preparation && !agent?.open) return runStage(item.preparation)
  if (item.archived) return '已归档'
  if (agent?.open) return agent.waiting ? '等待确认' : '执行中'
  if (['verified', 'submitted'].includes(stage)) return stages[stage][0]
  if (item.hold) return '需接管'
  if (review?.kind === 'takeover') return '已接管'
  if (review && (review.updated !== (item.updated || '') || (item.statusKey && review.status !== item.statusKey))) return '待核实'
  if (review?.kind === 'approve') return '已认可'
  if (review?.kind === 'complete') return '人工完成'
  if (['candidate', 'revoke'].includes(review?.kind)) return '待审阅'
  if (stage === 'verification') return item.commit ? '待审阅' : '待验收'
  if (agent?.failed || stage === 'attention' || ['return', 'handoff'].includes(review?.kind)) return '需接管'
  if (agent?.repair) return '待核实'
  return stages[stage]?.[0] || '待核实'
}

// 区分本地审阅状态与远端状态，列表和详情使用相同语义。
function stateBadge(status) {
  const badge = element('span', 'fx-repair-state', status)
  if (['待核实', '需接管', '等待确认', '已接管'].includes(status)) badge.classList.add('fx-repair-message')
  if (['已认可', '人工完成', '本地已验证', '已提测'].includes(status)) badge.classList.add('fx-repair-ok')
  return badge
}

function duration(seconds) {
  return (seconds >= 60 ? Math.floor(seconds / 60) + ' 分 ' : '') + seconds % 60 + ' 秒'
}

function elapsed(agent) {
  if (!agent?.open || !Number.isFinite(agent.created) || agent.created < 1e12) return ''
  const seconds = Math.max(0, Math.floor((Date.now() - agent.created) / 1000))
  return Math.floor(seconds / 60) + '分 ' + seconds % 60 + '秒'
}

function section(root, title, text) {
  if (!text) return
  root.append(element('h3', '', title), element('p', '', text))
}

// 只汇总同一批的已知读数。单张端到端耗时可以并发重叠，不能相加作为批次运行时长。
export function summarizeBatch(recent) {
  const parts = []
  for (const [field, label] of [['elapsedSeconds', '单张总耗时'], ['workSeconds', '主动处理']]) {
    const sorted = recent.map(report => report[field]).filter(Number.isFinite).sort((a, b) => a - b)
    if (!sorted.length) continue
    const median = (sorted[Math.floor(sorted.length / 2)] + sorted[Math.floor((sorted.length - 1) / 2)]) / 2
    parts.push(label + '中位数 ' + median + ' 秒（' + sorted.length + ' 张）')
  }
  const tokens = recent.map(report => report.tokens).filter(Number.isSafeInteger)
  if (tokens.length) parts.push('已知 Token ' + tokens.reduce((sum, value) => sum + value, 0) + '（' + tokens.length + '/' + recent.length + ' 张）')
  return parts
}

// 首页复用已有页面编号，避免改变审阅回跳、演示路线和批次入口。
const homePage = -1

// 保留可聚焦的按钮和滚动容器。轮询只更新状态、文案及动作，不重建整个首页。
function homeView(go, popups, sync, enterDemo, focusCatalog) {
  const root = element('div', 'fx-repair-home')
  const content = element('div', 'fx-repair-overview')
  const intro = element('div', 'fx-repair-intro')
  const title = element('h2', '', 'TAPD 缺陷修复')
  const description = element('ol', 'fx-repair-flow')
  for (const step of ['选择工单', 'Codex 修复', '人工审阅与验收', '按版本提测']) {
    description.append(element('li', '', step))
  }
  intro.append(title, description)
  const metrics = element('div', 'fx-repair-numbers')
  const counters = ['全部工单', '执行中', '待审阅', '待提测'].map((name, index) => {
    const pick = button('')
    pick.className = 'fx-repair-number'
    pick.append(icon(paths[[1, 2, 0, 4][index]]), element('span', '', name), element('strong'))
    metrics.append(pick)
    return pick
  })
  const next = element('div', 'fx-repair-next')
  const prompt = element('div', 'fx-repair-grow')
  const heading = element('h3')
  const reason = element('p')
  const primary = button('', undefined, 'fx-btn-primary')
  prompt.append(heading, reason)
  next.append(prompt, primary)
  const grid = element('div', 'fx-repair-home-grid')
  const setup = element('section')
  const methods = element('section')
  const setupProgress = element('small')
  const setupTitle = element('h3', '', '项目准备')
  setupTitle.append(setupProgress)
  setup.append(setupTitle)
  methods.append(element('h3', '', '选择修复方式'))
  grid.append(setup, methods)
  content.append(intro, next, metrics, grid)
  root.append(content)
  function entry(parent, marker, label) {
    const line = element('div', 'fx-repair-home-row')
    const text = element('div', 'fx-repair-grow')
    const note = element('small')
    const action = button('', undefined, 'fx-btn-ghost')
    text.append(element('strong', '', label), note)
    line.append(marker, text, action)
    parent.append(line)
    return (detail, caption, click, done) => {
      note.textContent = detail
      action.hidden = !click
      action.textContent = caption || ''
      action.onclick = click || null
      if (done !== undefined) {
        marker.textContent = done ? '✓' : marker.dataset.step
        marker.classList.toggle('fx-repair-done', done)
        marker.setAttribute('aria-label', done ? '已完成' : '待完成')
      }
    }
  }
  const steps = ['连接 TAPD', '同步缺陷', '代码项目与处理人', 'AI 调度范围'].map((label, index) => {
    const marker = element('span', 'fx-repair-step')
    marker.dataset.step = String(index + 1)
    return entry(setup, marker, label)
  })
  const modes = ['单个修复', '批量修复', '自动修复'].map((label, index) =>
    entry(methods, icon(paths[[3, 1, 2][index]]), label))
  const methodHint = element('small', 'fx-repair-method-hint')
  methods.append(methodHint)
  function suggest(title, detail, caption, click) {
    heading.textContent = title
    reason.textContent = detail
    primary.textContent = caption
    primary.onclick = click
  }
  function disconnected() {
    metrics.hidden = grid.hidden = true
    suggest('先连接 TAPD 项目', '在 Apps 中连接 TAPD 并确认项目访问权限，然后点击顶部的「重新连接」。也可以先用示例体验修复流程。', '进入演示', enterDemo)
  }
  function update(board, groups, projectName) {
    metrics.hidden = grid.hidden = false
    const config = board.automation
    const owner = board.settings.assignee
    const synced = Boolean(board.syncedAt || board.items.length)
    const assigned = Boolean(owner && owner !== '@unassigned')
    const connected = Boolean(config.local && assigned)
    const ready = connected && config.assignee === owner && Boolean(config.workflow)
    const eligible = ready ? board.items.filter(item => manualEligible(item, config)) : []
    const running = groups[2].filter(item => item.preparation?.executing || item.agent?.open)
    const review = groups[0].filter(item => reviewStatus(item) === '待审阅')
    const verified = groups[4].filter(item => reviewStatus(item) === '本地已验证' && !item.missing)
    const project = () => popups.settings(board)
    const schedule = () => popups.scheduling(board)
    const preflight = () => popups.preflight(board)
    const synchronize = () => sync.click()
    const queue = () => go(2)
    function catalog(phase) {
      go(1)
      focusCatalog(phase)
    }
    const all = () => catalog('all')
    const inspect = () => go(0, groups[0][0]?.id)
    const deliver = () => go(4, verified[0]?.id)
    const start = single => popups.control(single ? { ...board, automation: { ...config, limit: 1 } } : board, 'start')
    const available = ready && !config.running && eligible.length > 0
    const counts = [board.items.length, running.length, review.length, verified.length]
    const destinations = [all, () => go(2, running[0]?.id), () => go(0, review[0]?.id), deliver]
    counters.forEach((pick, index) => {
      pick.lastChild.textContent = counts[index]
      pick.onclick = destinations[index]
    })
    setupProgress.textContent = '已完成 ' + [true, synced, connected, ready].filter(Boolean).length + ' / ' + steps.length
    steps[0](projectName, '', null, true)
    steps[1](board.syncing ? '正在同步…' : board.syncedAt ? '上次同步 ' + when(board.syncedAt) : '从 TAPD 读取已有缺陷', '同步 TAPD', synchronize, synced)
    steps[2](connected ? '已选择代码项目 · ' + owner : !config.local ? '选择要修改的本地仓库和默认处理人' : '请选择具体处理人', '项目设置', project, connected)
    steps[3](ready ? config.status + (config.titleContains ? ' · 标题包含「' + config.titleContains + '」' : ' · 不限标题') : '选择工单状态，保存时自动匹配工作流', ready ? '运行前检查' : '调度设置', ready ? preflight : connected ? schedule : null, ready)
    // 未就绪时只提示一次前置条件，避免多个选单入口指向同一设置。
    modes[0]('选择一张工单，确认范围后启动。', '选择一张', available ? () => start(true) : null)
    modes[1](ready ? '每批最多 ' + config.limit + ' 张，最多同时处理 ' + config.concurrency + ' 张。' : '勾选多张工单，按设置的并发数处理。', '批量选择', available ? () => start(false) : null)
    methodHint.textContent = config.running ? '当前批次运行中，结束后可继续选单。' :
      !synced || !ready ? '完成项目准备后，即可手动选单。无需开启自动接单。' :
      available ? '可手选 ' + eligible.length + ' 张工单，确认授权后才会执行。' : '没有可手选的工单，请同步缺陷或调整调度范围。'
    const auto = () => popups.scheduling(board, {
      key: 'enabled', title: '自动接单', help: '开启后仍需工作流触发。保存前请核对项目、处理人和调度范围。',
    })
    const intake = !config.enabled ? '配置定时任务和连续接单，候选结果统一审阅。' :
      config.nextRun ? '下次接单（本机时间）' + when(config.nextRun) :
      config.schedule && !config.scheduled ? '定时未启用，请检查调度设置。' : '已允许自动接单，可在运行队列查看进度。'
    modes[2](intake, '配置自动化', connected ? auto : null)
    // 有未决结果时优先交给用户确认，避免提示重复执行或把正常结束误报为通过。
    const first = groups[0][0]
    const last = config.last
    if (last?.fault && !config.enabled) suggest('自动接单已暂停', last.reason, '核对运行队列', queue)
    else if (first) suggest('有 ' + groups[0].length + ' 张工单需要你处理', reviewStatus(first) + ' · ' + ticket(first), '去处理', inspect)
    else if (config.running || running.length) {
      const current = running[0]
      const since = current?.preparation?.at || current?.agent?.created || last?.at
      const duration = since ? ' · 已用 ' + Math.max(0, Math.floor((Date.now() - since) / 60000)) + ' 分钟' : ''
      suggest(current ? running.length + ' 张执行中' + duration : '正在调度工单', current ? reviewStatus(current) + ' · ' + ticket(current) : '在运行队列查看批次进度。', '查看队列', queue)
    } else if (groups[2].length) suggest('请核对未结束的任务', '确认执行结果后再安排新的修复。', '核对队列', queue)
    else if (verified.length) suggest('有 ' + verified.length + ' 张工单待提测', '到全部工单中勾选已验证的工单，预览后再确认提测。', '选择提测工单', () => catalog('verified'))
    else if (groups[4].some(item => ['已认可', '人工完成'].includes(reviewStatus(item)))) suggest('修复结果等待交付', '核对已认可的修改，安排集成和验收。', '交付管理', () => go(4))
    else if (!synced) suggest('先同步 TAPD 缺陷', '同步只读取工单，不会启动修复。', '同步 TAPD', synchronize)
    else if (!connected) suggest('设置修复项目', !config.local ? '选择本地代码仓库和默认处理人，确定在哪个项目修复谁的工单。' : '已选择代码项目。请指定一位默认处理人，确定要修复谁的工单。', '设置项目', project)
    else if (!ready) suggest('设置 AI 调度范围', '选择工单状态，保存时自动准备工作流。手选工单无需开启自动接单。', '设置调度范围', schedule)
    else if (last?.failed || last?.paused) suggest('上批任务已中断或暂停', last.reason || '请核对调度配置和任务记录。', '运行前检查', preflight)
    else if (available) suggest('开始修复', '有 ' + eligible.length + ' 张工单符合手选条件。建议先选一张试运行，确认后才会启动。', '选择工单', () => start(true))
    else if (last?.ended) suggest('最近一批已结束', '共记录 ' + last.rows.length + ' 张工单，当前没有符合手选条件的工单。', '查看复盘', () => go(5))
    else suggest('暂无符合范围的工单', '可同步最新缺陷，或检查处理人、远端状态和标题关键词。', '调整调度范围', schedule)
  }
  return { root, update, disconnected }
}

// 列表和正文分别滚动，切换窄屏或收到队列更新时保留当前选择。
export function reviewDesk({ node, catalog, side, projects, feedback, sync, refresh, queue, popups, modal, render, signal, active, stamp, batches, enterDemo, focusCatalog, demo = false }) {
  const shell = element('div', 'fx-repair-shell')
  const nav = element('nav', 'fx-repair-rail')
  nav.setAttribute('aria-label', '修复看板')
  const brand = element('h1')
  brand.append(icon(paths[0]), element('span', '', '修复看板'))
  const menu = element('div', 'fx-repair-menu')
  const main = element('div', 'fx-repair-main')
  const split = element('div', 'fx-repair-split')
  const aside = element('div', 'fx-repair-inbox')
  const top = element('div', 'fx-repair-toolbar')
  const heading = element('h2')
  const subtitle = element('small')
  const reportLine = element('small', 'fx-repair-report')
  const search = element('input')
  search.type = 'search'
  search.placeholder = '搜索标题、编号或提交'
  search.setAttribute('aria-label', search.placeholder)
  const list = element('div', 'fx-repair-entries')
  const detail = element('div', 'fx-repair-reading')
  const options = element('div', 'fx-repair-options')
  const actions = row()
  const footer = element('div', 'fx-repair-rail-end')
  footer.append(active)
  if (!demo) footer.append(refresh)
  if (enterDemo) {
    const demoAction = button('进入演示', enterDemo, 'fx-repair-demo-action')
    demoAction.prepend(icon('M6 4l13 8-13 8z'))
    demoAction.title = '使用示例工单体验修复流程，不影响真实项目'
    footer.append(demoAction)
  }
  const bar = row(brand)
  bar.classList.add('fx-repair-bar')
  if (!demo) bar.append(projects)
  bar.append(footer)
  nav.append(bar, menu)
  const context = element('div', 'fx-repair-grow')
  context.append(heading, subtitle)
  top.append(context, search, actions, reportLine)
  aside.append(list)
  split.append(aside, detail)
  feedback.classList.add('fx-repair-alert')
  const home = demo ? null : homeView(go, popups, sync, enterDemo, focusCatalog)
  const startPage = home ? homePage : 0
  const overview = button('', () => { if (page !== homePage) go(homePage) })
  overview.className = 'fx-repair-nav'
  overview.append(icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'), element('span', '', '工作台'))
  if (home) menu.append(overview)
  main.append(feedback, top, split, catalog, options)
  if (home) main.append(home.root)
  shell.append(nav, main)
  node.append(shell)
  const scheduling = button('调度设置')
  const schedulingLabel = element('small')
  options.append(element('h2', '', '设置'), stamp, side, row(scheduling, schedulingLabel))
  if (demo) section(options, '演示范围', '仅使用当前窗口内的虚构数据。调度参数只读，退出即清空。')
  else section(options, '执行权限', '自动接单默认关闭。可在调度设置配置定时和连续接单。独立工作区的合并由宿主审批，审批会改变目标分支。看板不自动推送或提测。')
  section(options, '修复策略', '优先定位共享逻辑，按需补充设计或运行证据。20 分钟仅用于观察效率，缺依据时交由人工处理。')
  section(options, '反馈范围', '经验默认停用。确认后按同项目计划标签匹配。无标签时可按指定标题短语引用，最多三条。')
  let inspecting, page = startPage, selected, tab = 0, shown = [], position = 0, project, previous
  const buttons = pages.map((label, index) => {
    const pick = button('', () => {
      if (page !== index || inspecting) return go(index)
      const back = detail.querySelector('.fx-repair-back')
      if (back?.getClientRects().length) back.click()
    })
    pick.className = 'fx-repair-nav'
    pick.title = label
    pick.setAttribute('aria-label', label)
    pick.append(icon(paths[index]), element('span', '', label), element('small'))
    menu.append(pick)
    return pick
  })
  let listOffset = 0
  function go(index, focusId, fallback = false) {
    inspecting = selected = undefined
    page = index
    position = tab = 0
    search.value = ''
    split.classList.remove('fx-repair-open')
    listOffset = list.scrollTop = 0
    render()
    if (focusId && !split.hidden) {
      const target = shown.findIndex(item => item.id === focusId)
      if (target < 0 && fallback) go(1, focusId)
      else choose(target)
    }
  }
  function choose(index) {
    if (!shown[index]) return
    if (selected === shown[index].id && detail.getClientRects().length) return
    selected = shown[index].id
    position = index
    tab = 0
    if (list.getClientRects().length) listOffset = list.scrollTop
    split.classList.add('fx-repair-open')
    render()
    list.children[index]?.scrollIntoView({ block: 'nearest' })
    const back = detail.querySelector('.fx-repair-back')
    if (back?.getClientRects().length) back.focus({ preventScroll: true })
    else list.children[index]?.focus({ preventScroll: true })
  }
  search.oninput = () => {
    position = list.scrollTop = 0
    selected = undefined
    split.classList.remove('fx-repair-open')
    render()
  }
  document.addEventListener('keydown', event => {
    if (!node.isConnected || !node.getClientRects().length || split.inert || modal.open || split.hidden || event.defaultPrevented ||
        event.ctrlKey || event.altKey || event.metaKey || event.shiftKey ||
        event.target.closest('input,textarea,select,[contenteditable]') ||
        (!node.contains(event.target) && event.target !== document.body)) return
    if (event.key === 'Escape' && split.classList.contains('fx-repair-open')) {
      const back = detail.querySelector('.fx-repair-back')
      if (back?.getClientRects().length) back.click()
    }
    if (event.key === 'j' || event.key === 'k') {
      event.preventDefault()
      choose(position + (event.key === 'j' ? 1 : -1))
    }
  }, { signal })

  function read(item, board) {
    const id = project + '/' + item?.id + '/' + tab + '/' + page
    const scroll = previous === id ? detail.querySelector('article')?.scrollTop : 0
    previous = id
    detail.replaceChildren()
    if (!item) {
      split.classList.remove('fx-repair-open')
      return
    }
    const { review, agent, candidate, result } = item
    const report = item.preparation?.run ? item.preparation : item.hold || item.report
    const status = reviewStatus(item)
    const open = (initial = '') => popups.detail(item, initial)
    const back = button('‹ 返回列表', () => {
      if (inspecting) return go(1)
      split.classList.remove('fx-repair-open')
      list.scrollTop = listOffset
      list.children[position]?.focus({ preventScroll: true })
    }, 'fx-repair-back fx-btn-ghost')
    const header = element('header')
    if (inspecting) back.classList.remove('fx-repair-back')
    header.append(back, element('small', 'fx-repair-grow', pages[page] + '  /  #' + item.id), demo ? element('small', '', '演示工单') : tapdLink(project, item.id),
      button('工单详情', () => open(), 'fx-btn-ghost'))
    const body = element('article')
    const tabs = element('div', 'fx-repair-tabs')
    const content = element('div', 'fx-repair-prose')
    const controls = element('footer')
    const begin = (kind, primary = false, label = decisions[kind]) => button(label, () => popups.review(item, kind), primary ? 'fx-btn-primary' : '')
    body.append(row(stateBadge(status), element('small', '', 'TAPD · ' + (item.status || '状态未知'))), element('h2', '', item.title || '未命名缺陷'),
      element('small', '', [item.assignee || '未指派', agent?.title, elapsed(agent), item.plan?.tags.join(' · ')].filter(Boolean).join('　/　')), tabs, content)
    const labels = ['摘要', '方案对比', '验证证据', '耗时与记录']
    labels.forEach((label, index) => {
      const pick = button(label, () => {
        if (tab === index) return
        tab = index
        render()
        const current = detail.querySelectorAll('.fx-repair-tabs button')[index]
        current?.focus({ preventScroll: true })
        current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      }, 'fx-btn-ghost')
      pick.setAttribute('aria-pressed', String(index === tab))
      tabs.append(pick)
    })
    if (tab === 0) {
      if (!item.preparation && !item.hold && !item.pending && !agent?.uncertain) {
        section(content, '修复说明', review?.summary || (review?.kind === 'candidate' ? review.memo : '') || item.deliveryMemo)
        section(content, '本轮反馈', review?.kind !== 'candidate' && review?.memo)
        section(content, item.testFailed ? '最近退回 · 测试打回' : '退回记录', item.rejection)
        section(content, '修复计划', item.plan?.memo)
        section(content, '验证范围', review?.evidence || item.verificationMemo || '尚无本轮验证结论，请核对会话与送验依据。')
      } else {
        if (item.pending || agent?.uncertain) section(content, '当前进度', item.pending ? '提测结果尚未确认，请回读工单后核实。' : '合并结果不明，请先核实工作区。')
        section(content, '工作区核验', report?.cleanup?.message)
        const states = { suspected: '连续三次相同失败，正在观察后续操作', repeated: '复核时发现新增的同一失败',
          unavailable: '无法读取运行事件，未根据失败记录自动中断' }
        section(content, '后台监控', states[report?.monitor])
      }
      if (item.preparation || item.hold) {
        section(content, '修复计划', item.plan?.memo)
        section(content, item.testFailed ? '最近退回 · 测试打回' : '退回记录', item.rejection)
      }
      if (item.handling) section(content, '最近异常处置', [item.handling.result, item.handling.memo,
        item.handling.reuse && '同类异常可参考'].filter(Boolean).join(' · '))
      if (item.hold) section(content, '已暂停自动重试', item.hold.reason)
      if (item.hold?.recovery && !agent?.open && !agent?.uncertain) content.append(begin('recoverCandidate', true, '找回候选'))
      if (item.hold?.proposed) section(content, '中断时的候选线索 · 请核实', item.hold.proposed.ref + '\n' + item.hold.proposed.commit)
      if (item.preparation) {
        const held = item.preparation
        if (agent?.repeated) section(content, '重复失败提醒', '当前宿主会话连续三次命令、退出码及错误输出相同。请核对是否仍有进展，再决定是否请求停止。')
        section(content, '执行批次', [held.batch.slice(0, 8), when(held.at), runStage(held)].join(' · '))
        section(content, '需要核实', held.reason)
        section(content, '工单材料', held.media)
        if (!held.executing && held.run && held.phase !== 'receipt') {
          section(content, '等待人工核实', '请先核对宿主终态和工作区。核实后可登记处置依据，系统不会自行重新派单。')
          for (const entry of item.advice || []) section(content, '同类处理参考 #' + entry.id, entry.memo)
        }
        const seconds = held.executing ? Math.floor((Date.now() - held.at) / 1000) : held.elapsedSeconds
        if (seconds >= 1200) section(content, '效率提醒', '已满 20 分钟，含排队和宿主审批等待。请核实是否有重复步骤。')
        section(content, '本次源码修改', held.reply?.memo)
        section(content, '验证范围', held.reply?.evidence)
        if (held.proposed) section(content, '待核实候选引用', held.proposed.ref + '\n' + held.proposed.commit)
        if (held.dispatch) section(content, '手动分发', '请核对关联会话。任务结束后解除预留，再登记结果。')
        if (held.phase === 'deviceWait') section(content, '等待设备', held.waitingFor + ' · 等待期间不占用修复并发名额')
        if (held.emulator) section(content, '设备与临时日志标识', held.emulator + ' · ' + held.marker)
        if (held.interruption === 'media' && !held.calls) section(content, '源码修复', '本次未启动源码会话。')
        else if (held.candidate) section(content, '工作区', '仅生成候选。中断后请核实会话、诊断代码和本地引用。')
        else if (held.run) section(content, '工作区', '合并审批由 Flowx 管理。停止或解除预留不会撤销已合并的提交。')
      }
      if (review?.ref) {
        const commit = element('code', '', review.commit.slice(0, 10))
        commit.title = review.ref + ' · ' + review.commit
        content.append(row(button('查看候选差异', () => popups.review(item, 'diff')), commit, element('small', '', '仅本地 · 认可后仍需集成')))
        if (!demo && review.kind === 'approve' && item.integration?.commit !== review.commit) {
          content.append(button('核对集成回执', () => popups.review(item, 'recoverIntegration'), 'fx-btn-ghost'))
        }
      }
      if (item.integration) {
        const entry = item.integration
        section(content, '最近创建的本地集成分支', entry.branch + '\n' + entry.branchCommit +
          '\n仅记录创建时的结果。撤销认可不会改动分支，送验时另查当前分支。')
      }
      if (candidate?.recovered) section(content, '已补记候选', '找回于 ' + when(candidate.recovered) + '，仍需核对差异和验收范围。')
      if (item.lesson) section(content, (item.lesson.tag || '待选择标签') + (activeLesson(item.lesson) ? ' · 已启用' :
        item.lesson.enabled ? ' · 已到期，待复核' : ' · 未启用'), item.lesson.text)
      if (item.lesson?.testFailed) section(content, '经验已暂停', '本单测试打回，请核实处理结论后再启用。')
      if (item.lessonFeedback?.issued) {
        const { issued, failed } = item.lessonFeedback
        section(content, '本版经验关联 ' + issued + ' 张已回传工单', failed.length ?
          '以下工单有测试打回记录，请核对原因，再决定是否修改或停用经验。' : '暂无关联的测试打回记录。')
        if (failed.length) content.append(row(...failed.map(id => button('查看 #' + id, () => go(5, id, true)))))
      }
      if (report?.lessonRefs?.length) {
        section(content, '最近派单提供的经验', '打开来源工单查看当前版本。')
        content.append(row(...report.lessonRefs.map(ref => button('来源 #' + ref.id, () => go(5, ref.id, true)))))
      }
      content.append(row(button('修复计划', () => open('plan')), begin('brief', false, '准备会话材料')))
    } else if (tab === 1) {
      if (candidate?.ref) {
        section(content, '独立候选引用', candidate.ref)
        content.append(button('查看候选差异', () => popups.review(item, 'diff')))
      }
      section(content, '最近登记的基线', candidate?.base || '未关联')
      section(content, '候选方案', [candidate?.commit, candidate?.memo].filter(Boolean).join('\n') || '暂无已登记候选，原始差异请在宿主会话核对。')
      section(content, '人工结果', result ? [result.outcome, result.commit, result.memo].filter(Boolean).join('\n') : '')
      section(content, '送验提交', item.commit)
      section(content, '宿主合并记录', agent?.merged)
      content.append(row(button(result?.outcome === '已解决' ? '对照补丁与 AI 复盘' : '对照两份补丁', () => popups.compare(item)),
        button('在会话核对', () => open('agent'))))
    } else if (tab === 2) {
      section(content, '本轮图像材料', report?.media)
      section(content, '工作区核验', report?.cleanup?.message)
      const evidence = candidate?.verification
      if (evidence) section(content, '模拟器验证 · Agent 报告', '修改前 ' + evidence.attempts + ' 次中复现 ' +
        evidence.reproduced + ' 次，清理后复测 ' + evidence.retests + ' 次未复现。已核对候选文件哈希。')
      section(content, '最近候选验证', candidate?.evidence || '没有记录')
      section(content, '送验依据', item.deliveryMemo || '尚未送验')
      section(content, '验收记录', item.verificationMemo || '尚未验收')
      section(content, '检查清单', item.plan?.steps.map(step => (step.done ? '✓ ' : '○ ') + step.text).join('\n'))
      section(content, '最近提测版本', item.release)
    } else {
      section(content, '近期任务', agent ? [agent.title, agent.created && when(agent.created), elapsed(agent)].filter(Boolean).join(' · ') : '未获取到近期任务')
      section(content, '效率反馈', item.approval?.slow ? '处理过程太慢' : '')
      section(content, '最近一次审阅', item.lastReview && decisions[item.lastReview.kind] + ' · ' + when(item.lastReview.at))
      if (item.priorAttempts) section(content, '已登记的托管轮次', item.priorAttempts.count + ' 轮，共 ' +
        item.priorAttempts.seconds + ' 秒（含等待，不含未登记或中断轮次）')
      if (report) {
        section(content, '最近批次', report.batch.slice(0, 8) + ' · ' + when(report.at))
        if (report.calls != null) section(content, '修复会话调用', report.calls + ' 次')
        if (report.timings) {
          const labels = { media: '材料下载与逐帧分析', source: '源码会话与核对', design: '设计导出与复核', resume: '结合设计续聊', deviceWait: '等候设备与重新核对', device: '设备会话与核对', candidate: '候选生成与发布' }
          section(content, '各阶段用时（含等待）', Object.entries(labels).flatMap(([key, label]) =>
            report.timings[key] == null ? [] : [label + '　' + (report.timings[key] / 1000).toFixed(1) + ' 秒']).join('\n'))
        }
        if (report.elapsedSeconds != null) section(content, report.executing ? '截至最近阶段记录（含宿主等待）' : '本单总用时（含宿主等待）', report.elapsedSeconds + ' 秒')
        if (!report.timings && report.deviceSeconds != null) section(content, '其中设备会话', report.deviceSeconds + ' 秒')
        if (!report.timings && report.designSeconds != null) section(content, '其中设计导出与复核', report.designSeconds + ' 秒')
        const phases = [['排队', report.queueSeconds], ['定位与修复', report.workSeconds], ['工具等待', report.waitSeconds]]
        if (!report.timings) for (const [phase, seconds] of phases) section(content, phase, seconds == null ? '未提供' : seconds + ' 秒')
        if (report.workSeconds >= 1200) section(content, '效率提醒', '主动处理已达 20 分钟，可核对是否有重复步骤。')
        else if (report.elapsedSeconds >= 1200) section(content, '效率提醒', '总用时已满 20 分钟，需结合宿主排队和审批等待判断。')
      }
      if (report?.visualCalls) section(content, '视频分析调用', report.visualCalls + ' 次（另计）')
      section(content, 'Token 用量', report?.tokens == null ? '未提供' : String(report.tokens))
      content.append(button('完整时间线', () => open('history')))
    }
    controls.append(button(demo ? '模拟记录' : 'Agent 会话', () => open('agent'), 'fx-btn-ghost'))
    if (item.preparation) {
      if (item.preparation.executing) controls.append(button('请求停止', () => popups.checkRun(item, 'stop')))
      else if (!agent?.open && !agent?.uncertain) {
        if (!demo && item.preparation.calls > 0 && item.preparation.cleanupAllowed && board.automation.cleanup && !item.preparation.cleanup?.verified &&
            !item.preparation.emulator && !item.preparation.proposed && item.preparation.phase !== 'receipt') {
          controls.append(button('重查工作区', () => popups.checkRun(item, 'cleanup')))
        }
        if (item.preparation.proposed && item.preparation.candidate) {
          controls.append(begin('recoverCandidate', true, '找回候选'))
        }
        if (!demo || !item.preparation.proposed) controls.append(begin('release'))
        if (item.preparation.phase === 'receipt') controls.append(button('核对本次提交', () => popups.checkRun(item, 'receipt'), 'fx-btn-primary'))
      }
    } else if (page === 5 && item.reviewCount) controls.append(begin('lesson', true))
    else if (agent?.open || agent?.uncertain) controls.append(element('small', '', '请在宿主管理运行和合并'))
    else if (item.pending || item.archived || item.missing || ['verified', 'submitted'].includes(item.stage)) {
      controls.append(button('查看交付详情', () => open(), 'fx-btn-primary'))
    } else if (review?.kind === 'takeover') controls.append(begin('brief', false, '准备项目会话'), begin('complete', true))
    else if (status === '已认可' || status === '人工完成') {
      if (status === '已认可') controls.append(begin('revoke'))
      controls.append(begin('takeover'))
      if (review.kind === 'complete' && review.outcome !== '已解决') controls.append(button('查看处理记录', () => open('history')))
      else controls.append(button(item.stage === 'verification' ? '前往验收' : '前往送验', () => open(), 'fx-btn-primary'))
    } else {
      if ((review || item.stage === 'attention') && board.automation.workflow && !board.automation.running && manualEligible(item, board.automation)) {
        controls.append(button('重新交给 AI', () => popups.control(board, 'start', item)))
      }
      if (item.stage === 'verification' || status === '待审阅') controls.append(begin('return'))
      controls.append(begin('takeover'))
      if (status === '待审阅') controls.append(begin('approve', true))
      else if (item.stage === 'verification') controls.append(button('核对送验', () => open(), 'fx-btn-primary'))
      else if (!demo) controls.append(begin('candidate', true))
    }
    detail.append(header, body, controls)
    body.scrollTop = scroll || 0
  }

  function draw(board) {
    if (project !== projects.value) {
      project = projects.value
      page = startPage
      if (home) home.root.scrollTop = 0
      tab = position = 0
      selected = undefined
      search.value = ''
      split.classList.remove('fx-repair-open')
    }
    projects.title = projects.selectedOptions[0]?.text || ''
    const owner = inspecting || page === 2 ? undefined : board.settings.assignee
    const items = board.items.filter(item => !owner || item.pending || (owner === '@unassigned' ? !ownersOf(item).length : ownersOf(item).includes(owner)))
    const config = board.automation
    scheduling.onclick = () => popups.scheduling(board)
    schedulingLabel.textContent = !config.workflow ? '尚未配置' : !config.assignee || config.assignee !== board.settings.assignee ? '请重新确认调度设置' : [
      config.enabled ? '允许自动接单' : '自动接单关闭', config.enabled && config.continuous && '连续接单',
      config.schedule && (config.scheduled ? '定时已开启' : '定时未开启'),
      config.nextRun && '下次（本机时间）' + when(config.nextRun), config.running && '批次运行中', '并发 ' + config.concurrency,
    ].filter(Boolean).join(' · ')
    const order = ['待核对提交', '待审阅', '待核实', '需接管', '等待确认', '待验收']
    const groups = [
      inspecting ? items.filter(item => item.id === inspecting) : items.filter(item => order.includes(reviewStatus(item))).sort((a,b) => order.indexOf(reviewStatus(a)) - order.indexOf(reviewStatus(b))),
      board.items,
      board.items.filter(item => item.preparation || item.agent?.open || item.agent?.uncertain),
      items.filter(item => ['需接管', '已接管'].includes(reviewStatus(item))),
      items.filter(item => item.pending || ['已认可', '人工完成', '待验收', '本地已验证', '已提测'].includes(reviewStatus(item))),
      items.filter(item => item.reviewCount || item.rejection || item.handling).sort((a,b) => (b.lastReview?.at || 0) - (a.lastReview?.at || 0)),
    ]
    buttons.forEach((control, index) => {
      control.setAttribute('aria-pressed', String(index === page))
      control.lastChild.textContent = groups[index]?.length || ''
    })
    catalog.hidden = demo || page !== 1
    options.hidden = page !== 6
    if (home) {
      overview.setAttribute('aria-pressed', String(page === homePage))
      home.root.hidden = page !== homePage
      if (!home.root.hidden) home.update(board, groups, projects.title)
    }
    top.hidden = split.hidden = page === homePage || !catalog.hidden || !options.hidden
    if (split.hidden) {
      if (page === 1) catalog.querySelector('.fx-repair-catalog-actions').append(queue, batches, sync)
      return
    }
    actions.replaceChildren()
    if (page === 4) actions.append(button(demo ? '模拟集成' : '批量集成', () => popups.integrate(shown.filter(item =>
      reviewStatus(item) === '已认可' && item.review?.ref && item.review.local === config.local &&
      item.review.commit !== item.integration?.commit && item.stage !== 'verification')), 'fx-btn-primary'), batches)
    if (page === 2) actions.append(button('运行前检查', () => popups.preflight(board)))
    if (page === 2 && !demo) {
      if (config.enabled && !config.running && (config.continuous || config.schedule)) {
        actions.append(button('立即接单', () => popups.control(board, 'intake')))
      }
      if (config.running || config.enabled) actions.append(button('暂停接单', () => popups.control(board, 'pause')))
      if (config.workflow && config.assignee && config.assignee === board.settings.assignee && !config.running) actions.append(button('手选执行', () => popups.control(board, 'start'), 'fx-btn-primary'))
      actions.append(button('调度设置', () => popups.scheduling(board), 'fx-btn-ghost'), queue)
    }
    if (page !== 4 && !demo) actions.append(sync)
    heading.textContent = inspecting ? '工单审阅' : pages[page]
    const query = search.value.toLowerCase().trim()
    shown = groups[page].filter(item => [item.id, item.title, item.commit, item.review?.commit, item.lesson?.text, reviewStatus(item)].join(' ').toLowerCase().includes(query))
    const summary = !shown.length ? '' : page === 0 ? groups[0].filter(item => reviewStatus(item) === '待审阅').length + ' 待审阅' :
      page === 5 ? groups[5].filter(item => activeLesson(item.lesson)).length + ' 条已启用经验' : 'J / K 切换工单'
    subtitle.textContent = [shown.length + ' 张', summary, owner === '@unassigned' ? '未指派' : owner, board.syncedAt ? '上次同步 ' + when(board.syncedAt) : '尚未同步'].filter(Boolean).join(' · ')
    reportLine.hidden = true
    if (page === 2) {
      const recent = config.last
      const outcomes = { check: '需核实', receipt: '返回修改', candidate: '待审阅', handoff: '转人工', skipped: '已跳过' }
      const counts = Object.entries(outcomes).flatMap(([key, label]) => {
        const count = recent?.rows.filter(entry => entry.state === key).length
        return count ? [label + ' ' + count] : []
      })
      reportLine.textContent = [schedulingLabel.textContent, recent && '最近 ' + when(recent.at),
        recent?.deadline && config.running && '接单至 ' + when(recent.deadline),
        recent?.paused && (recent.reason || '批次暂停'), recent && (recent.failed || (!recent.ended && !config.running)) && '上批中断，请核实',
        ...counts].filter(Boolean).join(' · ')
      reportLine.hidden = false
    }
    if ([0, 5].includes(page)) {
      const reports = items.flatMap(item => item.report ? [item.report] : [])
      const last = reports.reduce((latest, item) => !latest || item.at > latest.at ? item : latest, undefined)
      if (last) {
        const recent = reports.filter(item => item.batch === last.batch)
        const count = recent.filter(item => item.kind === 'candidate').length
        reportLine.textContent = ['最近批次 ' + last.batch.slice(0, 8), count + ' 候选', (recent.length - count) + ' 需人工',
          ...summarizeBatch(recent).map(text => text.replace(/(\d+) 秒/, (_, value) => duration(Number(value))))].join(' · ')
        reportLine.hidden = false
      }
    }
    const found = shown.findIndex(item => item.id === selected)
    position = found >= 0 ? found : Math.max(0, Math.min(position, shown.length - 1))
    selected = shown[position]?.id
    // 窄屏阅读时列表不参与布局，不能用隐藏元素的零值覆盖返回位置。
    if (list.getClientRects().length) listOffset = list.scrollTop
    const focused = list.contains(document.activeElement)
    const fragment = document.createDocumentFragment()
    shown.forEach((item, index) => {
      const entry = button('', () => choose(index))
      entry.className = 'fx-repair-entry'
      entry.setAttribute('aria-pressed', String(selected === item.id))
      entry.append(row(element('small', 'fx-repair-grow', '#' + item.id), stateBadge(reviewStatus(item))),
        element('strong', '', item.title || '未命名缺陷'),
        element('small', '', [item.agent?.repeated && '重复失败', page === 5 && item.lessonFeedback?.failed.length > 0 && '经验待复核',
          item.agent?.title || (item.report?.verification ? '设备复测' : item.report?.designSeconds != null || item.report?.timings?.design ? '设计对照' :
            item.report?.kind === 'candidate' ? '源码核对' : item.status), elapsed(item.agent),
          item.report?.elapsedSeconds != null ? duration(item.report.elapsedSeconds) :
          item.report?.workSeconds != null && '处理 ' + duration(item.report.workSeconds)].filter(Boolean).join(' · ')))
      fragment.append(entry)
    })
    // 空列表只显示一个入口，搜索无结果时保留当前页和项目。
    split.classList.toggle('fx-repair-blank', !shown.length)
    if (!shown.length) {
      const empty = element('div', 'fx-repair-empty')
      const [title, hint] = emptyStates[page]
      empty.append(icon(paths[page]), element('h2', '', query ? '没有匹配的工单' : title),
        element('p', '', query ? '试试其他关键词，或清除筛选查看当前列表。' : hint))
      if (query) empty.append(button('清除筛选', () => {
        search.value = ''
        search.dispatchEvent(new Event('input'))
        search.focus({ preventScroll: true })
      }))
      else if (page !== 1) empty.append(button('查看全部工单', () => { go(1); focusCatalog?.('all') }))
      fragment.append(empty)
    }
    list.replaceChildren(fragment)
    list.scrollTop = listOffset
    if (focused) list.children[position]?.focus({ preventScroll: true })
    if (found < 0 && selected && position > 0) list.children[position]?.scrollIntoView({ block: 'nearest' })
    read(shown[position], board)
  }
  return { draw, go, inspect(item) {
    inspecting = selected = item.id
    page = tab = position = 0
    search.value = ''
    split.classList.add('fx-repair-open')
    render()
  }, reset(showHelp = false) {
    inspecting = undefined
    heading.textContent = reportLine.textContent = subtitle.textContent = search.value = ''
    shown = []
    list.replaceChildren()
    detail.replaceChildren()
    project = undefined
    if (home) {
      home.root.hidden = !showHelp
      if (showHelp) home.disconnected()
    }
    catalog.hidden = top.hidden = split.hidden = options.hidden = true
    for (const pick of buttons) pick.lastChild.textContent = ''
  }, lock(value, loading) {
    if (home) home.root.inert = loading
    menu.inert = top.inert = split.inert = options.inert = value
  } }
}
