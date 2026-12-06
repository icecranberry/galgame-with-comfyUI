(function (root) {
  'use strict'

  const scoreMod = root.HoloAudioScore || (typeof require === 'function' ? require('./audioScore.js') : null)
  const cuesMod = root.HoloCues || (typeof require === 'function' ? require('./audioCues.js') : null)
  const STORAGE_KEY = 'holo-card-arena:audio-v2'
  const LEGACY_KEY = 'holo-card-arena:audio-v1'
  const DEFAULTS = Object.freeze({ music: 0.56, effects: 0.82, muted: false })

  const clamp01 = v => Math.max(0, Math.min(1, Number.isFinite(+v) ? +v : 0.7))
  const dbToGain = db => Math.pow(10, db / 20)

  function readLocal(key) {
    try {
      const storage = root.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null)
      const raw = storage?.getItem(key)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  }

  function normalize(value) {
    if (!value || typeof value !== 'object') return { ...DEFAULTS }
    return {
      music: clamp01(value.music ?? DEFAULTS.music),
      effects: clamp01(value.effects ?? DEFAULTS.effects),
      muted: !!value.muted
    }
  }

  function getAudioContextCtor() {
    return root.AudioContext || root.webkitAudioContext || globalThis.AudioContext || globalThis.webkitAudioContext || null
  }

  function createRoomImpulse(ctx) {
    const rate = ctx.sampleRate || 44100
    const len = Math.max(256, Math.floor(rate * 0.42))
    const buf = ctx.createBuffer(2, len, rate)
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch)
      let x = ch === 0 ? 137 : 911
      for (let i = 0; i < len; i++) {
        x = (x * 1664525 + 1013904223) >>> 0
        const white = (x / 0xffffffff) * 2 - 1
        const t = i / rate
        const early = (i === Math.floor(rate * 0.011) || i === Math.floor(rate * 0.023)) ? 0.5 : 1
        data[i] = white * Math.exp(-t * 10.5) * early * 0.34
      }
    }
    return buf
  }

  function createDefaultLoader() {
    if (root.LinSheGameSDK?.holoAudio?.load) {
      return file => root.LinSheGameSDK.holoAudio.load(file)
    }
    if (typeof fetch === 'function') {
      return async file => {
        const res = await fetch(`./assets/audio/${file}`)
        if (!res.ok) throw new Error(`Audio fetch failed (${res.status}): ${file}`)
        return res.arrayBuffer()
      }
    }
    return null
  }

  function connectPan(ctx, node, dest, pan, track) {
    const clampedPan = Math.max(-0.85, Math.min(0.85, Number.isFinite(pan) ? pan : 0))
    if (Math.abs(clampedPan) > 0.02 && typeof ctx.createStereoPanner === 'function') {
      const p = track ? track(ctx.createStereoPanner()) : ctx.createStereoPanner()
      p.pan.value = clampedPan
      node.connect(p)
      p.connect(dest)
      return p
    }
    node.connect(dest)
    return node
  }

  function createAudio(preferences, customLoader) {
    const AudioCtx = getAudioContextCtor()
    const loadBytes = typeof customLoader === 'function' ? customLoader : createDefaultLoader()

    let state = normalize(readLocal(STORAGE_KEY) || readLocal(LEGACY_KEY))
    let remotePending = typeof preferences === 'function'
    let remoteSynced = false
    let ctx = null
    let buses = null
    let roomNode = null
    let activeStingers = new Set()
    let scene = 'gallery'
    let intense = false
    let sceneSeq = 0
    let bgmPlaying = null // { id, source, gain }
    let bgmLoadingId = null
    let tearLoop = null // { source, gain }
    let tearStopTimer = null
    let disposed = false
    let preloadStarted = false
    let unlocked = false
    const timers = new Set()
    const cooldowns = new Map()
    const rawPromises = new Map()
    const decodedBuffers = new Map()
    const decodePromises = new Map()
    const allNodes = new Set()

    const doc = typeof document !== 'undefined' ? document : root.document
    const onVisibility = () => {
      if (disposed || !ctx) return
      if (doc.hidden) {
        if (typeof ctx.suspend === 'function') ctx.suspend().catch(() => {})
      } else if (typeof ctx.resume === 'function') {
        ctx.resume().catch(() => {})
      }
    }
    if (doc?.addEventListener) doc.addEventListener('visibilitychange', onVisibility)

    const ready = (async () => {
      if (typeof preferences !== 'function') {
        remotePending = false
        return
      }
      try {
        const remote = await preferences()
        remotePending = false
        if (remote && !remoteSynced) {
          state = normalize(remote)
          applyVolumes()
        }
      } catch {
        remotePending = false
      }
      if (!disposed && unlocked && !state.muted && state.music > 0.005) {
        startSceneBgm()
      }
    })()

    function trackNode(node) {
      if (node) allNodes.add(node)
      return node
    }

    function persist() {
      remoteSynced = true
      try {
        const storage = root.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null)
        storage?.setItem(STORAGE_KEY, JSON.stringify(state))
      } catch {}
      if (typeof preferences === 'function') {
        try { Promise.resolve(preferences({ ...state })).catch(() => {}) } catch {}
      }
    }

    function ensureContext() {
      if (disposed || !AudioCtx) return null
      if (!ctx) {
        try { ctx = new AudioCtx() } catch { return null }
        const master = trackNode(ctx.createGain())

        if (typeof ctx.createDynamicsCompressor === 'function') {
          const limiter = trackNode(ctx.createDynamicsCompressor())
          limiter.threshold.value = -3
          limiter.knee.value = 6
          limiter.ratio.value = 8
          limiter.attack.value = 0.002
          limiter.release.value = 0.09
          master.connect(limiter)
          limiter.connect(ctx.destination)
        } else {
          master.connect(ctx.destination)
        }

        const music = trackNode(ctx.createGain())
        const sfx = trackNode(ctx.createGain())
        const duck = trackNode(ctx.createGain())
        const bgm = trackNode(ctx.createGain())
        const ui = trackNode(ctx.createGain())
        const combat = trackNode(ctx.createGain())
        const pack = trackNode(ctx.createGain())

        let arenaFilter = null
        if (typeof ctx.createBiquadFilter === 'function') {
          arenaFilter = trackNode(ctx.createBiquadFilter())
          arenaFilter.type = 'lowpass'
          arenaFilter.frequency.value = 18500
          arenaFilter.Q.value = 0.65
          bgm.connect(arenaFilter)
          arenaFilter.connect(duck)
        } else {
          bgm.connect(duck)
        }

        duck.gain.value = 1
        duck.connect(music)
        music.connect(master)
        sfx.connect(master)
        ui.connect(sfx)
        combat.connect(sfx)
        pack.connect(sfx)

        if (typeof ctx.createConvolver === 'function' && typeof ctx.createBuffer === 'function') {
          try {
            const conv = trackNode(ctx.createConvolver())
            conv.buffer = createRoomImpulse(ctx)
            const wet = trackNode(ctx.createGain())
            wet.gain.value = 0.28
            conv.connect(wet)
            wet.connect(sfx)
            roomNode = conv
          } catch {
            roomNode = null
          }
        }

        buses = { master, music, sfx, duck, arenaFilter, bgm, ui, combat, pack, room: roomNode }
        applyVolumes()
      }
      return ctx
    }

    function applyVolumes() {
      if (!ctx || !buses) return
      const now = ctx.currentTime
      const m = state.muted ? 0 : Math.pow(state.music, 1.35) * 0.85
      const e = state.muted ? 0 : Math.pow(state.effects, 1.15) * 0.95
      buses.master.gain.setTargetAtTime(state.muted ? 0 : 1, now, 0.02)
      buses.music.gain.setTargetAtTime(m, now, 0.03)
      buses.sfx.gain.setTargetAtTime(e, now, 0.02)
    }

    function scheduleTimer(fn, ms) {
      const id = setTimeout(() => {
        timers.delete(id)
        fn()
      }, ms)
      timers.add(id)
      return id
    }

    function fetchRaw(file) {
      if (disposed || !loadBytes) return Promise.resolve(null)
      if (!rawPromises.has(file)) {
        const p = Promise.resolve()
          .then(() => loadBytes(file))
          .catch(() => {
            rawPromises.delete(file)
            return null
          })
        rawPromises.set(file, p)
      }
      return rawPromises.get(file)
    }

    function loadBuffer(file) {
      if (disposed || !file) return Promise.resolve(null)
      if (decodedBuffers.has(file)) return Promise.resolve(decodedBuffers.get(file))
      if (decodePromises.has(file)) return decodePromises.get(file)

      const audio = ensureContext()
      if (!audio || typeof audio.decodeAudioData !== 'function') return Promise.resolve(null)

      const p = fetchRaw(file)
        .then(raw => {
          if (disposed || !raw) return null
          const bytes = typeof raw.slice === 'function' ? raw.slice(0) : raw
          return audio.decodeAudioData(bytes)
        })
        .then(buf => {
          if (buf && !disposed) decodedBuffers.set(file, buf)
          return buf || null
        })
        .catch(() => null)
        .finally(() => {
          decodePromises.delete(file)
        })

      decodePromises.set(file, p)
      return p
    }

    async function preload() {
      if (preloadStarted || disposed || !loadBytes || !scoreMod) return
      preloadStarted = true
      const groups = scoreMod.orderedLoadList(scene)

      async function loadGroup(items) {
        let next = 0
        async function loadNext() {
          while (!disposed && next < items.length) {
            const { file } = items[next++]
            if (typeof ctx?.decodeAudioData === 'function') await loadBuffer(file)
            else await fetchRaw(file)
          }
        }
        await Promise.all(Array.from({ length: Math.min(4, items.length) }, loadNext))
      }

      await loadGroup(groups.bgm)
      await loadGroup([...groups.boot, ...groups.combat, ...groups.skill])
    }

    function canPlayEffects() {
      return !disposed && !state.muted && state.effects > 0.005 && !!ensureContext()
    }

    function isCooling(key, sec) {
      if (!ctx || !sec) return false
      const now = ctx.currentTime
      const until = cooldowns.get(key) || 0
      if (now < until) return true
      cooldowns.set(key, now + sec)
      return false
    }

    function duckBgm(db = -5, hold = 0.14, release = 0.28) {
      if (!ctx || !buses || state.muted || state.music <= 0.01) return
      const g = buses.duck.gain
      const now = ctx.currentTime
      const target = Math.max(0.18, dbToGain(db))
      if (typeof g.cancelScheduledValues === 'function') g.cancelScheduledValues(now)
      g.setValueAtTime(Math.max(0.05, g.value), now)
      g.linearRampToValueAtTime(target, now + 0.012)
      g.setValueAtTime(target, now + 0.012 + Math.max(0.03, hold))
      g.exponentialRampToValueAtTime(1, now + 0.012 + Math.max(0.03, hold) + Math.max(0.08, release))
    }

    function fireDecodedSample(cueKey, spec, buffer, opts = {}) {
      if (disposed || opts.signal?.aborted || !buffer || !ctx || !buses || state.muted || state.effects <= 0.005) return null
      const audio = ctx
      const now = audio.currentTime
      const src = trackNode(audio.createBufferSource())
      src.buffer = buffer

      const rateBase = opts.rate ?? 1
      const jitter = spec.jitter ? (1 + (Math.random() * 2 - 1) * spec.jitter) : 1
      src.playbackRate.value = Math.max(0.55, Math.min(1.65, rateBase * jitter))

      const voiceGain = trackNode(audio.createGain())
      const totalGain = Math.max(0.01, Math.min(1.35, (spec.gain ?? 0.7) * (opts.scale ?? 1)))
      voiceGain.gain.setValueAtTime(totalGain * (opts.gainMultiplier ?? 1), now)

      const targetBus = buses[opts.bus || spec.bus || 'combat'] || buses.combat
      src.connect(voiceGain)
      const panner = connectPan(audio, voiceGain, targetBus, opts.pan ?? 0, trackNode)

      let send = null
      const roomAmt = opts.room ?? spec.room ?? 0
      if (buses.room && roomAmt > 0.01) {
        send = trackNode(audio.createGain())
        send.gain.setValueAtTime(totalGain * roomAmt, now)
        voiceGain.connect(send)
        send.connect(buses.room)
      }

      if (spec.duckDb) {
        duckBgm(spec.duckDb, spec.duckHold ?? 0.22, 0.34)
      }

      function fadeOut() {
        try { voiceGain.gain.setTargetAtTime(0.0001, audio.currentTime, 0.02) } catch {}
        try { src.stop(audio.currentTime + 0.06) } catch {}
      }
      const stingerEntry = opts.trackStinger && { stop: fadeOut }
      if (stingerEntry) activeStingers.add(stingerEntry)
      opts.signal?.addEventListener('abort', fadeOut, { once: true })

      src.onended = () => {
        opts.signal?.removeEventListener('abort', fadeOut)
        if (stingerEntry) activeStingers.delete(stingerEntry)
        allNodes.delete(src)
        allNodes.delete(voiceGain)
        if (send) allNodes.delete(send)
        if (panner !== voiceGain) allNodes.delete(panner)
      }

      src.start(now + (opts.delay ?? 0))
      return src
    }

    function triggerCue(cueKey, opts = {}) {
      if (!canPlayEffects() || !scoreMod) return false
      const spec = scoreMod.SFX_MANIFEST[cueKey]
      if (!spec) return false

      const cdKey = opts.cooldownKey || cueKey
      const cdSec = (opts.cooldown ?? spec.cooldown ?? 0.04) * (opts.cooldownScale ?? 1)
      if (isCooling(cdKey, cdSec)) return false

      const cached = decodedBuffers.get(spec.file)
      if (cached) {
        fireDecodedSample(cueKey, spec, cached, opts)
        return true
      }

      const requestedAt = Date.now()
      loadBuffer(spec.file).then(buf => {
        if (!buf || disposed || state.muted) return
        if (cueKey === 'ui_hover' && Date.now() - requestedAt > 180) return
        fireDecodedSample(cueKey, spec, buf, opts)
      })
      return true
    }

    function stopCurrentBgm(fadeSec = 0.5) {
      const cur = bgmPlaying
      bgmPlaying = null
      bgmLoadingId = null
      if (!cur || !ctx) return
      const now = ctx.currentTime
      const d = Math.max(0.06, fadeSec)
      try {
        cur.gain.gain.cancelScheduledValues(now)
        cur.gain.gain.setValueAtTime(Math.max(0.0001, cur.gain.gain.value), now)
        cur.gain.gain.exponentialRampToValueAtTime(0.0001, now + d)
      } catch {}
      const cleanup = () => {
        try { cur.source.stop() } catch {}
        try { cur.source.disconnect() } catch {}
        try { cur.gain.disconnect() } catch {}
      }
      if (fadeSec <= 0.04) cleanup()
      else scheduleTimer(cleanup, Math.ceil((d + 0.08) * 1000))
    }

    function syncBgmFilter(trackSpec) {
      if (!ctx || !buses?.arenaFilter) return
      const now = ctx.currentTime
      buses.arenaFilter.frequency.setTargetAtTime(trackSpec.filterHz || 18500, now, 0.25)
    }

    function startSceneBgm() {
      if (disposed || remotePending || !ctx || !buses || !scoreMod || state.muted || state.music <= 0.005) return
      const track = scoreMod.sceneTrack(scene, intense)
      syncBgmFilter(track)
      if ((bgmPlaying && bgmPlaying.id === track.id) || bgmLoadingId === track.id) return

      if (bgmPlaying) stopCurrentBgm(bgmPlaying.id === 'battle' || track.id === 'battle' ? 0.34 : track.fadeOut)

      bgmLoadingId = track.id
      const seq = ++sceneSeq
      loadBuffer(track.file).then(buf => {
        if (bgmLoadingId === track.id && seq === sceneSeq) bgmLoadingId = null
        if (disposed || !buf || seq !== sceneSeq || !ctx || !buses || state.muted || state.music <= 0.005) return
        const audio = ctx
        const now = audio.currentTime
        const src = trackNode(audio.createBufferSource())
        src.buffer = buf
        src.loop = true

        const g = trackNode(audio.createGain())
        const targetGain = track.gain ?? 0.48
        const fade = Math.max(0.08, track.fadeIn ?? 0.4)
        g.gain.setValueAtTime(0.0001, now)
        g.gain.exponentialRampToValueAtTime(targetGain, now + fade)

        src.connect(g)
        g.connect(buses.bgm)
        src.start(now)
        bgmPlaying = { id: track.id, source: src, gain: g }
      })
    }

    function unlock() {
      if (disposed) return false
      unlocked = true
      const audio = ensureContext()
      if (!audio) return false
      if (audio.state === 'suspended' && typeof audio.resume === 'function') {
        audio.resume().catch(() => {})
      }
      applyVolumes()
      if (!remotePending && !state.muted && state.music > 0.005) startSceneBgm()
      return true
    }

    function startMusic() {
      if (!state.muted && state.music > 0.005) unlock()
    }

    function setMuted(next) {
      state = { ...state, muted: !!next }
      persist()
      applyVolumes()
      if (state.muted) {
        stopCurrentBgm(0.12)
        stopPackTearAudio(true)
        stopStingers()
      } else {
        unlock()
      }
      return { ...state }
    }

    function setVolume(key, value, persistFlag = true) {
      if (key !== 'music' && key !== 'effects') return { ...state }
      const nextVal = clamp01(value)
      state = {
        ...state,
        [key]: nextVal,
        muted: state.muted && nextVal > 0 ? false : state.muted
      }
      if (persistFlag) persist()
      applyVolumes()
      if (!state.muted && key === 'music') {
        if (nextVal <= 0.005) stopCurrentBgm(0.15)
        else if (ctx) startSceneBgm()
      }
      return { ...state }
    }

    function setScene(nextScene = 'gallery', isIntense = false) {
      scene = nextScene || 'gallery'
      intense = !!isIntense
      if (disposed || !scoreMod) return
      const track = scoreMod.sceneTrack(scene, intense)
      fetchRaw(track.file)
      if (!ctx || state.muted || state.music <= 0.005) return
      startSceneBgm()
    }

    function stopPackTearAudio(immediate = false) {
      if (tearStopTimer) { clearTimeout(tearStopTimer); timers.delete(tearStopTimer); tearStopTimer = null }
      const cur = tearLoop
      tearLoop = null
      if (!cur || !ctx) return
      const now = ctx.currentTime
      try {
        cur.gain.gain.setTargetAtTime(0.0001, now, 0.03)
      } catch {}
      const cleanup = () => {
        try { cur.source.stop() } catch {}
        try { cur.source.disconnect() } catch {}
        try { cur.gain.disconnect() } catch {}
      }
      if (immediate) cleanup()
      else scheduleTimer(cleanup, 120)
    }

    function updatePackTearAudio(speed = 0, progress = 0) {
      if (!canPlayEffects() || !scoreMod) return
      const p = Math.max(0, Math.min(1, +progress || 0))
      const s = Math.max(0, Math.min(2, +speed || 0))
      if (s <= 0.02 || p >= 0.998) {
        if (tearLoop && ctx) {
          tearLoop.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04)
          if (!tearStopTimer) {
            tearStopTimer = scheduleTimer(() => stopPackTearAudio(), 160)
          }
        }
        return
      }
      if (tearStopTimer) { clearTimeout(tearStopTimer); timers.delete(tearStopTimer); tearStopTimer = null }

      const spec = scoreMod.SFX_MANIFEST.pack_tear_loop
      const buf = decodedBuffers.get(spec.file)
      if (!buf) {
        loadBuffer(spec.file)
        return
      }

      const now = ctx.currentTime
      if (!tearLoop) {
        const src = trackNode(ctx.createBufferSource())
        src.buffer = buf
        src.loop = true
        const g = trackNode(ctx.createGain())
        g.gain.setValueAtTime(0.0001, now)
        src.connect(g)
        g.connect(buses.pack)
        src.start(now)
        tearLoop = { source: src, gain: g }
      }

      const targetRate = Math.max(0.75, Math.min(1.42, 0.84 + s * 0.34 + p * 0.14))
      const targetGain = Math.max(0.05, Math.min(0.72, (0.20 + Math.min(1, s) * 0.38) * (0.85 + p * 0.25)))
      tearLoop.source.playbackRate.setTargetAtTime(targetRate, now, 0.04)
      tearLoop.gain.gain.setTargetAtTime(targetGain, now, 0.03)
    }

    function play(kind) {
      if (kind === 'snap' || kind === 'open') stopPackTearAudio()
      const cueKey = cuesMod ? cuesMod.resolveUiCue(kind) : `ui_${kind}`
      return triggerCue(cueKey)
    }

    function playBattleStart() {
      unlock()
      stopPackTearAudio(true)
      stopStingers()
      return triggerCue('battle_start', { cooldownKey: 'battle_start', pan: 0 })
    }

    function playClassAttack(kind = 'saber', side = 'player', scale = 1, speed = 1) {
      const cueKey = cuesMod ? cuesMod.resolveAttackCue(kind) : `atk_${kind}`
      const pan = side === 'enemy' ? 0.38 : -0.38
      return triggerCue(cueKey, { pan, scale, gainMultiplier: 1.5, cooldownScale: speed > 1 ? 0.74 : 1,
        cooldownKey: `atk:${kind}:${side}` })
    }

    function playSkillAudio(kind = 'tag', rarity = 'N', side = 'player', scale = 1) {
      const cueKey = cuesMod ? cuesMod.resolveSkillCue(kind) : `skill_${kind}`
      const pan = side === 'enemy' ? 0.34 : -0.34
      const rate = scale < 0.9 ? 1.1 : 1
      const ok = triggerCue(cueKey, { pan, scale, rate, cooldownKey: `skill:${kind}:${side}` })
      if (ok && scoreMod.SFX_MANIFEST[cueKey].rareAura !== false && (rarity === 'SSR' || rarity === 'UR')) {
        triggerCue('skill_rare_aura', { pan: -pan * 0.5, scale: scale * 0.85, rate, cooldownKey: `rare_aura:${side}` })
      }
      return ok
    }

    function playCombatHit(cue, side, scale, speed) {
      return triggerCue(cue, { pan: side === 'enemy' ? 0.36 : -0.36, scale,
        rate: speed > 1 ? 1.12 : 1, cooldownScale: speed > 1 ? 0.74 : 1,
        cooldownKey: `impact:${cue}:${side}` })
    }

    function playKnockoutRelease(side = 'enemy', scale = 1, speed = 1) {
      return playCombatHit('hit_ko_release', side, scale, speed)
    }

    function combatImpact(event, targetSide = 'enemy', actorSide = 'player', scale = 1, speed = 1, forceFieldCasters) {
      if (!event || !canPlayEffects()) return
      const contact = event.damage > 0 || event.blocked || event.shieldBroken
      let hit
      if (event.type === 'dodge') hit = 'hit_miss'
      else if (event.cue === 'dot') hit = 'hit_mine'
      else if (!event.quiet && (contact || event.ko)) {
        hit = event.shieldBroken ? 'hit_shield_break' : event.blocked ? 'hit_block' : event.ko ? 'hit_ko' :
          event.critical ? 'hit_crit' : event.advantage > 1 ? 'hit_advantage' : 'hit_normal'
      }
      if (hit) playCombatHit(hit, targetSide, scale, speed)
      if (event.cue === 'heal' && event.healed > 0 && !event.damage) {
        playSkillAudio('heal', 'R', targetSide, scale * 0.75)
      }

      const effects = Array.isArray(event.statusEffects) ? event.statusEffects : null
      if (effects && effects.length) {
        const seenKinds = new Set()
        for (const eff of effects) {
          const kind = eff?.kind === 'debuff' ? 'debuff' : eff?.kind === 'buff' ? 'buff' : null
          if (!kind || seenKinds.has(kind)) continue
          if (kind === 'buff' && forceFieldCasters?.has(eff.target)) continue
          seenKinds.add(kind)
          const side = eff.target && event.actor && eff.target === event.actor
            ? actorSide
            : eff.target && event.target && eff.target === event.target
              ? targetSide
              : kind === 'buff' ? actorSide : targetSide
          playStatusEffectAudio(kind, side, scale * (contact ? 0.62 : 1), contact ? 0.125 / Math.sqrt(speed) : 0, speed)
        }
      } else if (event.type === 'skill' && event.ward && !event.damage && !forceFieldCasters?.has(event.actor)) {
        playStatusEffectAudio('buff', actorSide, scale * 0.85, 0)
      }
    }

    function playStatusEffectAudio(kind = 'buff', side = 'player', scale = 1, delay = 0, speed = 1) {
      const cueKey = kind === 'debuff' ? 'skill_debuff' : 'skill_buff'
      const pan = side === 'enemy' ? 0.36 : -0.36
      const rate = scale < 0.9 ? 1.08 : 1
      return triggerCue(cueKey, { pan, scale, rate, delay, cooldownScale: speed > 1 ? 0.74 : 1, cooldownKey: `status:${kind}:${side}` })
    }

    const classCue = classId => cuesMod ? cuesMod.resolveCardClassCue(classId) : `card_${classId}`
    function prepareCardClassSelect(classId = 'saber') {
      if (canPlayEffects()) void loadBuffer(scoreMod?.SFX_MANIFEST[classCue(classId)]?.file)
    }
    function playCardClassSelect(classId = 'saber', scale = 1, pan = 0, signal) {
      return triggerCue(classCue(classId), { pan, scale, signal, cooldownKey: `card-class:${classId}` })
    }

    function playCardMaterialFoley(rarity = 'N', foil = false, action = 'flip', pan = 0) {
      if (action === 'flip' || action === 'reveal' || action === 'front' || action === 'back' || action === 'exit') {
        stopPackTearAudio(action === 'exit')
      }
      if (!cuesMod) return triggerCue('card_paper', { pan })
      const spec = cuesMod.cardFoleySpec(rarity, foil, action)
      return triggerCue(spec.cueKey, {
        pan,
        scale: spec.gainScale,
        rate: 1 + (spec.pitchOffset || 0),
        cooldownKey: `foley:${action}:${spec.cueKey}`
      })
    }

    function stopStingers() {
      for (const s of [...activeStingers]) {
        try { s.stop() } catch {}
      }
      activeStingers.clear()
    }

    function playNewRevealStinger(scale = 1, pan = 0) {
      return triggerCue('reveal_new', { pan, scale, trackStinger: true, cooldownKey: 'reveal:new' })
    }

    function playFoilCoatingStinger(scale = 1, pan = 0) {
      return triggerCue('reveal_foil', { pan, scale, trackStinger: true, cooldownKey: 'reveal:foil' })
    }

    function playLimitBreakStinger(level = 1, maxed = false, scale = 1, pan = 0) {
      const rate = maxed ? 1.06 : Math.min(1.04, 0.96 + (Math.max(1, level) - 1) * 0.02)
      return triggerCue('reveal_break', { pan, scale, rate, trackStinger: true, cooldownKey: 'reveal:break' })
    }

    function playDoubleRevealStinger(level = 1, maxed = false, scale = 1, pan = 0) {
      const rate = maxed ? 1.04 : Math.min(1.02, 0.97 + (Math.max(1, level) - 1) * 0.015)
      return triggerCue('reveal_foil_break', { pan, scale, rate, trackStinger: true, cooldownKey: 'reveal:double' })
    }

    async function dispose(immediate = false) {
      if (disposed) return
      disposed = true
      if (doc?.removeEventListener) doc.removeEventListener('visibilitychange', onVisibility)
      stopStingers()
      stopPackTearAudio(true)
      stopCurrentBgm(immediate ? 0.03 : 0.12)
      if (immediate) {
        for (const id of [...timers]) clearTimeout(id)
        timers.clear()
      }
      const c = ctx
      ctx = null
      buses = null
      decodedBuffers.clear()
      decodePromises.clear()
      rawPromises.clear()
      for (const node of allNodes) {
        try { node.stop?.() } catch {}
        try { node.disconnect?.() } catch {}
      }
      allNodes.clear()
      if (c && typeof c.close === 'function') {
        if (immediate) {
          try { await c.close() } catch {}
        } else {
          await new Promise(resolve => scheduleTimer(async () => {
            try { await c.close() } catch {}
            resolve()
          }, 160))
        }
      }
    }

    return {
      get settings() { return { ...state } },
      ready,
      unlock,
      startMusic,
      preload,
      setMuted,
      setVolume,
      setScene,
      play,
      playBattleStart,
      playClassAttack,
      playSkillAudio,
      playStatusEffectAudio,
      combatImpact,
      playKnockoutRelease,
      playCardMaterialFoley,
      prepareCardClassSelect,
      playCardClassSelect,
      duckBgm,
      updatePackTearAudio,
      playNewRevealStinger,
      playFoilCoatingStinger,
      playLimitBreakStinger,
      playDoubleRevealStinger,
      stopStingers,
      dispose
    }
  }

  function slotPan(index, count = 4) {
    if (count <= 1) return 0
    return Math.max(-0.55, Math.min(0.55, ((index / (count - 1)) - 0.5) * 1.1))
  }

  const api = Object.freeze({ createAudio, slotPan })
  root.HoloAudio = api
  if (typeof module === 'object' && module.exports) module.exports = api
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this))
