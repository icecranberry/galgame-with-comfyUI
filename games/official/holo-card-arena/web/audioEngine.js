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
  // Opening status casts can land before the first weapon attack on a cold replay.
  const OPENING_CUES = new Set(['battle_start', 'battle_unveil', 'skill_buff', 'skill_debuff', 'skill_rare_aura'])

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
    const activeStingers = new Set()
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
        stopPackPresentation()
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
      const filter = ctx.createBiquadFilter()
      if (!filter?.gain) return null
      filter.type = 'highshelf'
      filter.frequency.value = 4500
      filter.gain.value = spec.highShelfDb
      return trackNode(filter)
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
      if (battle) sounds.sort((a, b) => Number(OPENING_CUES.has(b.key)) - Number(OPENING_CUES.has(a.key)))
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

    async function prepareBattleStart() {
      await ready
      if (!canPlayEffects() || !scoreMod) return
      const file = scoreMod.SFX_MANIFEST.battle_start.file
      // Join an in-flight background decode. The bulk preload can time out and
      // continue in the background, but the VS animation needs this buffer first.
      const started = Date.now()
      if (!await loadBuffer(file) && canPlayEffects() && Date.now() - started < AUDIO_WAIT_MS) {
        await loadBuffer(file)
      }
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
      // All attacks, casts and hits run at the buffer's native rate. The stage
      // supplies a shorter lead at 2x. A stalled frame cannot fire the impact
      // early, since the anticipation voice can never cross the contact point.
      const head = spec.offset ?? 0
      const peak = spec.peak ?? head
      const shift = opts.peakAfter == null ? 0 : opts.peakAfter - (peak - head)
      const scheduled = (opts.delay ?? 0) + Math.max(0, shift)
      const late = (opts.elapsed ?? 0) + (opts.late ?? 0)
      const offset = head + Math.max(0, -shift) + Math.max(0, late - scheduled)
      const delay = Math.max(0, scheduled - late)
      const start = now + delay
      const duration = Math.min(opts.maxDuration ?? Infinity, (opts.lead ? peak : buffer.duration) - offset)
      if (duration < .003) return null
      const end = start + duration
      const priority = opts.priority ?? (cueKey.startsWith('hit_ko') || cueKey.startsWith('hit_shield') || cueKey === 'reveal_foil_break' || cueKey === 'reveal_double_compact' ? 4 :
        cueKey.startsWith('hit_') || cueKey === 'reveal_break' || cueKey === 'reveal_foil' ? 3 : cueKey === 'skill_rare_aura' ? 0 : 2)
      const group = opts.voiceGroup || cueKey
      const sameGroup = [...voices].filter(v => v.group === group)
      if (sameGroup.length >= (opts.maxVoices ?? 1)) {
        sameGroup.sort((a, b) => a.priority - b.priority || a.started - b.started)
        if (sameGroup[0].priority > priority) return null
        sameGroup[0].stop()
      }
      const busLimit = { combat: 6, pack: 4, ui: 3 }[bus] || 4
      // Reserve queued status and deal accents until their onset. A hit starting
      // now must not steal a cue scheduled for a later frame. The group limit
      // above still bounds repeated requests for the same future sound.
      const sounding = [...voices].filter(v => v.started <= start && v.end > start)
      const inBus = sounding.filter(v => v.bus === bus)
      const candidates = inBus.length >= busLimit ? inBus : sounding.length >= 12 ? sounding : []
      if (candidates.length) {
        candidates.sort((a, b) => a.priority - b.priority || a.started - b.started)
        if (candidates[0].priority > priority) return null
        candidates[0].stop()
      }
      const src = trackNode(audio.createBufferSource())
      src.buffer = buffer
      // Only the return to the card back has a slightly darker paper sound.
      if (cueKey === 'card_flip' && opts.pitchOffset && src.detune) {
        src.detune.value = 1200 * Math.log2(1 + opts.pitchOffset)
      }

      const voiceGain = trackNode(audio.createGain())
      // Match the stereo audition path for legacy mono takes. Otherwise even
      // a small pan changes them from dual mono to a quieter mono point source.
      if (buffer.numberOfChannels === 1) {
        voiceGain.channelCount = 2
        voiceGain.channelCountMode = 'explicit'
      }
      const totalGain = Math.max(0.01, Math.min(1.35, (spec.gain ?? 0.7) * (opts.scale ?? 1)))
      const level = totalGain * (opts.gainMultiplier ?? 1)
      voiceGain.gain.setValueAtTime(0, now)
      voiceGain.gain.setValueAtTime(0, start)
      const attack = Math.min(opts.lead || cueKey.startsWith('atk_') ? .006 : .0015, duration / 4)
      voiceGain.gain.linearRampToValueAtTime(level, start + attack)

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

      if (!opts.lead && spec.duckDb) {
        duckBgm(spec.duckDb, Math.max(spec.duckHold ?? 0.22,
          delay + peak - offset + 0.1), 0.34)
      }

      function fadeOut() {
        if (!voices.delete(voice)) return
        const at = audio.currentTime
        const fade = start > at ? 0 : opts.lead ? .004 : .032
        try {
          const live = voiceGain.gain.value
          voiceGain.gain.cancelScheduledValues(at)
          voiceGain.gain.setValueAtTime(live, at)
          voiceGain.gain.linearRampToValueAtTime(0, at + fade)
          src.stop(Math.min(end, at + fade))
        } catch {}
      }
      function makeRoom(depth, hold) {
        if (start > audio.currentTime) return
        const at = audio.currentTime
        const tailEnd = Math.min(voice.end, at + hold)
        if (tailEnd <= at + .02) return
        voice.end = tailEnd
        voice.priority = 0
        // Never restore a shortened voice to its original loudness after the hit.
        const target = Math.min(voiceGain.gain.value, level * depth)
        voiceGain.gain.cancelScheduledValues(at)
        voiceGain.gain.setValueAtTime(voiceGain.gain.value, at)
        voiceGain.gain.linearRampToValueAtTime(target, at + .012)
        voiceGain.gain.setValueAtTime(target, Math.max(at + .012, tailEnd - .04))
        voiceGain.gain.linearRampToValueAtTime(0, tailEnd)
        src.stop(tailEnd)
      }
      const voice = { group, bus, priority, started: start, end, stop: fadeOut, makeRoom }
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

      if (opts.lead || opts.maxDuration) {
        const fade = Math.min(duration * .4, opts.lead ? .005 : .065)
        voiceGain.gain.setValueAtTime(level, end - fade)
        voiceGain.gain.linearRampToValueAtTime(0, end)
      }
      src.start(start, offset, duration)
      return src
    }

    function triggerCue(cueKey, opts = {}) {
      if (!canPlayEffects() || !scoreMod || doc?.hidden || opts.signal?.aborted) return false
      const spec = scoreMod.SFX_MANIFEST[cueKey]
      if (!spec) return false

      const cdKey = opts.cooldownKey || cueKey
      const cdSec = (opts.cooldown ?? spec.cooldown ?? 0.04) * (opts.cooldownScale ?? 1)
      if (isCooling(cdKey, cdSec)) return false

      const cached = decodedBuffers.get(spec.file)
      pendingCues.delete(cdKey)
      if (cached) {
        return !!fireDecodedSample(cueKey, spec, cached, opts)
      }

      const request = { bus: opts.bus || spec.bus }
      pendingCues.set(cdKey, request)
      const requestedAt = Date.now()
      const audioTime = ctx.currentTime
      const epoch = effectsEpoch, revealEpoch = stingerEpoch
      loadBuffer(spec.file).then(buf => {
        if (pendingCues.get(cdKey) !== request) return
        pendingCues.delete(cdKey)
        if (!buf || disposed || state.muted || doc?.hidden || epoch !== effectsEpoch) return
        if (opts.trackStinger && revealEpoch !== stingerEpoch) return
        if ((Date.now() - requestedAt) / 1000 > (opts.maxLate ?? .12)) return
        const late = Math.max(0, ctx.currentTime - audioTime)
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
        cur.gain.gain.setTargetAtTime(0.0001, now, .012)
      } catch {}
      const cleanup = () => {
        try { cur.source.stop() } catch {}
        try { cur.source.disconnect() } catch {}
        try { cur.gain.disconnect() } catch {}
        try { cur.tone?.disconnect() } catch {}
        for (const node of [cur.source, cur.gain, cur.tone]) allNodes.delete(node)
      }
      if (immediate) cleanup()
      else scheduleTimer(cleanup, 65)
    }

    function updatePackTearAudio(speed = 0, progress = 0, cancelled = false) {
      if (cancelled) {
        stopPackTearAudio()
        pendingCues.delete('pack_tear_loop')
        for (const v of voices) if (v.group === 'pack_tear_loop') v.stop()
        return
      }
      if (!canPlayEffects() || !scoreMod) return
      const p = Math.max(0, Math.min(1, +progress || 0))
      const s = Math.max(0, Math.min(2, +speed || 0))
      if (s <= 0.02 || p >= 0.998) {
        if (tearLoop && ctx) {
          tearLoop.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, .012)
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
        src.loopStart = spec.offset ?? 0
        const g = trackNode(ctx.createGain())
        g.gain.setValueAtTime(0.0001, now)
        const tone = softenTop(spec)
        if (tone) { src.connect(tone); tone.connect(g) }
        else src.connect(g)
        g.connect(buses.pack)
        src.start(now, src.loopStart)
        tearLoop = { source: src, gain: g, tone }
      }

      // Only the dragged wrapper follows the player's hand. No combat cue changes rate.
      const targetRate = Math.min(1.1, .94 + s * .09 + p * .04)
      const targetGain = spec.gain * Math.min(1.05, (.55 + Math.min(1, s) * .46) * (.92 + p * .16))
      tearLoop.source.playbackRate.setTargetAtTime(targetRate, now, .04)
      tearLoop.gain.gain.setTargetAtTime(targetGain, now, 0.03)
    }

    function play(kind) {
      if (kind === 'snap' || kind === 'open') stopPackTearAudio()
      const cueKey = cuesMod ? cuesMod.resolveUiCue(kind) : `ui_${kind}`
      return triggerCue(cueKey)
    }

    function playBattleStart(peakAfter, signal) {
      unlock()
      stopPackTearAudio(true)
      stopStingers()
      // Keep the original speed. If the buffer arrives during the lead-in,
      // triggerCue skips only the elapsed part so the impact stays on the flash.
      return triggerCue('battle_start', { peakAfter, signal, maxLate: peakAfter ?? .12 })
    }

    function playBattleUnveil() {
      return triggerCue('battle_unveil', { maxLate: .10 })
    }

    const sidePan = (side, width = .28) => side === 'enemy' ? width : side === 'player' ? -width : 0
    function playClassAttack(kind = 'saber', side = 'player', scale = 1, speed = 1, flight = .18) {
      const key = cuesMod.resolveAttackCue(kind)
      // Keep the weapon's accent before contact even on a short flight.
      const crest = scoreMod.SFX_MANIFEST[key].peak
      // A single slow frame can cross both launch and contact. In that case use
      // only the weapon's material under the hit, with no delayed second swing.
      const folded = flight < .022
      return triggerCue(key, { pan: sidePan(side, .38), scale: scale * (folded ? .43 : .78),
        voiceGroup: folded ? 'weapon-contact' : `attack:${side}`, cooldownKey: `atk:${kind}:${side}`,
        cooldownScale: speed > 1 ? .74 : 1, peakAfter: Math.min(crest, flight * .72),
        maxDuration: flight + .115, maxLate: Math.min(.06, flight / 2), priority: 1 })
    }

    function playSkillAudio(kind = 'tag', rarity = 'N', side = 'player', scale = 1, atContact = false) {
      const key = cuesMod.resolveSkillCue(kind)
      const ok = triggerCue(key, { pan: sidePan(side, .23), scale, voiceGroup: `skill:${side}`,
        maxVoices: 2, cooldownKey: `skill:${key}:${side}`, peakAfter: atContact ? 0 : undefined,
        maxLate: .09, preserveStart: true })
      if (ok && !atContact && (rarity === 'SSR' || rarity === 'UR')) playAura(side, scale)
      return ok
    }

    function playAura(side, scale) {
      // Give the entrance its own place above old tails. At contact this voice
      // drops to background priority along with the end of the cut-in.
      triggerCue('skill_rare_aura', { pan: -sidePan(side, .18), scale: scale * .82,
        priority: 2, cooldown: .8, voiceGroup: 'rare-aura' })
    }

    // Decide the take once, so its wind-up and its contact are from the same recording.
    const normalHits = ['hit_normal', 'hit_normal_1', 'hit_normal', 'hit_normal_2']
    let normalTake = 0
    function contactCue(event) {
      if (!event) return null
      if (event.shieldBreaks) return 'hit_shield_only'
      if (event.type === 'dodge') return 'hit_miss'
      if (event.cue === 'dot') {
        const kind = event.dotType ?? event.type
        if (kind === 'burn') return 'hit_burn'
        if (kind === 'curse' || kind === 'poison') return 'hit_curse'
        return kind === 'mine' ? 'hit_mine' : 'hit_cost'
      }
      if (event.ko) return 'hit_ko'
      if (event.quiet) return null
      if (event.shieldBroken) return event.damage > 0 ? 'hit_shield_break' : 'hit_shield_only'
      if (event.blocked) return 'hit_block'
      if (!(event.damage > 0)) return null
      if (event.critical) return 'hit_crit'
      if (event.advantage > 1) return 'hit_advantage'
      return normalHits[normalTake++ % normalHits.length]
    }

    function playCombatHit(key, side, scale, speed) {
      const cooldown = key.startsWith('hit_normal') ? 'hit_normal' : key
      const knockout = key.startsWith('hit_ko')
      return triggerCue(key, { pan: sidePan(side, knockout ? .36 : .28), scale,
        voiceGroup: knockout ? `impact:ko:${side}` : `impact:${side}`,
        maxVoices: 2, peakAfter: 0, preserveStart: true,
        maxLate: .075, cooldownScale: speed > 1 ? .74 : 1, cooldownKey: `impact:${cooldown}:${side}` })
    }

    function playKnockoutRelease(side = 'enemy', scale = 1, speed = 1) {
      return playCombatHit('hit_ko_release', side, scale, speed)
    }

    function playStatusEffectAudio(kind = 'buff', side = 'player', scale = 1, delay = 0, speed = 1) {
      const key = kind === 'debuff' ? 'skill_debuff' : 'skill_buff'
      return triggerCue(key, { pan: sidePan(side, .36), scale, delay, peakAfter: 0,
        cooldownScale: speed > 1 ? .74 : 1, cooldownKey: `status:${kind}:${side}`, priority: 1 })
    }

    function combatImpact(event, targetSide = 'enemy', actorSide = 'player', scale = 1, speed = 1,
      forceFieldCasters, healPlayed = false, hit = contactCue(event), castKeys = new Set()) {
      if (!event || !canPlayEffects()) return
      const contact = event.damage > 0 || event.blocked || event.shieldBroken || event.shieldBreaks
      if (hit) {
        // The spell already has a body. Keep the target's material legible underneath it.
        const gain = !castKeys.size ? 1 : hit === 'hit_ko' ? .85 : .72
        playCombatHit(hit, event.shieldBreaks ? null : targetSide, scale * gain, speed)
      }
      if (!healPlayed && event.cue === 'heal' && event.healed > 0 && !event.damage) {
        playSkillAudio('heal', 'R', targetSide, scale * .85, true)
      }
      const effects = Array.isArray(event.statusEffects) ? event.statusEffects : []
      if (effects.length) {
        const seenKinds = new Set()
        for (const eff of effects) {
          const kind = eff?.kind
          if (!['buff', 'debuff'].includes(kind) || seenKinds.has(kind) || castKeys.has('skill_' + kind)) continue
          if (kind === 'buff' && forceFieldCasters?.has(eff.target)) continue
          seenKinds.add(kind)
          const side = eff.target === event.actor ? actorSide : eff.target === event.target ? targetSide :
            kind === 'buff' ? actorSide : targetSide
          playStatusEffectAudio(kind, side, scale * (contact ? .62 : .88), contact ? .125 / speed : 0, speed)
        }
      } else if (event.type === 'skill' && event.ward && !event.damage && !forceFieldCasters?.has(event.actor)) {
        playStatusEffectAudio('buff', actorSide, scale * .85, 0, speed)
      }
    }

    // Each strike owns its anticipation and contact. Only begin a lead once the
    // stage's remaining time fits it. Backgrounding, shader compilation and long
    // portrait cut-ins can all change the real interval before the next frame.
    function prepareStrike(event, { actorSide, targetSide, speed, casts }) {
      const hit = contactCue(event)
      const hitSide = event.shieldBreaks ? null : targetSide
      const scale = speed > 1 ? .94 : 1
      const spellKeys = new Set()
      const warded = new Set()
      const parts = []
      const spells = []
      for (const cast of casts) {
        const key = cuesMod.resolveSkillCue(cast.kind)
        if (key === 'skill_buff') warded.add(cast.actor)
        if (spellKeys.has(key)) continue
        spellKeys.add(key)
        const gain = scale * (spells.length ? .54 : hit === 'hit_ko' ? .7 : hit ? .89 : 1)
        spells.push({ ...cast, gain })
        // A shared toss must not reveal the result through pitch or gain.
        const lead = scoreMod.SFX_MANIFEST[key].leadKey ?? key
        parts.push({ key: lead, gain: lead === 'skill_coin_fail' ? scale * .9 : gain, pan: sidePan(cast.side, .23) })
      }
      if (hit && scoreMod.SFX_MANIFEST[hit].peak) {
        parts.push({ key: hit, gain: scale * (spells.length ? .38 : .86), pan: sidePan(hitSide) })
      }
      // Only reclaim old tails when a new action actually needs space. Quiet
      // follow-ups and periodic damage must not amputate a spell's decay.
      // Let the VS fanfare finish its last note even when the first turn starts early.
      if (spells.length || (hit && !event.quietDamage && event.cue !== 'dot')) {
        for (const v of voices) {
          if (v.group.startsWith('skill:') || v.group.startsWith('impact:')) {
            v.makeRoom(speed > 1 ? .35 : .55, speed > 1 ? .22 : .38)
          }
        }
      }
      let entered = false
      function windup(remainingMs) {
        const left = remainingMs / 1000
        if (!entered) {
          entered = true
          const first = spells[0]
          if (first && left > .43) {
            if (first.rarity === 'UR' || first.rarity === 'SSR') playAura(first.side, scale)
            else triggerCue('reveal_cutin', { bus: 'combat', scale: .47, pan: sidePan(first.side),
              maxDuration: Math.min(.36, left * .45), voiceGroup: 'cast-entry', cooldownKey: 'cast-entry', priority: 1 })
          }
        }
        for (const part of parts) {
          const anchor = scoreMod.SFX_MANIFEST[part.key].peak
          if (part.started || !anchor || left > anchor + .020 || left < .022) continue
          part.started = true
          const group = 'windup:' + part.key
          triggerCue(part.key, { lead: true, peakAfter: left, pan: part.pan, scale: part.gain,
            cooldownKey: group, voiceGroup: group, cooldown: 0, priority: 1, maxLate: .065 })
        }
      }
      function launch(remainingMs) {
        if (event.awakening) { setScene('arena', true); return }
        if (event.quiet || event.cue === 'dot' || event.type === 'burst') return
        playClassAttack(event.actorClass, actorSide, scale * (spells.length ? .66 : 1), speed, remainingMs / 1000)
      }
      function impact() {
        for (const v of voices) {
          if (v.group.startsWith('windup:')) v.stop()
          if (v.group.startsWith('attack:')) v.makeRoom(.28, .115)
          if (v.group === 'rare-aura' || v.group === 'cast-entry') v.makeRoom(.24, .09)
        }
        for (const id of pendingCues.keys()) {
          if (id.startsWith('windup:') || id.startsWith('atk:') || id === 'cast-entry') pendingCues.delete(id)
        }
        for (const spell of spells) playSkillAudio(spell.kind, spell.rarity, spell.side, spell.gain, true)
        combatImpact(event, targetSide, actorSide, scale, speed, warded, spellKeys.has('skill_heal'), hit, spellKeys)
      }
      function release() {
        // A killing spell has a longer decay than hit stop. Let the armour
        // landing take over on the first frame the card can move again.
        for (const v of voices) if (v.group.startsWith('skill:')) v.makeRoom(.20, .105)
        playKnockoutRelease(targetSide, scale, speed)
      }
      return { windup, launch, impact, release }
    }

    const classCue = classId => cuesMod ? cuesMod.resolveCardClassCue(classId) : `card_${classId}`
    function prepareCardClassSelect(classId = 'saber') {
      if (canPlayEffects()) void loadBuffer(scoreMod?.SFX_MANIFEST[classCue(classId)]?.file)
    }
    function playCardClassSelect(classId = 'saber', scale = 1, pan = 0, signal) {
      // Class signatures have a full phrase.
      // Hover/click feedback must not steal it; switching cards still cancels it.
      return triggerCue(classCue(classId), { pan, scale, signal, priority: 3,
        maxLate: .8, preserveStart: true, voiceGroup: 'card-class' })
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
        pitchOffset: spec.pitchOffset,
        maxVoices: action === 'reveal' ? 2 : 1,
        voiceGroup: 'card:' + action,
        priority: action === 'hover' ? 0 : 2,
        cooldownKey: `foley:${action}:${spec.cueKey}`
      })
    }

    function stopStingers() {
      stingerEpoch++
      for (const s of activeStingers) s.stop()
      activeStingers.clear()
      for (const key of cooldowns.keys()) if (key.startsWith('reveal:')) cooldowns.delete(key)
    }

    function stopPackPresentation() {
      stopStingers()
      stopPackTearAudio()
      for (const voice of voices) if (voice.bus === 'pack') voice.stop()
      for (const [key, request] of pendingCues) if (request.bus === 'pack') pendingCues.delete(key)
    }

    function playAutoTear(ms) {
      stopPackTearAudio()
      // A partial drag can leave just a few frames before the seal breaks.
      // Center the audible rip in the remaining animation at the original rate.
      const duration = ms / 1000
      if (duration > .035) triggerCue('pack_tear_loop', {
        peakAfter: duration / 2, maxDuration: duration, scale: .93, cooldown: 0
      })
    }

    function playDeal(count, compact) {
      if (count === 5 && !compact) {
        // All five paper edges are already spaced by 45 ms in this single print.
        return triggerCue('pack_fan')
      }
      if (compact) return triggerCue('pack_deal')
      for (let i = 0; i < count; i++) {
        triggerCue('pack_deal', { pan: slotPan(i, count), scale: count > 1 ? .75 : 1,
          delay: .045 * i, voiceGroup: 'deal', maxVoices: 4, cooldownKey: 'deal:' + i })
      }
    }

    function playNewRevealStinger(scale = 1, pan = 0, elapsed = 0) {
      return triggerCue('reveal_new', { pan, scale, elapsed, trackStinger: true, cooldown: .18, cooldownKey: 'reveal:new' })
    }

    function playCutInStinger(scale, pan, timeScale, elapsed) {
      return triggerCue('reveal_cutin', { pan, scale, elapsed, maxDuration: .92 * timeScale - elapsed,
        trackStinger: true, cooldownKey: 'reveal:cutin' })
    }

    function playFoilCoatingStinger(scale = 1, pan = 0, timeScale = 1, elapsed = 0) {
      return triggerCue('reveal_foil', { pan, scale, elapsed, peakAfter: .57 * timeScale,
        trackStinger: true, priority: 3, cooldown: .57 * timeScale + .12, cooldownKey: 'reveal:foil' })
    }

    function playLimitBreakStinger(level = 1, maxed = false, scale = 1, pan = 0, timeScale = 1, elapsed = 0) {
      const ok = triggerCue('reveal_break', { pan, scale, elapsed, peakAfter: .32 * timeScale,
        trackStinger: true, cooldown: .32 * timeScale + .12, cooldownKey: 'reveal:break' })
      if (ok && maxed) triggerCue('ui_glint', { pan, scale: scale * .82, elapsed, delay: .74 * timeScale,
        trackStinger: true, priority: 1, cooldownKey: 'reveal:finish' })
      return ok
    }

    function playDoubleRevealStinger(level = 1, maxed = false, scale = 1, pan = 0, timeScale = 1, elapsed = 0) {
      // Both renders already contain all three gestures. The compact edit moves
      // the individual gestures from .32/.68/1.04 to .192/.408/.624 seconds.
      const key = timeScale < .8 ? 'reveal_double_compact' : 'reveal_foil_break'
      return triggerCue(key, { pan, scale, elapsed, trackStinger: true,
        cooldown: .32 * timeScale + .12, cooldownKey: 'reveal:double', voiceGroup: 'reveal:double' })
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
      prepareBattleStart,
      prepareBattle,
      setMuted,
      setVolume,
      setScene,
      play,
      playBattleStart,
      playBattleUnveil,
      prepareStrike,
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
      playAutoTear,
      playDeal,
      stopPackPresentation,
      playCutInStinger,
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
