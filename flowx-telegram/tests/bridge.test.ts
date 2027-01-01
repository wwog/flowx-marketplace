import assert from 'node:assert/strict'
import test, { type TestContext } from 'node:test'
import { join } from 'node:path'
import { makeTempDir, sleep, writeGraph, writeSteps } from '../../../flowx/tests/helpers.ts'
import { BASE_ENABLED, type TestHost } from '../../../flowx/tests/host-helpers.ts'
import { loadHostConfig, startHost } from '../../../flowx/packages/host/src/index.ts'

const token = '123456:secret-test-token'
const post = { method: 'POST', headers: { 'x-flowx-apps': '1' } }
const root = '/api/apps/telegram/'
const png = Buffer.from('89504e470d0a1a0a01', 'hex')
async function until(check: () => unknown) {
  for (let tries = 0; tries < 300; ++tries) {
    if (await check()) return
    await sleep(10)
  }
  assert.fail('Timed out waiting for Telegram')
}

function message(text: string, user = 91, chat = user, extra = {}) {
  return { message: { text, from: { id: user, first_name: '本人' },
    chat: { id: chat, type: chat < 0 ? 'supergroup' : 'private', title: '测试群' },
    date: Math.floor(Date.now() / 1000), ...extra } }
}

async function fixture(t: TestContext, multiple = false) {
  const dir = makeTempDir()
  writeSteps(dir, 'wait', ['telegram.receive', { filter: 'ok' }])
  writeSteps(dir, 'ask', ['telegram.confirm', { question: '是否批准？' }])
  writeSteps(dir, 'send', ['telegram.send', { text: 'Hello', chatId: '{{input.chat}}' }])
  writeSteps(dir, 'manage', ['telegram.send', { text: 'First' }],
    ['telegram.edit', { messageId: '{{step1.messageId}}', text: 'Edited' }],
    ['telegram.delete', { messageId: '{{step2.messageId}}' }])
  writeSteps(dir, 'photo', ['telegram.send', { path: '{{input.path}}', messageType: 'image' }])
  writeSteps(dir, 'document', ['telegram.send', { path: '{{input.path}}', messageType: 'file', filename: 'test.txt' }])
  for (const id of multiple ? ['echo', 'also'] : ['echo']) writeGraph(dir, { id, title: id + ' 测试', graph: {
    nodes: [{ id: 'tg', type: 'trigger.telegram', config: { filter: '/echo' } },
      { id: 'send', type: 'telegram.send', config: { text: '{{input.text}}' } }],
    edges: [{ id: 'a', from: 'tg', to: 'send' }],
  } })
  const original = fetch
  const calls: any[] = []
  const polls: any[] = []
  const prompts: any[] = []
  const decisions: string[] = []
  const reviews: string[] = []
  let blocked = false, network = false, counter = 0, number = 0
  const bot = { is_bot: true, id: 123456, username: 'flowx_bot' }
  const checks: Array<Response | Promise<Response> | Error> = []
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    if (url.startsWith('http://127.0.0.1:')) return original(url, init)
    assert.equal(init.redirect, 'error')
    if (url === 'https://api.telegram.org/file/bot' + token + '/photos/1.png') return new Response(png)
    assert.ok(url.startsWith('https://api.telegram.org/bot' + token + '/'))
    const method = url.split('/').at(-1)
    const input = init.body instanceof FormData ? init.body : JSON.parse(String(init.body))
    if (method === 'getUpdates') return new Promise((resolve, reject) => {
      const signal = init.signal!
      signal.addEventListener('abort', () => reject(signal.reason), { once: true })
      polls.push({ signal, offset: input.offset, fail: (error: Error | Response) => error instanceof Error ? reject(error) : resolve(error),
        answer: (result: object[]) => resolve(Response.json({ ok: true, result })) })
    })
    calls.push({ method, input })
    if (network) throw new Error(url)
    if (method === 'getMe' && checks.length) {
      const result = checks.shift()
      if (result instanceof Error) throw result
      return result
    }
    const result = method === 'getMe' ? bot
      : method === 'getWebhookInfo' ? { url: blocked ? 'https://example.test' : '' }
      : method === 'getFile' ? { file_path: 'photos/1.png' } : { message_id: ++number }
    return Response.json({ ok: true, result })
  })
  let provider: { dispose(): void }
  // Reopen the same project as well as the same data directory on restart.
  const config = {
    ...loadHostConfig('flowx.config.json'), configDir: dir, dataDir: makeTempDir(), workflowsDir: dir,
    listen: { host: '127.0.0.1', port: 0 }, pluginConfigs: { 'flowx-apps': { useBundledClients: false } },
    externalPluginDirs: [join(import.meta.dirname, '..')],
    enabledPlugins: [...BASE_ENABLED, 'flowx-apps', 'flowx-agent', 'flowx-telegram'],
  }
  async function start() {
    const host = await startHost(config)
    const url: TestHost['url'] = (path, init = {}) => fetch(host.url + path, {
      method: init.method, headers: { 'content-type': 'application/json', ...init.headers },
      body: JSON.stringify(init.body),
    })
    const h = { host, url }
    provider = h.host.ctx.plugin({ name: 'test-provider', inject: ['agents'], apply(ctx) {
      ctx.agents.register({ id: 'codex', name: 'test', defaultChatMode: 'auto',
        modes: [{ id: 'ask', name: '由我批准', policy: 'ask' }, { id: 'auto', name: '帮我批准', policy: 'auto' }],
        models: async () => [{ id: 'model', name: 'Test', default: true, efforts: [], images: true }],
        async run(input, sink) {
          prompts.push(input)
          if (input.text === '审批测试') {
            sink.setAutoReview?.(async () => { reviews.push(input.text) })
            const answer = await sink.ask({ title: '读取工作区外文件', detail: 'private payload',
              session: { key: 'folder', hint: '同一目录' } }, sink.signal)
            decisions.push(answer.accept ? answer.scope! : 'reject')
            sink.item({ id: 'result', type: 'message', phase: 'final_answer', text: '任务结果' })
            return
          }
          if (input.text === '开发') {
            const answer = await sink.ask({ title: '批准命令？', kind: 'command',
              detail: 'echo token=private-value', session: { key: 'test', hint: '相同命令' } }, sink.signal)
            if (!answer.accept) return
            const choice = await sink.ask({ title: '选择', detail: '', questions: [
              { id: 'project', text: '哪个项目？', options: ['甲', '乙'] },
            ] }, sink.signal)
            sink.item({ id: 'done', type: 'message', text: answer.scope + '/' + choice.answers.project })
            return
          }
          sink.item({ id: '1', type: 'activity', text: 'internal' })
          sink.item({ id: '2', type: 'message', phase: 'final_answer', text: 'reply ' + input.text })
        },
      })
    } })
    return h
  }
  let h = await start()
  t.after(() => h.host.stop())
  const request = async (action: string, body = {}) => (await h.url(root + action, { ...post, body })).json()
  const status = () => request('settings', { action: 'status' })
  const settings = async (action: string, args = {}) => request('settings', { action, binding: (await status()).binding, ...args })
  async function update(data: any, id = ++counter) {
    await until(() => polls.length && !polls.at(-1).signal.aborted)
    const poll = polls.at(-1)
    if (data.message) data.message.message_id ??= id
    poll.answer([{ update_id: id, ...data }])
    await until(() => polls.at(-1) !== poll)
  }
  async function bind() {
    assert.equal((await request('bind', { token })).ok, true)
    const { link } = await settings('setup')
    assert.equal((await settings('setup')).link, link)
    const text = '/start ' + new URL(link).searchParams.get('start')
    await update(message(text, 42, -9))
    assert.equal((await status()).owner, undefined)
    await update(message(text))
    assert.equal((await status()).owner, '91')
    await update(message(text, 42))
    assert.equal((await status()).owner, '91')
    const enabled = await h.url('/api/workflows/echo/triggers', { method: 'PUT', body: { enabled: true } })
    assert.equal(enabled.status, 200, await enabled.text())
  }
  async function run(name: string, input = {}, status = 'completed') {
    const workflows = h.host.ctx.workflows
    const { runId } = await workflows.start(name, input)
    await until(async () => (await workflows.get(runId))!.status !== 'running')
    const result = (await workflows.get(runId))!
    assert.equal(result.status, status, JSON.stringify(result.error))
    return result
  }
  const transcript = async () => (await h.url('/api/agent/chats/' + (await status()).chat)).json()
  const texts = () => calls.filter(c => c.method === 'sendMessage').map(c => c.input.text)
  async function startApproval() {
    const { definitions, workflows } = h.host.ctx
    definitions.saveGraph({ id: 'review', title: '早报', nodes: [{ id: 'step', type: 'agent.call',
      config: { mode: 'ask', text: '审批测试', approvalChat: (await status()).route } }], edges: [] })
    const before = texts().length
    const { runId } = await workflows.start('review')
    await until(() => texts().length > before)
    assert.match(texts()[before], /工作流.*早报.*step.*允许此次.*拒绝此次.*帮我审批/s)
    return runId
  }
  function trigger(filter = '') {
    const { definitions } = h.host.ctx
    definitions.saveGraph({ id: 'other', nodes: [
      { id: 'tg', type: 'trigger.telegram', config: { filter } },
      { id: 'send', type: 'telegram.send', config: { text: '收到 {{input.text}}' } },
    ], edges: [{ id: 'link', from: 'tg', to: 'send' }] })
    definitions.setTriggersEnabled('other', true)
  }
  return { get h() { return h }, calls, prompts, polls, bind, update, run, request, status, settings, transcript,
    decisions, reviews, texts, startApproval, trigger, bot, checks,
    diagnostics: async () => (await h.url(root + 'diagnostics')).json(),
    app: async () => (await (await h.url('/api/apps')).json()).find((a: any) => a.id === 'telegram'),
    disableProvider() { provider.dispose() },
    hook(value: boolean) { blocked = value }, network(value: boolean) { network = value },
    async restart() { await h.host.stop(); h = await start() } }
}

