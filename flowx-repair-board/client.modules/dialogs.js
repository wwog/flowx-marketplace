import { incidentLabels } from './lessons.js'
import { issueMaterials } from './materials.js'
import { projectChoice, automationSettings, runControls, checkRun } from './automation.js'
import { reviewForm, reviewHistory, comparePatches, integrateApproved } from './review.js'
import { dispatch } from './dispatch.js'
import { inspector } from './inspector.js'
import { element, row, button, checkbox, field, reference, ticket, when, stages, actions, choice, ownersOf, tapdLink } from './ui.js'

const hints = {
  take: '修复思路（可选）', defer: '暂缓原因（可选）',
  archive: '归档说明（可选）', restore: '恢复说明（可选）', resend: '最新修复说明、变更核对和验证步骤',
  send: '修复说明和验证步骤', verify: '验证环境、结果与证据链接',
  undo: '撤销说明（可选）', reject: '退回原因、复现步骤和证据链接',
}

function input(value, limit) {
  const node = element('input')
  node.value = value
  node.maxLength = limit
  return node
}

function section(title, ...content) {
  const article = element('article')
  article.append(element('strong', '', title), ...content)
  return article
}

// 只有文字节点接收外部内容，缺陷描述和本地验收记录始终以纯文本展示。
function history(form, card, disable) {
  reviewHistory(form, card)
  form.append(element('h3', '', '移卡记录 · ' + card.history.length))
  for (const event of [...card.history].reverse()) {
    const line = section(actions[event.action],
      element('small', '', when(event.at) + ' · ' + stages[event.from][0] + ' → ' + stages[event.stage][0]))
    if (event.action === 'handling') {
      line.append(element('strong', '', incidentLabels[event.kind] + ' · ' + event.result))
      if (event.reuse && disable) line.append(button('停止引用这条处置建议', () => disable(event)))
    }
    if (event.remote) line.append(element('small', '', 'TAPD · ' + event.remote))
    if (event.release) line.append(element('span', '', (event.action === 'external' ? '原申请版本 · ' : '本地版本 · ') + event.release + ' → ' + event.destination.to))
    if (event.plan) {
      const plan = event.plan
      line.append(element('span', '', [plan.pinned ? '置顶' : '', ...plan.tags, plan.memo].filter(Boolean).join(' · ')))
      for (const step of plan.steps) line.append(element('small', '', (step.done ? '✓ ' : '○ ') + step.text))
    }
    if (event.checklist?.length) line.append(element('small', '', '已核对 · ' + event.checklist.join('、')))
    if (event.commit) line.append(element('code', '', event.commit))
    if (event.testFailed) {
      line.append(element('strong', 'fx-repair-message', '测试打回'))
      if (event.lessonRefs?.length) line.append(element('small', '', '本次送验关联经验 · ' + event.lessonRefs.map(ref => '#' + ref.id).join('、')))
    }
    if (event.batch) line.append(element('small', '', '批次 · ' + event.batch.slice(0, 8)))
    if (event.memo) line.append(element('span', '', event.memo))
    form.append(line)
  }
}

