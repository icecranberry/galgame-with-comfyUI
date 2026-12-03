/* All voices are synthesized in the game. The transport is unlocked by a player gesture. */
;(() => {
  function createAudio() {
    let context,
      master,
      grain,
      timer,
      disposed = false,
      beat = 0
    let muted = false,
      volume = 0.42,
      fighting = false
    const voices = new Set()
    function release(source, nodes) {
      voices.add(source)
      source.onended = () => {
        voices.delete(source)
        source.disconnect()
        for (const node of nodes) node.disconnect()
      }
    }
    function tone(hz, when, duration, level, wave = 'sine', endHz = hz) {
      const oscillator = context.createOscillator(),
        envelope = context.createGain()
      oscillator.type = wave
      oscillator.frequency.setValueAtTime(hz, when)
      oscillator.frequency.exponentialRampToValueAtTime(endHz, when + duration)
      envelope.gain.setValueAtTime(0.0001, when)
      envelope.gain.exponentialRampToValueAtTime(level, when + Math.min(0.035, duration / 5))
      envelope.gain.exponentialRampToValueAtTime(0.0001, when + duration)
      oscillator.connect(envelope).connect(master)
      release(oscillator, [envelope])
      oscillator.start(when)
      oscillator.stop(when + duration + 0.01)
    }
    function noise(when, duration, hz, level, slide = 0.4, contours) {
      const source = context.createBufferSource(),
        filter = context.createBiquadFilter(),
        envelope = context.createGain()
      source.buffer = grain
      source.loop = true
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(hz, when)
      filter.frequency.exponentialRampToValueAtTime(hz * slide, when + duration)
      if (contours) {
        envelope.gain.setValueAtTime(0, when)
        for (const [offset, gain] of contours) envelope.gain.linearRampToValueAtTime(level * gain, when + offset)
        envelope.gain.linearRampToValueAtTime(0, when + duration)
      } else {
        envelope.gain.setValueAtTime(level, when)
        envelope.gain.exponentialRampToValueAtTime(0.0001, when + duration)
      }
      source.connect(filter).connect(envelope).connect(master)
      release(source, [filter, envelope])
      source.start(when)
      source.stop(when + duration)
    }
    function tick() {
      if (!context || disposed || document.hidden || muted || context.state !== 'running') return
      const t = context.currentTime + 0.03
      const step = beat % 16,
        bar = Math.floor(beat / 16) % 4
      const root = [73.42, 98, 65.41, 82.41][bar]
      const swing = step % 2 ? 0.016 : 0
      if ([0, 6, 8, 11].includes(step)) tone(105, t, 0.15, 0.22, 'sine', 42)
      if (step === 4 || step === 12) {
        noise(t + 0.006, 0.13, 2450, 0.19, 0.66)
        tone(168, t, 0.09, 0.11, 'triangle', 78)
      }
      if (step % 2 === 0 || fighting)
        noise(t + swing, step === 14 ? 0.11 : 0.045, 8700, step % 4 === 2 ? 0.078 : 0.038, 0.79)
      const bass = [1, 0, 0, 1.5, 0, 0, 2, 0, 1, 0, 1.5, 0, 0, 1.7818, 0, 1.5][step]
      if (bass) {
        tone(root * bass, t + swing, 0.19, 0.15, 'triangle')
        tone(root * bass * 2, t + swing, 0.065, 0.025)
      }
      if (step === 2 || step === 7 || step === 14) {
        const third = bar === 1 || bar === 2 ? 1.2599 : 1.1892
        const seventh = bar === 2 ? 1.8877 : 1.7818
        ;[third, 1.4983, seventh, 2.2449].forEach((ratio, i) =>
          tone(root * 4 * ratio, t + swing + i * 0.006, step === 7 ? 0.27 : 0.17, 0.032, 'triangle'),
        )
      }
      beat++
    }
    function transport() {
      clearInterval(timer)
      if (context && !document.hidden && !disposed && !muted)
        timer = setInterval(tick, 60000 / ((fighting ? 126 : 108) * 4))
    }
    function mix() {
      if (!master || disposed) return
      master.gain.setTargetAtTime(muted || document.hidden ? 0 : volume * 0.72, context.currentTime, 0.085)
      transport()
    }
    function unlock() {
      if (disposed) return
      if (!context) {
        const Audio = window.AudioContext || window.webkitAudioContext
        if (!Audio) return
        context = new Audio()
        master = context.createGain()
        master.gain.value = 0
        master.connect(context.destination)
        grain = context.createBuffer(1, context.sampleRate, context.sampleRate)
        const channel = grain.getChannelData(0)
        for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1
        mix()
      }
      if (context.state === 'suspended' && !document.hidden) context.resume().catch(() => {})
    }
    function play(effect, rarity = 'N') {
      if (!context || context.state !== 'running' || muted || document.hidden || disposed) return
      const t = context.currentTime + 0.006
      if (effect === 'tear') {
        // Irregular peaks in one noise voice give the foil a short, textured rip.
        noise(t, 0.18, 3700, 0.22, 0.47, [
          [0.008, 1], [0.023, 0.25],
          [0.039, 0.78], [0.058, 0.19],
          [0.074, 0.55], [0.094, 0.13],
          [0.109, 0.37], [0.136, 0.07],
          [0.146, 0.13],
        ])
      } else if (effect === 'flip' || effect === 'page' || effect === 'dodge') {
        noise(t, effect === 'page' ? 0.28 : 0.18, 4100, 0.21, effect === 'dodge' ? 1.8 : 0.22)
        if (effect !== 'dodge') tone(1540, t + 0.05, 0.047, 0.09, 'triangle', 810)
      } else if (['hit', 'critical', 'skill', 'combo', 'burn'].includes(effect)) {
        tone(effect === 'skill' ? 640 : 137, t, 0.26, 0.26, 'triangle', 45)
        noise(t, effect === 'critical' ? 0.45 : 0.2, 1750, 0.65)
        if (effect === 'skill' || effect === 'critical') tone(390, t + 0.05, 0.32, 0.1, 'triangle', 980)
      } else if (['reveal', 'glint', 'win', 'lose'].includes(effect)) {
        const notes = effect === 'lose' ? [349, 294, 220] : [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568]
        const count =
          effect === 'reveal'
            ? Math.min(notes.length, 2 + ['N', 'R', 'SR', 'SSR', 'UR'].indexOf(rarity))
            : notes.length
        notes.slice(0, count).forEach((hz, i) => tone(hz, t + i * 0.073, 0.8, 0.12 / (1 + i * 0.16)))
      } else {
        noise(t, 0.026, 4500, 0.085, 0.45)
        tone(1260, t + 0.018, 0.047, 0.065, 'triangle', 760)
      }
    }
    document.addEventListener('visibilitychange', mix)
    return {
      unlock,
      play,
      get muted() {
        return muted
      },
      get volume() {
        return volume
      },
      setMuted(value) {
        muted = value
        mix()
      },
      setVolume(value) {
        volume = Math.max(0, Math.min(1, Number(value) || 0))
        mix()
      },
      setBattle(value) {
        if (fighting !== value) {
          fighting = value
          beat = 0
          transport()
        }
      },
      dispose() {
        disposed = true
        clearInterval(timer)
        document.removeEventListener('visibilitychange', mix)
        for (const source of voices) {
          try {
            source.stop()
          } catch {}
        }
        master?.disconnect()
        if (context && context.state !== 'closed') context.close().catch(() => {})
      },
    }
  }
  window.HoloAudio = { createAudio }
})()
