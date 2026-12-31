import { element, row, button, field, choice, checkbox, reference, ticket } from './ui.js'
import { linkFor } from './activity.js'

export function runStage(prepared) {
  if (prepared.dispatch) return '待核实'
  if (!prepared.run) return '已预留'
  if (prepared.phase === 'receipt') return '待核对提交'
  if (!prepared.executing || prepared.phase === 'check') return '待核实'
  return { media: '读取工单材料', source: '源码处理', deviceWait: '等待模拟器', device: '模拟器复现与复测', candidate: '生成候选提交', design: '获取设计', resume: '结合设计修复' }[prepared.phase] || '执行中'
}

async function hostData(signal, issue) {
  const options = { signal, cache: 'no-store', headers: { 'x-flowx-agent': '1', 'content-type': 'application/json' } }
  if (issue) Object.assign(options, { method: 'POST', body: JSON.stringify(issue) })
  const response = await fetch('/api/agent' + (issue ? '/tasks/issue' : ''), options)
  if (!response.ok) throw new Error('无法读取 Agent，请检查宿主连接')
  return response.json()
}

// 中断可能发生在宿主返回轮次编号之前。按任务键和运行编号核对所有轮次，缺失的回执不能证明已清理。
export function cleanupReport(tasks, prepared, project, id) {
  const matches = tasks.filter(task => task.issue?.app === 'tapd' && task.issue.site === '' &&
    task.issue.project === project && task.issue.id === id && task.issue.kind === 'bug' &&
    task.project === prepared.local && task.runId === prepared.run && task.taskKey === prepared.taskKey)
  if (unresolvedTasks(tasks)) {
    return { busy: true, message: '宿主仍有在途任务或待核实的合并，请先核对宿主记录。' }
  }
  if (matches.some(task => task.workspace?.merged || task.workspace?.candidate || task.workspace?.proposed)) {
    return { message: '宿主已登记候选或合并线索。请核对关联提交及目标分支，解除预留不会撤销提交。' }
  }
  if (prepared.calls > 0 && matches.length === prepared.calls && new Set(matches.map(task => task.turn)).size === prepared.calls &&
      (!prepared.turn || matches.some(task => task.turn === prepared.turn)) &&
      matches.every(task => task.turn && task.worktree && task.workspace?.cleaned === true)) {
    return { message: '宿主报告本次 ' + matches.length + ' 个工作区已清理。仍需核对本地候选引用及设备状态。' }
  }
  return { message: '缺少完整的工作区清理回执，请在宿主逐轮核实。' }
}

// 无法识别宿主返回的状态时先核实，避免把未知状态当作已结束。
function unresolvedTasks(tasks) {
  return !Array.isArray(tasks) || tasks.some(task => task?.workspace?.applying || task?.waiting ||
    !['completed', 'failed', 'cancelled', 'interrupted'].includes(task?.status))
}

export async function checkCleanup(item, project, signal) {
  try {
    const tasks = await hostData(signal, linkFor(project, item.id))
    if (item.preparation.dispatch) {
      const busy = unresolvedTasks(tasks)
      return { busy, message: busy ? '关联任务尚未结束，无法解除分发预留。' : '请核对手动分发的会话和工作区。解除后待处理单将保留在修复中，放回待处理后才可自动接单。' }
    }
    return cleanupReport(tasks, item.preparation, project, item.id)
  } catch {
    signal.throwIfAborted()
    if (item.preparation.dispatch) return { busy: true, message: '无法读取关联会话，请恢复宿主连接后再核对。' }
    return { message: '宿主回执读取失败。请先在 Agent 核对各轮工作区、提交和执行状态。' }
  }
}

// 选择宿主已绑定项目。自动和单次权限分开，用户每次保存都需重新确认正文和合并范围。
// 项目接管与自动调度使用同一绑定范围。只向选择框提供名称和标识。
export async function boundProjects(project, signal) {
  const data = await hostData(signal)
  return data.projects.filter(item => item.bindings?.tapd?.site === '' && item.bindings.tapd.key === project)
    .map(({ id, name }) => ({ id, name }))
}

