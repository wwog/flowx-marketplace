import { incidentKind, incidentLabels } from './lessons.js'
import { element, field, choice, checkbox, button, reference, when, ticket } from './ui.js'
import { checkCleanup, boundProjects } from './automation.js'

export const decisions = {
  release: '解除预留', handoff: '等待接管', candidate: '登记候选', approve: '同意代码', revoke: '撤销认可', return: '退回修复',
  takeover: '我来处理', complete: '确认人工结果', lesson: '编辑经验',
}

export function reviewHistory(body, card) {
  for (const event of [...(card.reviews || [])].reverse()) {
    const block = element('article')
    block.append(element('strong', '', decisions[event.kind]), element('small', '', when(event.at)))
    if (event.batch) block.append(element('small', '', ['批次 ' + event.batch.slice(0, 8),
      event.elapsedSeconds != null && '总用时 ' + event.elapsedSeconds + ' 秒',
      event.calls != null && '调用 ' + event.calls + ' 次'].filter(Boolean).join(' · ')))
    if (event.branch) block.append(element('code', '', event.branch + ' · ' + event.branchCommit))
    if (event.batch && event.lessonRefs?.length) block.append(element('small', '', '提供经验 · ' + event.lessonRefs.map(ref => '#' + ref.id).join('、')))
    for (const value of [event.commit, event.outcome, event.memo, event.evidence, event.slow && '处理过程太慢']) {
      if (value) block.append(element('span', '', value))
    }
    body.append(block)
  }
}

// 仅展示当前筛选内的候选。按页面顺序集成，任何范围变化都要重新确认。
export function integrateApproved(panel, items, project, request, initial = [], message = '') {
  const view = panel('集成已认可的候选')
  if (!items.length) {
    view.body.append(element('p', '', '当前筛选没有待集成的本地候选。请先审阅代码并核对仓库绑定。'))
    return
  }
  if (message) view.body.append(element('pre', 'fx-repair-patch', message))
  const list = element('div', 'fx-repair-form fx-repair-dispatch')
  const summary = element('code')
  const consent = checkbox(project === 'demo' ? '已确认所选样例，仅模拟集成，不访问 Git' : '已确认选中工单及顺序，允许创建独立本地分支和去重引用')
  const picks = items.map(item => {
    const pick = checkbox(ticket(item) + ' · ' + item.review.commit.slice(0, 12) + ' · 基线 ' + item.review.base.slice(0, 12), initial.includes(item.id))
    list.append(pick)
    pick.onchange = () => { view.body.querySelector('pre')?.remove(); consent.firstChild.checked = false; refresh() }
    return { item, box: pick.firstChild }
  })
  const selected = () => picks.filter(pick => pick.box.checked).map(pick => pick.item)
  view.body.append(element('small', '', '按下列顺序每单一个提交。最多 8 张，须基于当前 HEAD 且文件互不重叠。保留当前分支、工作区及暂存区，不推送、不送验。'),
    list, summary, consent)
  const references = () => selected().map(item => ({ ...reference(item), commit: item.review.commit }))
  // 检查后重新打开确认面板，仅预选与其他单据没有共享文件的候选，绝不自动提交子集。
  const preview = view.action('检查文件重叠', async () => {
    const { independent, conflicts } = await request('previewIntegration', { cards: references() })
    const lines = conflicts.map(({ path, ids }) => ids.map(id => '#' + id).join('、') + ' · ' + path)
    const result = conflicts.length ? '已取消勾选以下共享文件的工单，保留 ' + independent.length + ' 张。请核对范围。' :
      '所选 ' + independent.length + ' 张没有共享文件。创建分支前将再次检查。'
    integrateApproved(panel, items, project, request, independent, [result, ...lines].join('\n'))
  }, 'fx-btn-ghost')
  const submit = view.action(project === 'demo' ? '模拟创建分支' : '创建本地集成分支', async () => {
    await view.saved('integrate', { cards: references(), checked: consent.firstChild.checked }, '已创建本地分支 · ' + summary.textContent)
  })
  function refresh() {
    const cards = selected()
    const first = cards[0]?.review
    summary.textContent = first ? 'repair-board/' + project + '/' + first.commit.slice(0, 12) : '请选择候选'
    for (const { item, box } of picks) box.disabled = !box.checked && (cards.length >= 8 || Boolean(first && first.base !== item.review.base))
    preview.disabled = !first
    submit.disabled = !first || !consent.firstChild.checked
  }
  consent.onchange = refresh
  refresh()
}