test('Apps, private pairing, group authorization, redaction and lifecycle', async t => {
  const f = await fixture(t)
  f.hook(true)
  assert.match((await f.request('bind', { token })).error.message, /Webhook/)
  assert.equal(f.polls.length, 0)
  f.hook(false)
  await f.bind()
  const catalog = await (await f.h.url('/api/nodes')).json()
  assert.equal(catalog.nodes.filter((n: any) => n.plugin === 'flowx-telegram' && !n.builtin).length, 5)
  assert.equal(catalog.triggers.at(-1).type, 'trigger.telegram')
  assert.equal(f.h.host.ctx.triggers?.get('telegram')?.plugin, 'flowx-telegram')
  assert.equal((await f.h.url(root + 'settings', { method: 'POST', body: { action: 'status' } })).status, 403)
  assert.ok(!(await (await f.h.url('/api/apps')).text()).includes(token))
  assert.ok(!JSON.stringify(await f.status()).includes(token))
  await f.update(message('/flowx@flowx_bot', 42, -98))
  assert.ok(!(await f.status()).candidate)
  await f.update(message('/flowx@flowx_bot', 91, -98))
  assert.equal((await f.status()).candidate.id, '-98')
  await f.run('send', { chat: '-98' }, 'failed')
  await f.settings('allow', { group: '-98' })
  await f.run('send', { chat: '-98' })
  assert.equal(f.calls.at(-1).input.chat_id, '-98')
  assert.deepEqual((await f.transcript()).workflowMessages, [])
  await f.settings('remove', { group: '-98' })
  await f.run('send', { chat: '-98' }, 'failed')
  const managed = await f.run('manage')
  assert.deepEqual(f.calls.slice(-3).map(x => x.method), ['sendMessage', 'editMessageText', 'deleteMessage'])
  const { workflowMessages } = await f.transcript()
  assert.equal(workflowMessages.length, 1)
  assert.equal(workflowMessages[0].runs[0].runId, managed.runId)
  assert.equal(workflowMessages[0].status, 'deleted')
  assert.equal(workflowMessages[0].text, '')
  f.network(true)
  const failure = await f.run('send', { chat: '91' }, 'failed')
  assert.deepEqual((await f.transcript()).workflowMessages, workflowMessages)
  assert.ok(!JSON.stringify(await f.h.host.ctx.workflows.getEvents(failure.runId)).includes(token))
  const poll = f.polls.at(-1)
  assert.ok((await f.request('probe')).error)
  assert.ok(!poll.signal.aborted)
  f.network(false)
  assert.ok((await f.request('probe')).ok)
  assert.equal((await f.status()).owner, '91')
  await f.request('disconnect')
  assert.ok(f.polls.at(-1).signal.aborted)
  assert.equal(f.h.host.ctx.definitions.triggersEnabled('echo'), false)
  await f.request('bind', { token })
  assert.ok(!(await f.status()).owner)
})

