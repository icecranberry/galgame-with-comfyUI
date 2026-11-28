const foley = import.meta.glob('../web/assets/audio/sfx/*.ogg', { eager: true, import: 'default', query: '?inline' })
const names = {
  shaker: 'shaker_rattle', wood: 'wood_clack', paper: 'paper_flip', stone: 'weight_drop',
  gold: 'gold_chime', tick: 'year_tick', open: 'milestone', brake: 'paper_flip'
}
const levels = {
  shaker_rattle: 0.43, wood_clack: 0.35, paper_flip: 0.28, weight_drop: 0.46, gold_chime: 0.4,
  year_tick: 0.2, crisis_hit: 0.46, milestone: 0.37, shutter: 0.53, stamp: 0.51, coin: 0.4
}
const cooldowns = { shaker_rattle: 115, wood_clack: 65, year_tick: 48, weight_drop: 45, paper_flip: 55 }
const music = {
  shrine: './assets/audio/bgm/shrine.mp3', journey: './assets/audio/bgm/journey.mp3',
  crisis: './assets/audio/bgm/crisis.mp3', epilogue: './assets/audio/bgm/epilogue.mp3'
}

export function createShrineAudio() {
  const tracks = new Map(), buffers = new Map(), voices = new Set(), lastPlayed = new Map()
  let context, activation, masterGain, fadeFrame, activeTrack, theme = 'shrine', ducked = false,
    volume = 1, muted = false, activated = false, disposed = false

  const audible = () => activated && !document.hidden && !disposed && !muted && volume > 0
  const wanted = (name) => name === theme || (name === 'rain' && theme === 'shrine')

  function stop() {
    cancelAnimationFrame(fadeFrame)
    for (const { media } of tracks.values()) {
      media.volume = 0
      media.pause()
    }
    activeTrack = null
    for (const source of voices) source.stop()
    voices.clear()
  }

  function fade() {
    cancelAnimationFrame(fadeFrame)
    if (!audible()) return
    const started = performance.now()
    const ramps = []
    for (const [name, { media }] of tracks) {
      if (media.paused) continue
      const gain = name === 'rain' && wanted(name) ? 0.17 : name === activeTrack ? 0.43 : 0
      ramps.push({ media, from: media.volume, to: gain * volume * (ducked ? 0.42 : 1) })
    }
    const frame = (now) => {
      const t = Math.max(0, Math.min(1, (now - started) / 800))
      for (const { media, from, to } of ramps) {
        media.volume = from + (to - from) * t
        if (t === 1 && to === 0) media.pause()
      }
      if (t < 1) fadeFrame = requestAnimationFrame(frame)
    }
    if (ramps.length) fadeFrame = requestAnimationFrame(frame)
  }

  function startTrack(name) {
    let track = tracks.get(name)
    if (!track) {
      const media = new Audio(name === 'rain' ? './assets/audio/ambience/shrine_room.ogg' : music[name])
      media.loop = true
      media.volume = 0
      track = { media, pending: false }
      tracks.set(name, track)
    }
    if (track.pending) return
    if (!track.media.paused) {
      if (name !== 'rain') activeTrack = name
      return
    }
    track.pending = true
    void track.media.play().then(() => {
      if (!audible() || !wanted(name)) {
        track.media.pause()
        track.media.volume = 0
        return
      }
      if (name !== 'rain') activeTrack = name
      fade()
    }).catch(() => { /* The next user gesture retries browser autoplay restrictions. */ })
      .finally(() => { track.pending = false })
  }

  function sync() {
    if (!audible()) return stop()
    startTrack(theme)
    if (theme === 'shrine') startTrack('rain')
    fade()
  }

  function unlock() {
    activated = true
    if (!audible()) return
    try {
      if (!context) {
        const AudioEngine = window.AudioContext || window.webkitAudioContext
        context = new AudioEngine()
        masterGain = context.createGain()
        masterGain.gain.value = volume
        masterGain.connect(context.destination)
        // The sandbox permits same-origin media but forbids fetching data URLs.
        for (const [path, url] of Object.entries(foley)) {
          const name = path.split('/').pop().slice(0, -4)
          const bytes = Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (letter) => letter.charCodeAt(0))
          buffers.set(name, context.decodeAudioData(bytes.buffer).catch(() => null))
        }
      }
      if (context.state !== 'running') activation = context.resume().catch(() => {})
    } catch { /* HTML media can still play when Web Audio is unavailable. */ }
    if (!activeTrack || tracks.get(theme)?.media.paused ||
        (theme === 'shrine' && tracks.get('rain')?.media.paused)) sync()
  }

  async function play(cue) {
    const name = names[cue] || cue
    if (!audible() || !buffers.has(name)) return
    const now = performance.now()
    if (now - (lastPlayed.get(name) ?? -Infinity) < (cooldowns[name] || 0)) return
    lastPlayed.set(name, now)
    const [buffer] = await Promise.all([buffers.get(name), activation])
    if (!buffer || !audible() || context?.state !== 'running') return
    const source = context.createBufferSource(), gain = context.createGain()
    source.buffer = buffer
    source.playbackRate.value = (cue === 'brake' ? 0.72 : 1) * (0.95 + Math.random() * 0.11)
    gain.gain.value = cue === 'brake' ? 0.24 : levels[name]
    source.connect(gain).connect(masterGain)
    voices.add(source)
    source.onended = () => {
      voices.delete(source)
      source.disconnect()
      gain.disconnect()
    }
    source.start()
  }

  function visibility() {
    if (document.hidden) stop()
    else if (activated) unlock()
  }
  const gestures = ['pointerdown', 'pointerup', 'click', 'keydown']
  for (const event of gestures) window.addEventListener(event, unlock, true)
  document.addEventListener('visibilitychange', visibility)

  return {
    play,
    setMusic(next, { ducked: quiet = false } = {}) {
      if (!Object.hasOwn(music, next) || (theme === next && ducked === quiet)) return
      theme = next
      ducked = quiet
      sync()
    },
    mute(value) {
      muted = Boolean(value)
      if (!muted && activated) unlock()
      sync()
    },
    setVolume(value) {
      if (!Number.isFinite(value)) return
      volume = Math.max(0, Math.min(1, value))
      if (masterGain) masterGain.gain.value = volume
      if (activated && !context) unlock()
      sync()
    },
    dispose() {
      disposed = true
      for (const event of gestures) window.removeEventListener(event, unlock, true)
      document.removeEventListener('visibilitychange', visibility)
      stop()
      for (const { media } of tracks.values()) {
        media.removeAttribute('src')
        media.load()
      }
      tracks.clear()
      buffers.clear()
      if (context) void context.close().catch(() => {})
    }
  }
}