// 两个设置入口共用 Agent 的验证接口。下拉选择只是草稿，绑定需要单独确认并立即生效。
export function projectChoice(view, board, project, signal) {
  const config = board.automation
  const current = config.local || ''
  const target = board.projectLabel || project
  const root = element('div', 'fx-repair-binding')
  const select = choice('代码项目', [[current, '正在读取本地项目…']], current)
  select.disabled = true
  const status = element('small')
  status.setAttribute('role', 'status')
  const change = button('')
  const confirm = button('确认更换绑定', () => bind(), 'fx-btn-primary')
  const cancel = button('取消', () => render())
  const warning = element('div', 'fx-repair-message')
  const approval = row(confirm, cancel)
  const help = element('details', 'fx-repair-binding-help')
  const steps = element('ol')
  for (const text of [
    '点击 Flowx 左上角的「Agent」。',
    '找到本地代码项目，点击项目旁的「···」。没有项目时，请先添加代码仓库。',
    '打开「项目设置」。',
    '在 TAPD 下拉框选择当前看板项目「' + target + '」。',
    '点击「验证并绑定」，等待验证成功。',
    '回到修复看板，点击「重新连接」，再到项目设置选择代码项目并保存。',
  ]) steps.append(element('li', '', text))
  help.append(element('summary', '', '如何在 Agent 中手动绑定？'), steps)
  root.append(field('代码项目', select), element('small', '', '当前 TAPD 项目 · ' + target),
    status, change, warning, approval, help)
  change.hidden = warning.hidden = approval.hidden = true
  let projects = []
  const selected = () => projects.find(item => item.id === select.value)
  const matches = binding => binding?.site === '' && binding.key === project
  const describe = binding => binding ? [binding.name, binding.key].filter(Boolean).join(' · ') : '未绑定 TAPD'
  function render(message) {
    const item = selected()
    const binding = item?.bindings?.tapd
    const linked = matches(binding)
    warning.hidden = approval.hidden = true
    change.hidden = !item || linked || config.running
    change.textContent = binding ? '更换绑定' : '立即绑定'
    status.className = linked ? 'fx-repair-ok' : ''
    status.textContent = message || (config.running ? '批次运行中，结束后可更换代码项目。' :
      !projects.length ? '请先在 Agent 中添加本地代码仓库。' :
      !item ? (select.value ? '原项目不可用，请重新选择。' : '请选择本地仓库，可在这里直接绑定。') :
      linked ? '已绑定当前项目。' : '当前关联 · ' + describe(binding) + '。验证通过后立即生效。')
    if (item && config.workflow && item.id !== current) status.textContent += ' 保存新仓库后需重新确认调度权限。'
    if (!projects.length) help.open = true
  }
  function fill(data, id, message) {
    // 与 Agent 项目菜单一致，宿主自身没有项目设置入口，不作为用户代码仓库。
    projects = data.projects.filter(item => !item.self)
    const options = [new Option('请选择代码项目', '')]
    options[0].disabled = Boolean(current)
    if (id && !projects.some(item => item.id === id)) {
      const unavailable = new Option('原项目不可用，请重新选择', id)
      unavailable.disabled = true
      options.push(unavailable)
    }
    for (const item of projects) {
      const binding = item.bindings?.tapd
      const label = matches(binding) ? '已绑定当前项目' : describe(binding)
      options.push(new Option(item.name + ' · ' + label, item.id))
    }
    select.replaceChildren(...options)
    select.value = id
    select.disabled = Boolean(config.running || !projects.length)
    render(message)
  }
  select.addEventListener('change', () => render())
  change.onclick = () => {
    const item = selected()
    if (!item) return
    const binding = item.bindings?.tapd
    if (!binding) return bind()
    warning.textContent = '将「' + item.name + '」从「' + describe(binding) + '」改绑到「' + target +
      '」。原 TAPD 项目将无法继续通过此仓库执行关联任务。确认后立即生效，关闭弹窗不会撤销。'
    change.hidden = true
    warning.hidden = approval.hidden = false
    cancel.focus({ preventScroll: true })
    approval.scrollIntoView({ block: 'nearest' })
  }
  async function bind() {
    const item = selected()
    const before = item?.bindings?.tapd
    if (!item || matches(before) || config.running) return
    const result = await view.run(async () => {
      try {
        status.textContent = '正在验证绑定…'
        // 写入前复查另一个窗口是否改过绑定，避免按过期提示覆盖用户刚做的选择。
        const data = await hostData(signal)
        const latest = data.projects.find(value => value.id === item.id && !value.self)
        const binding = latest?.bindings?.tapd
        if (!latest || latest.cwd !== item.cwd || binding?.site !== before?.site || binding?.key !== before?.key) {
          return { data, message: '项目或绑定已变化，已刷新列表，请重新核对。' }
        }
        const response = await fetch('/api/agent/projects/' + encodeURIComponent(item.id) + '/binding', {
          method: 'POST', signal, headers: { 'content-type': 'application/json', 'x-flowx-agent': '1' },
          body: JSON.stringify({ app: 'tapd', site: '', key: project }),
        })
        if (!response.ok) throw new Error()
        const saved = await response.json()
        if (saved.id !== item.id || !matches(saved.bindings?.tapd)) throw new Error()
        latest.bindings = saved.bindings
        return { data, message: '绑定已生效。请保存设置，以便看板使用这个代码项目。' }
      } catch {
        return null
      }
    })
    if (!root.isConnected || signal.aborted) return
    if (result) fill(result.data, item.id, result.message)
    else render('未能确认绑定结果，请重新打开设置核对 Agent 绑定和 TAPD 权限。')
  }
  void hostData(signal).then(data => {
    if (root.isConnected && !signal.aborted) fill(data, current)
  }).catch(() => {
    select.options[0].text = '无法读取本地项目'
    status.textContent = '请检查 Agent 连接后重新打开设置。保存时将保留原代码项目。'
    help.open = true
  })
  return { root, select, validate() {
    if (!approval.hidden || (select.value && selected() && !matches(selected().bindings?.tapd))) {
      throw new Error('请先验证并绑定当前 TAPD 项目，再保存设置。')
    }
  } }
}