test('regenerating private links invalidates the old one and auto-binds only the default project', async t => {
  const f = await fixture(t)
  assert.equal((await f.request('bind', { token })).ok, true)
  const first = await f.settings('setup')
  assert.equal('projects' in first, false)
  const next = await f.settings('pair', { project: 'forged' })
  assert.notEqual(next.link, first.link)
  const start = (link: string) => f.update(message('/start ' + new URL(link).searchParams.get('start')))
  await start(first.link)
  assert.ok(!(await f.status()).owner)
  await start(next.link)
  const data = await f.status()
  assert.equal(data.owner, '91')
  assert.equal(data.link, '')
  assert.ok(data.connected)
  const agent = await (await f.h.url('/api/agent')).json()
  assert.equal(agent.channels.length, 1)
  assert.equal(data.project, agent.projects.find((item: any) => item.self).id)
  assert.equal((await f.settings('setup')).chat, data.chat)
  assert.ok((await f.settings('agent', { project: '' })).error)
  const enabled = await f.status()
  const [owner] = f.h.host.ctx.agents.boundChannels(enabled.route)
  assert.ok(owner.current)
  assert.equal(owner.name, 'Telegram')
  await owner.send('direct', owner.signal)
  await until(() => f.calls.at(-1)?.input.text === 'direct')
  assert.equal(f.calls.at(-1)?.input.chat_id, '91')
  assert.equal(f.prompts.length, 0)
  assert.deepEqual((await f.transcript()).workflowMessages, [])
})