// 确认复用与解除占用分开，未勾选的处置说明仅存本单。
export function handlingFields(view, item, prepared) {
  if (!prepared?.run) return () => ({})
  const memo = element('textarea')
  memo.maxLength = 400
  const reuse = checkbox('下次同项目、同仓库遇到此类异常时显示这条建议，仅供人工参考')
  memo.oninput = () => { reuse.firstChild.checked = false }
  view.body.append(element('strong', '', '异常处置 · ' + incidentLabels[incidentKind(prepared)]))
  for (const entry of item.advice || []) view.body.append(element('small', '', '参考 #' + entry.id + ' · ' + entry.memo))
  view.body.append(field('这次怎么处理，下次怎么判断（选填，请脱敏）', memo), reuse)
  return () => ({ handling: memo.value, reuse: reuse.firstChild.checked })
}

// 读取版本后再打开表单。提交期间用原面板的互斥和失败保留机制，过期结果不能覆盖新卡片。
export async function reviewForm(panel, request, item, kind, agent, project, signal) {
  const loading = panel(decisions[kind] || '会话材料')
  loading.body.append(element('small', '', '正在核对工单…'))
  await loading.run(async () => {
    const ref = reference(item)
    if (kind === 'recoverCandidate') {
      const prepared = item.preparation || item.hold?.recovery
      const report = await checkCleanup({ ...item, preparation: prepared }, project, signal)
      if (report.busy) throw new Error(report.message)
      const view = panel('找回中断前的候选')
      const check = checkbox('已核实关联任务全部结束，工作区、设备及临时诊断均已处理')
      view.body.append(element('strong', '', ticket(item)), element('code', '', prepared.proposed.ref),
        element('code', '', prepared.proposed.commit), element('p', 'fx-repair-message', report.message),
        element('p', '', '只读核对 Git 引用、父提交和工单版本。匹配后仅补记为待审阅，不会修改代码或合并。'), check)
      const handling = handlingFields(view, item, prepared)
      view.action('核对并补记', () => view.saved('recoverCandidate', { card: ref, batch: prepared.batch,
        ...handling(), checked: check.firstChild.checked }, '已补记候选，请审阅代码'))
      return
    }
    if (kind === 'recoverIntegration') {
      const view = panel('核对集成回执')
      view.body.append(element('strong', '', ticket(item)), element('p', '', '仅读取本地 Git。找到唯一匹配的分支和相同差异后，补记到本机看板，不会创建分支或改变送验状态。'))
      const handling = handlingFields(view, item, prepared)
      view.action('核对并补记', () => view.saved('recoverIntegration', { card: ref }, '已补记本地集成回执'))
      return
    }
    if (kind === 'diff') {
      const { diff } = await request('candidateDiff', { card: ref })
      const view = panel('本地候选差异')
      view.body.closest('dialog')?.classList.add('fx-repair-inspector')
      const patch = element('pre', 'fx-repair-patch')
      for (const line of diff.split('\n')) {
        patch.append(element('div', line.startsWith('+') ? 'fx-repair-ok' : line.startsWith('-') ? 'fx-repair-error' : '', line))
      }
      view.body.append(element('code', '', item.candidate.commit), patch)
      return
    }
    if (kind === 'release') {
      const report = (item.preparation.run || item.preparation.dispatch) && await checkCleanup(item, project, signal)
      if (report?.busy) throw new Error(report.message)
      const view = panel(decisions.release)
      const cleanup = item.preparation.cleanup
      if (cleanup) view.body.append(element('p', cleanup.verified ? 'fx-repair-ok' : 'fx-repair-message', cleanup.message))
      if (report && !cleanup?.verified) view.body.append(element('p', 'fx-repair-message', report.message))
      const check = checkbox(item.preparation.emulator ? '已核实宿主任务停止、设备空闲、临时日志与工作区已处理，可释放模拟器' :
        '已核实工作流、工作区和提交，本单没有尚在执行的任务')
      view.body.append(element('strong', '', '#' + item.id + ' · ' + item.title), check,
        element('small', '', item.preparation.run ? '解除后交由人工核实，不会自动重试，也不会清理工作区。' :
          '此操作只取消批次预留，旧批次将无法回传。不会停止 Agent 或清理工作区。'))
      const handling = handlingFields(view, item, item.preparation)
      view.action(decisions.release, () => view.saved('release', {
        card: ref, batch: item.preparation.batch, ...handling(), checked: check.firstChild.checked,
      }, '已解除预留'))
      return
    }
    if (kind === 'brief') {
      const query = { card: ref, title: item.title, updated: item.updated }
      const result = await request('brief', query)
      const view = panel('会话材料')
      const text = element('textarea')
      text.rows = 14
      text.value = result.text
      view.body.append(field('会话草稿 · 可删改，复制前请去掉敏感信息', text))
      view.body.append(button('全选材料', () => { text.focus(); text.select() }))
      if (item.review?.kind !== 'takeover') return
      if (project === 'demo') {
        view.action('模拟打开项目', () => {
          const preview = panel('示例项目 · 待发送草稿')
          preview.body.append(element('small', '', '仅模拟粘贴后的效果，未访问剪贴板或发送消息。'),
            element('pre', '', text.value))
        })
        return
      }
      const projects = await boundProjects(project, signal).catch(() => [])
      if (!projects.length) {
        view.body.append(element('small', '', '暂未找到绑定项目，请手动复制材料。'))
        return
      }
      const local = choice('接管项目', [['', '请选择'], ...projects.map(entry => [entry.id, entry.name])],
        projects.length === 1 ? projects[0].id : '')
      view.body.append(field('接管项目', local), element('small', '', '会覆盖系统剪贴板。打开后请核对项目和已有草稿，选择只读模式并手动粘贴。不会自动发送。'))
      view.action('复制并打开项目', async () => {
        if (!local.value || !text.value.trim()) throw new Error('请核对项目和材料')
        const latest = await request('brief', query)
        const bound = await boundProjects(project, signal)
        if (latest.text !== result.text || !bound.some(entry => entry.id === local.value)) {
          throw new Error('工单材料或项目绑定已变化，请重新打开')
        }
        if (signal.aborted || !text.isConnected) return
        try {
          await navigator.clipboard.writeText(text.value)
        } catch {
          throw new Error('剪贴板不可用，请全选后手动复制材料')
        }
        if (signal.aborted || !text.isConnected) return
        await agent.openProject(local.value)
        view.dismiss()
      })
      return
    }
    const { card, issue, version } = await request('detail', { card: ref })
    if (card.revision !== ref.revision || item.title !== issue.title || item.updated !== issue.updated) {
      throw new Error('工单有更新，请先同步后再处理')
    }
    const view = panel(decisions[kind])
    const { body } = view
    body.append(element('strong', '', '#' + item.id + ' · ' + issue.title))
    if (kind === 'lesson') {
      const tag = element('input')
      tag.value = item.lesson?.tag ?? item.plan?.tags[0] ?? ''
      tag.maxLength = 40
      const text = element('textarea')
      text.maxLength = 400
      text.value = item.lesson?.text || ''
      const phrase = element('input')
      phrase.maxLength = 40
      phrase.value = item.lesson?.phrase || ''
      const days = choice('有效期', [['0','长期'], ['30','30 天'], ['90','90 天']], String(item.lesson?.days || 0))
      const enabled = checkbox('确认适用范围并启用，取消勾选保存将停用', false)
      if (item.lesson?.testFailed || item.lessonFeedback?.failed.length) body.append(element('strong', 'fx-repair-message',
        '有关联测试打回，请先核对原因。保存将建立新版经验，历史反馈仍保留在原工单。'))
      if (item.lesson?.expires) body.append(element('small', '', '原到期时间 · ' + when(item.lesson.expires)))
      if (item.lesson?.draft) body.append(element('small', '', (item.lesson.compared ? '草稿来自 AI 复盘。' : '草稿取自人工处理说明。') +
        '请去掉个案和敏感信息，补充适用条件后再确认。'))
      body.append(field('适用的计划标签', tag), field('无计划标签时，标题须包含此短语（选填，至少 2 字）', phrase),
        element('small', '', '留空时只按同项目的计划标签引用。有标签的工单始终按标签精确匹配。'),
        field('经验与适用条件（请脱敏）', text), field('有效期（从本次保存起算）', days), enabled)
      if (item.lesson) view.action('删除经验', async () => {
        if (window.confirm('删除这条经验？工单审阅历史会保留。')) await view.saved('lesson', { card: ref, remove: true }, '经验已删除')
      }, 'fx-btn-ghost')
      view.action('保存', () => view.saved('lesson', { card: ref, tag: tag.value, text: text.value,
        phrase: phrase.value, days: Number(days.value), enabled: enabled.firstChild.checked }, '经验已更新'))
      return
    }
    const memo = element('textarea')
    memo.maxLength = 2000
    const base = element('input')
    const commit = element('input')
    const evidence = element('textarea')
    const outcome = choice('处理结果', ['已解决', '无需修改', '服务端处理', '预期变化'].map(value => [value, value]), '已解决')
    const slow = checkbox('方案正确，但处理过程太慢')
    const check = checkbox(['takeover', 'return'].includes(kind) ? '已确认没有运行或排队中的关联任务' : '已核对本单代码和提交归属')
    if (kind === 'candidate') {
      body.append(field('基线提交（可选）', base), field('本单候选提交', commit), field('验证范围、清理结果及遗留风险', evidence))
    }
    if (kind === 'complete') body.append(field('处理结果', outcome), field('人工最终提交（自动对照请填完整编号）', commit),
      element('small', '', '同版本接管解决后，400 字以内的说明可形成未启用的经验草稿。请脱敏后填写。'))
    if (['approve', 'revoke'].includes(kind)) {
      commit.value = item.review?.commit || item.commit || ''
      body.append(element('code', '', commit.value), element('small', '', '只更新本地代码意见，不合并、不验收、不提测。'))
      if (kind === 'approve') body.append(slow)
    }
    if (['takeover', 'return'].includes(kind)) body.append(element('p', 'fx-repair-message',
      '只记录本地决定。待验收的工单将同时退回并重置检查清单。请先在宿主停止关联任务。'))
    body.append(field(({ candidate: '根因与修改方案', return: '退回原因', complete: '最终方案或处理说明' })[kind] || '补充说明（可选）', memo))
    if (!['complete', 'revoke'].includes(kind)) body.append(check)
    view.action(kind === 'approve' ? '同意并下一单' : decisions[kind], async () => {
      await agent.refresh()
      const task = agent.get(project, item.id)
      if (task?.open || task?.uncertain) throw new Error('请先在宿主核实关联任务')
      await view.saved('decision', { card: ref, version, kind, memo: memo.value, commit: commit.value,
        outcome: outcome.value, base: base.value, evidence: evidence.value, slow: slow.firstChild.checked,
        checked: check.firstChild.checked }, '已保存 · ' + decisions[kind])
    })
  })
}

