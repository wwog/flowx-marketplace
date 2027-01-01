import { open } from 'node:fs/promises'
import { basename, isAbsolute } from 'node:path'

const limit = 8 * 1024 * 1024
const tooLarge = '附件不能超过 8 MB'
const networkCodes = new Set(['ENOTFOUND', 'EAI_AGAIN', 'ECONNRESET', 'ECONNREFUSED', 'ETIMEDOUT',
  'ENETUNREACH', 'EHOSTUNREACH', 'UND_ERR_SOCKET', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT'])
const writes = new Set(['sendMessage', 'sendPhoto', 'sendDocument', 'editMessageText', 'deleteMessage'])

export class TelegramError extends Error {
  constructor(code, retry, denied = false) {
    super(({
      400: 'Telegram 拒绝请求，请检查聊天、消息及文件格式。',
      401: 'Telegram 拒绝认证，请重新检测连接。',
      403: '机器人无权访问此聊天，请检查群组权限或屏蔽设置。',
      409: '机器人已被其他轮询程序或 Webhook 占用，请使用专用机器人。',
      429: 'Telegram 请求过于频繁，请稍后再试。',
    })[code] || '无法确认 Telegram 请求结果，请检查网络及聊天记录后再试。')
    this.code = code
    this.denied = denied
    this.retry = Number.isSafeInteger(retry) && retry > 0 ? Math.min(retry, 86400) * 1000 : 0
  }
}

export function failureReason(error) {
  if (error?.name === 'TimeoutError') return '请求超时'
  if (!(error instanceof TelegramError)) return
  if (error.code === 0) return error.network || '网络请求或响应异常'
  return 'Telegram ' + error.code + ' · ' + error.message
}

export function bot(token, onWriteFailure) {
  if (!/^\d+:[\w-]+$/.test(token)) throw new Error('无效的 Bot Token')
  // The credential is in the path. Never propagate URL, body or fetch exceptions.
  async function call(method, body, signal) {
    try {
      const upload = body instanceof FormData
      const res = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
        method: 'POST', redirect: 'error', credentials: 'omit',
        headers: upload ? {} : { 'content-type': 'application/json' },
        body: upload ? body : JSON.stringify(body),
        signal: AbortSignal.any([signal, AbortSignal.timeout(method === 'getUpdates' ? 40000 : 20000)]),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || data?.ok !== true) {
        const code = Number.isInteger(data?.error_code) && data.error_code >= 400 && data.error_code <= 599
          ? data.error_code : res.ok ? 0 : res.status
        // Proxies can return their own 401 page. Only a matching Bot API
        // response counts as an explicit rejection of the stored token.
        const denied = res.status === 401 && data?.ok === false && data.error_code === 401
        throw new TelegramError(code, data?.parameters?.retry_after, denied)
      }
      return data.result
    } catch (error) {
      signal.throwIfAborted()
      const failure = error instanceof TelegramError ? error : new TelegramError(0)
      if (error?.name === 'TimeoutError') failure.network = '请求超时'
      else if (networkCodes.has(error?.cause?.code)) failure.network = error.cause.code
      if (writes.has(method)) onWriteFailure?.(failure)
      throw failure
    }
  }

  async function download(attachment, signal) {
    if (attachment.size > limit) throw new Error(tooLarge)
    const file = await call('getFile', { file_id: attachment.id }, signal)
    if (file.file_size > limit) throw new Error(tooLarge)
    const path = file.file_path
    if (!path || !path.split('/').every(s => /^[\w.-]+$/.test(s) && s !== '..' && s !== '.')) {
      throw new Error('无法读取 Telegram 附件')
    }
    try {
      const res = await fetch('https://api.telegram.org/file/bot' + token + '/' + path, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(20000)]), redirect: 'error', credentials: 'omit',
      })
      if (!res.ok || !res.body) throw new Error()
      const chunks = []
      let size = 0
      for await (const chunk of res.body) {
        if ((size += chunk.byteLength) > limit) throw new Error()
        chunks.push(chunk)
      }
      if (!size) throw new Error()
      return Buffer.concat(chunks)
    } catch {
      signal.throwIfAborted()
      throw new Error('无法下载附件，请检查网络和 8 MB 大小限制。')
    }
  }

  async function sendText(chat_id, text, signal, reply_markup, onSent) {
    const chars = Array.from(text)
    if (!text.trim() || (reply_markup && chars.length > 4096)) throw new Error('请检查消息内容和长度')
    const messages = []
    for (let i = 0; i < chars.length; i += 4096) {
      const part = chars.slice(i, i + 4096).join('')
      if (!part.trim()) continue
      const message = await call('sendMessage', {
        chat_id, text: part, reply_markup, link_preview_options: { is_disabled: true },
      }, signal)
      messages.push(message)
      onSent?.(message, part)
    }
    return messages
  }
  return { call, download, sendText }
}