test('exclusive managed waits, attachments, persisted offset and message triggers', async t => {
  const f = await fixture(t)
  await f.bind()
  const first = await f.run('wait', {}, 'waiting')
  const second = await f.run('wait', {}, 'waiting')
  const before = f.polls.at(-1)
  await f.restart()
  assert.equal(before.signal.aborted, true)
  assert.equal(f.polls.at(-1).offset, before.offset)
  const { workflows } = f.h.host.ctx
  await f.update(message('ok', 42))
  await f.update(message('/echo ok', 91, 91, { photo: [{ file_id: 'photo' }] }))
  const data = (await workflows.get(first.runId))!.output as any
  assert.equal(data.messageType, 'image')
  assert.equal(data.size, png.length)
  await f.run('photo', { path: data.attachmentId })
  assert.ok(f.calls.at(-1).input.get('photo'))
  await f.update(message('ok', 91, 91, { document: { file_id: 'file', file_name: 'test.txt' } }))
  const file = (await workflows.get(second.runId))!.output as any
  assert.equal(file.filename, 'test.txt')
  await f.run('document', { path: file.attachmentId })
  assert.equal(f.calls.at(-1).input.get('document').name, 'test.txt')
  const runs = () => workflows.list({ definitionId: 'echo' })
  assert.equal((await runs()).length, 0)
  await f.update(message('/echo hello'), 99)
  await f.update(message('/echo hello'), 99)
  assert.equal((await runs()).length, 1)
  const { workflowMessages: rows, turns } = await f.transcript()
  assert.deepEqual(turns, [])
  assert.equal(f.prompts.length, 0)
  assert.deepEqual(rows.map((m: any) => [m.direction, m.runs[0].definitionId, m.text, m.imageCount, m.filename]), [
    ['received', 'wait', '/echo ok', 1, undefined], ['sent', 'photo', '', 1, undefined],
    ['received', 'wait', 'ok', 0, 'test.txt'], ['sent', 'document', '', 0, 'test.txt'],
    ['received', 'echo', '/echo hello', 0, undefined], ['sent', 'echo', '/echo hello', 0, undefined],
  ])
  assert.equal(rows[0].runs[0].runId, first.runId)
  assert.equal(rows[2].runs[0].runId, second.runId)
  assert.equal(rows[4].runs[0].runId, (await runs())[0].runId)
  assert.equal(rows[5].runs[0].runId, rows[4].runs[0].runId)
  assert.equal(f.calls.at(-1).input.text, '/echo hello')
  f.h.host.ctx.definitions.setTriggersEnabled('echo', false)
  await f.update(message('/echo hello'), 100)
  assert.equal((await runs()).length, 1)
})

test('one message starting multiple workflows links every run on one incoming row', async t => {
  const f = await fixture(t, true)
  await f.bind()
  const { definitions, workflows } = f.h.host.ctx
  definitions.setTriggersEnabled('also', true)
  definitions.setDisplayTitle('also', '另一个工作流')
  await f.update(message('/echo hello'))
  await workflows.waitForIdle()
  definitions.setDisplayTitle('also', '后来的名字')
  const rows = (await f.transcript()).workflowMessages
  assert.equal(rows.length, 3)
  assert.equal(rows[0].direction, 'received')
  assert.deepEqual(rows[0].runs.map((r: any) => r.workflowTitle).sort(), ['echo 测试', '另一个工作流'])
  assert.deepEqual(rows[0].runs.map((r: any) => r.runId).sort(), rows.slice(1).map((m: any) => m.runs[0].runId).sort())
  assert.equal(f.prompts.length, 0)
})

test('a failed journal write keeps the cursor and retries the original workflow, not a later wait', async t => {
  const f = await fixture(t)
  await f.bind()
  const { workflows } = f.h.host.ctx
  const before = f.polls.at(-1).offset
  t.mock.method(f.h.host.ctx.runStore, 'appendIfSeq', () => { throw new Error('temporary write failure') }, { times: 1 })
  await f.update(message('/echo ok'), 99)
  assert.equal(f.polls.at(-1).offset, before)
  const wait = await f.run('wait', {}, 'waiting')
  await f.update(message('/echo ok'), 99)
  assert.equal(f.polls.at(-1).offset, 100)
  assert.equal((await workflows.list({ definitionId: 'echo' })).length, 1)
  assert.equal((await workflows.get(wait.runId))?.status, 'waiting')
  await workflows.cancel(wait.runId)
})

test('confirmation is bound to the original sender, message, session and managed wait', async t => {
  const f = await fixture(t)
  await f.bind()
  const { runId } = await f.run('ask', {}, 'waiting')
  const { input } = f.calls.at(-1)
  const wait = (await f.h.host.ctx.workflows.listWaits({ onlyOpen: true }))[0]
  assert.ok(wait.managed)
  await assert.rejects(f.h.host.ctx.workflows.resume(wait.waitId, {}))
  await f.restart()
  const { workflows } = f.h.host.ctx
  function click(user: number, id: number, choice: number) {
    return f.update({ callback_query: { id: 'query', from: { id: user },
      message: { chat: { id: 91 }, message_id: id }, data: input.reply_markup.inline_keyboard[0][choice].callback_data } })
  }
  await click(42, 1, 0)
  await click(91, 2, 0)
  assert.equal((await workflows.get(runId))!.status, 'waiting')
  await click(91, 1, 1)
  await click(91, 1, 0)
  assert.equal(((await workflows.get(runId))!.output as any).approved, false)
  assert.deepEqual((await f.transcript()).workflowMessages.map((m: any) => [m.direction, m.text, m.runs[0].runId]),
    [['sent', '是否批准？', runId], ['received', '拒绝', runId]])
})

