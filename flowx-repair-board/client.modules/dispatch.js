import { element, field, choice, button, checkbox, row, ticket, reference } from './ui.js'
import { linkFor } from './activity.js'

// 只分发用户逐张勾选的现有工单。由 Flowx 创建会话、控制并发、隔离工作区并发起合并审核。
export async function dispatch(panel, request, project, items, signal, agent) {
  const { body, run } = panel('分配 Agent 任务')
  body.append(element('small', '', '正在核对已绑定的本地项目…'))
  await run(async () => {
    const response = await fetch('/api/agent', { signal, cache: 'no-store', headers: { 'x-flowx-agent': '1' } })
    if (!response.ok) throw new Error('无法连接 Agent，请核对插件和本地项目设置')
    const data = await response.json()
    if (signal.aborted || !body.isConnected) return
    const bound = data.projects.filter(item => {
      const binding = item.bindings?.tapd
      return binding?.site === '' && binding.key === project
    })
    const agents = data.providers.filter(item => item.modes.some(mode =>
      ['read-only', 'ask'].includes(mode.id) && !mode.confirmation))
    if (!bound.length || !agents.length) throw new Error('请先在 Agent 设置中把本地代码项目绑定到当前 TAPD 项目，并启用可用的 Agent')
    const view = panel('分配 Agent 任务')
    const local = choice('本地项目', [['', '选择已绑定的本地项目'], ...bound.map(item => [item.id, item.name + ' · ' + item.cwd])],
      bound.length === 1 ? bound[0].id : '')
    const provider = choice('Agent', agents.map(item => [item.id, item.name]), agents[0].id)
    const action = choice('执行方式', [['analysis', '只读分析'], ['fix', '独立工作区修复']], 'analysis')
    const filter = element('input')
    filter.type = 'search'
    filter.placeholder = '按标题或编号定位'
    const list = element('div', 'fx-repair-form fx-repair-dispatch')
    const confirmed = element('div', 'fx-repair-form fx-repair-confirmed')
    const accept = checkbox('已核对工单、项目和执行方式，允许将所选缺陷正文交给当前 Agent')
    const caution = element('span', 'fx-repair-message')
    const count = element('strong')
    const selected = new Map()
    const candidates = items.filter(item => ['pending', 'repair', 'attention'].includes(item.stage) &&
      !item.hold && !item.preparation && !['approve', 'takeover', 'complete', 'candidate', 'revoke'].includes(item.review?.kind) &&
      !item.archived && !item.pending && !item.missing && !item.agent?.open && !item.agent?.uncertain)
    view.body.append(row(field('本地项目', local), field('Agent', provider), field('执行方式', action)),
      caution, field('选择工单（最多 8 张）', filter), count, list, confirmed, accept)
    const submit = view.action('加入宿主队列', async () => {
      const cards = [...selected.values()]
      if (!cards.length || cards.length > 8 || !accept.firstChild.checked || !local.value) {
        throw new Error('请重新核对选择和确认项')
      }
      const destination = { local: local.value, provider: provider.value, action: action.value }
      const results = panel('分发进度')
      const progress = element('strong')
      results.body.append(progress)
      const stop = button('停止后续分发', () => { stopped = true; stop.disabled = true })
      let stopped = false
      results.body.append(stop)
      results.close.disabled = true
      let dispatched = 0
      try {
        for (const item of cards) {
          if (stopped || signal.aborted) break
          progress.textContent = '正在分发 ' + (dispatched + 1) + ' / ' + cards.length
          const line = element('article', '', ticket(item))
          results.body.append(line)
          let requested = false
          try {
            // 每张重新检查会话、权限和卡片版本。回执不明确时停止，绝不自动补发。
            const issue = linkFor(project, item.id)
            const tasks = await post('/tasks/issue', issue, signal)
            if (tasks.some(task => task.workspace?.applying)) {
              line.append(element('small', 'fx-repair-message', '上次合并需要核实，已跳过'))
            } else if (tasks.some(task => ['queued', 'running'].includes(task.status))) {
              line.append(element('small', 'fx-repair-message', '已有任务，已跳过'))
            } else if (!stopped && !signal.aborted) {
              const claim = await request('dispatch', { card: reference(item), title: item.title, updated: item.updated, claim: true })
              if (!claim.batch) throw new Error('未取得分发预留，请确认看板版本')
              if (stopped || signal.aborted) {
                line.append(element('small', 'fx-repair-message', '未发出，请在运行队列核实并解除预留'))
                break
              }
              requested = true
              await post('/tasks/issue/start', { ...issue, ...destination }, signal)
              line.append(element('small', 'fx-repair-ok', '已交给 Agent，结束后请在运行队列核实并解除预留'))
            } else break
          } catch (error) {
            line.append(element('small', 'fx-repair-error', requested ? '请先核对 Agent 队列，本次停止后续分发' : error.message))
            if (requested) { stopped = true; break }
          }
          dispatched++
        }
      } finally {
        stop.remove()
        results.close.disabled = false
        progress.textContent = stopped ? '已停止后续分发，已发出的任务请在 Agent 中管理' : '本轮已处理 ' + dispatched + ' 张'
        void agent.refresh()
      }
    })
    function validate() {
      const fixing = action.value === 'fix'
      const supported = agents.find(item => item.id === provider.value)?.modes.some(mode =>
        mode.id === (fixing ? 'ask' : 'read-only') && !mode.confirmation)
      caution.textContent = !supported ? '当前 Agent 不支持此方式，请切换。' : fixing ?
        '将启动真实修复任务，允许在独立工作区修改代码。合并前需你审查，验收与提测另行确认。' :
        '只读分析会消耗模型额度。默认不改代码，分析完成后手动选择下一步。'
      submit.textContent = (fixing ? '确认独立修复' : '确认只读分析') + ' · ' + selected.size + ' 张'
      submit.disabled = !supported || !local.value || !selected.size || !accept.firstChild.checked
      count.textContent = '已选 ' + selected.size + ' / 8 · 可处理 ' + candidates.length + ' 张'
      // 搜索结果可以滚动，确认区始终列出这次实际发给模型的工单。
      confirmed.replaceChildren()
      if (selected.size) {
        confirmed.append(element('strong', '', '本次分发清单'))
        for (const item of selected.values()) confirmed.append(element('small', '', ticket(item)))
      }
      for (const box of list.querySelectorAll('input[type=checkbox]')) box.disabled = !box.checked && selected.size >= 8
    }
    function render() {
      list.replaceChildren()
      const query = filter.value.trim().toLowerCase()
      for (const item of candidates) {
        if (!ticket(item).toLowerCase().includes(query)) continue
        const pick = checkbox(ticket(item), selected.has(item.id))
        pick.onchange = () => {
          if (pick.firstChild.checked) selected.set(item.id, item)
          else selected.delete(item.id)
          accept.firstChild.checked = false
          validate()
        }
        list.append(pick)
      }
      if (!list.childElementCount) list.append(element('small', '', candidates.length ?
        '没有匹配项，清空搜索可重新选择' : '当前筛选下没有可分发的缺陷，请核对看板筛选和执行状态'))
      validate()
    }
    filter.oninput = render
    action.onchange = provider.onchange = local.onchange = () => { accept.firstChild.checked = false; validate() }
    accept.onchange = validate
    render()
  })
}

async function post(path, body, signal) {
  const response = await fetch('/api/agent' + path, {
    signal, method: 'POST', headers: { 'content-type': 'application/json', 'x-flowx-agent': '1' },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error('Agent 请求未确认，请核对已有任务')
  return response.json()
}
