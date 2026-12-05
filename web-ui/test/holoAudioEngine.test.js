import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { skillsCatalog } from '../../games/official/holo-card-arena/server/skillsCatalog.mjs'

const sources = ['audioCues', 'audioScore', 'audioEngine'].map((name) =>
  readFileSync(new URL('../../games/official/holo-card-arena/web/' + name + '.js', import.meta.url), 'utf8'),
)
function harness() {
  const contexts = [],
    storage = new Map(),
    timers = new Map()
  let sequence = 0
  const document = new EventTarget()
  function param() {
    return {
      value: 1,
      changes: [],
      cancelScheduledValues() {},
      cancelAndHoldAtTime() {},
      setValueAtTime: change,
      exponentialRampToValueAtTime: change,
      linearRampToValueAtTime: change,
      setTargetAtTime: change,
    }
    function change(value, time) {
      assert.ok(Number.isFinite(value) && Number.isFinite(time))
      this.value = value
      this.changes.push([value, time])
    }
  }
  class Context {
    constructor() {
      contexts.push(this)
      this.state = 'running'
      this.currentTime = 0
      this.sampleRate = 16000
      this.nodes = []
      this.buffers = []
      this.destination = this.node('destination')
    }
    node(type, params = []) {
      const node = {
        kind: type,
        outputs: [],
        connect(to) {
          assert.ok(to)
          this.outputs.push(to)
          return to
        },
        disconnect() {
          this.disconnected = true
        },
        start() {
          this.started = true
        },
        stop() {
          this.stopped = true
        },
      }
      for (const key of params) node[key] = param()
      this.nodes.push(node)
      return node
    }
    createBuffer(channels, length, rate) {
      const samples = Array.from({ length: channels }, () => new Float32Array(length))
      const buffer = { length, numberOfChannels: channels, sampleRate: rate, getChannelData: (i) => samples[i] }
      this.buffers.push(buffer)
      return buffer
    }
    createGain() {
      return this.node('gain', ['gain'])
    }
    createConvolver() {
      return this.node('room')
    }
    createDynamicsCompressor() {
      return this.node('compressor', ['threshold', 'knee', 'ratio', 'attack', 'release'])
    }
    createOscillator() {
      return this.node('tone', ['frequency'])
    }
    createStereoPanner() {
      return this.node('pan', ['pan'])
    }
    createBufferSource() {
      return this.node('noise', ['playbackRate'])
    }
    createBiquadFilter() {
      return this.node('filter', ['frequency', 'Q'])
    }
    async suspend() {
      this.state = 'suspended'
    }
    async resume() {
      this.state = 'running'
    }
    async close() {
      this.state = 'closed'
    }
  }
  const set = (fn, interval) => {
    timers.set(++sequence, { fn, interval })
    return sequence
  }
  const window = {
    AudioContext: Context,
    localStorage: { getItem: (k) => storage.get(k), setItem: (k, v) => storage.set(k, v) },
  }
  const scope = vm.createContext({
    window,
    document,
    setInterval: (fn) => set(fn, true),
    setTimeout: (fn) => set(fn, false),
    clearInterval: (id) => timers.delete(id),
    clearTimeout: (id) => timers.delete(id),
  })
  sources.forEach((code) => vm.runInContext(code, scope))
  const audio = window.HoloAudio.createAudio()
  return {
    window,
    document,
    contexts,
    timers,
    audio,
    flush() {
      for (const [id, timer] of [...timers]) {
        if (!timer.interval) timers.delete(id)
        timer.fn()
      }
    },
  }
}
test('四条分轨共享立体声房间与主压缩器，高潮压低音乐并恢复用户混音', async () => {
  const { audio, window, contexts, flush, timers, document } = harness()
  assert.equal(contexts.length, 0)
  audio.unlock()
  const [ctx] = contexts,
    limiter = ctx.nodes.find((n) => n.kind === 'compressor')
  assert.deepEqual(
    ['threshold', 'knee', 'ratio', 'attack', 'release'].map((k) => limiter[k].value),
    [-14, 18, 6, 0.004, 0.16],
  )
  assert.equal(limiter.outputs[0], ctx.destination)
  const master = ctx.nodes.find((n) => n.outputs.includes(limiter))
  const room = ctx.nodes.find((n) => n.kind === 'room')
  const buses = ctx.nodes.filter((n) => n !== room && n.outputs.includes(master))
  assert.deepEqual(
    buses.map((b) => b.gain.value),
    [0.26, 0.65, 0.65, 0.65],
  )
  assert.ok(buses.every((b) => b.outputs.some((send) => send.outputs.includes(room))))
  assert.equal(room.buffer.numberOfChannels, 2)
  assert.equal(room.buffer.length, ctx.sampleRate * 0.9)
  assert.notDeepEqual(room.buffer.getChannelData(0), room.buffer.getChannelData(1))
  const duck = ctx.nodes.find((n) => n.outputs.includes(buses[0]))
  audio.duckBgm()
  assert.deepEqual(
    duck.gain.changes.slice(-3).map(([v]) => v),
    [10 ** (-8 / 20), 10 ** (-8 / 20), 1],
  )
  audio.setVolume('music', 0.38)
  audio.setVolume('effects', 0.72)
  audio.setMuted(true)
  assert.equal(master.gain.value, 0)
  const reopened = window.HoloAudio.createAudio()
  assert.deepEqual({ ...reopened.settings }, { music: 0.38, effects: 0.72, muted: true })
  reopened.dispose()
  audio.setMuted(false)
  document.hidden = true
  document.dispatchEvent(new Event('visibilitychange'))
  flush()
  assert.equal(ctx.state, 'suspended')
  assert.equal(timers.size, 0)
  document.hidden = false
  document.dispatchEvent(new Event('visibilitychange'))
  await Promise.resolve()
  assert.equal(ctx.state, 'running')
  assert.equal(timers.size, 1)
  const closing = audio.dispose()
  flush()
  await closing
  assert.equal(ctx.state, 'closed')
  assert.equal(timers.size, 0)
  assert.ok(ctx.nodes.filter((n) => n.kind !== 'destination').every((n) => n.disconnected))
})
test('64 张技能按真实目录路由，职阶、材质、闪卡与开奖均产生独立声音', () => {
  const { window, audio, contexts } = harness(),
    cues = window.HoloCues
  assert.deepEqual(Object.keys(cues.skillFamilies).sort(), skillsCatalog.map((s) => s.id).sort())
  assert.equal(cues.skillCategory('r_02', { gambleWon: false }, {}), 'coin_flip_fail')
  assert.equal(cues.skillCategory('r_02', { gambleWon: true }, {}), 'coin_flip_win')
  const sketch = (fn) => {
    const events = []
    fn({ note: (...args) => events.push(['note', ...args]), air: (...args) => events.push(['air', ...args]) })
    assert.ok(events.length)
    return JSON.stringify(events)
  }
  const unique = (keys, fn) => assert.equal(new Set(keys.map((k) => sketch((v) => fn(k, v)))).size, keys.length)
  unique(['saber', 'caster', 'shielder', 'ranger', 'ex'], cues.attack)
  unique(['normal', 'miss', 'block', 'shield_break', 'crit', 'advantage', 'ko'], cues.hit)
  unique([...new Set(Object.values(cues.skillFamilies)), 'coin_flip_fail', 'combo_ultimate', 'tag_in'], cues.skill)
  unique(['N', 'R', 'SR', 'SSR', 'UR'], (r, v) => cues.material(r, false, 'front', v))
  const surface = (action, foil) => sketch((v) => cues.material('SR', foil, action, v))
  assert.notEqual(surface('front', false), surface('back', false))
  assert.notEqual(surface('front', false), surface('front', true))
  audio.unlock()
  const [ctx] = contexts
  audio.playClassAttack('saber', 'player')
  audio.playHitImpact('crit', 'enemy')
  const before = ctx.nodes.length
  audio.playClassAttack('saber', 'player')
  assert.equal(ctx.nodes.length, before)
  audio.playCardMaterialFoley('UR', true, 'reveal', -0.48)
  audio.playSkillAudio('combo_ultimate', 'UR', 'player')
  audio.playFoilCoatingStinger()
  audio.playLimitBreakStinger(5, true)
  const positions = ctx.nodes.filter((n) => n.kind === 'pan').map((n) => n.pan.value)
  assert.ok([-0.35, 0.35, -0.48, -0.7, 0.7].every((v) => positions.includes(v)))
  const count = ctx.buffers.length
  audio.updatePackTearAudio(0.1, 0.2)
  const src = ctx.nodes.findLast((n) => n.kind === 'noise' && n.playbackRate.changes.length)
  const low = src.outputs[0].frequency.value
  audio.updatePackTearAudio(0.9, 0.2)
  assert.ok(src.outputs[0].frequency.value > low)
  assert.ok(src.playbackRate.value > 1)
  audio.updatePackTearAudio(0, 0.7)
  assert.ok(src.stopped)
  assert.equal(ctx.buffers.length, count)
  audio.dispose(true)
})
test('首次手势早于沙箱偏好响应时，已静音的玩家仍安静进入', async () => {
  const { window, contexts, timers } = harness()
  let deliver
  const read = new Promise((resolve) => { deliver = resolve })
  const audio = window.HoloAudio.createAudio(() => read)
  audio.unlock()
  assert.equal(timers.size, 0)
  deliver({ music: 0.11, effects: 0.41, muted: true })
  await audio.ready
  audio.play('button')
  assert.deepEqual({ ...audio.settings }, { music: 0.11, effects: 0.41, muted: true })
  assert.ok(contexts[0].nodes.every((node) => !node.started))
  await audio.dispose(true)
})
test('三个场景和残血加层连续使用同一音乐时钟与拍号', () => {
  const { window, audio, contexts, flush, timers } = harness(),
    steps = []
  const step = window.HoloScore.step
  window.HoloScore.step = (i, t, io, layers) => {
    steps.push({ i, t, layers })
    step(i, t, io, layers)
  }
  audio.unlock()
  const [ctx] = contexts
  const [clock] = timers.keys()
  for (const [scene, intense] of [
    ['gallery', false],
    ['pack', false],
    ['arena', false],
    ['arena', true],
    ['gallery', false],
  ]) {
    audio.setScene(scene, intense)
    ctx.currentTime += window.HoloScore.interval
    flush()
    assert.equal([...timers.keys()][0], clock)
    assert.ok(steps.at(-1).layers.base)
    if (scene !== 'gallery') assert.ok(steps.at(-1).layers[scene])
    if (intense) assert.ok(steps.at(-1).layers.tension)
  }
  assert.deepEqual(
    steps.map((s) => s.i),
    steps.map((_, i) => i),
  )
  audio.dispose(true)
})