function reply(text: string, messageId = 1) {
  return message(text, 91, 91, { reply_to_message: { message_id: messageId } })
}

test('workflow approvals beat both an unrestricted wait and a catch-all trigger, without leaking into chat', async t => {
  const f = await fixture(t)
  await f.bind()
  const { definitions, workflows } = f.h.host.ctx
  f.trigger()
  definitions.saveGraph({ id: 'inbox', nodes: [{ id: 'any', type: 'telegram.receive', config: {} }], edges: [] })
  const inbox = await f.run('inbox', {}, 'waiting')
  const runId = await f.startApproval()
  assert.equal(f.prompts[0].channel, undefined)
  assert.doesNotMatch(f.texts()[0], /private payload|审批测试/)
  await f.update(reply('帮我审批'))
  await until(() => f.reviews.length === 1)
  assert.equal((await workflows.get(runId))!.status, 'running')
  assert.deepEqual(f.decisions, [])
  assert.equal((await workflows.get(inbox.runId))!.status, 'waiting')
  const allow = reply('允许此次')
  await f.update(allow)
  await until(() => f.decisions.length === 1)
  await workflows.waitForIdle()
  assert.equal((await workflows.get(runId))!.status, 'completed')
  await f.update(allow) // Same Telegram message delivered under a new update ID.
  assert.deepEqual(f.decisions, ['once'])
  assert.equal((await workflows.get(inbox.runId))!.status, 'waiting')
  assert.equal((await workflows.list({ definitionId: 'other' })).length, 0)
  assert.deepEqual((await f.transcript()).turns, [])
  assert.deepEqual((await f.transcript()).workflowMessages, [])
  assert.doesNotMatch(f.texts().join(' '), /任务结果/)
  await f.update(message('普通消息'))
  assert.equal((await workflows.get(inbox.runId))!.status, 'completed')
  await f.update(message('下一条'))
  await workflows.waitForIdle()
  assert.equal((await workflows.list({ definitionId: 'other' })).length, 1)
  assert.equal(f.texts().at(-1), '收到 下一条')
})

test('a catch-all Telegram workflow can approve its own Agent step after reconnect without triggering itself', async t => {
  const f = await fixture(t)
  await f.bind()
  const { definitions, workflows } = f.h.host.ctx
  const { chat, route } = await f.status()
  definitions.saveGraph({ id: 'bot', nodes: [
    { id: 'tg', type: 'trigger.telegram', config: {} },
    { id: 'step', type: 'agent.call', config: { text: '{{input.text}}', approvalChat: route } },
  ], edges: [{ id: 'link', from: 'tg', to: 'step' }] })
  definitions.setTriggersEnabled('bot', true)
  await f.update(message('审批测试'))
  await until(() => f.texts().length === 1)
  const runs = () => workflows.list({ definitionId: 'bot' })
  const [run] = await runs()
  assert.match(f.texts()[0], /工作流.*bot.*允许此次/s)
  f.network(true)
  assert.ok((await f.request('probe')).error)
  f.network(false)
  assert.ok((await f.request('probe')).ok)
  await until(() => f.texts().length === 2)
  assert.match(f.texts()[1], /自动重连/)
  assert.equal((await f.status()).chat, chat)
  assert.equal(definitions.triggersEnabled('bot'), true)
  // The first approval is still live. A reconnect must never send a second prompt.
  await f.update(reply('允许此次', 1))
  await until(async () => (await workflows.get(run.runId))!.status === 'completed')
  assert.deepEqual(f.decisions, ['once'])
  assert.equal((await runs()).length, 1)
  const history = await f.transcript()
  assert.deepEqual(history.turns, [])
  assert.deepEqual(history.workflowMessages.map((m: any) => m.text), ['审批测试'])
})

test('only an active private approval reserves exact commands from Telegram triggers', async t => {
  const f = await fixture(t)
  await f.bind()
  await f.update(message('审批测试'))
  await until(() => f.texts().length === 1)
  f.trigger()
  const { workflows } = f.h.host.ctx
  const runs = () => workflows.list({ definitionId: 'other' })
  await f.update(reply('允许此次', 999))
  await f.update(message('允许此次', 91, 91, { date: 1 }))
  assert.equal((await runs()).length, 0)
  assert.match(f.texts().at(-1), /没有可匹配/)
  await f.update(message('允许此次之后'))
  await f.update(message('允许此次', 91, 91, { forward_origin: { type: 'user' } }))
  await f.update(message('允许此次', 91, 91, { photo: [{ file_id: 'photo' }] }))
  assert.equal((await runs()).length, 3)
  assert.deepEqual(f.decisions, [])
  await f.update(reply('拒绝此次'))
  await until(() => f.decisions.length === 1)
  assert.deepEqual(f.decisions, ['reject'])
  assert.equal((await runs()).length, 3)
  await f.update(message('允许此次'))
  assert.equal((await runs()).length, 4)
  assert.equal(f.prompts.length, 1)
})

