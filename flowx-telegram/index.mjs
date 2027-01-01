import { failureReason, recheck, TelegramError, verify } from './src/api.mjs'
import { registerNodes } from './src/nodes.mjs'
import { connect, reset } from './src/session.mjs'

export const inject = ['apps', 'nodes', 'workflows', 'definitions', 'server']

export function apply(ctx) {
  if (typeof ctx.apps.channelHealth !== 'function') throw new Error('请先将 Flowx 更新至 0.1.25 或更高版本。')
  let live, health, latestProbe, ready = false, revision = 0
  function stop() {
    ++revision
    latestProbe = undefined
    live?.stop()
    live = undefined
  }
  function current() {
    if (!live) throw new Error('请先在「应用」连接 Telegram')
    live.check()
    return live
  }

  ctx.apps.register({
    diagnostics: () => health.diagnostics(),
    id: 'telegram', name: 'Telegram', category: '即时通讯', view: 'telegram',
    icon: new URL('./icon.svg', import.meta.url),
    description: '连接专用机器人，收发消息、启动工作流或与 Codex 对话。验证后将引导你绑定本人私聊。',
    token: {
      fields: [], verify,
      async probe(grant, invalid) {
        const attempt = latestProbe = Symbol()
        const session = live
        const current = () => attempt === latestProbe && live === session
        let profile
        try {
          profile = await recheck(grant, error => {
            if (current()) health.record('复核认证', error)
          })
        } catch (error) {
          if (!current()) throw error
          const reason = health.record('检测连接', error)
          if (error instanceof TelegramError && error.denied) invalid('机器人令牌连续两次被拒绝，请检查令牌。')
          if (!session) throw error
          session.limit(error)
          health.outage(reason)
          return 'retrying'
        }
        if (current() && profile.resourceIds[0] === grant.resourceIds[0]) session?.verified(profile.label)
        return profile
      },
      help: { label: '打开 BotFather', url: 'https://t.me/BotFather' },
      hint: '在 @BotFather 发送 /newbot 创建专用机器人，粘贴 Bot Token。请勿共用已配置 Webhook 或正在轮询的机器人。验证后请在详情页完成私聊绑定。',
    },
    agentChat() {
      return live?.agentChat()
    },
    checkConfig(grant, config, dynamic) {
      const state = ctx.storage.get('connection')
      if (!state?.owner) return '请在「应用」 → Telegram 绑定本人'
      const chat = config.chatId
      if (chat && !dynamic.has('chatId') && chat !== state.owner && !state.groups.some(g => g.id === chat)) {
        return '请在「应用」 → Telegram 授权此群组'
      }
    },
    onReset() {
      stop()
      health.reset()
      reset(ctx.storage)
    },
  })
  // Recovery may re-enter an idempotent receive before host-ready. Hold the
  // step until the saved token has been read, without waiting on Telegram.
  const startup = Promise.withResolvers()
  const nodes = registerNodes(ctx, async () => {
    await startup.promise
    return current()
  })
  function sync() {
    if (!ready) return
    if (!ctx.nodes.entry('telegram.send')) return stop()
    if (live) {
      try { live.check(); return } catch { stop() }
    }
    const attempt = ++revision
    return ctx.apps.connection('telegram').then(grant => {
      if (revision !== attempt || !grant || !ctx.apps.isCurrent('telegram', grant)) return
      live = connect(ctx, grant, nodes, health)
    }).catch(() => { if (revision === attempt) stop() })
  }
  ctx.on('flowx/host-ready', () => {
    health = ctx.apps.channelHealth(ctx.storage, 'Telegram', failureReason)
    ready = true
    startup.resolve(sync())
  })
  ctx.on('flowx/bindings-changed', sync)
  ctx.on('flowx/nodes-changed', sync)
  ctx.effect(() => () => {
    ready = false
    stop()
    startup.resolve()
  })
  ctx.server.route('POST', '/api/apps/telegram/settings', req => {
    ctx.apps.checkRequest(req)
    try {
      return current().settings(req.body ?? {})
    } catch {
      return { error: '连接不可用，请在「应用」重新检测。' }
    }
  })
}