export function dialogs(dialog, request, reload, clearSelection, project, agent, signal, demo = false) {
  let locked = false
  let unmount
  function cleanup() {
    unmount?.()
    unmount = undefined
    dialog.classList.remove('fx-repair-inspector')
  }
  dialog.onclose = () => { if (!dialog.open) { cleanup(); dialog.replaceChildren() } }
  dialog.oncancel = event => { if (locked) event.preventDefault() }

  // 模态框执行写操作时冻结按钮，失败时保留填写内容，便于核对。
  function panel(title) {
    cleanup()
    const form = element('form')
    form.onsubmit = event => event.preventDefault()
    const alert = element('div', 'fx-repair-error')
    alert.setAttribute('role', 'alert')
    const close = button('关闭', () => dialog.close())
    const heading = row(element('h2', 'fx-repair-grow', title), close)
    const body = element('div', 'fx-repair-form')
    const footer = element('footer')
    form.append(heading, body, alert, footer)
    dialog.replaceChildren(form)
    if (!dialog.open) dialog.showModal()
    else dialog.scrollTop = 0

    async function run(work) {
      if (locked || !dialog.open) return
      locked = true
      alert.textContent = ''
      const controls = [...form.elements].filter(item => !item.disabled)
      for (const node of controls) node.disabled = true
      try {
        return await work()
      } catch (error) {
        alert.textContent = error.message
        alert.scrollIntoView({ block: 'nearest' })
      } finally {
        locked = false
        for (const node of controls) node.disabled = false
      }
    }
    function action(label, work, style = 'fx-btn-primary', afterSave) {
      const control = button(label, async () => {
        const refreshed = await run(work)
        if (refreshed && afterSave && !signal.aborted && !dialog.open) afterSave(refreshed)
      }, style)
      footer.append(control)
      return control
    }
    async function saved(path, data, message) {
      await request(path, data)
      dialog.close()
      // 接管与完成会让工单离开原列表，刷新后跟随同一张工单到下一步。
      const focus = path === 'decision' && ['takeover', 'complete'].includes(data.kind)
        ? { page: data.kind === 'takeover' ? 3 : 5, id: data.card.id, kind: data.kind } : undefined
      return reload(message, focus)
    }
    // 在尚未保存时返回同一次只读检查，保留滚动位置和触发按钮。
    function remember() {
      const offset = dialog.scrollTop
      const trigger = document.activeElement
      return () => {
        if (locked || !dialog.open) return
        cleanup()
        dialog.replaceChildren(form)
        dialog.scrollTop = offset
        if (form.contains(trigger)) trigger.focus({ preventScroll: true })
      }
    }
    function returnLink(back) {
      const link = button('返回检查', back, 'fx-btn-ghost')
      heading.insertBefore(link, close)
      form.addEventListener('input', () => { link.textContent = '放弃并返回检查' }, { once: true })
    }
    return { body, footer, action, saved, run, close, request, remember, returnLink, dismiss: () => dialog.close() }
  }

  // 只展示当前目录中的缺陷。搜索不访问 TAPD，选中后才读取该单可直达的提测目标。
  function targetPicker(items, target) {
    const advanced = element('details', 'fx-repair-advanced')
    const picker = element('details', 'fx-repair-picker')
    const label = element('summary', '', '选择参考缺陷')
    const search = element('input')
    search.type = 'search'
    search.placeholder = '搜索编号或标题'
    search.setAttribute('aria-label', search.placeholder)
    const results = element('div', 'fx-repair-results')
    const message = element('small', '', '选择一张提测前的缺陷查询可达状态，不会修改工单。')
    message.setAttribute('role', 'status')
    const choices = items.filter(item => !item.missing)
    let sequence = 0
    async function select(item) {
      const version = ++sequence
      label.textContent = ticket(item)
      picker.open = false
      label.focus({ preventScroll: true })
      target.options.length = 1
      target.disabled = true
      target.dataset.issue = item.id
      message.textContent = '正在读取可达状态…'
      try {
        const data = await request('targets', { issue: item.id })
        if (sequence !== version || !picker.isConnected) return
        for (const entry of data.choices) {
          const option = new Option(entry.to + ' · ' + entry.id, entry.id)
          option.dataset.name = entry.to
          target.add(option)
        }
        target.disabled = !data.choices.length
        message.textContent = '当前状态 · ' + data.status + (data.choices.length ? '，请选择提测目标' :
          '，没有可直接到达的提测目标，请先在 TAPD 核对中间步骤或权限')
      } catch (error) {
        if (version === sequence) message.textContent = error.message
      }
    }
    function filter() {
      const query = search.value.trim().toLowerCase()
      const matches = choices.filter(item => ticket(item).toLowerCase().includes(query))
      const fragment = document.createDocumentFragment()
      for (const item of matches.slice(0, 80)) {
        const pick = button(ticket(item), () => select(item))
        pick.className = 'fx-repair-result'
        pick.append(element('small', '', item.status || ''))
        fragment.append(pick)
      }
      if (!matches.length) fragment.append(element('small', '', choices.length ? '没有匹配的工单' : '请先同步 TAPD'))
      if (matches.length > 80) fragment.append(element('small', '', '仅显示前 80 张，请搜索编号或标题缩小范围'))
      results.replaceChildren(fragment)
      results.scrollTop = 0
    }
    search.oninput = filter
    picker.ontoggle = () => {
      if (!picker.open) return
      search.value = ''
      filter()
      search.focus({ preventScroll: true })
      picker.scrollIntoView({ block: 'nearest' })
    }
    search.onkeydown = event => {
      if (event.isComposing) return
      if (event.key === 'Enter' || event.key === 'ArrowDown') {
        event.preventDefault()
        const first = results.querySelector('button')
        if (event.key === 'Enter') first?.click()
        else first?.focus()
      }
    }
    picker.onkeydown = event => {
      if (results.contains(event.target) && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault()
        if (event.key === 'ArrowDown') event.target.nextElementSibling?.focus()
        else (event.target.previousElementSibling || search).focus()
        return
      }
      if (event.key !== 'Escape' || !picker.open || event.isComposing) return
      event.preventDefault()
      picker.open = false
      label.focus({ preventScroll: true })
    }
    advanced.ontoggle = () => {
      if (advanced.open) advanced.scrollIntoView({ block: 'nearest' })
    }
    target.disabled = true
    picker.append(label, search, results)
    advanced.append(element('summary', '', '高级设置 · 更改提测目标'), element('strong', '', '参考缺陷'),
      picker, message, field('项目提测目标', target))
    return advanced
  }

  // 项目与成员独立加载，宿主暂不可用时保留现有选择，仍允许编辑其余配置。
  function settings(board, guide) {
    const { settings: config, items, automation } = board
    const view = panel('项目设置')
    const { body, action, saved, returnLink } = view
    if (guide?.back) returnLink(guide.back)
    if (guide?.key) body.append(element('small', 'fx-repair-guide', '继续「' + guide.title + '」前，请先选好代码项目和具体处理人。'))
    body.classList.add('fx-repair-settings')
    const key = project()
    const picker = projectChoice(view, board, key, signal)
    const repo = picker.select
    const names = new Set(items.flatMap(ownersOf))
    if (config.assignee && config.assignee !== '@unassigned') names.add(config.assignee)
    const owner = choice('默认处理人', [['', '全部处理人'], ['@unassigned', '未指派'],
      ...[...names].sort().map(name => [name, name])], config.assignee || '')
    const allow = checkbox('允许工作流按默认处理人预留工单', config.allowPreparation === true)
    allow.classList.add('fx-repair-reserve')
    allow.firstChild.setAttribute('role', 'switch')
    function updateOwner() {
      allow.firstChild.disabled = !owner.value || owner.value === '@unassigned'
      if (allow.firstChild.disabled) allow.firstChild.checked = false
    }
    owner.onchange = updateOwner
    updateOwner()
    const target = choice('可达提测目标', [['', '保留当前设置']], '')
    const memberHint = element('small')
    memberHint.hidden = true
    body.append(picker.root, field('默认处理人', owner), memberHint, allow,
      element('small', '', '选择具体处理人后可开启。关闭后暂停新预留，已有任务仍由宿主管理。'),
      element('strong', '', '提测目标 · ' + config.target + (config.targetId ? ' · ' + config.targetId : '（默认）')),
      targetPicker(items, target))
    void fetch('/api/apps/tapd/options', {
      method: 'POST', signal, headers: { 'content-type': 'application/json', 'x-flowx-apps': '1' },
      body: JSON.stringify({ project: key, kind: 'bug', field: 'assignee' }),
    }).then(async response => {
      if (!response.ok) throw new Error()
      const data = await response.json()
      if (!body.isConnected || signal.aborted) return
      for (const member of data.items) {
        if (!member.value || names.has(member.value)) continue
        names.add(member.value)
        owner.add(new Option(member.label || member.value, member.value))
      }
    }).catch(() => {
      memberHint.hidden = false
      memberHint.textContent = '暂时无法读取项目成员，已列出工单中的处理人。'
    })
    action(guide?.key ? '保存并继续' : '保存设置', () => {
      picker.validate()
      if (guide?.key && (!repo.value || !owner.value || owner.value === '@unassigned')) {
        throw new Error('请选择代码项目和具体处理人')
      }
      return saved('settings', {
        local: repo.value, revision: automation.revision, settingsRevision: config.revision ?? 0,
        assignee: owner.value, allowPreparation: allow.firstChild.checked,
        issue: target.dataset.issue || '', destination: target.value, label: target.selectedOptions[0]?.dataset.name || '',
      }, '项目设置已保存')
    }, 'fx-btn-primary', guide?.key ? refreshed => {
      // 保存后旧快照已失效，使用重新读取的版本进入调度设置。
      void automationSettings(panel, refreshed, key, signal, { ...guide, back: undefined })
    } : undefined)
  }

  function reconcile(view, issue, card, ref, version) {
    const { destination, release, at } = card.pending
    const reached = issue.statusKey === destination.id
    const outcome = choice('核实结论', reached ?
      [['', '选择核实结论'], ['mine', '已核实是本次版本'], ['external', '属于其他人或其他版本']] :
      [['reset', '已核实上次未生效，退回重新送验']], reached ? '' : 'reset')
    const memo = element('textarea')
    memo.maxLength = 2000
    const check = checkbox('已在 TAPD 核对操作人、流转时间和实际测试版本')
    const repeat = input('', 120)
    const repeatField = field('再次输入原提测版本', repeat)
    repeatField.hidden = true
    outcome.onchange = () => { repeatField.hidden = outcome.value !== 'mine' }
    view.body.append(element('strong', 'fx-repair-message', '待核实 · ' + when(at) + ' · ' + release + ' → ' + destination.to),
      element('span', '', reached ? '已到达目标，仍需核对版本归属。' : '远端未处于目标状态，请先核对 TAPD 历史。'),
      field('核实结论', outcome), repeatField, field('核对依据（必填）', memo), check)
    view.action('保存核实结果', () => view.saved('reconcile', {
      card: ref, version, outcome: outcome.value, checked: check.firstChild.checked,
      release: repeat.value.trim(), memo: memo.value,
    }, '已核对提测结果'))
  }

  function detail(item, initial) {
    const { body, run } = panel('缺陷详情')
    body.append(element('small', '', '正在读取 TAPD…'))
    return run(async () => {
      const { issue, card, version, changes, terminal, archived, handoff, mediaNotice } = await request('detail', { card: reference(item) })
      const ref = { id: issue.id, revision: card.revision }
      const view = panel(ticket(issue))
      if (item.revision !== undefined && item.revision !== card.revision) {
        view.body.append(element('strong', 'fx-repair-message', '卡片刚在其他窗口更新，下面展示的是最新记录。'))
        initial = 'history'
      }
      dialog.classList.add('fx-repair-inspector')
      const sheet = inspector(view, { issue, card, version, archived }, initial, agent.mount, project(), (form, value) =>
        history(form, value, event => view.run(() => view.saved('disableHandling', {
          card: ref, batch: event.batch, at: event.at, checked: true,
        }, '已停止引用，保留本单处置历史'))))
      const info = sheet.info
      if (item.agent?.open) info.append(element('strong', 'fx-repair-message', 'Agent 仍在执行，请先核对会话进度。移卡只会更新本地阶段。'))
      info.append(tapdLink(project(), issue.id))
      info.append(row(element('span', 'fx-repair-badge', stages[card.stage][0]), element('span', '', 'TAPD · ' + issue.status)),
        element('small', '', '处理人 · ' + (issue.assignee || '未指派') + '　更新于 ' + (issue.updated || '未知')))
      if (issue.transitions?.length) info.append(element('small', '', '当前可达状态 · ' + issue.transitions.map(item => item.to).join('、')))
      const materials = issueMaterials(issue.description)
      if (materials.text) info.append(element('div', 'fx-repair-note', materials.text))
      if (mediaNotice) info.append(element('strong', 'fx-repair-message', mediaNotice))
      if (materials.summary) info.append(element('strong', 'fx-repair-message', materials.summary + ' · 文件内容请在 TAPD 原单查看'))
      if (card.commit) info.append(element('code', '', '关联提交 · ' + card.commit))
      if (card.preparation || card.hold) {
        info.append(element('p', 'fx-repair-message', '请在运行队列或待我处理核对本单，处理后再移卡。'))
      } else if (card.pending) {
        reconcile(view, issue, card, ref, version)
      } else if (handoff) {
        const release = input('', 120)
        const memo = element('textarea')
        memo.maxLength = 2000
        const check = checkbox('已在 TAPD 核实人工提测记录及实际版本')
        info.append(element('strong', 'fx-repair-message', '远端已到提测目标。登记只更新本机，不再次流转。'),
          field('人工提测版本', release), field('流转记录与核对依据', memo), check)
        view.action('登记人工提测', () => view.saved('manual', { card: ref, version, release: release.value,
          memo: memo.value, checked: check.firstChild.checked }, '已记录人工提测'))
      } else if (terminal) {
        info.append(element('strong', 'fx-repair-message', '远端已结束。在 TAPD 重新打开后同步即可恢复到活跃看板。'))
      } else {
        if (changes.length) info.append(section('需要重新送验', ...changes.map(text => element('span', 'fx-repair-message', text))))
        const options = archived ? ['restore'] : {
          pending: ['take', 'send'], attention: ['take', 'send'], repair: ['send', 'defer'], verification: changes.length ? ['resend', 'reject'] : ['verify', 'reject', 'resend'],
          verified: changes.length ? ['resend', 'reject'] : ['undo', 'reject', 'resend'], submitted: ['reject'],
        }[card.stage]
        if (!archived) options.push('archive')
        const move = choiceForMove(options, initial)
        if (initial && !['agent', 'plan', 'history'].includes(initial) && !options.includes(initial)) {
          info.append(element('strong', 'fx-repair-message', '原操作已不适用，请重新选择当前可用的操作。'))
        }
        const branchCommit = item.integration?.commit === item.review?.commit ? item.integration?.branchCommit : ''
        const commit = input(item.review?.integrated || branchCommit || item.review?.commit || card.commit || '', 160)
        const memo = element('textarea')
        memo.maxLength = 2000
        const label = element('span')
        const notes = element('label')
        notes.append(label, memo)
        const commitField = field(item.review?.ref ? '已集成的完整提交编号（拣选后填新编号）' : '关联提交或合并请求（可选）', commit)
        const testFailed = checkbox('已确认测试打回，记录到本次送验引用的经验中')
        info.append(field('本地操作', move), commitField, notes, testFailed, element('small', '', '此操作仅记录在本地看板。'))
        const save = view.action('保存', () => view.saved('move', {
          card: ref, version, move: move.value, memo: memo.value, commit: commit.value,
          testFailed: move.value === 'reject' && testFailed.firstChild.checked,
        }, '已保存 · ' + actions[move.value]))
        function selectMove() {
          label.textContent = hints[move.value]
          commitField.hidden = !['send', 'resend'].includes(move.value)
          testFailed.hidden = move.value !== 'reject'
          if (testFailed.hidden) testFailed.firstChild.checked = false
          const blocked = ['send', 'resend'].includes(move.value) && card.plan?.steps.some(step => !step.done)
          save.disabled = !!blocked
          save.textContent = blocked ? '请先完成检查清单' : actions[move.value]
        }
        move.onchange = selectMove
        selectMove()
      }
      unmount = sheet.activate()
    })
  }

  async function preview(items, shown) {
    const { body, run } = panel('提测预览')
    body.append(element('small', '', '正在逐张读取最新状态和处理人…'))
    await run(async () => {
      const { token, rows, target: destinationName } = await request('preview', { cards: items.map(reference) })
      const ready = rows.filter(item => item.destination).length
      const view = panel('提测至「' + destinationName + '」')
      const info = view.body
      info.append(element('strong', '', '可提测 ' + ready + ' 张 · 跳过 ' + (rows.length - ready) + ' 张'))
      for (const item of rows) {
        const state = item.problem || (item.status + ' → ' + item.destination.to + ' · ' + item.destination.id)
        info.append(section(ticket(item) + (shown.has(item.id) ? '' : ' · 筛选中隐藏'),
          tapdLink(project(), item.id), element('small', '', [item.assignee, item.commit].filter(Boolean).join(' · ')),
          element('span', item.problem ? 'fx-repair-message' : 'fx-repair-ok', state)))
      }
      if (!ready) return
      info.append(element('strong', 'fx-repair-message', '本次只流转 TAPD 状态。版本号仅存本机，项目有必填字段时请在 TAPD 补齐。'))
      const release = input('', 120)
      const confirm = checkbox('已确认以上可提测工单的修复均已进入本次版本，同意更新 TAPD 状态')
      info.append(field('本次提测版本（仅本地记录）', release), confirm, element('small', '', '清单 5 分钟内有效。请保持页面打开直到结果返回。'))
      const submit = view.action('确认提测 ' + ready + ' 张', async () => {
        submit.textContent = '正在逐张提测和回读…'
        const progress = element('progress')
        info.append(progress)
        // 每轮回读结束再发下一次，避免慢连接堆积进度请求。
        let stopped = false
        let timer
        async function poll() {
          try {
            const batch = await request('batch', { token })
            const done = batch.rows.filter(item => !['waiting', 'running'].includes(item.state)).length
            progress.max = batch.rows.length
            progress.value = done
            submit.textContent = '已处理 ' + done + ' / ' + batch.rows.length + ' 张'
          } catch {
            submit.textContent = '等待主机回执…'
          }
          if (!stopped) timer = setTimeout(poll, 1200)
        }
        timer = setTimeout(poll, 600)
        try {
          const report = await request('submit', { token, release: release.value, confirmed: confirm.firstChild.checked })
          showBatch(report)
          clearSelection()
        } catch (error) {
          const failed = panel('请核对本次提测')
          failed.body.append(element('div', 'fx-repair-error', error.message),
            element('span', '', '请核对提测记录和待核实工单。再次操作需要重新预览。'))
          failed.action('查看提测记录', batches)
        } finally {
          stopped = true
          clearTimeout(timer)
          await reload('已刷新提测记录')
        }
      })
      function validate() {
        submit.disabled = !confirm.firstChild.checked || !release.value.trim()
      }
      confirm.onchange = validate
      release.oninput = validate
      validate()
    })
  }

  function showBatch(batch) {
    const report = panel('提测记录 · ' + batch.release)
    const names = { waiting: '等待中', running: '处理中', submitted: '已提测', failed: '被拒绝',
      unknown: '待核实', skipped: '已跳过', interrupted: '未执行', external: '其他批次', reset: '未生效' }
    report.body.append(element('small', '', '批次 ' + batch.id.slice(0, 8) + ' · ' + when(batch.started) + ' · ' + batch.target + ' · 本机记录'),
      element('strong', '', Object.entries(names).map(([state, label]) => {
        const count = batch.rows.filter(item => item.state === state).length
        return count ? label + ' ' + count : ''
      }).filter(Boolean).join(' · ')))
    for (const item of batch.rows) {
      const line = section(ticket(item), element('strong', '', names[item.state]),
        element('span', item.problem ? 'fx-repair-message' : 'fx-repair-ok', item.problem || item.status || ''))
      line.append(tapdLink(project(), item.id))
      if (item.state === 'unknown') line.append(button('核实结果', () => detail(item)))
      else if (['failed', 'skipped', 'interrupted'].includes(item.state)) line.append(button('查看工单', () => detail(item)))
      report.body.append(line)
    }
    // 只重新预览明确未写入且仍符合条件的卡片，已成功和待核实卡片不参加。
    const retry = batch.rows.filter(row => ['failed', 'skipped', 'interrupted'].includes(row.state))
    if (batch.ended && retry.length) report.action('重新预览失败和跳过项', async () => {
      const board = await request('board')
      const ids = new Set(retry.map(item => item.id))
      const cards = board.items.filter(item => ids.has(item.id) && item.stage === 'verified' &&
        !item.archived && !item.pending && !item.missing)
      if (!cards.length) throw new Error('没有仍符合条件的卡片，请重新送验或核对提测结果')
      // 切换到新的预览弹窗后再读取详情，避免占用原弹窗的操作锁。
      setTimeout(() => { if (dialog.open && report.body.isConnected) void preview(cards, ids) }, 0)
    })
    report.action('返回批次', batches, 'fx-btn-ghost')
    if (!batch.ended) report.action('刷新进度', async () => showBatch(await request('batch', { token: batch.id })))
  }

  async function batches() {
    const { body, run } = panel('提测记录')
    const search = input('', 120)
    const list = element('div', 'fx-repair-form')
    body.append(field('按本机版本搜索', search), list)
    await run(async () => {
      const { items } = await request('batches')
      function render() {
        list.replaceChildren()
        for (const batch of items.filter(item => item.release.toLowerCase().includes(search.value.trim().toLowerCase()))) {
          const label = when(batch.started) + ' · 已提测 ' + batch.submitted + ' / ' + batch.total +
            ' · 待核实 ' + batch.unknown + (batch.ended ? '' : ' · 执行中')
          const open = button('查看清单', () => run(async () => showBatch(await request('batch', { token: batch.id }))))
          list.append(section(batch.release, element('small', '', label), open))
        }
        if (!list.children.length) list.append(element('small', '', '暂无匹配批次'))
      }
      search.oninput = render
      render()
    })
  }

  // 预检只引导到对应字段。设置仍由原表单保存，演示窗口不能跳到真实项目。
  function checkActions(view, line, name, state, board) {
    const config = board.automation
    const owner = board.settings.assignee
    const links = row()
    const projectLink = () => links.append(button('项目设置', () => settings(board, { back: view.remember() })))
    function schedule(title, key, help) {
      line.append(element('small', '', help))
      links.append(button(title, () => {
        const guide = { title, key, help, back: view.remember() }
        if (!owner || owner === '@unassigned' || !config.local) {
          settings(board, guide)
          return
        }
        void automationSettings(panel, board, project(), signal, guide)
      }))
    }
    switch (name) {
      case '调度范围':
        projectLink()
        schedule('设置调度范围', 'scope', '先选代码项目和具体处理人，再选远端状态。标题关键词可留空。只有符合范围的工单才会自动领取。')
        break
      case '工作流':
        schedule('设置工作流', 'workflow', '选择已有修复工作流，或保存时自动复用或创建手动工作流。')
        break
      case 'Figma':
        schedule('设置设计导出', 'design', '勾选按需导出后，遇到包含 Figma 选区链接的工单才会读取设计。需要启用 Figma 插件并有选区访问权限。')
        break
      case '设备验证':
        schedule('设置设备验证', 'device', '需要复测时，勾选「仅生成本地候选提交」，填写专用模拟器序列号并授权构建、安装和复测。只改源码可留空。')
        break
      case '自动接单':
        schedule('设置自动接单', 'enabled', '勾选后，工作流触发时会同步并领取符合范围的工单。只想手选工单时保持关闭。')
        break
      case '等待回执':
        schedule('设置等待时长', 'receipt', '填入分钟数。单次会话或设计导出超时后，本批暂停接新单，已领取的任务继续。填 0 关闭。')
        break
      case '视频逐帧':
        schedule('设置帧数上限', 'frames', '按单限制视频分析帧数。填 0 关闭，超过上限的工单转人工处理。')
        break
      case '材料分析':
        schedule('设置材料分析', 'media', '授权后可读取工单附件和正文图片并发给模型。请先确认材料已脱敏。')
        break
      case '后台保护':
        schedule('设置后台保护', 'protection', '可分别选择重复失败时请求中断，以及自动核验并清理无改动的临时工作区。')
        break
      case 'Git':
      case 'Codex':
      case 'Codex 与 Git':
        projectLink()
        break
      case '未结预留':
        if (state === 'warn') links.append(button('查看运行队列', view.dismiss))
        break
      case 'TAPD 目录':
        if (state !== 'pass') line.append(element('small', '', '关闭检查后可在运行队列点击「同步 TAPD」，同步完成后再检查。'))
        break
      case '附件登录': {
        const steps = element('details', 'fx-repair-advanced')
        steps.append(element('summary', '', '如何切换登录方式'), element('small', '',
          '在 Apps 的「已连接」中找到 TAPD，打开连接管理，选择 API 登录。返回看板后点击「重新连接」。仅手选本地材料时可以继续扫码登录。'))
        line.append(steps)
        break
      }
    }
    if (links.childElementCount) {
      links.classList.add('fx-repair-jump')
      line.firstChild.append(links)
    }
  }

  return { panel, detail, settings, preview, batches, dispose: cleanup,
    async preflight(board) {
      const view = panel('运行前检查')
      view.body.classList.add('fx-repair-preflight')
      const status = element('strong', '', '正在读取调度配置和本地目录…')
      view.body.append(status)
      let completed = false
      await view.run(async () => {
        const { checks } = await request('preflight', { revision: board.automation.revision })
        const blocked = checks.filter(check => check.state === 'block').length
        status.textContent = blocked ? '有 ' + blocked + ' 项需要先处理' : '已检查项未发现阻塞'
        view.body.append(element('small', '', '本次只读快照，不同步、不预留、不启动任务。未检查项请在运行前另行核实。'))
        for (const { name, state, detail } of checks) {
          const line = section(name, element('span', { pass: 'fx-repair-ok', warn: 'fx-repair-message', block: 'fx-repair-error' }[state] || '',
            ({ pass: '通过', warn: '注意', block: '阻塞', info: '说明' })[state] + ' · ' + detail))
          if (!demo) checkActions(view, line, name, state, board)
          view.body.append(line)
        }
        completed = true
      })
      if (!completed) status.textContent = '未完成检查'
    },
    scheduling(board, guide) {
      if (!board.settings.assignee || board.settings.assignee === '@unassigned') {
        return settings(board, guide || { key: 'scope', title: '调度设置', help: '请核对工作流和筛选范围。' })
      }
      return automationSettings(panel, board, project(), signal, guide)
    },
    control: (board, op, single) => runControls(panel, board, op, project(), signal, single),
    checkRun: (item, kind) => checkRun(panel, item, project(), signal, kind),
    integrate: items => integrateApproved(panel, items, project(), request),
    review: (item, kind) => reviewForm(panel, request, item, kind, agent, project(), signal),
    compare: item => { comparePatches(panel, request, item); dialog.classList.add('fx-repair-inspector') },
    dispatch: items => dispatch(panel, request, project(), items, signal, agent),
  }
}

function choiceForMove(options, initial) {
  const select = element('select')
  for (const id of options) select.add(new Option(actions[id], id))
  if (options.includes(initial)) select.value = initial
  return select
}