export function automationSettings(panel, board, project, signal, guide) {
  const config = board.automation
  const owner = board.settings.assignee
  const view = panel('调度设置')
  if (guide?.back) view.returnLink(guide.back)
  view.body.classList.add('fx-repair-schedule')
  const picker = projectChoice(view, board, project, signal)
  const local = picker.select
  const workflow = choice('执行工作流', [['', '自动复用或创建手动工作流']], '')
  if (config.workflow && !config.schedule) workflow.add(new Option('已保存的工作流', config.workflow, true, true))
  const status = choice('待处理状态', [['', '请选择'], ...[...new Set([config.status, ...board.items.map(item => item.status)])]
    .filter(Boolean).map(value => [value, value])], config.status || (board.items.some(item => item.status === '新') ? '新' : ''))
  const filter = element('input')
  filter.value = config.titleContains || ''
  filter.placeholder = '留空不限标题'
  filter.maxLength = 120
  const counts = Array.from({ length: 8 }, (_, i) => [String(i + 1), String(i + 1)])
  const limit = choice('每批上限', counts, String(config.limit))
  const concurrency = choice('并发上限', counts, String(config.concurrency))
  const stop = element('input')
  stop.type = 'number'
  stop.min = '0'
  stop.max = '720'
  stop.value = String(config.stopMinutes)
  const batchTime = stop.cloneNode()
  batchTime.value = String(config.batchMinutes ?? 0)
  const receipt = stop.cloneNode()
  receipt.value = String(config.receiptMinutes ?? 0)
  const design = checkbox('按需导出工单指定的 Figma 选区，向当前会话提供快照位置', config.design)
  const media = checkbox('读取 TAPD 附件，将截图与授权范围内的全部视频帧发送至 Codex 并保存在宿主会话', config.media && !config.mediaNotice)
  media.firstChild.disabled = Boolean(config.mediaNotice)
  const frameLimit = stop.cloneNode()
  frameLimit.max = '10800'
  frameLimit.value = String(config.videoFrames ?? 0)
  frameLimit.oninput = () => { check.firstChild.checked = false }
  const stopRepeats = checkbox('后台发现源码会话连续三次相同命令失败，复核时新增相同失败才请求中断，静止时仅提醒', config.stopRepeats)
  const cleanup = checkbox('中断后或重启时自动清理并核验无改动的独立临时工作区。保留有改动、候选或设备记录的现场', config.cleanup)
  const candidate = checkbox('仅生成本地候选提交，保留当前分支和暂存区', config.candidate)
  const emulator = element('input')
  emulator.placeholder = '留空则不使用设备'
  emulator.value = config.emulator || ''
  const device = checkbox('授权使用此专用测试模拟器构建、安装、启动、诊断和复测')
  const enabled = checkbox('允许工作流自行同步并按以上条件接单', config.enabled)
  const continuous = checkbox('连续接单 · 每批收尾后继续处理本次同步的剩余工单，直到清空或暂停', config.continuous)
  const timed = checkbox('由看板管理定时任务', Boolean(config.schedule))
  const timing = element('div', 'fx-repair-form')
  const clock = config.schedule
  const frequency = choice('触发频率', [['0', '每天一次'], ...[5, 10, 15, 30, 60].map(n =>
    [String(n), '每 ' + n + ' 分钟'])], String(clock?.interval ?? 30))
  const zone = element('input')
  zone.value = clock?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Shanghai'
  zone.maxLength = 80
  const hours = Array.from({ length: 25 }, (_, i) => [String(i), String(i).padStart(2, '0') + ':00'])
  const start = choice('开始小时', hours.slice(0, 24), String(clock?.start ?? 9))
  const end = choice('结束小时', hours.slice(1), String(clock?.end ?? 18))
  const minute = stop.cloneNode()
  minute.max = '59'
  minute.required = true
  minute.value = String(clock?.minute ?? 0)
  const daily = element('div', 'fx-repair-form')
  daily.append(field('每日开始小时内的分钟（0 至 59）', minute))
  const plan = element('small')
  plan.setAttribute('role', 'status')
  timing.append(row(field('触发频率', frequency), field('时区', zone)),
    row(field('开始小时', start), field('结束时间（不含）', end)), daily)
  const check = checkbox('允许向 Codex 提供工单和计划，按所选模式修复。候选模式允许写本地 Git 对象和独立引用，常规模式由我审批合并')
  // 切换模式或设备后重新确认，不能沿用其他目标的授权。
  function refreshMode() {
    const active = candidate.firstChild.checked
    emulator.disabled = !active
    device.firstChild.disabled = !active || !emulator.value.trim()
    device.firstChild.checked = check.firstChild.checked = false
  }
  candidate.onchange = emulator.oninput = local.onchange = refreshMode
  for (const option of [media, stopRepeats, cleanup, design, enabled, device]) {
    option.onchange = () => { check.firstChild.checked = false }
  }
  refreshMode()
  const advanced = element('details', 'fx-repair-tuning')
  const extra = element('div', 'fx-repair-form')
  advanced.append(element('summary', '', '高级设置 · 工作流、超时与材料权限'), extra)
  const preview = element('div', 'fx-repair-scope')
  preview.setAttribute('role', 'status')
  const workflowHint = element('small')
  const workflowInfo = element('small')
  // 定时任务使用独立画布，切换回普通工作流时保留原下拉选择。
  function refreshSchedule() {
    const timer = timed.firstChild.checked
    timing.hidden = !timer
    workflow.disabled = timer
    daily.hidden = frequency.value !== '0'
    minute.disabled = daily.hidden || !timer
    check.firstChild.checked = false
    plan.textContent = [
      !enabled.firstChild.checked ? '自动接单已关闭，保存后不会自动执行。' :
        timer ? '保存后按所选时区触发，需保持 Flowx 运行。到点停止接新单，已领取的继续。' : '可从 Flowx 触发，连续接单也可在运行队列立即启动。',
      timer || continuous.firstChild.checked ? '自动任务仅生成本地候选，统一审阅后再集成和提测。手选仍按高级设置执行。' : '',
    ].join('')
    updateWorkflow()
  }
  for (const input of [enabled, timed, continuous, frequency, start, end, minute, zone]) input.oninput = refreshSchedule
  function updateWorkflow() {
    if (timed.firstChild.checked) {
      workflowHint.textContent = '保存时创建或更新看板专用定时工作流。'
      workflowInfo.textContent = '关闭看板定时后可选择其他工作流。'
      return
    }
    const selected = workflow.selectedOptions[0]
    const automatic = [...workflow.options].find(option => option.value && !option.disabled && !option.dataset.schedule)
    workflowHint.textContent = workflow.value ? '执行工作流 · ' + selected.text :
      automatic ? '自动复用 · ' + automatic.text : '保存时自动创建手动工作流，不启动任务。'
    workflowInfo.textContent = workflow.value ? '工作流 ID · ' + workflow.value +
      (selected.dataset.schedule ? '。包含定时触发器，请核对 Flowx 中的启停状态。' : '') :
      '自动模式只复用当前项目的手动工作流，没有匹配项时新建。'
  }
  // 下拉框仅读取清单，实际保存时由宿主再次校验或创建，关闭表单不会写入。
  refreshSchedule()
  void view.request('automation', { operation: 'workflows', revision: config.revision }).then(({ items }) => {
    if (!view.body.isConnected || signal.aborted) return
    const previous = workflow.value
    workflow.options.length = 1
    for (const item of items) {
      if (item.id === config.timer?.id) continue
      const option = new Option(item.title + (item.scheduled ? ' · 含定时触发' : ''), item.id)
      if (item.scheduled) option.dataset.schedule = 'yes'
      workflow.add(option)
    }
    if (previous && !items.some(item => item.id === previous)) {
      const missing = new Option('原工作流不可用，请重新选择', previous)
      missing.disabled = true
      workflow.add(missing)
    }
    workflow.value = previous
    updateWorkflow()
  }).catch(() => {
    workflowHint.textContent = '工作流列表读取失败，请重新打开设置。保存时会再次核对。'
  })
  workflow.onchange = () => { check.firstChild.checked = false; updateWorkflow() }
  // 预览与手选复用同一范围。最终资格仍由执行端根据在线工单和本地记录核实。
  function updatePreview() {
    const scope = { assignee: owner, status: status.value, titleContains: filter.value.trim() }
    const matches = board.items.filter(item => manualEligible(item, scope))
    const automatic = matches.filter(item => !item.review && item.stage === 'pending')
    preview.textContent = status.value ? '当前可手选 ' + matches.length + ' 张 · 自动接单候选 ' + automatic.length +
      ' 张 · 每批最多 ' + limit.value + ' 张' : '请选择远端状态以预览匹配工单'
  }
  for (const input of [filter, status, limit, concurrency]) input.oninput = () => {
    check.firstChild.checked = false
    updatePreview()
  }
  updatePreview()
  // 项目、范围和自动接单分组展示，保留原控件以便预检跳转和校验定位。
  const projectGroup = element('section')
  const projectHeading = element('h3', '', '执行项目')
  projectHeading.append(element('small', '', '默认处理人 · ' + owner))
  projectGroup.append(projectHeading, picker.root)
  const scopeGroup = element('section')
  scopeGroup.append(element('h3', '', '工单范围与并发'),
    row(field('远端状态', status), field('标题关键词（可选）', filter)),
    row(field('每批上限', limit), field('并发上限', concurrency)), preview)
  const automaticGroup = element('section')
  automaticGroup.append(element('h3', '', '自动接单'), enabled, continuous, timed, timing, plan, workflowHint)
  check.classList.add('fx-repair-permission')
  view.body.append(projectGroup, scopeGroup, automaticGroup, advanced, check)
  extra.append(field('执行工作流', workflow), workflowInfo,
    element('small', '', '实际并发还受宿主限制。20 分钟仅作提醒。'),
    field('每次触发接单总时长（分钟，0 表示不限）', batchTime),
    element('small', '', '从批次启动开始计时。到时不再领取新单，已接单的任务继续。'),
    field('单次等待回执（分钟，0 表示关闭）', receipt),
    element('small', '', '单次 Agent 会话或设计导出迟迟未返回时，暂停本次接单。包含宿主排队和审批，不含看板等待设备的时间。'),
    field('单张中断保护（分钟，0 表示不设上限）', stop),
    element('small', '', '包括宿主排队和审批时间。超限只请求中断，未核实的工作区需人工检查。'),
    stopRepeats, cleanup, element('h3', '', '代码与材料权限'),
    candidate, element('small', '', '候选模式支持既有 Android 源文件的精确替换。认可后可在交付管理创建集成分支。关闭时使用宿主合并审批。'),
    field('专用模拟器序列号（仅候选模式）', emulator), device, design, media,
    ...(config.mediaNotice ? [element('strong', 'fx-repair-message', config.mediaNotice)] : []),
    field('每单视频逐帧上限（含手选材料，0 关闭，最多 10800）', frameLimit),
    element('small', '', '需要 FFmpeg 和支持图像的模型。首批最多 6 帧，后续保留一张相邻参考图。例如 300 帧至少调用 60 次，超限整段转人工。请先脱敏。'))
  // 直接引用表单控件，避免依赖字段顺序。跳转不代替用户勾选权限。
  if (guide) {
    const destination = {
      scope: status, workflow, design, device: candidate, enabled, receipt,
      frames: frameLimit, media, protection: stopRepeats,
    }[guide.key]
    const label = destination?.closest('label')
    if (label) {
      if (advanced.contains(label)) advanced.open = true
      const tip = element('div', 'fx-repair-guide')
      tip.append(element('strong', '', guide.title), element('small', '', guide.help))
      label.before(tip)
      const control = label.querySelector('input,select')
      if (control && !control.disabled) control.focus({ preventScroll: true })
      tip.scrollIntoView({ block: 'start' })
    }
  }
  // 在表单锁定前定位到第一个错误；高级字段出错时先展开，保留已有输入。
  const problem = element('small', 'fx-repair-error')
  problem.setAttribute('role', 'alert')
  function flag(control, text) {
    if (advanced.contains(control)) advanced.open = true
    const label = control.closest('label')
    label.after(problem)
    problem.textContent = text
    control.focus({ preventScroll: true })
    label.scrollIntoView({ block: 'center' })
    return false
  }
  function valid() {
    problem.remove()
    if (!local.value || local.disabled || local.selectedOptions[0]?.disabled) return flag(local, config.running ? '请等待当前批次结束' : '请选择可用的代码项目')
    try { picker.validate() } catch (error) { return flag(local, error.message) }
    if (!status.value) return flag(status, '请选择远端状态')
    if (Number(concurrency.value) > Number(limit.value)) return flag(concurrency, '并发上限不能超过每批上限')
    if (timed.firstChild.checked) {
      if (Number(end.value) <= Number(start.value)) return flag(end, '结束时间必须晚于开始小时')
      if (!minute.validity.valid) return flag(minute, '请填写 0 至 59 的整数')
      try { new Intl.DateTimeFormat('en', { timeZone: zone.value.trim() }) }
      catch { return flag(zone, '请填写有效时区，例如 Asia/Shanghai') }
    }
    if (!timed.firstChild.checked && workflow.selectedOptions[0]?.disabled) return flag(workflow, '请选择有效的工作流或自动模式')
    for (const input of [batchTime, receipt, stop, frameLimit]) {
      if (!input.validity.valid) return flag(input, '请填写 0 至 ' + input.max + ' 的整数')
    }
    if (candidate.firstChild.checked && emulator.value.trim()) {
      if (!/^emulator-[1-9]\d{3,4}$/.test(emulator.value.trim()) || Number(emulator.value.trim().slice(9)) > 65535) {
        return flag(emulator, '请输入有效的模拟器序列号，例如 emulator-5554')
      }
      if (!device.firstChild.checked) return flag(device.firstChild, '请确认设备授权，或清空模拟器序列号')
    }
    if (!check.firstChild.checked) return flag(check.firstChild, '请核对工单范围并确认 Codex 授权')
    return true
  }
  const save = view.action('保存调度设置', () => {
    return view.saved('automation', {
      operation: 'save', revision: config.revision, local: local.value, workflow: workflow.value,
      continuous: continuous.firstChild.checked,
      schedule: timed.firstChild.checked ? { timezone: zone.value.trim(), interval: Number(frequency.value),
        start: Number(start.value), end: Number(end.value), minute: daily.hidden ? 0 : Number(minute.value) } : undefined,
      status: status.value, titleContains: filter.value, limit: Number(limit.value), concurrency: Number(concurrency.value),
      design: design.firstChild.checked, enabled: enabled.firstChild.checked, checked: check.firstChild.checked,
      candidate: candidate.firstChild.checked, emulator: candidate.firstChild.checked ? emulator.value.trim() : '',
      deviceChecked: device.firstChild.checked, owner, stopMinutes: Number(stop.value), batchMinutes: Number(batchTime.value),
      receiptMinutes: Number(receipt.value), stopRepeats: stopRepeats.firstChild.checked,
      media: media.firstChild.checked, videoFrames: Number(frameLimit.value), cleanup: cleanup.firstChild.checked,
    }, '调度设置已更新')
  })
  save.addEventListener('click', event => {
    if (!valid()) event.stopImmediatePropagation()
  }, { capture: true })
}