test('a pinned Telegram trigger retry cannot be reinterpreted as a newer approval', async t => {
  const f = await fixture(t)
  await f.bind()
  const { workflows, runStore } = f.h.host.ctx
  f.trigger('允许')
  const offset = f.polls.at(-1).offset
  t.mock.method(runStore, 'appendIfSeq', () => { throw new Error('temporary write failure') }, { times: 1 })
  const original = message('允许此次')
  await f.update(original, 90)
  assert.equal(f.polls.at(-1).offset, offset)
  assert.match(f.texts()[0], /自动重连/)
  const runId = await f.startApproval()
  await f.update(original, 90)
  assert.equal((await workflows.list({ definitionId: 'other' })).length, 1)
  assert.equal((await workflows.get(runId))!.status, 'running')
  assert.deepEqual(f.decisions, [])
  await f.update(reply('允许此次对话', 2), 91)
  await until(() => f.decisions.length === 1)
  assert.deepEqual(f.decisions, ['session'])
  await workflows.waitForIdle()
  assert.equal((await workflows.list({ definitionId: 'other' })).length, 1)
})

test('only the paired private chat answers the active Agent request, ahead of a queued turn', async t => {
  const f = await fixture(t)
  await f.bind()
  await f.update(message('/flowx@flowx_bot', 91, -98))
  await f.settings('allow', { group: '-98' })
  await f.update(message('开发'))
  const texts = () => f.calls.filter(c => c.method === 'sendMessage').map(c => c.input.text)
  await until(() => texts().length === 1)
  assert.match(texts()[0], /允许此次对话/)
  const original = await f.transcript()
  assert.doesNotMatch(texts()[0], /private-value/)
  await f.update(message('允许此次', 42))
  await f.update(message('允许此次', 91, -98))
  await f.update(message('普通消息'))
  await f.update(message('/echo hello'))
  assert.deepEqual(texts().slice(1), ['/echo hello'])
  const current = await f.transcript()
  assert.deepEqual(current.requests, original.requests)
  assert.equal(current.turns.length, 1)
  assert.deepEqual(current.workflowMessages.map((m: any) => [m.direction, m.afterTurn]),
    [['received', original.turns[0].id], ['sent', original.turns[0].id]])
  // Bind a same-second approval to the bot's original prompt, as required by Flowx.
  await f.update(message('允许此次对话', 91, 91, { reply_to_message: { message_id: 1 } }))
  await until(() => texts().length === 3)
  assert.match(texts()[2], /哪个项目？.*1\. 甲.*2\. 乙/s)
  await f.update(message('乙'))
  await until(() => texts().length === 5)
  assert.deepEqual(texts().slice(-2), ['session/乙', 'reply 普通消息'])
  assert.deepEqual(f.prompts.map(p => p.text), ['开发', '普通消息'])
})

test('a Telegram quote must identify the delivered prompt and forwarded commands are inert', async t => {
  const f = await fixture(t)
  await f.bind()
  await f.update(message('开发'))
  const texts = () => f.calls.filter(c => c.method === 'sendMessage').map(c => c.input.text)
  await until(() => texts().length === 1)
  await f.update(message('允许此次', 91, 91, { reply_to_message: { message_id: 999 } }))
  assert.match(texts()[1], /没有可匹配/)
  await f.update(message('允许此次', 91, 91, { forward_origin: { type: 'user' } }))
  await f.update(message('允许此次', 91, 91, { reply_to_message: { message_id: 1 } }))
  await until(() => texts().some(text => text.includes('哪个项目')))
  await f.update(message('1'))
  await until(() => texts().some(text => text.includes('once/甲')))
  assert.deepEqual(f.prompts.map(p => p.text), ['开发'])
})

test('Codex channel stays private and persists, waits and triggers take precedence', async t => {
  const f = await fixture(t)
  await f.bind()
  const project = (await (await f.h.url('/api/agent')).json()).projects[0].id
  const data = await f.status()
  assert.equal(data.project, project)
  assert.deepEqual((await (await f.h.url('/api/apps')).json())[0].agentChat, { project, chat: data.chat })
  assert.ok(data.connected, JSON.stringify(data))
  await f.update(message('private picture', 91, 91, { photo: [{ file_id: 'id' }] }))
  await until(() => f.calls.at(-1).input.text === 'reply private picture')
  assert.equal(f.prompts[0].channel.chat, data.chat)
  assert.equal(f.prompts[0].channel.project, data.project)
  assert.ok(f.prompts[0].channel.memoryScope)
  assert.equal(f.prompts[0].mode, 'auto')
  assert.equal(f.prompts[0].images.length, 1)
  const mode = await f.h.url('/api/agent/chats/' + data.chat + '/mode', { method: 'POST',
    headers: { 'x-flowx-agent': '1' }, body: { previous: 'auto', mode: 'ask' } })
  assert.equal(mode.status, 200)
  await f.restart()
  assert.equal((await f.status()).chat, data.chat)
  await f.update(message('/echo hello'))
  await f.run('wait', {}, 'waiting')
  await f.update(message('ok'))
  await f.update(message('private', 42))
  await f.update(message('group', 91, -10))
  assert.equal(f.prompts.length, 1)
  await f.update(message('new'))
  await until(() => f.prompts.length === 2)
  assert.equal(f.prompts[1].channel.chat, data.chat)
  assert.equal(f.prompts[1].mode, 'ask')
  await f.request('disconnect')
  assert.ok(f.polls.at(-1).signal.aborted)
  assert.equal(f.prompts.length, 2)
})

