import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import vm from 'node:vm'
import { skillsCatalog } from '../../games/official/holo-card-arena/server/skillsCatalog.mjs'

const audioAssetRoot = new URL('../../games/official/holo-card-arena/web/assets/audio/', import.meta.url)
const sources = ['audioCues', 'audioScore', 'audioEngine'].map((name) =>
  readFileSync(new URL('../../games/official/holo-card-arena/web/' + name + '.js', import.meta.url), 'utf8'),
)

function harness(options = {}) {
  const contexts = []
  const storage = new Map()
  const loadedFiles = []
  const decodedFiles = []
  const document = new EventTarget()

  function param(initial = 1) {
    return {
      value: initial,
      changes: [],
      cancelScheduledValues() {},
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
      this.sampleRate = 44100
      this.nodes = []
      this.buffers = []
      this.destination = this.node('destination')
    }
    node(type, params = []) {
      const node = {
        kind: type,
        outputs: [],
        loop: false,
        buffer: null,
        connect(to) {
          assert.ok(to)
          this.outputs.push(to)
          return to
        },
        disconnect() {
          this.disconnected = true
        },
        start(when = 0) {
          this.started = true
          this.startTime = when
        },
        stop() {
          this.stopped = true
        },
      }
      for (const key of params) node[key] = param(key === 'pan' ? 0 : 1)
      this.nodes.push(node)
      return node
    }
    createBuffer(channels, length, rate) {
      const samples = Array.from({ length: channels }, () => new Float32Array(length))
      const buffer = { length, numberOfChannels: channels, sampleRate: rate, getChannelData: (i) => samples[i] }
      this.buffers.push(buffer)
      return buffer
    }
    async decodeAudioData(bytes) {
      const label = new TextDecoder().decode(bytes)
      decodedFiles.push(label)
      return {
        duration: label.startsWith('bgm/') ? 45 : 0.65,
        numberOfChannels: label.startsWith('bgm/') ? 2 : 1,
        sampleRate: 44100,
        file: label,
      }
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
    createStereoPanner() {
      return this.node('pan', ['pan'])
    }
    createBufferSource() {
      return this.node('sample', ['playbackRate'])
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

  const window = {
    AudioContext: Context,
    localStorage: { getItem: (k) => storage.get(k), setItem: (k, v) => storage.set(k, v) },
  }
  const scope = vm.createContext({
    window,
    document,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
  })
  sources.forEach((code) => vm.runInContext(code, scope))

  const loader = options.loader || (async (file) => {
    loadedFiles.push(file)
    return new TextEncoder().encode(file).buffer
  })
  const audio = window.HoloAudio.createAudio(options.preferences, loader)
  return {
    window,
    document,
    contexts,
    loadedFiles,
    decodedFiles,
    loader,
    audio,
  }
}

const tick = () => new Promise((r) => setTimeout(r, 15))

test('所有真实互联网音频文件均存在于资源目录且代码不含 8-bit 振荡器', () => {
  const { window, audio } = harness()
  const { BGM_TRACKS, SFX_MANIFEST } = window.HoloAudioScore

  assert.deepEqual(Object.keys(BGM_TRACKS).sort(), ['battle', 'intense', 'lounge'])
  for (const [id, spec] of Object.entries(BGM_TRACKS)) {
    const url = new URL(spec.file, audioAssetRoot)
    assert.ok(existsSync(url), `缺少 BGM 文件: ${id} -> ${spec.file}`)
    assert.ok(statSync(url).size > 100_000, `BGM 文件过小: ${spec.file}`)
  }
  for (const [key, spec] of Object.entries(SFX_MANIFEST)) {
    const url = new URL(spec.file, audioAssetRoot)
    assert.ok(existsSync(url), `缺少 SFX 文件: ${key} -> ${spec.file}`)
    assert.ok(statSync(url).size > 1000, `SFX 文件过小: ${spec.file}`)
  }
  for (const src of sources) {
    assert.equal(src.includes('createOscillator'), false, '音频模块不得包含 createOscillator 合成音色')
  }
  return audio.dispose(true)
})

test('母带总线的房间混响、限制器、BGM闪避、音量持久化与前后台切换正常', async () => {
  const { audio, window, contexts, loader, document } = harness()
  assert.equal(contexts.length, 0)
  audio.unlock()
  await tick()

  const [ctx] = contexts
  const limiter = ctx.nodes.find((n) => n.kind === 'compressor')
  assert.ok(limiter)
  assert.equal(limiter.outputs[0], ctx.destination)

  const master = ctx.nodes.find((n) => n.outputs.includes(limiter))
  const room = ctx.nodes.find((n) => n.kind === 'room')
  const musicGain = ctx.nodes.find((n) => n.outputs.includes(master) && ctx.nodes.some((d) => d.outputs.includes(n)))
  const duck = ctx.nodes.find((n) => n.outputs.includes(musicGain))

  assert.ok(master && room && musicGain && duck)
  assert.equal(room.buffer.numberOfChannels, 2)
  assert.notDeepEqual(room.buffer.getChannelData(0), room.buffer.getChannelData(1))

  audio.duckBgm(-8, 0.12, 0.25)
  assert.deepEqual(
    duck.gain.changes.slice(-3).map(([v]) => v),
    [10 ** (-8 / 20), 10 ** (-8 / 20), 1],
  )

  audio.setVolume('music', 0.38)
  audio.setVolume('effects', 0.72)
  audio.setVolume('music', 0.51, false)
  assert.ok(Math.abs(musicGain.gain.value - Math.pow(0.51, 1.35) * 0.85) < 1e-6)

  audio.setMuted(true)
  assert.equal(master.gain.value, 0)

  const reopened = window.HoloAudio.createAudio(undefined, loader)
  assert.deepEqual({ ...reopened.settings }, { music: 0.51, effects: 0.72, muted: true })
  await reopened.dispose(true)

  audio.setVolume('music', 0.38)
  audio.setVolume('music', 0.49, false)
  const beforeRestart = window.HoloAudio.createAudio(undefined, loader)
  assert.equal(beforeRestart.settings.music, 0.38)
  await beforeRestart.dispose(true)

  audio.setMuted(false)
  document.hidden = true
  document.dispatchEvent(new Event('visibilitychange'))
  assert.equal(ctx.state, 'suspended')

  document.hidden = false
  document.dispatchEvent(new Event('visibilitychange'))
  await Promise.resolve()
  assert.equal(ctx.state, 'running')

  await audio.dispose(true)
  assert.equal(ctx.state, 'closed')
  assert.ok(ctx.nodes.filter((n) => n.kind !== 'destination').every((n) => n.disconnected))
})

test('翻卡全稀有度统一拟音、按职业点进卡面音效、64技能路由、Buff/Debuff与三类开奖均准确发声', async () => {
  const { window, audio, contexts, decodedFiles } = harness()
  const cues = window.HoloCues
  const manifest = window.HoloAudioScore.SFX_MANIFEST

  assert.deepEqual(Object.keys(cues.skillFamilies).sort(), skillsCatalog.map((s) => s.id).sort())
  assert.equal(cues.skillCategory('r_02', { gambleWon: false }, {}), 'coin_fail')
  assert.equal(cues.skillCategory('r_02', { gambleWon: true }, {}), 'coin_win')
  for (const fam of Object.values(cues.skillFamilies)) {
    const cueKey = cues.resolveSkillCue(fam)
    assert.ok(manifest[cueKey], `技能族未映射真实音效样本: ${fam} -> ${cueKey}`)
  }

  for (const kind of ['saber', 'caster', 'shielder', 'ranger', 'ex']) {
    assert.ok(manifest[cues.resolveAttackCue(kind)])
    assert.ok(manifest[cues.resolveCardClassCue(kind)])
  }
  assert.equal(new Set(['saber', 'caster', 'shielder', 'ranger', 'ex'].map(cues.resolveCardClassCue)).size, 5)

  // Uniform card flip sound across every rarity and foil finish; front vs back only subtly shifts pitch/gain
  for (const [rarity, foil] of [['N', false], ['R', false], ['SR', false], ['SSR', true], ['UR', true]]) {
    assert.equal(cues.cardFoleySpec(rarity, foil, 'front').cueKey, 'card_flip')
    assert.equal(cues.cardFoleySpec(rarity, foil, 'reveal').cueKey, 'card_flip')
  }
  assert.notEqual(cues.cardFoleySpec('UR', true, 'front').pitchOffset, cues.cardFoleySpec('UR', true, 'back').pitchOffset)

  const preloading = audio.preload()
  audio.unlock()
  await preloading
  const [ctx] = contexts

  audio.playBattleStart()
  await tick()
  assert.ok(ctx.nodes.some((n) => n.kind === 'sample' && n.started && n.buffer?.file === 'sfx/battle_start.ogg'))

  for (const cls of ['saber', 'caster', 'shielder', 'ranger', 'ex']) {
    audio.playCardClassSelect(cls)
    audio.playClassAttack(cls, 'player')
  }
  const countBeforeCooldown = ctx.nodes.filter((n) => n.kind === 'sample').length
  audio.playClassAttack('ranger', 'player')
  assert.equal(ctx.nodes.filter((n) => n.kind === 'sample').length, countBeforeCooldown)

  audio.combatImpact({
    shieldBroken: true,
    critical: true,
    damage: 120,
    actor: 'p1',
    target: 'e1',
    statusEffects: [{ target: 'p1', kind: 'buff' }, { target: 'e1', kind: 'debuff' }],
  }, 'enemy', 'player')
  audio.combatImpact({ cue: 'dot', dotType: 'mine', damage: 80 }, 'enemy', 'player')
  audio.combatImpact({ ko: true, damage: 100 }, 'enemy', 'player')
  audio.combatImpact({ blocked: true, critical: true, advantage: 2 }, 'player')
  audio.combatImpact({ damage: 32, critical: true, advantage: 2 }, 'enemy')
  audio.combatImpact({ damage: 18, advantage: 1.4 }, 'enemy')
  audio.combatImpact({ damage: 10 }, 'enemy')
  audio.combatImpact({ type: 'dodge' }, 'enemy')
  audio.playCardMaterialFoley('UR', true, 'reveal', -0.48)
  audio.playSkillAudio('miracle', 'UR', 'player')
  audio.playFoilCoatingStinger()
  audio.playLimitBreakStinger(5, true)
  audio.playDoubleRevealStinger(5, true)
  await tick()

  const playedSamples = ctx.nodes.filter((n) => n.kind === 'sample' && n.started)
  const playedFiles = new Set(playedSamples.map((n) => n.buffer?.file))
  for (const expected of [
    'sfx/card_saber.ogg',
    'sfx/card_caster.ogg',
    'sfx/card_shielder.ogg',
    'sfx/card_ranger.ogg',
    'sfx/card_ex.ogg',
    'sfx/card_flip.ogg',
    'sfx/atk_saber.ogg',
    'sfx/atk_caster.ogg',
    'sfx/atk_shielder.ogg',
    'sfx/atk_ranger.ogg',
    'sfx/atk_ex.ogg',
    'sfx/hit_shield_break.ogg',
    'sfx/hit_mine.ogg',
    'sfx/hit_ko.ogg',
    'sfx/hit_block.ogg',
    'sfx/hit_crit.ogg',
    'sfx/hit_advantage.ogg',
    'sfx/hit_normal.ogg',
    'sfx/hit_miss.ogg',
    'sfx/skill_force_field.ogg',
    'sfx/skill_debuff.ogg',
    'sfx/skill_miracle.ogg',
    'sfx/skill_rare_aura.ogg',
    'sfx/reveal_foil_glass.ogg',
    'sfx/reveal_break.ogg',
    'sfx/reveal_foil_break_glass.ogg',
  ]) {
    assert.ok(playedFiles.has(expected), `未触发样本播放: ${expected}`)
  }

  for (const cls of ['saber', 'caster', 'shielder', 'ranger', 'ex']) {
    assert.equal(playedSamples.find((n) => n.buffer?.file === `sfx/atk_${cls}.ogg`).startTime, ctx.currentTime)
    assert.equal(playedSamples.find((n) => n.buffer?.file === `sfx/card_${cls}.ogg`).startTime, ctx.currentTime)
  }
  assert.equal(playedSamples.filter(n => n.buffer?.file?.startsWith('sfx/hit_')).length, 8)
  assert.ok(!playedFiles.has('sfx/hit_ko_release.ogg'))
  for (const [kind, pan] of [['buff', -0.36], ['debuff', 0.36]]) {
    const spec = manifest[`skill_${kind}`]
    const sample = playedSamples.find(n => n.buffer?.file === spec.file)
    assert.equal(sample.startTime, ctx.currentTime + 0.125)
    assert.equal(sample.outputs[0].gain.value, spec.gain * 0.62)
    assert.equal(sample.outputs[0].outputs[0].pan.value, pan)
  }
  ctx.currentTime += 0.48
  audio.playKnockoutRelease('enemy')
  await tick()
  const shatter = ctx.nodes.find(n => n.buffer?.file === 'sfx/hit_ko_release.ogg')
  assert.equal(shatter.startTime, ctx.currentTime)
  assert.equal(shatter.outputs[0].outputs[0].pan.value, 0.36)

  // combatImpact does NOT duplicate casts that app.js already fires at skill prelude
  const countBeforeDupCast = ctx.nodes.filter((n) => n.kind === 'sample' && n.buffer?.file === 'sfx/skill_heal.ogg').length
  audio.combatImpact({ casts: [{ id: 'n_02', rarity: 'N' }], damage: 50 }, 'enemy', 'player')
  await tick()
  assert.equal(ctx.nodes.filter((n) => n.kind === 'sample' && n.buffer?.file === 'sfx/skill_heal.ogg').length, countBeforeDupCast)

  const pans = ctx.nodes.filter((n) => n.kind === 'pan').map((n) => Number(n.pan.value.toFixed(2)))
  assert.ok(pans.includes(-0.38) && pans.includes(0.36) && pans.includes(-0.48))

  audio.updatePackTearAudio(0.15, 0.2)
  const tearSrc = ctx.nodes.findLast((n) => n.kind === 'sample' && n.buffer?.file === 'sfx/pack_tear_loop.ogg')
  assert.ok(tearSrc && tearSrc.loop)
  const lowRate = tearSrc.playbackRate.value
  audio.updatePackTearAudio(0.95, 0.4)
  assert.ok(tearSrc.playbackRate.value > lowRate)
  audio.updatePackTearAudio(0, 0.7)
  await new Promise((r) => setTimeout(r, 320))
  assert.ok(tearSrc.stopped)
  assert.ok(decodedFiles.length >= 20)

  await audio.dispose(true)
})

test('首次手势早于沙箱偏好响应时，已静音的玩家仍保持安静且不播放任何 BGM 或 SFX', async () => {
  let deliver
  const read = new Promise((resolve) => { deliver = resolve })
  const { contexts, audio } = harness({ preferences: () => read })
  audio.unlock()
  deliver({ music: 0.11, effects: 0.41, muted: true })
  await audio.ready
  await tick()
  audio.play('button')
  await tick()
  assert.deepEqual({ ...audio.settings }, { music: 0.11, effects: 0.41, muted: true })
  assert.ok(contexts[0].nodes.every((node) => !node.started))
  await audio.dispose(true)
})

test('主界面全页签稳定共用同一通用 BGM，仅进出战斗与残血阶段才切换配乐', async () => {
  const { audio, contexts } = harness()
  audio.unlock()
  await tick()
  const [ctx] = contexts

  // Hub transitions keep the exact same BGM source running without restarting
  const hubStartCount = ctx.nodes.filter((n) => n.kind === 'sample' && n.buffer?.file === 'bgm/lounge.mp3').length
  assert.equal(hubStartCount, 1)
  for (const hubView of ['gallery', 'pack', 'prep', 'gallery']) {
    audio.setScene(hubView, false)
    await tick()
  }
  assert.equal(ctx.nodes.filter((n) => n.kind === 'sample' && n.buffer?.file === 'bgm/lounge.mp3').length, 1)

  // Only battle / intense / return-to-hub trigger track transitions
  for (const [scene, intense, expectedFile] of [
    ['arena', false, 'bgm/battle.mp3'],
    ['arena', true, 'bgm/intense.mp3'],
    ['gallery', false, 'bgm/lounge.mp3'],
  ]) {
    audio.setScene(scene, intense)
    await tick()
    const latestBgm = ctx.nodes.findLast((n) => n.kind === 'sample' && n.loop && n.buffer?.file?.startsWith('bgm/'))
    assert.ok(latestBgm && latestBgm.started, `场景 ${scene} 未启动 BGM`)
    assert.equal(latestBgm.buffer.file, expectedFile)
  }

  await audio.dispose(true)
})
