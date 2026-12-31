import { createViewer } from './viewer.mjs'
import { createSystem } from './system.mjs'

// Package managers and apps launched via Finder must use their normal startup mode.
delete process.env.ELECTRON_RUN_AS_NODE

class ViewerError extends Error {
  constructor(status, code, message) {
    super(message)
    this.status = status
  }
}

const lifetime = new AbortController()
process.once('disconnect', () => lifetime.abort())
function send(message) {
  if (process.connected) process.send(message, error => { if (error) lifetime.abort() })
}
const sys = createSystem(lifetime.signal, (pid, started) => send({ pid, started }))
const viewer = createViewer(sys, ViewerError, {
  progress(progress) { send({ progress }) },
  publish(state) {
    if (lifetime.signal.aborted) return
    // Bound IPC deserialization work on the host. Publish the revision only
    // with the final chunk so every GET sees a complete, pre-encoded response.
    const bytes = Buffer.from(JSON.stringify(state))
    const size = bytes.length, limit = 256 * 1024
    for (let offset = 0; offset < size; offset += limit) {
      send({ bytes: bytes.subarray(offset, offset + limit), offset, size,
        revision: offset + limit >= size ? state.revision : null, progress: state.progress })
    }
  },
})

process.on('message', async ({ id, method, body }) => {
  try {
    if (method === 'refresh') viewer.refresh(body?.online === true)
    else if (method === 'action') viewer.action(body)
    else if (method === 'reveal') await viewer.reveal(body)
    send({ id })
  } catch (error) {
    const known = error instanceof ViewerError
    send({ id, status: known ? error.status : 500, error: known ? error.message : '无法处理软件包请求。' })
  }
})