export async function verify(token, fields, invalid) {
  if (!/^\d+:[\w-]+$/.test(token)) invalid('请粘贴 BotFather 提供的完整 Bot Token。')
  const api = bot(token)
  const signal = AbortSignal.timeout(20000)
  const user = await api.call('getMe', {}, signal)
  if (!user?.is_bot || !Number.isSafeInteger(user.id) || !/^[a-z0-9_]+$/i.test(user.username ?? '')) {
    throw new TelegramError(0)
  }
  const hook = await api.call('getWebhookInfo', {}, signal)
  if (typeof hook?.url !== 'string') throw new TelegramError(0)
  if (hook.url) invalid('机器人已配置 Webhook，请改用专用机器人。Flowx 不会移除已有 Webhook。')
  return { label: '@' + user.username, resourceIds: [String(user.id)] }
}

// Recheck both the bot and its webhook without allowing one HTTP 401
// or an inconclusive retry to invalidate a working private channel.
export async function recheck(grant, onDenial) {
  const inspect = () => verify(grant.accessToken, grant.fields, () => { throw new TelegramError(409) })
  try { return await inspect() }
  catch (error) {
    if (!(error instanceof TelegramError) || !error.denied) throw error
    onDenial(error)
    return inspect()
  }
}

export function imageType(bytes) {
  if (bytes.subarray(0, 3).toString('hex') === 'ffd8ff') return 'image/jpeg'
  if (bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'image/png'
  throw new Error('请选择 JPEG 或 PNG 图片')
}

export async function upload(api, blobs, { messageType, text, path, filename }, chatId, signal) {
  let bytes
  const blob = /^[\da-f]{64}$/.test(path)
  if (blob) {
    if (!blobs?.has(path)) throw new Error('找不到附件')
    bytes = Buffer.from(blobs.get(path))
  } else {
    if (!isAbsolute(path)) throw new Error('请填写主机绝对路径或附件 ID')
    const file = await open(path, 'r').catch(() => { throw new Error('无法打开本机文件') })
    try {
      const stat = await file.stat()
      if (!stat.isFile() || stat.size > limit) throw new Error(tooLarge)
      bytes = await file.readFile({ signal })
    } finally { await file.close() }
  }
  if (bytes.length > limit || !bytes.length) throw new Error('文件需非空且不超过 8 MB')
  const photo = messageType === 'image'
  const type = photo ? imageType(bytes) : 'application/octet-stream'
  const name = filename || (blob ? (photo ? 'photo.' + type.slice(6) : 'file.bin') : basename(path))
  const data = new FormData()
  data.set('chat_id', chatId)
  data.set(photo ? 'photo' : 'document', new Blob([bytes], { type }), basename(name))
  if (text) data.set('caption', text)
  const message = await api.call(photo ? 'sendPhoto' : 'sendDocument', data, signal)
  return { message, attachment: photo ? { images: [bytes] } : { filename: basename(name) } }
}