// 临时查看同一基线下的两份补丁。只统计明确的增删行，不向服务端保存源码。
export function comparePatches(panel, request, item) {
  const { body, action } = panel('对照本单补丁')
  const demo = Boolean(body.closest('.fx-repair-demo'))
  const editors = []
  const summary = element('small')
  body.append(element('small', '', '仅对照同一基线下的本单差异。没有候选时可留空左栏。普通对照不发送给 AI，看板不保存补丁。'))
  const columns = element('div', 'fx-repair-compare')
  // 统计全部差异，渲染行数单独限制。数量变化只作为复核线索。
  function summarize() {
    if (!editors.every(editor => editor.stats)) { summary.textContent = ''; return }
    const [before, after] = editors.map(editor => editor.stats)
    const changed = after.plus + after.minus - before.plus - before.minus
    summary.textContent = '人工方案增删总行数' + (changed === 0 ? '不变' :
      (changed > 0 ? '增加 ' : '减少 ') + Math.abs(changed) + ' 行') + '。请结合处理原因判断是否值得沉淀经验。'
  }
  for (const label of ['候选方案', '最终方案']) {
    const input = element('textarea')
    input.rows = 6
    input.maxLength = 120000
    const output = element('pre', 'fx-repair-patch')
    const count = element('small')
    const editor = { input }
    editors.push(editor)
    input.oninput = () => {
      let plus = 0, minus = 0, hunk = false, seen = false
      const lines = input.value.split('\n')
      const fragment = document.createDocumentFragment()
      for (const [index, line] of lines.entries()) {
        if (line.startsWith('diff --git ')) hunk = false
        if (line.startsWith('@@ ')) hunk = seen = true
        const add = hunk && line.startsWith('+')
        const remove = hunk && line.startsWith('-')
        if (add) plus++
        if (remove) minus++
        if (index < 1500) fragment.append(element('div', add ? 'fx-repair-ok' : remove ? 'fx-repair-error' : '', line))
      }
      editor.stats = seen ? { plus, minus } : undefined
      summarize()
      count.textContent = seen ? '+' + plus + '  −' + minus + (lines.length > 1500 ? ' · 预览前 1500 行' : '') : '未识别差异段'
      output.replaceChildren(fragment)
    }
    const column = element('div')
    column.append(field(label, input), count, output)
    columns.append(column)
  }
  body.append(columns, summary)
  if (item.result?.commit || (demo && item.result?.memo)) action(demo ? '填入示例差异与处理说明' : '从绑定仓库读取本单差异', async () => {
    if (editors.some(editor => editor.input.value)) throw new Error('请先清空已填写的补丁，以免覆盖')
    const data = await request('comparison', { card: reference(item) })
    for (const [index, value] of [data.candidate, data.result].entries()) {
      const { input } = editors[index]
      input.value = value
      input.oninput()
    }
  })
  if (item.result?.outcome !== '已解决') return
  const explanation = element('textarea')
  explanation.rows = 3
  explanation.value = [item.report?.kind === 'handoff' && item.report.version === item.result.version && item.report.memo,
    item.result.memo].filter(Boolean).join('\n')
  const check = checkbox(demo ? '仅模拟复盘，不发送任何内容' : '已检查并脱敏，同意将两栏全文及处理说明发送到独立 Codex 会话')
  const amount = element('small')
  const send = action(demo ? '模拟复盘' : 'AI 复盘一次', async () => {
    const data = await request('compareLesson', { card: reference(item), checked: check.firstChild.checked,
      candidate: editors[0].input.value, result: editors[1].input.value, explanation: explanation.value })
    const view = panel('复盘建议')
    view.body.append(element('strong', '', '方案差异'), element('p', '', data.finding),
      element('strong', '', '仍需核实'), element('p', '', data.uncertainty))
    if (!data.lesson) {
      view.body.append(element('small', '', '依据不足，未提取可复用经验。'))
      return
    }
    const draft = element('textarea')
    draft.value = data.lesson
    draft.maxLength = 400
    const tag = element('input')
    tag.value = item.lesson?.tag || item.plan?.tags?.[0] || ''
    tag.maxLength = 40
    view.body.append(field('适用标签', tag), field('候选经验（请核对并脱敏）', draft),
      element('small', '', '保存后默认停用。在复盘中心编辑并确认后才能用于其他工单。'))
    if (item.lesson) view.body.append(element('strong', 'fx-repair-message', '保存将替换现有经验并停用原内容。'), element('p', '', item.lesson.text))
    view.action(item.lesson ? '替换为停用草稿' : '保存停用草稿', () => view.saved('lesson', {
      card: reference(item), text: draft.value, tag: tag.value, compared: true,
    }, '已保存复盘草稿'))
  }, 'fx-btn-ghost')
  function refresh() {
    const [candidate, result] = editors.map(editor => editor.input.value)
    const size = candidate.length + result.length + explanation.value.length
    amount.textContent = size + ' / 24000 字' + (demo ? ' · 仅当前演示' : ' · 可删减无关上下文。宿主会保留会话记录。')
    send.disabled = !check.firstChild.checked || size > 24000 || !result.trim() || !(candidate.trim() || explanation.value.trim())
  }
  for (const input of [...editors.map(editor => editor.input), explanation]) {
    const update = input.oninput
    input.oninput = () => { update?.(); check.firstChild.checked = false; refresh() }
  }
  check.onchange = refresh
  body.append(element('strong', '', '可选的 AI 复盘'), field('排查结论和人工处理说明', explanation), amount, check)
  refresh()
}
