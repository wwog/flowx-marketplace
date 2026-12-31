import { demoSession } from './demo.js'
import { reviewDesk } from './desk.js'
import { dialogs } from './dialogs.js'
import { reviewHistory, handlingFields } from './review.js'
import { element, row, button, choice, field, reference, ticket } from './ui.js'
import { issueMaterials } from './materials.js'
import { styles } from './style.js'
import { deskStyles } from './deskStyle.js'

// 只提供内存请求和无任务的观察器。调度、分发、清理等直连宿主的操作不暴露给演示页面。
export function demoPage(exit) {
  const node = element('section', 'fx-repair-page fx-repair-demo')
  const lifetime = new AbortController()
  const modal = element('dialog', 'fx-repair-modal')
  const feedback = element('div')
  feedback.setAttribute('role', 'status')
  const projects = choice('演示项目', [['demo','示例项目']], 'demo')
  projects.disabled = true
  let session = demoSession()
  const request = async (action, data) => session.request(action, data)
  const agent = { refresh() {}, get() {} }
  const forms = dialogs(modal, request, (message, focus) => {
    if (focus) desk.go(focus.page, focus.id)
    render('演示 · ' + message)
  }, () => {}, () => 'demo', agent, lifetime.signal, true)
  const step = button('推进设备队列', () => {
    session.request('advance')
    desk.go(2)
    render('复测完成的工单已进入「待我处理」。')
  })
  function reset() {
    if (!window.confirm('清空本次演示操作，恢复最初的 8 张样例？')) return
    session = demoSession()
    desk.reset()
    desk.go(0)
    render('样例已重置。')
  }
  const guide = button('体验路线', () => {
    const view = forms.panel('选择一个演示场景')
    for (const { page, id, label, done, tip } of session.route()) {
      const jump = button(label, () => {
        modal.close()
        // 状态切换后原工单可能已离开目标页，从全部工单仍可查看。
        desk.go(page, id, true)
      })
      view.body.append(row(element('small', done ? 'fx-repair-ok' : '', done ? '已体验' : '待体验'), jump, element('span', 'fx-repair-grow', tip)))
    }
  })
  const banner = row(element('strong', '', '演示模式'), element('small', 'fx-repair-grow', '仅当前窗口 · 所有操作均为模拟，退出即清空'),
    guide, step, button('重置样例', reset), button('退出演示', exit, 'fx-btn-ghost'))
  guide.classList.add('fx-btn-primary')
  banner.classList.add('fx-repair-demo-bar')
  node.append(element('style', '', styles + deskStyles), banner, modal)
  function render(message) {
    if (typeof message === 'string') feedback.textContent = message
    const route = session.route()
    guide.textContent = '体验路线 ' + route.filter(entry => entry.done).length + '/' + route.length
    step.disabled = !session.board.items.some(item => item.preparation?.phase === 'device')
    desk.draw(session.board)
  }
  function action(item, name, label, tip, message) {
    const view = forms.panel(label)
    view.body.append(element('strong', '', ticket(item)), element('p', '', tip))
    const handling = name === 'recoverCandidate' ? handlingFields(view, item, item.preparation) : () => ({})
    view.action(label, () => view.saved(name, { card: reference(item), ...handling() }, message))
  }
  function detail(item, initial) {
    const view = forms.panel(ticket(item))
    const materials = issueMaterials(item.description)
    if (materials.notice) view.body.append(element('p', '', materials.text), element('small', 'fx-repair-message', materials.notice))
    view.body.append(element('p', '', item.report?.memo || item.preparation?.reason || '请在运行队列查看模拟任务。'))
    if (initial === 'agent') view.body.append(element('small', '', '这里展示模拟执行记录，不启动真实会话。'))
    if (item.preparation?.phase === 'device' && !session.board.automation.last?.paused) {
      view.action('模拟回执超时', () => view.saved('waitReceipt', {}, '已暂停模拟接单，可继续推进已领取的任务。'))
    }
    if (initial === 'plan') view.body.append(element('p', '', '计划标签 · ' + item.plan.tags.join('、')))
    if (item.integration) view.body.append(element('code', '', item.integration.branch))
    if (item.review?.kind === 'approve' && item.integration?.commit !== item.review.commit) view.body.append(element('p', '', '请先进入交付管理模拟集成。'))
    if (((item.review?.kind === 'approve' && item.integration?.commit === item.review.commit) ||
        (item.review?.kind === 'complete' && item.review.outcome === '已解决')) && item.stage !== 'verified') {
      view.action(item.stage === 'verification' ? '模拟验收通过' : '模拟送验',
        () => view.saved('deliver', { card: reference(item) }, '已更新模拟交付状态'))
    }
    if (['verification','verified'].includes(item.stage)) {
      const reason = element('textarea')
      reason.maxLength = 2000
      view.body.append(field('测试打回原因（模拟打回时必填）', reason))
      view.action('模拟测试打回', () => view.saved('reject', { card: reference(item), memo: reason.value }, '已记录测试反馈，工单可手动重修。'), 'fx-btn-ghost')
    }
    if (item.rejection) view.body.append(element('p', 'fx-repair-message', '上次测试打回 · ' + item.rejection))
    if (item.handling?.reuse) view.action('停止引用这条处置建议', () =>
      view.saved('disableHandling', { card: reference(item) }, '已停止引用模拟处置建议'))
    reviewHistory(view.body, item)
  }
  const popups = {
    detail, preflight: forms.preflight, compare: forms.compare, integrate: forms.integrate,
    review(item, kind) {
      if (kind === 'recoverCandidate') return action(item, kind, '模拟找回候选', '示例引用和父提交一致，补记后仍需审阅。', '候选已找回')
      if (['approve','revoke','return','takeover','complete','lesson','diff','brief'].includes(kind)) return forms.review(item, kind)
    },
    scheduling() {
      forms.panel('模拟调度').body.append(element('p', '', '普通任务并发 2，模拟设备 1 台。点击「推进设备队列」手动完成一轮，不会后台执行。'))
    },
    control(board, op, item) {
      if (item && op === 'start') action(item, 'retry', '模拟重修', '按预设结果重放，保留你的反馈，不实际修改代码。', '已完成模拟重修')
    },
    checkRun(item) { action(item, 'stop', '模拟停止', '停止这一张工单并移交人工核实，其他工单继续。', '已模拟停止') },
  }
  const desk = reviewDesk({ node, projects, feedback, modal, render, signal: lifetime.signal, popups, demo: true,
    side: element('div'), catalog: element('div'), active: element('small', '', '离线样例'), stamp: element('small', '', '模拟设备 A'),
    refresh: button('体验路线', () => guide.click()), batches: button('查看全部', () => desk.go(1)) })
  render('')
  return { node, dispose() { lifetime.abort(); forms.dispose(); modal.close() } }
}
