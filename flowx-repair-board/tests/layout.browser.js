// 在隔离的浏览器页面调用，传入已加载宿主样式的 Apps 容器。所有请求仅使用内存样例。
import { apply } from '../client.js'
import { demoSession } from '../client.modules/demo.js'

export async function checkLayout(container, capture = async () => {}) {
  const data = demoSession().board
  const items = data.items
  const original = window.fetch
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  const find = selector => container.querySelector(selector)
  function check(value, description) {
    if (!value) throw new Error(description)
  }
  // 宿主会在同一文档中加载资源浏览器。模拟其全局样式，覆盖加载次序变化。
  const foreignStyles = document.createElement('style')
  foreignStyles.textContent = `
    .rb-menu { position:absolute; top:44px; right:76px; width:184px }
    .rb-row { height:30px; padding:0 9px !important; width:100% }
    .rb-split { display:flex; flex-direction:row }
    .rb-empty { display:flex; align-items:center; justify-content:center }
  `
  function checkNavigation() {
    const bar = find('.fx-repair-bar').getBoundingClientRect()
    const menu = find('.fx-repair-menu')
    const bounds = menu.getBoundingClientRect()
    check(bounds.top >= bar.bottom - 1 && bounds.width >= bar.width - 1, '导航覆盖项目栏或宽度受限')
    for (const tab of menu.children) {
      const rect = tab.getBoundingClientRect()
      check(rect.width > 0 && rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1, '导航项超出可见区域')
    }
    const demo = find('.fx-repair-demo-action')
    if (demo) check(demo.getBoundingClientRect().bottom <= bounds.top + 1, '演示入口被挡住')
  }
  function checkEmpty() {
    const bounds = find('.fx-repair-split').getBoundingClientRect()
    const empty = find('.fx-repair-entries .fx-repair-empty').getBoundingClientRect()
    check(Math.abs(empty.left + empty.right - bounds.left - bounds.right) < 3, '空状态没有水平居中')
    if (bounds.height > empty.height + 20) {
      check(Math.abs(empty.top + empty.bottom - bounds.top - bounds.bottom) < 3, '空状态没有垂直居中')
    }
  }
  // 用控件实际边界核对两列及单列布局，避免只检查行容器而遗漏溢出的输入框。
  function checkSchedule() {
    const scope = find('.fx-repair-scope')
    const fields = [...scope.parentElement.querySelectorAll('label')]
    check(fields.length === 4, '缺少调度范围字段')
    for (const field of fields) {
      const input = field.querySelector('input,select').getBoundingClientRect()
      const row = field.parentElement.getBoundingClientRect()
      check(input.height > 0 && input.top >= row.top && input.bottom <= row.bottom + 1, '调度字段超出所在行')
    }
    const bounds = fields.map(field => field.getBoundingClientRect())
    check(Math.max(bounds[0].bottom, bounds[1].bottom) < Math.min(bounds[2].top, bounds[3].top), '调度范围与数量重叠')
    check(Math.max(bounds[2].bottom, bounds[3].bottom) < scope.getBoundingClientRect().top, '匹配预览遮挡数量字段')
    const modal = find('dialog[open]')
    check(modal.scrollWidth <= modal.clientWidth + 1, '调度弹窗出现横向溢出')
  }
  let view, pending, saved
  const projects = [
    { id: 'host', name: '宿主', self: true },
    { id: 'demo', name: '示例仓库', bindings: { tapd: { site: '', key: 'demo' } } },
    { id: 'other', name: '移动端仓库', bindings: { tapd: { site: '', key: 'old', name: '旧示例项目' } } },
    { id: 'new', name: '示例工具', bindings: {} },
  ]
  const writes = []
  let failBinding = false
  data.settings.target = '已提测'
  Object.assign(data.automation, { revision: 1, limit: 3, stopMinutes: 0 })
  window.fetch = async (url, options) => {
    if (url === '/api/repair-board/automation' && JSON.parse(options.body).operation === 'workflows') {
      return Response.json({ items: [{ id: 'sample', title: '示例工作流', scheduled: false },
        { id: 'timer', title: '定时示例', scheduled: true }] })
    }
    if (url === '/api/repair-board/preflight') return Response.json({ checks: [
      { name: '调度范围', state: 'block', detail: '请先设置默认处理人、项目和调度范围' },
      { name: 'Figma', state: 'info', detail: '未启用设计导出' },
      { name: '未结预留', state: 'pass', detail: '未发现需要核对的预留' },
      { name: '设备验证', state: 'info', detail: '未授权设备验证' },
      { name: '自动接单', state: 'info', detail: '当前关闭，预检不会开启' },
      { name: '等待回执', state: 'info', detail: '未设置等待保护' },
      { name: '附件登录', state: 'warn', detail: '当前使用扫码登录' },
    ] })
    if (url === '/api/agent') return Response.json({ projects })
    if (url.startsWith('/api/agent/projects/')) {
      const item = projects.find(value => url === '/api/agent/projects/' + value.id + '/binding')
      const binding = JSON.parse(options.body)
      check(item && options.method === 'POST' && options.headers['x-flowx-agent'] === '1' &&
        binding.app === 'tapd' && binding.site === '' && binding.key === 'demo', '绑定请求错误')
      writes.push(item.id)
      if (failBinding) return Response.json({}, { status: 409 })
      item.bindings.tapd = { key: 'demo', site: '', name: '示例项目' }
      return Response.json(item)
    }
    if (url === '/api/apps/tapd/options') return Response.json({ items: [{ value: '示例成员' }] })
    if (url === '/api/repair-board/targets') {
      const { issue } = JSON.parse(options.body)
      if (issue === '101') return new Promise(resolve => { pending = resolve })
      return Response.json({ status: '处理中', choices: [{ id: 'ready', to: '待测试' }] })
    }
    if (url === '/api/repair-board/settings') {
      saved = JSON.parse(options.body)
      data.automation.local = saved.local
      data.settings.assignee = saved.assignee
      return Response.json({ saved: true })
    }
    if (url === '/api/repair-board/projects') return Response.json({ items: [{ name: '示例项目', key: 'demo' }], writable: true })
    if (url === '/api/repair-board/board') return Response.json({ ...data, warnings: [] })
    throw new Error('演示页面禁止访问外部接口')
  }
  try {
    data.items = []
    await apply({
      storage: { get: async () => undefined }, effect: start => start(), get: () => undefined,
      provide(_, render) { view = render() },
    })
    container.append(view.node)
    await waitFor('.fx-repair-home:not([hidden])')
    checkNavigation()
    container.append(foreignStyles)
    for (let i = 0; i < 3; i++) {
      await frame()
      checkNavigation()
    }
    check(!find('[class^="rb-"],[class*=" rb-"]'), '看板仍在使用资源浏览器的类名')
    check(find('.fx-repair-nav').getAttribute('aria-pressed') === 'true', '默认入口应为工作台')
    check(find('.fx-repair-next button').textContent === '设置项目', '应先配置处理人')
    await capture('home')
    find('.fx-repair-nav[aria-label="待我处理"]').click()
    const root = container.closest('.fx-apps')
    check(find('.fx-repair-page').clientWidth >= root.clientWidth - 1, '看板未铺满 Apps')
    check(find('.fx-repair-page').clientHeight >= root.clientHeight - 1, '看板高度受限')
    check(container.querySelectorAll('.fx-repair-empty').length === 1, '空状态重复或缺失')
    checkEmpty()
    check(find('.fx-repair-empty h2').textContent === '暂无待处理工单', '待办空状态文案错误')
    await capture('empty')
    data.items = items
    find('.fx-repair-rail-end button').click()
    await waitFor('.fx-repair-home:not([hidden])')
    check(find('.fx-repair-number strong').textContent === '8', '工单总数错误')
    await capture('todo')
    find('.fx-repair-next button').click()
    if (find('.fx-repair-back')?.clientWidth) find('.fx-repair-back').click()
    check(find('.fx-repair-entry'), '样例列表未显示')
    await capture('desk')
    const search = find('.fx-repair-toolbar input')
    search.value = 'no-result'
    search.dispatchEvent(new Event('input'))
    checkEmpty()
    find('.fx-repair-empty button').click()
    check(!search.value && find('.fx-repair-entry'), '清除筛选后未恢复列表')
    const list = find('.fx-repair-entries')
    list.scrollTop = 62
    const before = list.scrollTop
    find('.fx-repair-entry:nth-child(2)').click()
    await frame()
    check(find('.fx-repair-reading').clientWidth > 0, '详情不可见')
    if (find('.fx-repair-back').clientWidth) find('.fx-repair-back').click()
    find('.fx-repair-nav[aria-label="待我处理"]').click()
    for (let i = 0; i < 3; i++) {
      await frame()
      check(Math.abs(list.scrollTop - before) < 2, '返回时列表跳动')
    }
    for (const nav of container.querySelectorAll('.fx-repair-nav')) {
      nav.click()
      await frame()
      check(find('.fx-repair-main').scrollWidth <= find('.fx-repair-main').clientWidth, '内容超宽')
      if (nav.textContent.includes('全部工单')) {
        await capture('catalog')
        find('.fx-repair-switch button').click()
        await frame()
        check(find('.fx-repair-column'), '看板列未显示')
        await capture('board')
        find('.fx-repair-switch button:last-child').click()
        check(find('.fx-repair-list .fx-repair-card'), '未切回工单列表')
      }
    }
    find('.fx-repair-options .fx-repair-side button').click()
    for (let i = 0; i < 60 && !find('.fx-repair-settings option[value="demo"]'); i++) await frame()
    const local = find('.fx-repair-settings select')
    check(local.options.length === 5 && local.options[1].disabled && !find('.fx-repair-settings option[value="host"]'), '项目列表错误')
    const selectRepo = id => {
      local.value = id
      local.dispatchEvent(new Event('change'))
    }
    selectRepo('other')
    check(find('.fx-repair-binding > button').textContent === '更换绑定' && !writes.length, '切换选项不应写入')
    find('.fx-repair-binding > button').click()
    check(find('.fx-repair-binding .fx-repair-message').textContent.includes('旧示例项目'), '缺少原绑定')
    await capture('replace')
    clickText('.fx-repair-binding button', '取消')
    check(!writes.length && find('.fx-repair-binding .fx-repair-row').hidden, '取消不应改绑')
    find('.fx-repair-binding-help summary').click()
    check(container.querySelectorAll('.fx-repair-binding-help li').length === 6, '缺少 Agent 绑定流程')
    await capture('help')
    find('.fx-repair-binding-help summary').click()
    find('.fx-repair-binding > button').click()
    projects[2].bindings.tapd.key = 'changed'
    clickText('.fx-repair-binding button', '确认更换绑定')
    await waitFor('.fx-repair-binding > button:not([hidden]):enabled')
    check(!writes.length, '覆盖了其他窗口的绑定')
    find('.fx-repair-binding > button').click()
    clickText('.fx-repair-binding button', '确认更换绑定')
    await waitFor('.fx-repair-binding > button[hidden]:enabled')
    check(writes.join() === 'other' && local.value === 'other', '更换绑定未回显')
    selectRepo('new')
    failBinding = true
    clickText('.fx-repair-binding > button', '立即绑定')
    await waitFor('.fx-repair-binding > button:enabled')
    check(!find('.fx-repair-binding > button').hidden && !projects[3].bindings.tapd, '失败后误报成功')
    failBinding = false
    clickText('.fx-repair-binding > button', '立即绑定')
    await waitFor('.fx-repair-binding > button[hidden]:enabled')
    check(writes.join() === 'other,new,new' && !saved, '绑定不应自动保存看板设置')
    local.value = 'demo'
    local.dispatchEvent(new Event('change'))
    const owner = find('.fx-repair-settings select[aria-label="默认处理人"]')
    owner.value = '示例成员'
    owner.dispatchEvent(new Event('change'))
    check(!find('.fx-repair-advanced').open && !find('.fx-repair-reserve input').disabled, '默认设置异常')
    await capture('settings')
    find('.fx-repair-advanced summary').click()
    const query = find('.fx-repair-picker input')
    for (const value of ['101', '附件按钮']) {
      find('.fx-repair-picker summary').click()
      await frame()
      await frame()
      query.value = value
      query.dispatchEvent(new Event('input'))
      check(find('.fx-repair-results').children.length === 1, '参考缺陷搜索失败')
      if (value === '附件按钮') await capture('picker')
      find('.fx-repair-result').click()
    }
    await frame()
    pending(Response.json({ status: '已关闭', choices: [] }))
    await frame()
    const target = find('.fx-repair-advanced select')
    target.value = 'ready'
    check(target.value === 'ready', '旧查询覆盖了新选项')
    find('dialog footer button').click()
    for (let i = 0; i < 60 && find('dialog[open]'); i++) await frame()
    check(saved.local === 'demo' && saved.assignee === '示例成员' && saved.issue === '102' &&
      saved.destination === 'ready', '保存字段不符')
    for (let i = 0; i < 60 && find('.fx-repair-alert').textContent !== '项目设置已保存'; i++) await frame()
    // 全部仓库都不匹配时，调度入口仍应允许直接绑定。
    for (const item of projects) if (!item.self) item.bindings.tapd = { site: '', key: 'elsewhere' }
    find('.fx-repair-options > .fx-repair-row button').click()
    await waitFor('.fx-repair-schedule .fx-repair-binding select:enabled')
    for (let i = 0; i < 60 && !find('dialog select[aria-label="代码项目"]'); i++) await frame()
    check(find('dialog select[aria-label="代码项目"]')?.value === 'demo', '调度设置没有回显代码项目')
    clickText('.fx-repair-schedule .fx-repair-binding > button', '更换绑定')
    clickText('.fx-repair-schedule .fx-repair-binding button', '确认更换绑定')
    await waitFor('.fx-repair-schedule .fx-repair-binding > button[hidden]:enabled')
    check(writes.at(-1) === 'demo' && projects[1].bindings.tapd.key === 'demo', '调度设置改绑失败')
    find('dialog').close()
    function clickText(selector, label) {
      const control = [...container.querySelectorAll(selector)].find(item => item.textContent === label)
      check(control, '找不到按钮 ' + label)
      control.click()
    }
    async function waitFor(selector) {
      for (let i = 0; i < 60 && !find(selector); i++) await frame()
      check(find(selector), '没有显示 ' + selector)
      await frame()
    }
    const openChecks = async () => {
      find('.fx-repair-nav[aria-label="运行队列"]').click()
      clickText('.fx-repair-toolbar button', '运行前检查')
      await waitFor('.fx-repair-preflight .fx-repair-jump')
    }
    data.settings.assignee = ''
    saved = undefined
    find('.fx-repair-rail-end button').click()
    await waitFor('.fx-repair-home:not([hidden])')
    await openChecks()
    await capture('preflight')
    clickText('.fx-repair-jump button', '设置设计导出')
    await waitFor('.fx-repair-settings select:enabled option[value="demo"]:enabled')
    await waitFor('.fx-repair-settings option[value="示例成员"]')
    check(!saved, '跳转时不应自动保存')
    find('.fx-repair-settings select').value = 'demo'
    find('.fx-repair-settings select[aria-label="默认处理人"]').value = '示例成员'
    clickText('dialog footer button', '保存并继续')
    await waitFor('.fx-repair-schedule .fx-repair-guide')
    check(find('.fx-repair-guide strong').textContent === '设置设计导出', '未继续到原设置项')
    check(!find('.fx-repair-guide + label input').checked, '跳转时不应自动授权')
    await capture('design')
    find('dialog').close()
    await frame()
    await openChecks()
    clickText('.fx-repair-jump button', '项目设置')
    await waitFor('.fx-repair-settings')
    clickText('dialog button', '返回检查')
    for (const title of ['设置调度范围', '设置设计导出', '设置设备验证', '设置自动接单', '设置等待时长']) {
      const modal = find('dialog')
      modal.scrollTop = 80
      const offset = modal.scrollTop
      clickText('.fx-repair-jump button', title)
      await waitFor('.fx-repair-schedule .fx-repair-guide')
      const tip = find('.fx-repair-guide')
      const input = find('.fx-repair-guide + label :is(input,select)')
      check(tip.firstChild.textContent === title && document.activeElement === input, '定位错误 ' + title)
      check(input.getBoundingClientRect().bottom <= modal.getBoundingClientRect().bottom, '目标不可见 ' + title)
      if (title === '设置设备验证') await capture('device')
      clickText('dialog button', '返回检查')
      await frame()
      check(find('.fx-repair-preflight') && Math.abs(modal.scrollTop - offset) < 2, '返回位置错误')
    }
    find('dialog').close()
    await frame()
    // 首页只导航，所有真实写请求在此隔离页面中都会被拒绝。
    async function reloadHome() {
      find('.fx-repair-rail-end button').click()
      await waitFor('.fx-repair-home:not([hidden])')
    }
    data.settings.assignee = '演示组'
    Object.assign(data.automation, { limit: 3, titleContains: '示例', running: false })
    data.items = Array.from({ length: 454 }, (_, index) => ({
      id: String(9000 + index), stage: 'pending', title: '示例缺陷 ' + index,
      assignee: '演示组', status: '待处理', revision: 0,
    }))
    await reloadHome()
    check(find('.fx-repair-next button').textContent === '选择工单', '首页未引导开始修复')
    await capture('ready')
    find('.fx-repair-nav:last-child').click()
    find('.fx-repair-options > .fx-repair-row button').click()
    await waitFor('.fx-repair-schedule .fx-repair-binding select:enabled')
    await waitFor('.fx-repair-tuning option[value="timer"]')
    checkSchedule()
    // 展开长表单后，在中段和底部逐帧检查保存入口和最后一项授权。
    const scheduleModal = find('dialog[open]')
    const tuning = find('.fx-repair-tuning')
    tuning.open = true
    const bottom = scheduleModal.scrollHeight - scheduleModal.clientHeight
    for (const offset of [bottom / 2, bottom]) {
      scheduleModal.scrollTop = offset
      for (let i = 0; i < 3; i++) {
        await frame()
        check(Math.abs(scheduleModal.scrollTop - offset) < 2, '调度表单滚动位置跳动')
        const footer = find('dialog footer').getBoundingClientRect()
        if (window.matchMedia('(min-height:560px)').matches) {
          check(footer.bottom <= scheduleModal.getBoundingClientRect().bottom + 1, '保存栏超出弹窗')
        }
        if (offset === bottom) {
          check(find('.fx-repair-permission').getBoundingClientRect().bottom <= footer.top + 1, '保存栏遮挡授权')
        }
      }
    }
    tuning.open = false
    scheduleModal.scrollTop = 0
    const keyword = find('.fx-repair-schedule input[placeholder="留空不限标题"]')
    const flow = find('.fx-repair-tuning select')
    check(flow.value === 'sample' && !find('.fx-repair-tuning').open, '工作流未回显或高级设置未折叠')
    for (const [value, count] of [['不存在', 0], ['   ', 454], ['', 454]]) {
      keyword.value = value
      keyword.dispatchEvent(new Event('input'))
      check(find('.fx-repair-scope').textContent.includes('可手选 ' + count + ' 张'), '范围预览不符')
      checkSchedule()
    }
    await capture('schedule')
    clickText('dialog button', '保存调度设置')
    check(find('.fx-repair-schedule .fx-repair-error')?.textContent.includes('Codex'), '未定位到授权项')
    find('dialog').close()
    find('.fx-repair-nav').click()
    await frame()
    for (const label of ['选择一张', '批量选择']) {
      clickText('.fx-repair-home-row button', label)
      await waitFor('.fx-repair-dispatch')
      const filter = find('dialog input[type=search]')
      const first = find('.fx-repair-dispatch input')
      first.click()
      check(find('.fx-repair-dispatch label:nth-child(2) input').disabled === (label === '选择一张'), '单张与批量限制错误')
      filter.value = '9453'
      filter.dispatchEvent(new Event('input'))
      check(container.querySelectorAll('.fx-repair-dispatch label:not([hidden])').length === 2, '搜索应保留勾选项和匹配项')
      check(find('dialog footer .fx-btn-primary').disabled, '未授权时不可启动')
      find('dialog').close()
      await frame()
    }
    clickText('.fx-repair-home-row button', '配置自动化')
    await waitFor('.fx-repair-schedule .fx-repair-guide')
    check(find('.fx-repair-guide strong').textContent === '自动接单', '自动修复没有定位到权限')
    find('dialog').close()
    await frame()
    data.automation.running = true
    await reloadHome()
    check(find('.fx-repair-next button').textContent === '查看队列', '运行时应引导查看队列')
    check(!find('.fx-repair-home-grid section:last-child .fx-repair-home-row:not(:last-of-type) button:not([hidden])'), '运行中不应显示手选入口')
    data.automation.running = false
    data.items[0].stage = 'verified'
    await reloadHome()
    find('.fx-repair-next button').click()
    check(find('.fx-repair-list .fx-repair-card') && container.querySelectorAll('.fx-repair-list .fx-repair-card').length === 1, '待提测入口未筛选')
    data.items = []
    data.syncedAt = 0
    await reloadHome()
    check(find('.fx-repair-next button').textContent === '同步 TAPD', '首次应提示同步')
    find('.fx-repair-nav:last-child').click()
    find('.fx-repair-rail-end button:last-child').click()
    await frame()
    checkNavigation()
    find('.fx-repair-demo-bar .fx-btn-primary').click()
    check(find('dialog[open]'), '演示弹窗未打开')
    await capture('dialog')
  } finally {
    foreignStyles.remove()
    view?.dispose()
    view?.node.remove()
    window.fetch = original
  }
}