test('unaccepted private messages survive a provider outage and are delivered once in order after restart', async t => {
  const f = await fixture(t)
  await f.bind()
  f.disableProvider()
  await f.update(message('first'))
  await f.update(message('second'))
  assert.ok((await f.status()).warning)
  assert.equal(f.prompts.length, 0)
  await f.restart()
  await f.settings('setup')
  await until(() => f.calls.at(-1)?.input.text === 'reply second')
  assert.deepEqual(f.prompts.map(p => p.text), ['first', 'second'])
  await f.restart()
  await f.update(message('third'))
  await until(() => f.prompts.length === 3)
  assert.equal(f.prompts.at(-1).text, 'third')
})

test('a group accepts only its owner and an old wait cannot move to a replacement binding', async t => {
  const f = await fixture(t)
  await f.bind()
  await f.update(message('/flowx@flowx_bot', 91, -98))
  await f.settings('allow', { group: '-98' })
  const { definitions, workflows } = f.h.host.ctx
  definitions.saveGraph({ id: 'group', nodes: [
    { id: 'tg', type: 'trigger.telegram', config: { chatId: '-98', filter: '/news' } },
    { id: 'answer', type: 'telegram.send', config: { text: 'result', chatId: '{{input.chatId}}' } },
  ], edges: [{ id: 'a', from: 'tg', to: 'answer' }] })
  await f.update(message('/news', 42, -98))
  await f.update(message('/news@different_bot', 91, -98))
  await f.update(message('/news', 91))
  const runs = () => workflows.list({ definitionId: 'group' })
  assert.equal((await runs()).length, 0)
  await f.update(message('/news@flowx_bot', 91, -98))
  assert.equal((await runs()).length, 1)
  assert.equal(f.calls.at(-1).input.chat_id, '-98')
  const old = await f.run('wait', {}, 'waiting')
  const previous = (await f.status()).binding
  await f.bind()
  assert.notEqual((await f.status()).binding, previous)
  assert.deepEqual((await f.status()).groups, [])
  assert.ok((await f.request('settings', { action: 'pair', binding: previous })).error)
  const current = await f.run('wait', {}, 'waiting')
  await f.update(message('ok'))
  assert.equal((await workflows.get(old.runId))!.status, 'waiting')
  assert.equal((await workflows.get(current.runId))!.status, 'completed')
  await workflows.cancel(old.runId)
})

function rejected(code: number, seconds = 0) {
  return Response.json({ ok: false, error_code: code, description: 'private-body', parameters: { retry_after: seconds } },
    { status: code })
}

test('poll and manual failures keep one approval, cursor, wait and queue live and alert only the owner once', async t => {
  const f = await fixture(t)
  await f.bind()
  const state = await f.status()
  const epoch = f.h.host.ctx.apps.bindingEpoch('telegram')
  const wait = await f.run('wait', {}, 'waiting')
  await f.update(message('审批测试'))
  await until(() => f.texts().length === 1)
  const id = (await f.transcript()).requests[0].id
  await f.update(message('排队'))
  const cursor = f.polls.at(-1).offset
  for (const [i, e] of [new TypeError('private-url', { cause: { code: 'ENOTFOUND' } }), rejected(503), rejected(401)].entries()) {
    const poll = f.polls.at(-1)
    poll.fail(e)
    await until(async () => (await f.diagnostics()).failures.length === i + 1)
    assert.equal((await f.diagnostics()).failures[0].retryInMs, 1000 * 2 ** i)
    if (i === 2) assert.ok((await f.request('probe')).ok)
    await until(() => f.polls.at(-1) !== poll)
    assert.equal(f.polls.at(-1).offset, cursor)
  }
  const last = f.polls.at(-1)
  f.checks.push(new Error('private-token'))
  assert.equal((await f.request('probe')).error.code, 'VERIFY_RETRYING')
  assert.equal(last.signal.aborted, false)
  assert.equal((await f.app()).status, 'connected')
  assert.equal(f.h.host.ctx.apps.bindingEpoch('telegram'), epoch)
  assert.equal((await f.status()).binding, state.binding)
  assert.equal((await f.transcript()).requests[0].id, id)
  assert.equal((await f.transcript()).turns[0].status, 'running')
  assert.equal(f.texts().length, 2)
  assert.match(f.texts()[1], /ENOTFOUND.*自动重连/)
  assert.equal(f.calls.filter(c => c.method === 'sendMessage')[1].input.chat_id, state.owner)
  const diagnostics = await f.diagnostics()
  assert.ok(diagnostics.retrying)
  assert.equal(diagnostics.failures.length, 4)
  assert.doesNotMatch(JSON.stringify(diagnostics), /private-|secret-test-token|api.telegram.org/)
  await f.update(message('ok'))
  await f.update(reply('允许此次', 1))
  await until(() => f.texts().includes('reply 排队'))
  assert.deepEqual(f.decisions, ['once'])
  assert.deepEqual(f.prompts.map(p => p.text), ['审批测试', '排队'])
  assert.equal((await f.h.host.ctx.workflows.get(wait.runId))!.status, 'completed')
  assert.equal((await f.diagnostics()).retrying, false)
  assert.equal((await f.status()).warning, '')
})

