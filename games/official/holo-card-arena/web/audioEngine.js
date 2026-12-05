/* Local Web Audio mixer. The host owns preferences in the sandboxed player. */
;(() => {
  const storageKey = 'linshe.holo.audio'
  const slotPan = (index) => (Math.max(0, Math.min(4, index)) - 2) * 0.24
  const sidePan = (side) => (side === 'player' ? -0.35 : side === 'enemy' ? 0.35 : 0)
  const clamp = (n) => Math.max(0, Math.min(1, n))
  function createAudio(preferences) {
    const settings = { music: 0.26, effects: 0.65, muted: false }
    let context,
      master,
      duck,
      buffers,
      arenaFilter,
      interval,
      pauseTimer,
      closing,
      disposed = false
    let scene = 'gallery',
      intense = false,
      beat = 0,
      nextBeat = 0,
      duckUntil = 0,
      duckDepth = 1
    let tear,
      recording = false,
      changed = false,
      resumePending
    const voices = new Map(),
      stingers = new Set(),
      nodes = new Set()
    const buses = {},
      layers = {},
      tails = {},
      routes = new Map(),
      last = new Map()
    function restore(data) {
      if (changed || disposed || !data) return
      for (const key of ['music', 'effects']) if (Number.isFinite(data[key])) settings[key] = clamp(data[key])
      if (typeof data.muted === 'boolean') settings.muted = data.muted
      applyMix()
    }
    let loadingPreferences = Boolean(preferences)
    let ready
    if (preferences)
      ready = Promise.resolve()
        .then(() => preferences())
        .then(restore)
        .catch(() => {})
        .finally(() => {
          loadingPreferences = false
          applyMix()
        })
    else {
      try {
        restore(JSON.parse(window.localStorage.getItem(storageKey)))
      } catch {}
    }
    function save() {
      changed = true
      const data = { ...settings }
      if (preferences) void preferences(data).catch(() => {})
      else {
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(data))
        } catch {}
      }
      applyMix()
    }
    function own(node) {
      nodes.add(node)
      return node
    }
    function gain(value, dest) {
      const node = own(context.createGain())
      node.gain.value = value
      if (dest) node.connect(dest)
      return node
    }
    function makeBuffers() {
      const rate = context.sampleRate
      const white = context.createBuffer(1, rate, rate),
        pink = context.createBuffer(1, rate, rate)
      const w = white.getChannelData(0),
        p = pink.getChannelData(0)
      let a = 0,
        b = 0,
        c = 0
      for (let i = 0; i < w.length; i++) {
        w[i] = Math.random() * 2 - 1
        a = 0.99765 * a + w[i] * 0.099046
        b = 0.963 * b + w[i] * 0.296516
        c = 0.57 * c + w[i] * 1.05269
        p[i] = (a + b + c + w[i] * 0.1848) * 0.19
      }
      const ir = context.createBuffer(2, Math.round(rate * 0.9), rate)
      for (let channel = 0; channel < 2; channel++) {
        const data = ir.getChannelData(channel)
        let smooth = 0
        for (let i = 0; i < data.length; i++) {
          smooth = 0.57 * smooth + 0.43 * (Math.random() * 2 - 1)
          data[i] = smooth * Math.exp((-7 * i) / data.length) * Math.min(1, i / (rate * 0.008))
        }
      }
      return { white, pink, ir }
    }
    function init() {
      buffers = makeBuffers()
      const limiter = own(context.createDynamicsCompressor())
      for (const [key, value] of Object.entries({
        threshold: -14,
        knee: 18,
        ratio: 6,
        attack: 0.004,
        release: 0.16,
      }))
        limiter[key].value = value
      master = gain(0, limiter)
      limiter.connect(context.destination)
      const room = own(context.createConvolver())
      room.buffer = buffers.ir
      room.connect(master)
      for (const [name, wet] of Object.entries({ bgm: 0.18, ui: 0.1, combat: 0.22, pack: 0.25 })) {
        const bus = (buses[name] = gain(1, master))
        bus.connect(gain(wet, room))
      }
      duck = gain(1, buses.bgm)
      arenaFilter = own(context.createBiquadFilter())
      arenaFilter.type = 'lowpass'
      arenaFilter.frequency.value = intense ? 7100 : 3200
      arenaFilter.connect(duck)
      layers.base = gain(1, duck)
      layers.pack = gain(Number(scene === 'pack'), duck)
      layers.arena = gain(Number(scene === 'arena'), arenaFilter)
      layers.tension = gain(Number(scene === 'arena' && intense), arenaFilter)
      applyMix()
    }
    function track(source, owned) {
      function disconnect() {
        if (!voices.delete(source)) return
        source.onended = null
        stingers.delete(source)
        source.disconnect()
        for (const node of owned) node.disconnect()
      }
      voices.set(source, disconnect)
      if (recording) stingers.add(source)
      source.onended = disconnect
    }
    function note(hz, t, duration, level, wave = 'sine', endHz = hz, bus, cutoff = 0, attack = 0.012) {
      if (voices.size >= 144) return
      const osc = context.createOscillator(),
        env = context.createGain(),
        owned = [env]
      osc.type = wave === 'metal' ? 'sine' : wave
      if (wave === 'metal') {
        const mod = context.createOscillator(),
          depth = context.createGain()
        mod.frequency.value = hz * 1.414
        depth.gain.setValueAtTime(hz * 0.72, t)
        depth.gain.exponentialRampToValueAtTime(0.1, t + duration)
        mod.connect(depth).connect(osc.frequency)
        track(mod, [depth])
        mod.start(t)
        mod.stop(t + duration)
      }
      osc.frequency.setValueAtTime(hz, t)
      osc.frequency.exponentialRampToValueAtTime(endHz, t + duration)
      env.gain.setValueAtTime(0.0001, t)
      env.gain.exponentialRampToValueAtTime(level, t + Math.min(attack, duration / 4))
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration)
      if (cutoff) {
        const filter = context.createBiquadFilter()
        filter.frequency.setValueAtTime(cutoff, t)
        filter.frequency.exponentialRampToValueAtTime(cutoff * 0.28, t + duration)
        osc.connect(filter).connect(env)
        owned.push(filter)
      } else osc.connect(env)
      env.connect(bus)
      track(osc, owned)
      osc.start(t)
      osc.stop(t + duration + 0.005)
    }
    function air(t, duration, hz, level, slide, type, bus, rate = 1) {
      if (voices.size >= 144) return
      const src = context.createBufferSource(),
        env = context.createGain(),
        filter = context.createBiquadFilter()
      src.buffer = type === 'pink' ? buffers.pink : buffers.white
      src.loop = true
      src.playbackRate.value = rate
      filter.type = type === 'pink' ? 'lowpass' : type === 'rising' ? 'bandpass' : type
      filter.frequency.setValueAtTime(hz, t)
      filter.frequency.exponentialRampToValueAtTime(hz * slide, t + duration)
      env.gain.setValueAtTime(0.0001, t)
      env.gain.exponentialRampToValueAtTime(level, t + (type === 'rising' ? duration * 0.82 : 0.0015))
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration)
      src.connect(filter).connect(env).connect(bus)
      track(src, [filter, env])
      src.start(t, Math.random() * 0.8)
      src.stop(t + duration)
    }
    function route(name, pan) {
      if (!pan) return buses[name]
      pan = Math.round(Math.max(-1, Math.min(1, pan)) * 100) / 100
      const key = name + pan
      if (!routes.has(key)) {
        const node = own(context.createStereoPanner())
        node.pan.value = pan
        node.connect(buses[name])
        routes.set(key, node)
      }
      return routes.get(key)
    }
    function audible() {
      return !disposed && !loadingPreferences && !document.hidden && !settings.muted && context?.state === 'running'
    }
    function cue(name, pan, key, score, delay = 0) {
      if (!audible()) return
      const now = context.currentTime
      if (key && now - (last.get(key) ?? -Infinity) < 0.045) return
      if (key) last.set(key, now)
      const bus = route(name, pan),
        t = now + 0.004 + delay,
        pitch = 1 + (Math.random() - 0.5) * 0.1
      score({
        note: (hz, at, len, level, wave, end = hz) => note(hz * pitch, t + at, len, level, wave, end * pitch, bus),
        air: (at, len, hz, level, slide, type = 'bandpass') =>
          air(t + at, len, hz * pitch, level, slide, type, bus, pitch),
      })
    }
    function tick() {
      if (!audible()) return
      const now = context.currentTime
      nextBeat = Math.max(now + 0.003, nextBeat)
      while (nextBeat < now + 0.11) {
        const active = { base: layers.base }
        for (const key of ['pack', 'arena', 'tension'])
          if (key === scene || (key === 'tension' && scene === 'arena' && intense) || nextBeat < tails[key])
            active[key] = layers[key]
        window.HoloScore.step(beat++, nextBeat, { note, air }, active)
        nextBeat += window.HoloScore.interval
      }
    }
    function syncClock() {
      if (!audible()) {
        clearInterval(interval)
        interval = null
        return
      }
      if (interval == null) {
        tick()
        interval = setInterval(tick, 35)
      }
    }
    function setScene(value, tension = false) {
      if (scene === value && intense === tension) return
      scene = value
      intense = tension
      if (!context || disposed) return
      const t = context.currentTime
      for (const key of ['pack', 'arena', 'tension']) {
        const on = key === scene || (key === 'tension' && scene === 'arena' && intense)
        if (!on && layers[key].gain.value > 0.002) tails[key] = t + 0.4
        layers[key].gain.setTargetAtTime(Number(on), t, 0.1)
      }
      arenaFilter.frequency.setTargetAtTime(intense ? 7100 : 3200, t, 0.12)
    }
    function duckBgm(db = -8, hold = 0.55, release = 0.65) {
      if (!audible()) return
      const t = context.currentTime,
        param = duck.gain
      duckDepth = Math.min(10 ** (db / 20), t < duckUntil ? duckDepth : 1)
      duckUntil = Math.max(t + hold, duckUntil)
      if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(t)
      else {
        const current = param.value
        param.cancelScheduledValues(t)
        param.setValueAtTime(current, t)
      }
      param.linearRampToValueAtTime(duckDepth, t + 0.018)
      param.setValueAtTime(duckDepth, duckUntil)
      param.linearRampToValueAtTime(1, duckUntil + release)
    }
    function stop(source) {
      source.stop()
      voices.get(source)?.()
    }
    function stopStingers() {
      for (const src of stingers) stop(src)
    }
    function applyMix() {
      if (!context || disposed) return
      const t = context.currentTime
      buses.bgm.gain.setTargetAtTime(settings.music, t, 0.025)
      for (const name of ['ui', 'pack', 'combat']) buses[name].gain.setTargetAtTime(settings.effects, t, 0.025)
      master.gain.setTargetAtTime(loadingPreferences || settings.muted || document.hidden ? 0 : 0.82, t, 0.018)
      syncClock()
    }
    function resume() {
      if (!context || disposed || document.hidden) return
      if (context.state === 'running') {
        syncClock()
        return
      }
      if (!resumePending)
        resumePending = context
          .resume()
          .then(syncClock)
          .catch(() => {})
          .finally(() => {
            resumePending = null
          })
    }
    function unlock() {
      if (disposed || document.hidden) return
      if (!context) {
        const Audio = window.AudioContext || window.webkitAudioContext
        if (!Audio) return
        context = new Audio()
        init()
      }
      resume()
    }
    function visibility() {
      if (!context || disposed) return
      clearTimeout(pauseTimer)
      applyMix()
      if (!document.hidden) {
        resume()
        return
      }
      pauseTimer = setTimeout(() => {
        if (!document.hidden || disposed) return
        stopTear()
        for (const src of voices.keys()) stop(src)
        context
          .suspend()
          .then(() => {
            if (!document.hidden) resume()
          })
          .catch(() => {})
      }, 90)
    }
    function playClassAttack(kind, side) {
      cue('combat', sidePan(side), 'attack' + side, (v) => window.HoloCues.attack(kind, v))
    }
    function playHitImpact(kind, side) {
      if (kind === 'ko') duckBgm(-11, 0.48)
      cue('combat', sidePan(side), 'impact' + kind + side, (v) => window.HoloCues.hit(kind, v))
    }
    function playSkillAudio(kind, rarity, side) {
      const combo = kind === 'combo_ultimate'
      const signature = kind === 'signature_cast' || ['SSR', 'UR'].includes(rarity)
      if (combo || signature) duckBgm(combo ? -12 : -4, combo ? 0.74 : 0.3)
      cue('combat', combo ? 0 : sidePan(side), 'skill' + kind + side, (v) =>
        window.HoloCues.skill(kind, v, rarity),
      )
      if (combo)
        for (const pan of [-0.7, 0.7])
          cue('combat', pan, null, (v) => v.note(pan < 0 ? 330 : 495, 0.32, 0.48, 0.1, 'triangle'))
    }
    function combatImpact(e, side, actorSide) {
      if (e.type === 'assist') playSkillAudio('assist_strike', null, actorSide)
      if (e.type === 'relay') playSkillAudio('tag_in', null, side)
      else if (e.type === 'dodge') playHitImpact('miss', side)
      else if (e.cue === 'heal' || e.ward) playSkillAudio('heal_shield', null, side)
      else if (e.cue === 'skip' || e.type === 'overheat') playSkillAudio('comic_backfire', null, side)
      else if (e.cue === 'dot') playSkillAudio('dot_tick', null, side)
      else if (e.shieldBroken) playHitImpact('shield_break', side)
      else if (e.blocked || e.absorbed || e.reduced) playHitImpact('block', side)
      else if (e.damage) playHitImpact(e.critical ? 'crit' : e.advantage > 1 ? 'advantage' : 'normal', side)
      if (e.ko) playHitImpact('ko', side)
    }
    function playCardMaterialFoley(rarity, foil, action, pan = 0) {
      if (action === 'reveal' && rarity === 'UR') duckBgm(-8, 0.54)
      cue('pack', pan, 'material' + action + (action === 'hover' ? '' : pan), (v) =>
        window.HoloCues.material(rarity, foil, action, v),
      )
    }
    function play(kind) {
      const bus = ['win', 'lose'].includes(kind) ? 'combat' : ['open', 'snap'].includes(kind) ? 'pack' : 'ui'
      cue(bus, 0, kind, (v) => window.HoloCues.ui(kind, v))
      if (kind === 'open')
        for (let i = 0; i < 5; i++)
          cue('pack', slotPan(i), null, (v) => window.HoloCues.ui('deal', v), 0.17 + i * 0.055)
    }
    function stopTear() {
      if (tear) {
        stop(tear.src)
        tear = null
      }
    }
    function updatePackTearAudio(speed, progress) {
      if (!audible() || !(speed > 0)) {
        if (tear) {
          // Release the drag without a discontinuity in the looping waveform.
          const t = context.currentTime
          tear.env.gain.cancelScheduledValues(t)
          tear.env.gain.setTargetAtTime(0, t, 0.003)
          tear.src.stop(t + 0.018)
          tear = null
        }
        return
      }
      const t = context.currentTime,
        amount = clamp(speed),
        hz = 950 + amount * 4400 + clamp(progress) * 350
      if (!tear) {
        const src = context.createBufferSource(),
          filter = context.createBiquadFilter(),
          env = context.createGain()
        src.buffer = buffers.white
        src.loop = true
        filter.type = 'bandpass'
        env.gain.value = 0
        src.connect(filter).connect(env).connect(buses.pack)
        track(src, [filter, env])
        src.start()
        tear = { src, filter, env }
      }
      tear.filter.frequency.setTargetAtTime(hz, t, 0.009)
      tear.src.playbackRate.setTargetAtTime(0.8 + amount * 0.55, t, 0.012)
      const level = tear.env.gain
      level.cancelScheduledValues(t)
      level.setTargetAtTime(0.05 + amount * 0.18, t, 0.005)
      level.setTargetAtTime(0, t + 0.031, 0.009)
      cue('pack', 0, 'grain', (v) => v.air(0, 0.024, hz, 0.13 + amount * 0.09, 0.44))
    }
    function stinger(scale, pan, score) {
      recording = true
      try {
        cue('pack', pan, null, (v) =>
          score(
            (hz, at, len, level, wave, end) => v.note(hz, at * scale, len * scale, level, wave, end),
            (at, len, hz, level, slide, type) => v.air(at * scale, len * scale, hz, level, slide, type),
          ),
        )
      } finally {
        recording = false
      }
    }
    function playNewRevealStinger(scale = 1, pan = 0) {
      stinger(scale, pan, (note, air) => {
        air(0.07, 0.05, 2700, 0.16, 0.33)
        note(146, 0.07, 0.13, 0.18, 'triangle', 55)
        note(740, 0.1, 0.1, 0.085, 'triangle')
        note(1109, 0.19, 0.2, 0.09, 'triangle')
      })
    }
    function playFoilCoatingStinger(scale = 1, pan = 0) {
      duckBgm(-8, 0.68 * scale)
      stinger(scale, pan, (note, air) => {
        air(0, 0.079, 420, 0.2, 0.25, 'lowpass')
        air(0.18, 0.42, 1800, 0.22, 4.7)
        note(510, 0.18, 0.39, 0.075, 'sine', 2270)
        note(1260, 0.21, 0.32, 0.035, 'triangle', 2960)
        air(0.55, 0.044, 6200, 0.25, 0.37)
        ;[1046.5, 1318.5, 1568, 1975.5, 2349.3].forEach((hz, i) => {
          note(hz, 0.55 + i * 0.045, 0.37, 0.105 / (1 + i * 0.2))
          note(hz * 2.01, 0.55 + i * 0.045, 0.17, 0.025)
        })
      })
    }
    function playLimitBreakStinger(level, maxed, scale = 1, pan = 0) {
      duckBgm(maxed ? -11 : -8, 0.65 * scale)
      stinger(scale, pan, (note, air) => {
        note(112, 0, 0.26, 0.27, 'sine', 38)
        note(75, 0.045, 0.18, 0.12, 'triangle', 46)
        air(0.3, 0.23, 740, 0.21, 6)
        air(0.32, 0.047, 4300, 0.28, 0.41)
        const root = 261.63 * 2 ** ([0, 2, 4, 7, 12][level - 1] / 12)
        ;[1, 1.25, 1.5, 2].forEach((ratio, i) => {
          note(root * ratio, 0.52 + i * 0.014, maxed ? 0.42 : 0.31, 0.14 / (1 + i * 0.4), 'sine')
          note(root * ratio * 2.006, 0.52 + i * 0.014, 0.2, 0.046, 'triangle')
          if (maxed) note(root * ratio * 0.5, 0.53 + i * 0.012, 0.41, 0.074, 'triangle')
        })
      })
    }
    document.addEventListener('visibilitychange', visibility)
    function dispose(immediate = false) {
      if (disposed) return closing
      disposed = true
      document.removeEventListener('visibilitychange', visibility)
      clearInterval(interval)
      clearTimeout(pauseTimer)
      if (!context) return
      master.gain.setTargetAtTime(0, context.currentTime, 0.012)
      const close = () => {
        stopTear()
        for (const src of voices.keys()) stop(src)
        for (const node of nodes) node.disconnect()
        nodes.clear()
        routes.clear()
        last.clear()
        buffers = null
        return context.state === 'closed' ? undefined : context.close().catch(() => {})
      }
      closing =
        immediate || context.state !== 'running'
          ? close()
          : new Promise((resolve) => setTimeout(resolve, 65)).then(close)
      return closing
    }
    return {
      unlock,
      ready,
      play,
      playClassAttack,
      playHitImpact,
      playSkillAudio,
      combatImpact,
      playCardMaterialFoley,
      duckBgm,
      updatePackTearAudio,
      playNewRevealStinger,
      playFoilCoatingStinger,
      playLimitBreakStinger,
      stopStingers,
      setScene,
      dispose,
      get settings() {
        return { ...settings }
      },
      setMuted(value) {
        settings.muted = !!value
        save()
      },
      setVolume(key, value) {
        if (['music', 'effects'].includes(key) && Number.isFinite(value)) {
          settings[key] = clamp(value)
          save()
        }
      },
    }
  }
  window.HoloAudio = { createAudio, slotPan }
})()
