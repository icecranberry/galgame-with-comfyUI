(function (root) {
  'use strict'

  const scoreMod = root.HoloAudioScore || (typeof require === 'function' ? require('./audioScore.js') : null)
  const cuesMod = root.HoloCues || (typeof require === 'function' ? require('./audioCues.js') : null)
  const STORAGE_KEY = 'holo-card-arena:audio-v2'
  const LEGACY_KEY = 'holo-card-arena:audio-v1'
  const DEFAULTS = Object.freeze({ music: 1, effects: 1, muted: false })
  // The game host allows 16 concurrent RPCs, shared with the rest of the game.
  const MAX_AUDIO_REQUESTS = 6
  const AUDIO_WAIT_MS = 2500
  const RETRY_MS = 3000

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

  function createDefaultLoader(requests) {
    if (root.LinSheGameSDK?.holoAudio?.load) {
      // The host cancels outstanding requests on navigation or timeout.
      return file => root.LinSheGameSDK.holoAudio.load(file)
    }
    if (typeof fetch === 'function') {
      return async file => {
        const controller = new AbortController()
        requests.add(controller)
        const timeout = setTimeout(() => controller.abort(), file.startsWith('bgm/') ? 20000 : 8000)
        try {
          const res = await fetch(`./assets/audio/${file}`, { signal: controller.signal })
          if (!res.ok) throw new Error(`Audio fetch failed (${res.status}): ${file}`)
          return await res.arrayBuffer()
        } finally {
          clearTimeout(timeout)
          requests.delete(controller)
        }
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
    const requests = new Set()
    const loadBytes = typeof customLoader === 'function' ? customLoader : createDefaultLoader(requests)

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
    let bgmLoadPromise = null
    let tearLoop = null // { source, gain }
    let tearStopTimer = null
    let disposed = false
    const startup = { battle: false, delay: RETRY_MS }
    const combat = { battle: true, delay: RETRY_MS }
    let unlocked = false
    const timers = new Set()
    const cooldowns = new Map()
    const rawPromises = new Map()
    const rawQueue = []
    let rawInFlight = 0
    // Long tracks keep compressed bytes in a Blob; the media pipeline decodes
    // a bounded playback window instead of retaining minutes of float PCM.
    const streamMusic = typeof root.Audio === 'function' &&
      typeof AudioCtx?.prototype?.createMediaElementSource === 'function'
    const musicEntries = new Map()
    const bgmVoices = new Set()
    const decodedBuffers = new Map()
    const decodePromises = new Map()
    const allNodes = new Set()
    const voices = new Set()
    const pendingCues = new Map()
    let effectsEpoch = 0
    let stingerEpoch = 0
    let duckUntil = 0
    let duckLevel = 1

    const doc = typeof document !== 'undefined' ? document : root.document
    const onVisibility = () => {
      if (disposed || !ctx) return
      if (doc.hidden) {
        for (const voice of bgmVoices) voice.element?.pause()
        if (typeof ctx.suspend === 'function') ctx.suspend().catch(() => {})
      } else if (typeof ctx.resume === 'function') {
        ctx.resume().catch(() => {})
        for (const voice of bgmVoices) voice.element?.play().catch(() => {})
        startSceneBgm()
      }
    }
    if (doc?.addEventListener) doc.addEventListener('visibilitychange', onVisibility)
    root.addEventListener?.('online', retryMissing)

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

    function softenTop(spec) {
      if (!spec.highShelfDb || typeof ctx?.createBiquadFilter !== 'function') return null
      const filter = trackNode(ctx.createBiquadFilter())
      filter.type = 'highshelf'
      filter.frequency.value = 4500
      filter.gain.value = spec.highShelfDb
      return filter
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

    async function drainRawQueue() {
      if (disposed || rawInFlight >= MAX_AUDIO_REQUESTS) return
      rawInFlight++
      try {
        while (!disposed && rawQueue.length) {
          const { file, resolve } = rawQueue.shift()
          try {
            const bytes = await loadBytes(file)
            if (!bytes || bytes.byteLength === 0) rawPromises.delete(file)
            resolve(bytes?.byteLength === 0 ? null : bytes)
          } catch {
            rawPromises.delete(file)
            resolve(null)
          }
        }
      } finally {
        rawInFlight--
      }
    }

    function fetchRaw(file) {
      if (disposed || !loadBytes) return Promise.resolve(null)
      const cached = rawPromises.get(file)
      if (cached) return cached
      const pending = new Promise(resolve => rawQueue.push({ file, resolve }))
      rawPromises.set(file, pending)
      void drainRawQueue()
      return pending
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
        .catch(() => {
          // A failed decode may be corrupt bytes; retry must fetch a fresh copy.
          rawPromises.delete(file)
          return null
        })
        .finally(() => {
          decodePromises.delete(file)
        })

      decodePromises.set(file, p)
      return p
    }

    function releaseMusic(entry) {
      if (entry.released) return
      entry.released = true
      if (musicEntries.get(entry.file) === entry) musicEntries.delete(entry.file)
      entry.cancel?.()
      if (entry.voice && bgmPlaying === entry.voice) bgmPlaying = null
      entry.voice?.cleanup()
      if (entry.element) {
        entry.element.removeEventListener('error', entry.onError)
        entry.element.pause()
        entry.element.removeAttribute('src')
        entry.element.load()
      }
      if (entry.source) {
        try { entry.source.disconnect() } catch {}
        allNodes.delete(entry.source)
      }
      if (entry.blobUrl) URL.revokeObjectURL(entry.blobUrl)
    }

    async function musicSource(entry) {
      const { file } = entry
      if (typeof customLoader !== 'function' && file === scoreMod.BGM_TRACKS.lounge.file) {
        return `./assets/audio/${file}`
      }
      const raw = await fetchRaw(file)
      if (!raw || disposed) return null
      entry.blobUrl = URL.createObjectURL(new Blob([raw], { type: 'audio/mpeg' }))
      rawPromises.delete(file)
      return entry.blobUrl
    }

    function loadMusic(file) {
      if (!streamMusic) return loadBuffer(file)
      if (disposed || !loadBytes) return Promise.resolve(null)
      const cached = musicEntries.get(file)
      if (cached) return cached.promise
      const entry = { file }
      musicEntries.set(file, entry)
      entry.promise = musicSource(entry).then(src => {
        if (!src || disposed) {
          releaseMusic(entry)
          return null
        }
        const element = entry.element = new root.Audio()
        element.preload = 'auto'
        element.loop = true
        return new Promise(resolve => {
          let finished = false
          const done = ok => {
            if (finished) return
            finished = true
            clearTimeout(timer)
            timers.delete(timer)
            element.removeEventListener('canplay', loaded)
            entry.cancel = null
            if (!ok) releaseMusic(entry)
            resolve(ok ? entry : null)
          }
          const loaded = () => { if (element.readyState >= 3) done(true) }
          entry.cancel = () => done(false)
          entry.onError = () => {
            if (finished) releaseMusic(entry)
            else done(false)
          }
          const timer = scheduleTimer(() => done(false), 20000)
          element.addEventListener('canplay', loaded)
          element.addEventListener('error', entry.onError)
          // An opaque game iframe needs CORS before Web Audio can use a direct media URL.
          if (!entry.blobUrl) element.crossOrigin = 'anonymous'
          element.src = src
          element.load()
          loaded()
        })
      }).catch(() => { releaseMusic(entry); return null })
      return entry.promise
    }

    function isBattleSound(key, spec) {
      return spec.bus === 'combat' || key.startsWith('battle_')
    }

    function retryMissing() {
      for (const phase of [startup, combat]) {
        if (phase.retry != null) void loadPhase(phase, true)
      }
    }

    function loadPhase(phase, background) {
      if (disposed || phase.pending) return phase.pending
      clearTimeout(phase.retry)
      phase.retry = null
      phase.pending = preloadPhase(phase.battle, background).then(missing => {
        if (disposed) return
        if (!missing.length) {
          phase.delay = RETRY_MS
          return
        }
        // Successful files stay cached. A missing cue must not silence the other buses.
        if (phase.delay === RETRY_MS) console.warn('[闪卡对决] 音频加载失败，将在后台重试', missing)
        phase.retry = setTimeout(() => loadPhase(phase, true), phase.delay)
        phase.delay = Math.min(60000, phase.delay * 2)
      }).catch(error => {
        if (!disposed) console.warn('[闪卡对决] 音频预加载异常', error)
      }).finally(() => { phase.pending = null })
      return phase.pending
    }

    async function preload({ battle = false, background = false } = {}) {
      if (disposed || !loadBytes || !scoreMod) return
      const pending = loadPhase(battle ? combat : startup, background)
      if (background) return pending
      // Slow downloads can finish after the loading screen closes.
      let timer
      try {
        await Promise.race([pending, new Promise(resolve => { timer = setTimeout(resolve, AUDIO_WAIT_MS) })])
      } finally { clearTimeout(timer) }
    }

    async function preloadPhase(battle, background) {
      if (!ensureContext()) return []
      const groups = scoreMod.orderedLoadList(scene)
      const sounds = [...groups.boot, ...groups.combat, ...groups.skill]
        .filter(item => isBattleSound(item.key, scoreMod.SFX_MANIFEST[item.key]) === battle)
      const music = groups.bgm.filter(item =>
        (item.file === scoreMod.sceneTrack('arena').file) === battle)
      const missing = []

      async function loadGroup(items) {
        let next = 0
        async function loadNext() {
          while (!disposed && next < items.length) {
            const { file } = items[next++]
            const isMusic = file.startsWith('bgm/')
            const load = isMusic ? loadMusic
              : typeof ctx?.decodeAudioData === 'function' ? loadBuffer : fetchRaw
            if (!await load(file)) missing.push(file)
            else if (isMusic && unlocked && file === scoreMod.sceneTrack(scene).file) startSceneBgm()
          }
        }
        // Background work stays bounded so it does not flood card loading/decoding.
        await Promise.all(Array.from({ length: Math.min(background ? 2 : 4, items.length) }, loadNext))
      }

      if (battle && background) {
        await loadGroup(sounds)
        await loadGroup(music)
      } else {
        await Promise.all([loadGroup(sounds), loadGroup(music)])
      }
      return missing
    }

    async function prepareBattle({ resume = false } = {}) {
      await ready
      if (disposed || state.muted || !scoreMod) return
      // Browsers can leave resume() pending until the next user gesture.
      if (resume && !doc?.hidden && ctx?.state === 'suspended') ctx.resume().catch(() => {})
      await preload({ battle: true })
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
      const requested = Math.max(0.12, dbToGain(db))
      const target = now < duckUntil ? Math.min(duckLevel, requested) : requested
      duckUntil = Math.max(now < duckUntil ? duckUntil : now, now + 0.012 + Math.max(0.03, hold))
      duckLevel = target
      if (typeof g.cancelScheduledValues === 'function') g.cancelScheduledValues(now)
      g.setValueAtTime(Math.max(0.05, g.value), now)
      g.linearRampToValueAtTime(target, now + 0.012)
      g.setValueAtTime(target, duckUntil)
      g.exponentialRampToValueAtTime(1, duckUntil + Math.max(0.08, release))
    }

    function fireDecodedSample(cueKey, spec, buffer, opts = {}) {
      if (disposed || opts.signal?.aborted || !buffer || !ctx || !buses || state.muted || state.effects <= 0.005) return null
      const audio = ctx
      const now = audio.currentTime
      const bus = opts.bus || spec.bus || 'combat'
      const priority = opts.priority ?? (cueKey.startsWith('hit_ko') || cueKey === 'hit_shield_break' || cueKey === 'reveal_foil_break' ? 4 :
        cueKey.startsWith('hit_') || cueKey === 'reveal_break' || cueKey === 'reveal_foil' ? 3 : cueKey === 'skill_rare_aura' ? 0 : 2)
      const group = opts.voiceGroup || cueKey
      const sameGroup = [...voices].filter(v => v.group === group)
      if (sameGroup.length >= (opts.maxVoices ?? 1)) {
        sameGroup.sort((a, b) => a.priority - b.priority || a.started - b.started)
        if (sameGroup[0].priority > priority) return null
        sameGroup[0].stop()
      }
      const busLimit = { combat: 6, pack: 4, ui: 3 }[bus] || 4
      const inBus = [...voices].filter(v => v.bus === bus)
      const candidates = inBus.length >= busLimit ? inBus : voices.size >= 12 ? [...voices] : []
      if (candidates.length) {
        candidates.sort((a, b) => a.priority - b.priority || a.started - b.started)
        if (candidates[0].priority > priority) return null
        candidates[0].stop()
      }
      const src = trackNode(audio.createBufferSource())
      src.buffer = buffer

      const rateBase = opts.rate ?? 1
      const jitter = spec.jitter && opts.peakAfter == null ? (1 + (Math.random() * 2 - 1) * spec.jitter) : 1
      src.playbackRate.value = Math.max(0.55, Math.min(1.65, rateBase * jitter))
      const rate = src.playbackRate.value
      let offset = spec.offset ?? 0
      let delay = opts.delay ?? 0
      // Keep pitch intact: move the existing sample's measured accent to the visual contact.
      if (opts.peakAfter != null && spec.peak != null) {
        const shift = opts.peakAfter - (spec.peak - offset) / rate
        if (shift >= 0) delay += shift
        else offset -= shift * rate
      }
      const late = opts.late ?? 0
      offset += Math.max(0, late - delay) * rate
      delay = Math.max(0, delay - late)
      offset = Math.min(offset, Math.max(0, buffer.duration - 0.005))
      const start = now + delay
      const duration = Math.min(opts.maxDuration ?? spec.maxDuration ?? Infinity, (buffer.duration - offset) / rate)
      const end = start + duration

      const voiceGain = trackNode(audio.createGain())
      const totalGain = Math.max(0.01, Math.min(1.35, (spec.gain ?? 0.7) * (opts.scale ?? 1)))
      const level = totalGain * (opts.gainMultiplier ?? 1)
      voiceGain.gain.setValueAtTime(0, now)
      voiceGain.gain.setValueAtTime(0, start)
      const attack = Math.min(spec.attack ?? 0.004, duration / 4)
      voiceGain.gain.linearRampToValueAtTime(level, start + attack)
      // Keep the contact front edge, then get out of the way of the next action.
      const tailLevel = level * (spec.tailGain ?? 1)
      if (spec.tailGain != null) {
        voiceGain.gain.setValueAtTime(level, start + Math.min(0.055, duration * .25))
        voiceGain.gain.linearRampToValueAtTime(tailLevel, start + Math.min(0.13, duration * .55))
      }

      const targetBus = buses[opts.bus || spec.bus || 'combat'] || buses.combat
      const tone = softenTop(spec)
      if (tone) { src.connect(tone); tone.connect(voiceGain) }
      else src.connect(voiceGain)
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
        duckBgm(spec.duckDb, Math.max(spec.duckHold ?? 0.22,
          spec.peak == null ? 0 : delay + (spec.peak - offset) / rate + 0.1), 0.34)
      }

      function fadeOut() {
        voices.delete(voice)
        try { voiceGain.gain.cancelScheduledValues(audio.currentTime) } catch {}
        try { voiceGain.gain.setTargetAtTime(0.0001, audio.currentTime, 0.02) } catch {}
        try { src.stop(audio.currentTime + 0.06) } catch {}
      }
      function makeRoom(depth, hold) {
        if (start > audio.currentTime) return
        const at = audio.currentTime
        const tailEnd = Math.min(end, at + hold)
        if (tailEnd <= at + .02) return
        // Never restore a shortened voice to its original loudness after the hit.
        const target = Math.min(voiceGain.gain.value, level * depth)
        voiceGain.gain.cancelScheduledValues(at)
        voiceGain.gain.setValueAtTime(voiceGain.gain.value, at)
        voiceGain.gain.linearRampToValueAtTime(target, at + .012)
        voiceGain.gain.setValueAtTime(target, Math.max(at + .012, tailEnd - .04))
        voiceGain.gain.linearRampToValueAtTime(0, tailEnd)
        src.stop(tailEnd)
      }
      const voice = { group, bus, priority, started: now, stop: fadeOut, makeRoom }
      voices.add(voice)
      const stingerEntry = opts.trackStinger && { stop: fadeOut }
      if (stingerEntry) activeStingers.add(stingerEntry)
      opts.signal?.addEventListener('abort', fadeOut, { once: true })

      src.onended = () => {
        voices.delete(voice)
        opts.signal?.removeEventListener('abort', fadeOut)
        if (stingerEntry) activeStingers.delete(stingerEntry)
        allNodes.delete(src)
        allNodes.delete(voiceGain)
        if (send) allNodes.delete(send)
        if (tone) allNodes.delete(tone)
        if (panner !== voiceGain) allNodes.delete(panner)
        for (const node of [src, voiceGain, send, tone, panner !== voiceGain && panner]) {
          try { node && node.disconnect() } catch {}
        }
      }

      src.start(start, offset)
      if (opts.maxDuration || spec.maxDuration) {
        voiceGain.gain.setValueAtTime(tailLevel, start + Math.max(duration * .6, duration - 0.07))
        voiceGain.gain.linearRampToValueAtTime(0, end)
        src.stop(end + 0.01)
      }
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
      const request = {}
      pendingCues.set(cdKey, request)
      if (cached) {
        return !!fireDecodedSample(cueKey, spec, cached, opts)
      }

      const requestedAt = Date.now()
      const epoch = effectsEpoch, revealEpoch = stingerEpoch
      loadBuffer(spec.file).then(buf => {
        if (!buf || disposed || state.muted || epoch !== effectsEpoch || pendingCues.get(cdKey) !== request) return
        if (opts.trackStinger && revealEpoch !== stingerEpoch) return
        const late = (Date.now() - requestedAt) / 1000
        if (late > (opts.maxLate ?? 0.12)) return
        fireDecodedSample(cueKey, spec, buf, { ...opts, late: opts.preserveStart ? 0 : late })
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
      if (fadeSec <= 0.04) cur.cleanup()
      else scheduleTimer(cur.cleanup, Math.ceil((d + 0.08) * 1000))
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
      if (bgmPlaying?.id === track.id) {
        if (bgmLoadingId && bgmLoadingId !== track.id) { ++sceneSeq; bgmLoadingId = null }
        return
      }
      if (bgmLoadingId === track.id) return bgmLoadPromise

      bgmLoadingId = track.id
      const seq = ++sceneSeq
      bgmLoadPromise = loadMusic(track.file).then(async asset => {
        if (disposed || !asset || seq !== sceneSeq || !ctx || !buses || state.muted || state.music <= 0.005 || doc?.hidden) return
        const audio = ctx
        const entry = streamMusic ? asset : null
        const element = entry?.element
        // A quick A -> B -> A switch may reuse an element whose old voice is
        // still fading. Finish that voice before reconnecting its media source.
        entry?.voice?.cleanup()
        const src = entry
          ? entry.source ?? (entry.source = trackNode(audio.createMediaElementSource(element)))
          : trackNode(audio.createBufferSource())
        if (!entry) { src.buffer = asset; src.loop = true }
        const g = trackNode(audio.createGain())
        g.gain.value = 0.0001
        src.connect(g)
        g.connect(buses.bgm)
        let cleaned = false
        const voice = { id: track.id, source: src, gain: g, element, cleanup() {
          if (cleaned) return
          cleaned = true
          bgmVoices.delete(voice)
          if (entry) {
            if (entry.voice === voice) {
              element.pause()
              try { element.currentTime = 0 } catch {}
              entry.voice = null
            }
            try { src.disconnect(g) } catch {}
          } else {
            try { src.stop() } catch {}
            try { src.disconnect() } catch {}
            allNodes.delete(src)
          }
          try { g.disconnect() } catch {}
          allNodes.delete(g)
        } }
        bgmVoices.add(voice)
        if (entry) entry.voice = voice
        try {
          if (element) await element.play()
          else src.start()
        } catch { voice.cleanup(); return }
        if (disposed || seq !== sceneSeq || state.muted || state.music <= 0.005 || doc?.hidden) {
          voice.cleanup()
          return
        }
        // Keep the old track until playback (including autoplay permission) succeeds.
        if (bgmPlaying) stopCurrentBgm(bgmPlaying.id === 'battle' || track.id === 'battle' ? 0.34 : track.fadeOut)
        const now = audio.currentTime
        g.gain.setValueAtTime(0.0001, now)
        g.gain.exponentialRampToValueAtTime(track.gain ?? 0.48, now + Math.max(0.08, track.fadeIn ?? 0.4))
        bgmPlaying = voice
      }).catch(() => {}).finally(() => {
        if (bgmLoadingId === track.id && seq === sceneSeq) bgmLoadingId = null
      })
      return bgmLoadPromise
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
        effectsEpoch++
        for (const voice of [...voices]) voice.stop()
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
      if (scene !== nextScene) {
        effectsEpoch++
        for (const voice of [...voices]) {
          if (voice.bus === 'combat') voice.stop()
        }
      }
      scene = nextScene || 'gallery'
      intense = !!isIntense
      if (disposed || !scoreMod) return
      const track = scoreMod.sceneTrack(scene, intense)
      void loadMusic(track.file)
      if (!ctx || state.muted || state.music <= 0.005) return
      return startSceneBgm()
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
        try { cur.tone?.disconnect() } catch {}
        for (const node of [cur.source, cur.gain, cur.tone]) allNodes.delete(node)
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
        const tone = softenTop(spec)
        if (tone) { src.connect(tone); tone.connect(g) }
        else src.connect(g)
        g.connect(buses.pack)
        src.start(now)
        tearLoop = { source: src, gain: g, tone }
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
      return triggerCue(cueKey, { pan, scale, gainMultiplier: 0.72, voiceGroup: `attack:${side}`,
        // Long wind-ups must reach their accent before contact, including at 2x.
        peakAfter: kind === 'ranger' ? undefined : 0.08 / Math.max(1, speed),
        maxDuration: speed > 1 ? 0.38 : 0.65, cooldownScale: speed > 1 ? 0.74 : 1,
        cooldownKey: `atk:${kind}:${side}` })
    }

    function playSkillAudio(kind = 'tag', rarity = 'N', side = 'player', scale = 1) {
      const cueKey = cuesMod ? cuesMod.resolveSkillCue(kind) : `skill_${kind}`
      const pan = side === 'enemy' ? 0.34 : -0.34
      const rate = scale < 0.9 ? 1.1 : 1
      const ok = triggerCue(cueKey, { pan, scale, rate, voiceGroup: `skill:${side}`, maxVoices: 2,
        maxDuration: scale < 0.9 ? 0.70 : 0.95, cooldownKey: `skill:${cueKey}:${side}` })
      if (ok && scoreMod.SFX_MANIFEST[cueKey].rareAura !== false && (rarity === 'SSR' || rarity === 'UR')) {
        triggerCue('skill_rare_aura', { pan: -pan * 0.5, scale: scale * 0.65, rate, cooldown: 0.8,
          voiceGroup: 'rare-aura', cooldownKey: 'rare_aura' })
      }
      return ok
    }

    const normalHits = ['hit_normal', 'hit_normal_1', 'hit_normal_2']
    let lastNormal = null
    function playCombatHit(cue, side, scale, speed) {
      // Leave the contact transient clear of the outgoing attack's tail.
      for (const voice of [...voices]) if (voice.group.startsWith('attack:')) voice.stop()
      for (const key of pendingCues.keys()) if (key.startsWith('atk:')) pendingCues.delete(key)
      if (!['hit_miss', 'hit_mine', 'hit_curse', 'hit_burn', 'hit_cost'].includes(cue)) {
        for (const voice of voices) {
          if (voice.group.startsWith('skill:') || voice.group === 'rare-aura') voice.makeRoom(.36, .18)
        }
      }
      if (cue === 'hit_crit' || cue === 'hit_ko') {
        // A little existing metal contact keeps bass-heavy hits legible on small speakers.
        triggerCue('hit_normal', { pan: side === 'enemy' ? .28 : -.28, scale: scale * .30,
          room: 0, priority: 1, maxDuration: .14, voiceGroup: 'contact-detail',
          cooldownKey: 'contact-detail', cooldown: .18 })
      }
      // Rotate only successful contacts. All takes share one cooldown per side.
      let take = cue
      if (cue === 'hit_normal') {
        const choices = normalHits.filter(key => key !== lastNormal)
        take = choices[Math.floor(Math.random() * choices.length)]
      }
      const played = triggerCue(take, { pan: side === 'enemy' ? 0.36 : side === 'player' ? -0.36 : 0, scale,
        voiceGroup: `impact:${side}`, maxVoices: 2,
        rate: speed > 1 ? 1.12 : 1, cooldownScale: speed > 1 ? 0.74 : 1,
        cooldownKey: `impact:${cue}:${side}` })
      if (played && cue === 'hit_normal') lastNormal = take
      return played
    }

    function playKnockoutRelease(side = 'enemy', scale = 1, speed = 1) {
      return playCombatHit('hit_ko_release', side, scale, speed)
    }

    function combatImpact(event, targetSide = 'enemy', actorSide = 'player', scale = 1, speed = 1, forceFieldCasters, healPlayed = false) {
      if (!event || !canPlayEffects()) return
      const contact = event.damage > 0 || event.blocked || event.shieldBroken || event.shieldBreaks
      let hit
      if (event.shieldBreaks) hit = 'hit_shield_break'
      else if (event.type === 'dodge') hit = 'hit_miss'
      else if (event.cue === 'dot') {
        const kind = event.dotType ?? event.type
        if (kind === 'burn') hit = 'hit_burn'
        else if (kind === 'curse' || kind === 'poison') hit = 'hit_curse'
        else if (kind === 'mine') hit = 'hit_mine'
        else hit = 'hit_cost'
      } else if (!event.quiet && (contact || event.ko)) {
        hit = event.ko ? 'hit_ko' : event.shieldBroken ? 'hit_shield_break' : event.blocked ? 'hit_block' :
          event.critical ? 'hit_crit' : event.advantage > 1 ? 'hit_advantage' : 'hit_normal'
      }
      if (hit) playCombatHit(hit, event.shieldBreaks ? null : targetSide, scale, speed)
      if (!healPlayed && event.cue === 'heal' && event.healed > 0 && !event.damage) {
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
      // Class signatures have a full phrase (ranger peaks around 0.8s).
      // Hover/click feedback must not steal it; switching cards still cancels it.
      return triggerCue(classCue(classId), { pan, scale, signal, priority: 3,
        maxLate: .8, preserveStart: true, voiceGroup: 'card-class', cooldownKey: 'card-class' })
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
      stingerEpoch++
      for (const s of [...activeStingers]) {
        try { s.stop() } catch {}
      }
      activeStingers.clear()
    }

    function playNewRevealStinger(scale = 1, pan = 0) {
      return triggerCue('reveal_new', { pan, scale, trackStinger: true, cooldown: 0.18, cooldownKey: 'reveal:new' })
    }

    function revealFinish(peakAfter, scale, pan) {
      // One restrained bright seal after the body of the reveal, never a full second fanfare.
      return triggerCue('ui_glint', { pan: pan * .65, scale: scale * .72, peakAfter,
        trackStinger: true, priority: 1, voiceGroup: 'reveal-finish', cooldownKey: 'reveal:finish', cooldown: .8 })
    }

    function playFoilCoatingStinger(scale = 1, pan = 0, timeScale = 1) {
      const ok = triggerCue('reveal_foil', { pan, scale, peakAfter: .57 * timeScale, trackStinger: true,
        cooldown: .57 * timeScale + .12, cooldownKey: 'reveal:foil' })
      if (ok) revealFinish(.80 * timeScale, scale * .8, pan)
      return ok
    }

    function playLimitBreakStinger(level = 1, maxed = false, scale = 1, pan = 0, timeScale = 1) {
      const rate = maxed ? 1.06 : Math.min(1.04, 0.96 + (Math.max(1, level) - 1) * 0.02)
      const ok = triggerCue('reveal_break', { pan, scale, rate, peakAfter: .32 * timeScale, trackStinger: true,
        cooldown: .32 * timeScale + .12, cooldownKey: 'reveal:break' })
      if (ok && maxed) revealFinish(.74 * timeScale, scale, pan)
      return ok
    }

    function playDoubleRevealStinger(level = 1, maxed = false, scale = 1, pan = 0, timeScale = 1) {
      const rate = maxed ? 1.04 : Math.min(1.02, 0.97 + (Math.max(1, level) - 1) * 0.015)
      // Match the two distinct beats in PackRevealChoreographer, even in compact mode.
      const ok = triggerCue('reveal_foil_break', { pan, scale: scale * .94, rate, peakAfter: .68 * timeScale, trackStinger: true,
        cooldown: .32 * timeScale + .12, cooldownKey: 'reveal:double' })
      if (ok) {
        triggerCue('reveal_break', { pan, scale: scale * .76, rate, peakAfter: .32 * timeScale,
          trackStinger: true, priority: 4, voiceGroup: 'double-impact', cooldownKey: 'reveal:double-impact' })
        revealFinish(1.04 * timeScale, scale * .94, pan)
      }
      return ok
    }

    async function dispose(immediate = false) {
      if (disposed) return
      disposed = true
      clearTimeout(startup.retry)
      clearTimeout(combat.retry)
      root.removeEventListener?.('online', retryMissing)
      if (doc?.removeEventListener) doc.removeEventListener('visibilitychange', onVisibility)
      stopStingers()
      stopPackTearAudio(true)
      stopCurrentBgm(immediate ? 0.03 : 0.12)
      if (immediate) {
        for (const id of [...timers]) clearTimeout(id)
        timers.clear()
      }
      for (const voice of [...bgmVoices]) voice.cleanup()
      for (const entry of [...musicEntries.values()]) releaseMusic(entry)
      const c = ctx
      ctx = null
      buses = null
      decodedBuffers.clear()
      decodePromises.clear()
      for (const controller of requests) controller.abort()
      rawPromises.clear()
      for (const { resolve } of rawQueue.splice(0)) resolve(null)
      pendingCues.clear()
      voices.clear()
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
      prepareBattle,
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
