import { fork } from 'node:child_process'

export const inject = ['server']

export function apply(ctx) {
  const { HttpError } = ctx.server
  const pending = new Map()
  const children = new Set()
  let worker, nextId = 0, disposed = false, snapshot
  let status = { revision: null, progress: '' }
  const failure = (code, message) => new HttpError(code, 'PACKAGE_VIEWER', message)

  // CLI processes run in their own process groups. Also reap them if the worker
  // exits unexpectedly or cannot handle a shutdown message during a large parse.
  function kill(pid) {
    try { process.kill(process.platform === 'win32' ? pid : -pid, 'SIGKILL') }
    catch { /* Already exited. */ }
  }

  function start() {
    // Give the CLI processes their own parent. If it crashes the OS can reap
    // them, even if the long-lived Flowx host stays up.
    const child = fork(new URL('./src/worker.mjs', import.meta.url), [], {
      // Flowx clears Node mode after desktop startup. Electron skips its fork wrapper for URL entries.
      env: process.versions.electron ? { ...process.env, ELECTRON_RUN_AS_NODE: '1' } : process.env,
      execArgv: [], stdio: ['ignore', 'ignore', 'ignore', 'ipc'], serialization: 'advanced',
    })
    worker = child
    let incoming
    child.on('message', message => {
      if (message.pid) {
        if (!message.started) children.delete(message.pid)
        else if (disposed) kill(message.pid)
        else children.add(message.pid)
        return
      }
      if (disposed || worker !== child) return
      if (message.id) {
        const request = pending.get(message.id)
        pending.delete(message.id)
        if (message.error) request.reject(failure(message.status, message.error))
        else request.resolve(status)
        return
      }
      if (message.bytes) {
        if (!message.offset) incoming = Buffer.alloc(message.size)
        incoming.set(message.bytes, message.offset)
        if (!message.revision) return
        snapshot = incoming
        incoming = null
      }
      status = { revision: message.revision ?? status.revision, progress: message.progress }
    })
    function stopped() {
      if (worker !== child) return
      for (const pid of children) kill(pid)
      children.clear()
      const error = '软件包后台任务已停止，请刷新清单核对本机状态。'
      for (const request of pending.values()) request.reject(failure(503, error))
      pending.clear()
      worker = null
      status = { revision: status.revision, progress: '', error }
    }
    child.once('exit', stopped)
    child.on('error', () => {
      if (!child.pid) stopped() // Spawn failed; no exit event will follow.
      else if (child.connected) child.disconnect()
    })
  }

  ctx.effect(() => () => {
    disposed = true
    if (!worker) return
    for (const pid of children) kill(pid)
    children.clear()
    if (worker.connected) worker.disconnect()
    const timer = setTimeout(() => worker?.kill('SIGKILL'), 1500)
    timer.unref()
    worker.once('exit', () => clearTimeout(timer))
  })

  ctx.server.route('GET', '/api/package-viewer/status', () => status)
  ctx.server.route('GET', '/api/package-viewer', ({ response }) => {
    if (!snapshot) return { revision: null, managers: [], results: [], scanned: 0, checked: 0 }
    response.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
    response.end(snapshot)
  })
  for (const method of ['refresh', 'action', 'reveal']) {
    ctx.server.route('POST', '/api/package-viewer/' + method, req => {
      if (req.headers['x-flowx-package-viewer'] !== '1') throw failure(403, '请从软件包管理页面发起操作。')
      if (method === 'refresh' && status.progress) return status
      if (method === 'action' && status.progress) throw failure(409, '有操作正在进行，请稍后重试。')
      if (!worker) {
        if (method !== 'refresh') throw failure(409, '请先刷新软件包清单。')
        start()
      }
      if (!worker.connected) throw failure(503, '软件包后台任务已停止，请刷新清单。')
      const id = ++nextId
      const result = Promise.withResolvers()
      pending.set(id, result)
      worker.send({ id, method, body: req.body })
      return method === 'reveal' ? result.promise.then(() => ({ ok: true })) : result.promise
    })
  }
}
