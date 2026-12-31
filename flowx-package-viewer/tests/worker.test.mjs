import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { ChildProcess } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { apply } from '../index.mjs'

async function until(predicate) {
  const deadline = Date.now() + 10000
  while (!predicate()) {
    assert.ok(Date.now() < deadline, 'timed out waiting for background worker')
    await delay(10)
  }
}

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'flowx-pv-'))
  const pidFile = join(dir, 'running')
  const release = join(dir, 'release')
  for (const name of ['brew', 'cargo', 'npm', 'pnpm', 'uv', 'rustup']) {
    writeFileSync(join(dir, name), `#!${process.execPath}
import fs from 'node:fs'
if (process.env.ELECTRON_RUN_AS_NODE) process.exit(1)
const command = '${name}'
const arg = process.argv[2]
if (arg === '--version') console.log('1.0.0')
else if (command === 'brew') console.log(arg === '--prefix' ? '/mock' : '{"formulae":[],"casks":[]}')
else if (command === 'pnpm') console.log('[{}]')
else if (command === 'npm' && arg === 'list') {
  fs.writeFileSync(${JSON.stringify(pidFile)}, String(process.pid))
  const ready = setInterval(() => {
    if (!fs.existsSync(${JSON.stringify(release)})) return
    clearInterval(ready)
    const dependencies = {}
    for (let i = 0; i < 10000; i++) dependencies['demo-' + i] = { version: '1.0.0', description: 'x'.repeat(100) }
    process.stdout.write(JSON.stringify({ dependencies }))
  }, 10)
} else if (command !== 'uv' && command !== 'cargo') process.exitCode = 1
`, { mode: 0o755 })
  }
  const routes = new Map()
  let dispose, worker
  const spawn = ChildProcess.prototype.spawn
  t.mock.method(ChildProcess.prototype, 'spawn', function (...args) {
    worker = this
    return spawn.apply(this, args)
  })
  apply({
    effect(setup) { dispose = setup() },
    server: { HttpError: Error, route(method, path, handler) { routes.set(path.slice('/api/package-viewer'.length), handler) } },
  })
  const stop = async () => {
    if (!dispose) return
    const exit = worker && worker.exitCode === null && worker.signalCode === null && once(worker, 'exit')
    dispose()
    dispose = null
    await exit
  }
  t.after(async () => { await stop(); rmSync(dir, { recursive: true, force: true }) })
  const status = routes.get('/status')
  function start() {
    const old = process.env.PATH
    process.env.PATH = dir
    try {
      return routes.get('/refresh')({ headers: { 'x-flowx-package-viewer': '1' }, body: {} })
    } finally {
      process.env.PATH = old
    }
  }
  function bytes() {
    let result
    routes.get('')({ response: { writeHead() {}, end(data) { result = data } } })
    return result
  }
  return { dir, pidFile, release, status, start, stop, bytes, worker: () => worker }
}

test('worker starts on demand, publishes partial results and serves repeated status polls without copying 10,000 rows', async t => {
  const f = fixture(t)
  assert.equal(f.status().revision, null)
  assert.equal(f.worker(), undefined)
  const started = await f.start()
  assert.ok(started.progress)
  assert.ok(f.worker() instanceof ChildProcess)
  await until(() => existsSync(f.pidFile) && f.status().revision)
  const partial = f.bytes()
  assert.ok(f.status().progress)
  assert.equal((await f.start()).revision, f.status().revision)
  assert.equal(JSON.parse(Buffer.from(partial)).managers[0].version, '1.0.0')
  for (let i = 0; i < 100; i++) {
    assert.ok(JSON.stringify(f.status()).length < 200)
    assert.equal(f.bytes(), partial)
  }
  writeFileSync(f.release, '')
  await until(() => !f.status().progress)
  const bytes = f.bytes()
  assert.notEqual(bytes, partial)
  assert.ok(bytes instanceof Uint8Array)
  const state = JSON.parse(Buffer.from(bytes))
  assert.equal(state.revision, f.status().revision)
  assert.equal(state.managers.find(m => m.id === 'npm').items.length, 10000)
})

test('Electron runs only the inventory worker in Node mode', async t => {
  const f = fixture(t)
  const executable = join(f.dir, 'electron')
  writeFileSync(executable, `#!/bin/sh
test "$ELECTRON_RUN_AS_NODE" = 1 || exit 1
exec "${process.execPath}" "$@"
`, { mode: 0o755 })
  t.mock.property(process, 'versions', { ...process.versions, electron: '45.8.3' })
  t.mock.property(process, 'execPath', executable)
  writeFileSync(f.release, '')
  await f.start()
  assert.equal(process.env.ELECTRON_RUN_AS_NODE, undefined)
  await until(() => !f.status().progress)
  assert.equal(JSON.parse(f.bytes()).managers.find(m => m.id === 'npm').version, '1.0.0')
})

test('disposal stops the worker and its running CLI instead of leaving detached commands behind', async t => {
  const f = fixture(t)
  await f.start()
  await until(() => existsSync(f.pidFile) && readFileSync(f.pidFile, 'utf8'))
  const pid = Number(readFileSync(f.pidFile, 'utf8'))
  assert.ok(pid > 0)
  await f.stop()
  await until(() => {
    try { process.kill(pid, 0); return false } catch (error) { return error.code === 'ESRCH' }
  })
})

test('an unexpected worker exit clears the busy state and allows an explicit refresh', async t => {
  const f = fixture(t)
  await f.start()
  await until(() => existsSync(f.pidFile) && f.status().revision)
  const first = f.worker()
  const pid = Number(readFileSync(f.pidFile, 'utf8'))
  const done = once(first, 'exit')
  first.kill('SIGKILL')
  await done
  assert.equal(f.status().progress, '')
  assert.match(f.status().error, /已停止/)
  await until(() => {
    try { process.kill(pid, 0); return false } catch (error) { return error.code === 'ESRCH' }
  })
  writeFileSync(f.release, '')
  await f.start()
  assert.notEqual(f.worker(), first)
  await until(() => !f.status().progress)
  assert.equal(f.status().error, undefined)
  assert.ok(JSON.parse(Buffer.from(f.bytes())).scanned)
})