// 自动批次仍跳过所有审阅记录。只有手选可重新处理退回或移交单，正文版本由服务端再核对。
export function manualEligible(item, config) {
  const review = item.review
  const allowed = review ? ['return', 'handoff'].includes(review.kind) &&
    ['pending', 'repair', 'attention'].includes(item.stage) && review.updated === (item.updated || '') &&
    (!item.statusKey || review.status === item.statusKey) : item.stage === 'pending' || (item.stage === 'attention' && Boolean(item.rejectedVersion))
  return allowed && !item.preparation && !item.archived && !item.pending && !item.hold &&
    !item.agent?.open && !item.agent?.uncertain && !item.missing && item.assignee === config.assignee &&
    item.status === config.status && (!config.titleContains || Boolean(item.title?.includes(config.titleContains)))
}

export function runControls(panel, board, operation, project, signal, single) {
  const config = board.automation
  const pause = operation === 'pause'
  const intake = operation === 'intake'
  const view = panel(pause ? '暂停接单' : intake ? '立即接单' : '选择本次工单')
  if (intake) {
    view.body.append(element('p', '', [config.assignee, config.status, config.titleContains || '不限标题',
      '每批最多 ' + config.limit + ' 张', '并发 ' + config.concurrency, config.continuous ? '连续处理至队列清空' : '仅一批'].join(' · ')),
    element('p', '', '按已保存的材料与设备授权执行，生成本地候选后等待统一审阅。不会自动集成或提测。'))
    view.action('确认接单', () => view.saved('automation', { operation, revision: config.revision, checked: true }, '已请求自动接单'))
    return
  }
  if (pause) {
    view.body.append(element('p', '', '停止领取新单，已交给宿主的任务仍继续。后续自动接单需在调度设置重新开启。'))
    view.action('暂停接单', () => view.saved('automation', { operation, revision: config.revision }, '已暂停接单'))
    return
  }
  const check = checkbox(config.candidate ? '允许本次生成独立本地候选提交' +
    (config.emulator ? '，必要时在 ' + config.emulator + ' 构建安装并复测' : '') :
    '已检查宿主队列，允许本次独立工作区修复，合并时逐单审批')
  const selected = new Set()
  const list = element('div', 'fx-repair-form fx-repair-dispatch')
  const count = element('strong')
  const picks = []
  const search = element('input')
  search.type = 'search'
  search.placeholder = '搜索工单编号或标题'
  search.setAttribute('aria-label', search.placeholder)
  const empty = element('small', '', '没有匹配的工单')
  empty.hidden = true
  // 选中的工单始终可见，确认执行前可以直接核对本批范围。
  function filterPicks() {
    const query = search.value.trim().toLowerCase()
    let matches = 0
    for (const { item, pick, retry } of entries) {
      const match = ticket(item).toLowerCase().includes(query)
      if (match) matches++
      pick.hidden = !match && !selected.has(item)
      if (retry) retry.hidden = pick.hidden
    }
    empty.hidden = !query || matches > 0
  }
  const entries = []
  search.oninput = () => { filterPicks(); list.scrollTop = 0 }
  const file = element('input')
  file.type = 'file'
  file.accept = '.png,.jpg,.jpeg,.bmp,.webp,.gif,.mp4,.mov,.m4v,.webm'
  const upload = field('手选一张工单可附一份本地截图或视频（最多 16 MiB）', file)
  const share = checkbox('允许发送截图或全部视频帧至 Codex 并保存在会话中。本次跳过 TAPD 下载。视频上限 ' + (config.videoFrames || 0) + ' 帧，逐帧分析会多次调用模型')
  file.onchange = () => {
    check.firstChild.checked = share.firstChild.checked = false
    update()
  }
  share.onchange = update
  const start = view.action(single ? '确认重新执行' : '开始本批', async () => {
    const cards = [...selected]
    if (!cards.length || !check.firstChild.checked) throw new Error('请确认执行范围')
    for (const item of cards) {
      const tasks = await hostData(signal, linkFor(project, item.id))
      if (unresolvedTasks(tasks)) {
        throw new Error('#' + item.id + ' 有未结束或待核实的任务，请先核对宿主队列')
      }
    }
    const chosen = file.files?.[0]
    let encoded
    if (chosen) {
      if (cards.length !== 1 || !share.firstChild.checked || chosen.size > 16 * 1024 * 1024) throw new Error('请核实工单、材料大小和分享授权')
      encoded = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onerror = () => reject(new Error('读取本地材料失败'))
        reader.onload = () => resolve(String(reader.result).split(',')[1])
        reader.readAsDataURL(chosen)
      })
      if (!encoded || signal.aborted) throw new Error('未能读取本次材料')
    }
    await view.saved('automation', {
      operation, revision: config.revision, checked: true, upload: encoded, shareMedia: share.firstChild.checked, cards: cards.map(item => ({ ...reference(item), title: item.title, updated: item.updated })),
    }, '已请求执行，请在运行队列核实')
  })
  function update() {
    count.textContent = '已选 ' + selected.size + ' / ' + config.limit
    upload.hidden = selected.size !== 1
    share.hidden = !file.files?.length
    start.disabled = !selected.size || !check.firstChild.checked || (!share.hidden && !share.firstChild.checked)
    for (const box of picks) box.disabled = !box.checked && selected.size >= config.limit
  }
  for (const item of single ? [single] : board.items) {
    if (!manualEligible(item, config)) continue
    const pick = checkbox((item.review || item.stage === 'attention' ? '重试 · ' : '') + ticket(item), Boolean(single))
    if (single) selected.add(item)
    const retry = item.review || item.stage === 'attention' ?
      element('small', '', '新会话将带入上轮记录 · ' + (item.review?.memo || item.rejection)) : null
    if (retry) list.append(retry)
    entries.push({ item, pick, retry })
    picks.push(pick.firstChild)
    pick.onchange = () => {
      if (pick.firstChild.checked) selected.add(item)
      else selected.delete(item)
      filterPicks()
      // 选单变化即清空上次材料，避免把截图误投到另一张工单。
      file.value = ''
      share.firstChild.checked = check.firstChild.checked = false
      update()
    }
    list.append(pick)
  }
  search.hidden = picks.length < 2
  list.append(empty)
  if (!picks.length) list.append(element('small', '', '没有符合调度设置的待处理单，请同步或调整范围。'))
  if (config.mediaNotice) view.body.append(element('strong', 'fx-repair-message', config.mediaNotice))
  view.body.append(element('small', '', [config.assignee, config.status, config.titleContains, '最多并发 ' + config.concurrency,
    config.design ? '按需读取设计' : '未授权设计导出', config.media && !config.mediaNotice && '截图与授权视频逐帧发至 Codex',
    config.stopRepeats && '重复失败中断', config.cleanup && '中断清理'].filter(Boolean).join(' · ')), count, search, list, upload, share, check)
  check.onchange = update
  update()
}

