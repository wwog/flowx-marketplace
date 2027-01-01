import { randomBytes, randomUUID } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import { bot, imageType } from './api.mjs'
import { dispatch } from './updates.mjs'

const key = 'connection'

export function reset(storage) {
  storage.delete(key)
  storage.delete('delivery')
  storage.delete('offset')
  for (const [id] of storage.entries('agent:')) storage.delete(id)
}

export function connect(ctx, grant, nodes, health) {
  const { storage } = ctx
  const controller = new AbortController()
  const { signal } = controller
  let limitedUntil = 0
  function limit(error) {
    if (signal.aborted || !error?.retry) return
    limitedUntil = Math.max(limitedUntil, Date.now() + error.retry)
    health.deferNotices(limitedUntil)
  }
  const api = bot(grant.accessToken, error => {
    if (signal.aborted) return
    limit(error)
    health.undelivered('发送消息', error)
  })
  // Notices never enter the Agent queue or the normal send failure handler.
  const notifications = bot(grant.accessToken, limit)
  const saved = storage.get(key) ?? { binding: randomUUID(), groups: [] }
  const { binding } = saved
  let ticket, attached, backoff, stalled, warning = '', agentError = '', processing = false
  function check() {
    signal.throwIfAborted()
    if (!ctx.apps.isCurrent('telegram', grant) || !ctx.nodes.entry('telegram.send')) {
      throw new Error('请检查 Telegram 连接')
    }
  }
  function save(patch) {
    check()
    storage.set(key, { ...saved, ...patch })
    Object.assign(saved, patch)
    ctx.emit('flowx/nodes-changed')
  }
  function target(chatId) {
    check()
    if (!saved.owner) throw new Error('请先在「应用」 → Telegram 绑定本人')
    if (!chatId || chatId === saved.owner) return saved.owner
    if (!saved.groups.some(g => g.id === chatId)) throw new Error('请先在「应用」 → Telegram 授权此群组')
    return chatId
  }
  function attach() {
    const channel = ctx.agents.attachChannel(saved.chat, signal, {
      space: 'telegram', spaceOwner: grant.resourceIds[0] + ':' + saved.owner,
      async send(text, turn) {
        const messages = await api.sendText(target(), text, turn)
        return messages.map(m => String(m.message_id))
      },
    })
    agentError = ''
    attached = channel
    void drain()
  }

  // Only ordinary messages enter the durable FIFO. Interactive replies
  // must reach the current turn even when earlier messages are waiting.
  async function drain() {
    if (processing || !attached) return
    processing = true
    const channel = attached
    let head
    try {
      while (!signal.aborted) {
        const item = storage.entries('agent:')[0]
        if (!item) break
        const [id, msg] = item
        head = id
        check()
        if (msg.chat === saved.chat && !channel.received(msg.id)) {
          await channel.receive({
            id: msg.id, text: msg.text,
            loadImages: msg.photo ? async turn => {
              const bytes = await api.download(msg.photo, turn)
              return ['data:' + imageType(bytes) + ';base64,' + bytes.toString('base64')]
            } : undefined,
          }, { queued: true })
        }
        if (!signal.aborted) storage.delete(id)
        stalled = undefined
        agentError = ''
      }
    } catch (error) {
      // Keep the head of the queue until Agent records its ID. Retry on the
      // next poll, incoming message or setup, never in a tight loop.
      if (!signal.aborted) {
        agentError = '私聊消息等待处理，请检查 Codex 和项目权限。'
        if (head && stalled !== head) {
          stalled = head
          health.record('投递给智能体', error)
          void health.notice('Flowx 暂时无法把消息交给智能体。消息已排队，请检查智能体和项目权限，无需重复发送。')
        }
      }
    } finally {
      processing = false
    }
  }
  function agentMessage(msg, receivedAt, raw) {
    if (!saved.chat || raw.chat.type !== 'private' || msg.chatId !== saved.owner || msg.messageType === 'file') return
    const id = msg.chatId + ':' + msg.messageId
    const key = 'agent:' + msg.messageId.padStart(20, '0')
    const reply = !msg.attachment && !raw.forward_origin && {
      id, text: msg.text, receivedAt, createdAt: raw.date * 1000,
      replyTo: raw.reply_to_message && String(raw.reply_to_message.message_id),
    }
    const received = () => attached?.received(id) || !!storage.get(key)
    return {
      chat: saved.chat,
      tryApproval(onAccept) {
        // Only the host knows which commands belong to a live approval.
        return received() || (reply && attached?.respond({ ...reply, onAccept }, { approvalOnly: true }))
      },
      receive() {
        if (received() || (!msg.text.trim() && !msg.attachment)) return
        if (reply && attached?.respond(reply)) return
        storage.set(key, { id, chat: saved.chat, text: msg.text.trim(), photo: msg.attachment || null })
        void drain()
      },
    }
  }

  function record(chatId, { runId, workflow }, message) {
    if (!attached || signal.aborted || !workflow || chatId !== saved.owner) return
    attached.recordWorkflowMessage({ ...workflow, runId, ...message })
  }

  function ensureChat() {
    if (!saved.owner) return
    if (attached) return void drain()
    try {
      if (!saved.chat) {
        const project = ctx.agents?.channelProjects().find(item => item.self)?.id
        if (!project) {
          agentError = '私聊已绑定。未找到默认 Flowx 项目，请检查智能体设置后重新打开详情。'
          return
        }
        const create = ctx.agents.prepareChannel({ name: 'Telegram', title: 'Telegram · ' + grant.label,
          project, provider: 'codex' })
        save({ project, chat: create() })
      }
      attach()
    } catch {
      agentError = '私聊已绑定。请检查智能体和 Codex 提供者后重新打开详情。'
    }
  }

  function authorize(message) {
    const { from, chat, text = '' } = message
    if (!from || from.is_bot || !Number.isSafeInteger(from.id) || !Number.isSafeInteger(chat?.id)) return false
    const user = String(from.id)
    if (chat.type === 'private' && chat.id === from.id) {
      if (/^\/start(?:@\w+)?(?:\s|$)/.test(text)) {
        if (!saved.owner && ticket && ticket.expires > Date.now() && text === '/start ' + ticket.code) {
          ticket = undefined
          save({ owner: user, name: from.username ? '@' + from.username : from.first_name || user })
          ensureChat()
        }
        return false
      }
      return user === saved.owner
    }
    if (user !== saved.owner || !['group', 'supergroup'].includes(chat.type)) return false
    const id = String(chat.id)
    const allowed = saved.groups.some(group => group.id === id)
    if (text === '/flowx' || text.toLowerCase() === '/flowx' + grant.label.toLowerCase()) {
      if (!allowed) save({ candidate: { id, name: chat.title || id } })
      return false
    }
    if (/^\/\w+@\w+/.test(text) && !text.split(/\s/)[0].toLowerCase().endsWith(grant.label.toLowerCase())) return false
    return allowed
  }

  function settings(body) {
    check()
    const { action, group } = body
    if (!['status', 'setup'].includes(action) && body.binding !== binding) return { error: '连接已更换，请刷新详情。' }
    if (action === 'setup') ensureChat()
    if (ticket?.expires <= Date.now()) ticket = undefined
    if (!saved.owner && (action === 'pair' || (action === 'setup' && !ticket))) {
      ticket = { code: randomBytes(24).toString('base64url'), expires: Date.now() + 300000 }
    } else if (action === 'allow' && saved.candidate && saved.candidate.id === group) {
      save({ groups: [...saved.groups, saved.candidate], candidate: null })
    } else if (action === 'remove') {
      save({ groups: saved.groups.filter(g => g.id !== group) })
    } else if (!['status', 'setup'].includes(action)) return { error: '设置已变化，请刷新后重试。' }
    const link = ticket && ticket.expires > Date.now() && !saved.owner
      ? 'https://t.me/' + grant.label.slice(1) + '?start=' + ticket.code : ''
    // A workflow targets the private route. Navigation opens the shared chat.
    return { ...saved, route: saved.chat, chat: attached?.chat, link,
      warning: health.warning || warning || agentError, connected: !!attached }
  }

  const live = { binding, signal, api, saved, authorize, target, agentMessage, record, check, settings, limit,
    verified(label) {
      grant.label = label
      if (Date.now() >= limitedUntil) backoff?.abort()
    },
    agentChat: () => attached && { project: saved.project, chat: saved.chat },
    stop: () => controller.abort() }
  ensureChat()
  health.start(signal, text => {
    if (!saved.owner) return
    return notifications.sendText(target(), text, signal)
  })

  async function monitor() {
    let failures = 0
    while (!signal.aborted) {
      let stage = '收取消息'
      try {
        check()
        if (agentError && attached) void drain()
        const cursor = storage.get('offset')
        // Telegram can choose a random ID after a week without new updates.
        const offset = cursor && Date.now() - cursor.time < 6 * 86400000 ? cursor.next : 0
        const updates = await api.call('getUpdates', { offset, timeout: 25,
          allowed_updates: ['message', 'callback_query'] }, signal)
        const receivedAt = performance.timeOrigin + performance.now()
        check()
        if (!Array.isArray(updates)) throw new Error()
        stage = '处理消息'
        let next = offset
        warning = ''
        for (const update of updates) {
          if (!Number.isSafeInteger(update.update_id) || update.update_id < next) continue
          check()
          const issue = await dispatch(ctx, live, nodes, update, receivedAt)
          check()
          if (issue) warning = issue
          next = update.update_id + 1
          storage.set('offset', { time: Date.now(), next })
          storage.delete('delivery')
        }
        failures = 0
        health.polled()
        if (!updates.length) await delay(250, undefined, { signal })
      } catch (error) {
        if (signal.aborted) break
        limit(error)
        const retryInMs = health.retryDelay(++failures, error?.retry)
        const reason = health.record(stage, error, { attempt: failures, retryInMs })
        health.outage(reason)
        backoff = new AbortController()
        await delay(retryInMs, undefined, { signal: AbortSignal.any([signal, backoff.signal]) }).catch(() => {})
        backoff = undefined
      }
    }
  }
  void monitor().catch(() => { if (!signal.aborted) warning = '收取已中断，请重新检测。' })
  return live
}