test('probe pins bot identity, refreshes a renamed label and rechecks authentication before disabling a route', async t => {
  const f = await fixture(t)
  await f.bind()
  await f.update(message('/flowx', 91, -98))
  await f.settings('allow', { group: '-98' })
  const state = await f.status()
  const original = f.polls.at(-1)
  f.bot.username = 'new_bot'
  f.checks.push(rejected(401))
  assert.ok((await f.request('probe')).ok)
  assert.equal((await f.app()).label, '@new_bot')
  assert.deepEqual(await f.status(), state)
  assert.equal(f.polls.at(-1), original)
  assert.ok(!original.signal.aborted)
  f.checks.push(new Response('private-proxy-error', { status: 401 }))
  assert.equal((await f.request('probe')).error.code, 'VERIFY_RETRYING')
  assert.ok(!original.signal.aborted)
  assert.doesNotMatch(JSON.stringify(await f.diagnostics()), /private-proxy-error/)
  f.checks.push(rejected(401), new Error('private-network'))
  assert.equal((await f.request('probe')).error.code, 'VERIFY_RETRYING')
  assert.equal((await f.status()).route, state.route)
  assert.ok(!original.signal.aborted)
  f.checks.push(rejected(401), rejected(401))
  assert.ok((await f.request('probe')).error)
  assert.equal((await f.app()).status, 'unverified')
  assert.ok(original.signal.aborted)
  f.bot.id++
  assert.ok((await f.request('probe')).error)
  assert.equal((await f.app()).status, 'unverified')
  f.bot.id--
  assert.ok((await f.request('probe')).ok)
  assert.equal((await f.status()).binding, state.binding)
  assert.equal((await f.status()).route, state.route)
  assert.equal(f.polls.at(-1).offset, original.offset)
  await f.update(message('/flowx@new_bot', 91, -99))
  assert.equal((await f.status()).candidate.id, '-99')
})

test('missed replies produce one private reminder after restart and never leak across rebinding', async t => {
  const f = await fixture(t)
  await f.bind()
  f.network(true)
  await f.update(message('private-question'))
  await until(async () => !!(await f.transcript()).turns[0]?.error)
  assert.equal((await f.diagnostics()).failures[0].stage, '发送消息')
  f.network(false)
  await f.restart()
  await until(() => !f.polls.at(-1).signal.aborted)
  await f.update(message('ignored', 42))
  await f.update(message('ignored', 42))
  assert.equal(f.texts().length, 2)
  assert.match(f.texts()[1], /恢复收信.*未确认送达/)
  assert.doesNotMatch(f.texts()[1] + JSON.stringify(await f.diagnostics()), /private-|secret-test-token/)
  f.network(true)
  await f.request('probe')
  await until(async () => (await f.diagnostics()).failures[0]?.stage === '发送故障通知')
  f.network(false)
  await f.bind()
  await f.update(message('new'))
  await until(() => f.texts().at(-1) === 'reply new')
  assert.equal(f.texts().filter(s => s.includes('未确认送达')).length, 1)
  assert.deepEqual((await f.diagnostics()).failures, [])
})

test('late checks and a rate-limited poll cannot restart a disconnected session or notify its replacement', async t => {
  const f = await fixture(t)
  await f.bind()
  const held = Promise.withResolvers<Response>()
  f.checks.push(held.promise)
  const calls = f.calls.length
  const checking = f.request('probe')
  await until(() => f.calls.length > calls)
  const last = f.polls.at(-1)
  last.fail(rejected(429, 45))
  await until(async () => (await f.diagnostics()).retrying)
  assert.equal((await f.diagnostics()).failures.find((r: any) => r.stage === '收取消息').retryInMs, 45000)
  assert.ok((await f.request('probe')).ok)
  assert.equal(f.polls.at(-1), last)
  await f.request('disconnect')
  const count = f.polls.length
  held.resolve(rejected(503))
  assert.ok((await checking).error)
  assert.deepEqual((await f.diagnostics()).failures, [])
  assert.equal(f.polls.length, count)
  assert.deepEqual(f.texts(), [])
})