// 绑定具体轮次，防止将同一工单其他会话的提交或撤回任务误登记为本次成果。
export function matchReceipt(tasks, prepared, project, id) {
  const task = tasks.find(item => item.turn === prepared.turn)
  const issue = task?.issue
  const ws = task?.workspace
  if (tasks.some(item => ['queued', 'running'].includes(item.status) || item.workspace?.applying) ||
      !task?.worktree || task.undoOf || task.undoStatus || task.status !== 'completed' ||
      issue?.app !== 'tapd' || issue.site !== '' || issue.kind !== 'bug' || issue.project !== project || issue.id !== id ||
      task.project !== prepared.local || task.runId !== prepared.run || task.taskKey !== prepared.taskKey ||
      !ws?.merged || ws.proposed !== ws.merged || !ws.before || !ws.candidate || !ws.cleaned) return
  return { turn: task.turn, commit: ws.merged, base: ws.before, candidate: ws.candidate }
}

export async function checkRun(panel, item, project, signal, kind) {
  const prepared = item.preparation
  const ref = { card: reference(item), batch: prepared.batch }
  if (kind === 'cleanup') {
    const view = panel('重查中断工作区')
    view.body.append(element('strong', '', ticket(item)),
      element('p', '', '只移除已停止且完全干净的临时工作区。预留和提交不变，结果显示在工单摘要。'))
    view.action('核实并清理', () => view.saved('cleanup', { ...ref, checked: true }, '请查看工作区核验结果'))
    return
  }
  if (kind === 'stop') {
    const view = panel('请求停止本单')
    view.body.append(element('strong', '', ticket(item)),
      element('p', '', '将请求宿主中断任务。可能已生成提交或保留工作区，请核实后再接管。'))
    view.action('请求停止', () => view.saved('stop', { ...ref, checked: true }, '已请求停止，请核实宿主工作区'))
    return
  }
  const loading = panel('核对宿主回执')
  await loading.run(async () => {
    const tasks = await hostData(signal, linkFor(project, item.id))
    const receipt = matchReceipt(tasks, prepared, project, item.id)
    if (!receipt) throw new Error('暂时无法确认本次合并或清理结果，请核对宿主工作区和任务历史。')
    const view = panel('登记宿主提交')
    const check = checkbox('已核对修改、合并提交和清理结果')
    view.body.append(element('strong', '', ticket(item)), element('p', '', prepared.reply.memo),
      element('p', '', prepared.reply.evidence), element('small', '', '原始候选 · ' + receipt.candidate),
      element('small', '', '合并前 · ' + receipt.base), element('code', '', '实际提交 · ' + receipt.commit), check)
    view.action('登记并待审阅', () => view.saved('receipt', { ...ref, ...receipt, kind: 'candidate',
      checked: check.firstChild.checked }, '已登记宿主提交，等待代码审阅'))
  })
}
