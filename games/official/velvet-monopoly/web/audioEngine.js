/* Original 16-bar toy-town promenade in D. The second score is a half-time
   B-minor arrangement of its opening interval; both share the same transport. */
;(() => {
  'use strict'

  // Per bar: bass root, syncopated accompaniment voicing, eight melody slots.
  // Zero leaves room for the answer from the lower marimba.
  const promenade = [
    [50, [62, 66, 69], [74, 0, 78, 81, 0, 78, 76, 74]],
    [47, [62, 66, 71], [71, 74, 0, 78, 0, 0, 76, 74]],
    [43, [62, 67, 71], [79, 0, 78, 76, 74, 0, 71, 74]],
    [45, [61, 64, 69], [73, 0, 76, 0, 81, 0, 0, 73]],
    [50, [62, 66, 69], [74, 0, 78, 81, 0, 83, 81, 78]],
    [42, [61, 66, 69], [76, 78, 0, 76, 73, 0, 0, 69]],
    [43, [62, 67, 71], [71, 0, 74, 79, 78, 0, 76, 74]],
    [45, [61, 64, 67], [73, 76, 69, 0, 0, 0, 71, 73]],
    [43, [62, 67, 71], [79, 0, 83, 0, 81, 79, 78, 0]],
    [50, [62, 66, 69], [78, 81, 0, 78, 74, 0, 0, 76]],
    [40, [59, 64, 67], [79, 78, 76, 0, 71, 0, 74, 76]],
    [45, [61, 64, 69], [81, 0, 0, 83, 81, 0, 76, 73]],
    [47, [62, 66, 71], [74, 0, 78, 81, 83, 0, 81, 78]],
    [43, [62, 67, 71], [79, 0, 76, 74, 71, 74, 0, 76]],
    [45, [61, 64, 67], [73, 76, 78, 81, 76, 0, 73, 0]],
    [50, [62, 66, 69], [74, 0, 0, 0, 0, 69, 71, 73]],
  ]
  const privateSuite = [
    [47, [59, 62, 66, 69], [74, 0, 0, 73, 71, 0, 0, 0]],
    [43, [59, 62, 66, 67], [0, 0, 69, 0, 71, 0, 0, 0]],
    [40, [59, 62, 64, 67], [74, 0, 76, 0, 0, 74, 71, 0]],
    [42, [58, 61, 64, 66], [73, 0, 0, 0, 0, 0, 70, 0]],
    [47, [59, 62, 66, 69], [71, 0, 74, 0, 78, 0, 0, 76]],
    [50, [57, 62, 66, 69], [74, 0, 0, 0, 69, 0, 0, 0]],
    [43, [59, 62, 66, 67], [71, 0, 0, 74, 0, 0, 71, 0]],
    [42, [58, 61, 64, 66], [70, 0, 73, 0, 0, 0, 0, 0]],
  ]
  const stepScale = [55, 57, 59, 62, 64, 66, 67, 69, 71, 74, 76, 78]
  const tau = Math.PI * 2
  const preferencesKey = 'velvet-monopoly.audio'

  // Build short instrument samples once after the first gesture. Each hit then
  // needs only a pitched buffer source and an envelope; no audio files or fetch.
  function makeSample(ctx, instrument) {
    const duration = {
      wood: 0.52,
      marimba: 1.12,
      bass: 0.95,
      felt: 1.65,
      coin: 0.63,
      kick: 0.22,
      rim: 0.085,
      hat: 0.12,
      swish: 0.21,
      clack: 0.09,
    }[instrument]
    const rate = 24000
    const base = instrument === 'bass' ? 110 : 440
    const buffer = ctx.createBuffer(1, Math.ceil(duration * rate), rate)
    const data = buffer.getChannelData(0)
    let random = 32481,
      low = 0,
      previous = 0
    for (let i = 0; i < data.length; i++) {
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0
      const noise = random / 2147483648 - 1
      low += 0.16 * (noise - low)
      const bright = (noise - previous) * 0.55
      previous = noise
      const t = i / rate,
        phase = tau * base * t
      const sine = Math.sin,
        exp = Math.exp
      let value
      switch (instrument) {
        case 'wood':
          value =
            sine(phase) * exp(-t * 11) +
            0.47 * sine(phase * 3.04) * exp(-t * 36) +
            0.29 * sine(phase * 5.88) * exp(-t * 70) +
            0.24 * low * exp(-t * 190)
          break
        case 'marimba':
          value =
            sine(phase) * exp(-t * 5.4) +
            0.36 * sine(phase * 4.01) * exp(-t * 19) +
            0.12 * sine(phase * 9.94) * exp(-t * 55)
          break
        case 'bass':
          value =
            (sine(phase) +
              0.33 * sine(phase * 2.001) * exp(-t * 8) +
              0.2 * sine(phase * 3) * exp(-t * 12) +
              0.14 * low * exp(-t * 90)) *
            exp(-t * 3.9)
          break
        case 'felt':
          value =
            (sine(phase) + 0.2 * sine(phase * 2.005) + 0.12 * sine(phase * 3.001) * exp(-t * 4)) *
            exp(-t * 2.5) *
            (1 - exp(-t * 44))
          break
        case 'coin':
          value =
            0.5 * sine(phase) * exp(-t * 9) +
            0.35 * sine(phase * 2.64) * exp(-t * 16) +
            0.15 * sine(phase * 4.11) * exp(-t * 31)
          break
        case 'kick':
          value = sine(tau * (42 * t + 0.62 * (1 - exp(-62 * t)))) * exp(-t * 19) + low * exp(-t * 150) * 0.15
          break
        case 'rim':
          value = (sine(t * 1160) + 0.42 * sine(t * 3125)) * exp(-t * 86) + (noise - low) * exp(-t * 73) * 0.47
          break
        case 'hat':
          value = (0.83 * bright + 0.09 * sine(t * 26990) * sine(t * 17810)) * exp(-t * 39)
          break
        case 'swish':
          value = (0.55 * low + 0.25 * bright) * (1 - exp(-t * 36)) * exp(-t * 13)
          break
        default:
          value = (0.5 * low + sine(t * 2960) * 0.54 + sine(t * 7870) * 0.2) * exp(-t * 103)
      }
      const attack = Math.min(1, t / 0.0018)
      const release = Math.min(1, (duration - t) / 0.02)
      data[i] = Math.tanh(value) * attack * release
    }
    return buffer
  }

  window.VelvetAudio = class VelvetAudio {
    constructor() {
      this.music = true
      this.effects = true
      try {
        const saved = JSON.parse(window.localStorage.getItem(preferencesKey))
        if (typeof saved?.music === 'boolean') this.music = saved.music
        if (typeof saved?.effects === 'boolean') this.effects = saved.effects
      } catch {
        // Storage can be unavailable in an embedded game.
      }
      this.intimate = false
      this.heartbeat = false
      this.nextPulse = 0
      this.closed = false
      this.stepNumber = 0
      this.lastStep = -Infinity
      this.active = new Set()
      this.visibility = () => {
        if (!this.ctx || this.closed) return
        if (document.hidden) this.ctx.suspend().catch(() => {})
        else this.ctx.resume().catch(() => {})
      }
      document.addEventListener('visibilitychange', this.visibility)
    }

    createBus(output, volume) {
      const gain = this.ctx.createGain()
      gain.gain.value = volume
      gain.connect(output)
      return gain
    }

    async unlock() {
      if (this.closed) return
      if (!this.ctx) {
        const Audio = window.AudioContext || window.webkitAudioContext
        if (!Audio) return
        const ctx = (this.ctx = new Audio())
        this.master = this.createBus(ctx.destination, 0.001)
        this.musicBus = this.createBus(this.master, this.music ? 0.72 : 0)
        this.fxBus = this.createBus(this.master, this.effects ? 0.72 : 0)
        this.mainScore = this.createBus(this.musicBus, this.intimate ? 0 : 1)
        this.suiteScore = this.createBus(this.musicBus, this.intimate ? 1 : 0)
        // A short stereo room adds distance to the score. Table foley stays near.
        this.room = ctx.createConvolver()
        const length = Math.ceil(ctx.sampleRate * 0.48)
        const impulse = ctx.createBuffer(2, length, ctx.sampleRate)
        for (let channel = 0; channel < 2; channel++) {
          const data = impulse.getChannelData(channel)
          for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.5)
          data[Math.round(ctx.sampleRate * (channel ? 0.027 : 0.016))] += 0.8
        }
        this.room.buffer = impulse
        this.roomSend = this.createBus(this.room, 0.115)
        this.musicBus.connect(this.roomSend)
        this.room.connect(this.master)
        this.samples = {}
        for (const name of ['wood', 'marimba', 'bass', 'felt', 'coin', 'kick', 'rim', 'hat', 'swish', 'clack'])
          this.samples[name] = makeSample(ctx, name)
        this.beat = 0
        this.tempo = this.intimate ? 84 : 136
        this.next = ctx.currentTime + 0.035
        this.master.gain.setTargetAtTime(0.8, ctx.currentTime, 0.15)
        this.timer = setInterval(() => this.schedule(), 65)
      }
      if (!document.hidden && this.ctx.state === 'suspended') await this.ctx.resume().catch(() => {})
      this.schedule()
    }

    voice(bus, name, time, rate, gain, duration, pan = 0) {
      const ctx = this.ctx,
        source = ctx.createBufferSource(),
        envelope = ctx.createGain()
      source.buffer = this.samples[name]
      source.playbackRate.value = rate
      const length = Math.min(source.buffer.duration / rate, duration ?? Infinity)
      envelope.gain.setValueAtTime(gain, time)
      envelope.gain.setValueAtTime(gain, Math.max(time, time + length - 0.032))
      envelope.gain.linearRampToValueAtTime(0, time + length)
      source.connect(envelope)
      const stereo = pan && ctx.createStereoPanner ? ctx.createStereoPanner() : null
      if (stereo) {
        stereo.pan.value = pan
        envelope.connect(stereo).connect(bus)
      } else envelope.connect(bus)
      this.active.add(source)
      source.onended = () => {
        this.active.delete(source)
        source.disconnect()
        envelope.disconnect()
        stereo?.disconnect()
      }
      source.start(time)
      source.stop(time + length)
    }

    pitched(bus, instrument, midi, time, gain, duration, pan = 0) {
      if (midi)
        this.voice(bus, instrument, time, 2 ** ((midi - (instrument === 'bass' ? 45 : 69)) / 12), gain, duration, pan)
    }

    schedule() {
      const ctx = this.ctx
      if (!ctx || this.closed || ctx.state !== 'running') return
      if (this.heartbeat && this.effects && !document.hidden && this.nextPulse <= ctx.currentTime) {
        const t = ctx.currentTime + 0.012
        this.voice(this.fxBus, 'kick', t, 0.86, 0.115, 0.18)
        this.voice(this.fxBus, 'kick', t + 0.19, 1.06, 0.075, 0.14)
        this.nextPulse = t + 1.46
      }
      if (this.next < ctx.currentTime) this.next = ctx.currentTime + 0.015
      while (this.next < ctx.currentTime + 0.17) {
        const slot = this.beat % 8,
          bar = Math.floor(this.beat / 8) % 16
        const eighth = 30 / this.tempo
        const time = this.next + (slot % 2 ? eighth * 0.075 : 0)
        if (this.music) {
          if (!this.intimate || time < this.transitionEnd) {
            const [bass, chord, melody] = promenade[bar],
              bus = this.mainScore
            this.pitched(bus, 'wood', melody[slot], time, slot % 2 ? 0.24 : 0.29, 0.45, -0.14)
            if (slot === 0 || slot === 4 || (slot === 7 && bar % 4 === 3)) {
              this.pitched(bus, 'bass', bass + (slot === 4 ? 7 : 0), time, 0.39, slot === 7 ? 0.19 : 0.35, 0.03)
              this.voice(bus, 'kick', time, slot === 4 ? 1.08 : 1, 0.25)
            }
            if (slot === 2 || slot === 6) {
              chord.forEach((n, i) => this.pitched(bus, 'marimba', n, time + i * 0.012, 0.095, 0.24, 0.25))
              this.voice(bus, 'rim', time, 1.1, slot === 2 ? 0.14 : 0.18, 0.1, -0.28)
            }
            this.voice(bus, 'hat', time, slot % 2 ? 1.08 : 0.92, slot % 2 ? 0.105 : 0.05, 0.1, 0.32)
            if (!melody[slot] && slot % 2)
              this.pitched(bus, 'marimba', chord[(bar + slot) % 3] + 12, time, 0.15, 0.26, 0.22)
          }
          if (this.intimate || time < this.transitionEnd) {
            const [bass, chord, melody] = privateSuite[bar % 8],
              bus = this.suiteScore
            this.pitched(bus, 'marimba', melody[slot], time, 0.26, 0.95, -0.25)
            if (slot === 0 || slot === 5) {
              this.pitched(bus, 'bass', bass + (slot ? 7 : 0), time, 0.31, 0.85, 0.03)
              chord.forEach((n, i) => this.pitched(bus, 'felt', n, time + i * 0.022, 0.095, 1.22, 0.2))
            }
            if (slot === 0) this.voice(bus, 'kick', time, 0.9, 0.2)
            if (slot === 4) this.voice(bus, 'swish', time, 0.7, 0.22, 0.24, 0.24)
            if (slot === 3 || slot === 7) this.voice(bus, 'hat', time, 0.7, 0.055, 0.09, -0.28)
          }
        }
        this.next += eighth
        this.beat++
        this.tempo += ((this.intimate ? 84 : 136) - this.tempo) * 0.26
      }
    }

    mood(active) {
      const intimate = Boolean(active)
      if (intimate === this.intimate) return
      this.intimate = intimate
      if (!this.ctx || this.closed) return
      const t = this.ctx.currentTime
      this.transitionEnd = t + 0.95
      this.mainScore.gain.setTargetAtTime(intimate ? 0 : 1, t, 0.18)
      this.suiteScore.gain.setTargetAtTime(intimate ? 1 : 0, t, 0.18)
    }

    toggle(channel) {
      if (channel !== 'music' && channel !== 'effects') return
      this[channel] = !this[channel]
      try {
        window.localStorage.setItem(preferencesKey, JSON.stringify({ music: this.music, effects: this.effects }))
      } catch {
        // The current session retains the preference even in a restricted iframe.
      }
      if (!this.ctx || this.closed) return
      const bus = channel === 'music' ? this.musicBus : this.fxBus
      bus.gain.setTargetAtTime(this[channel] ? 0.72 : 0, this.ctx.currentTime, 0.045)
    }

    play(kind, strength = 1) {
      if (!this.ctx || !this.effects || this.closed || this.ctx.state !== 'running') return
      const t = this.ctx.currentTime + 0.006,
        bus = this.fxBus
      const jitter = 0.97 + Math.random() * 0.06
      const volume = Math.max(0.16, Math.min(1, Number.isFinite(strength) ? strength : 1))
      const hit = (name, rate, gain, delay = 0, pan = 0) =>
        this.voice(bus, name, t + delay, rate * jitter, gain * volume, undefined, pan)
      const pitch = (name, n, gain, delay = 0, pan = 0) =>
        this.pitched(bus, name, n, t + delay, gain * volume, 0.65, pan)
      switch (kind) {
        case 'step':
          if (t - this.lastStep > 1.1) this.stepNumber = 0
          pitch('marimba', stepScale[Math.min(this.stepNumber++, stepScale.length - 1)], 0.37)
          hit('clack', 1.3, 0.12)
          this.lastStep = t
          break
        case 'dice':
          this.stepNumber = 0
          hit('clack', 0.76 + Math.random() * 0.4, 0.52, 0, -0.18)
          hit('rim', 1.64, 0.22, 0.022, 0.22)
          break
        case 'cash':
          ;[81, 86, 90].forEach((n, i) => pitch('coin', n, 0.28 - i * 0.035, i * 0.053, (i - 1) * 0.24))
          break
        case 'build':
          ;[62, 69, 74, 78].forEach((n, i) =>
            pitch(i === 3 ? 'coin' : 'marimba', n, 0.33 - i * 0.025, i * 0.055, (i - 1.5) * 0.1),
          )
          hit('kick', 1.45, 0.32)
          break
        case 'card':
          hit('swish', 1.35, 0.66, 0, -0.22)
          hit('clack', 1.75, 0.27, 0.078, 0.2)
          break
        case 'silk':
        case 'setback':
          hit('swish', 0.88, 0.36)
          ;[69, 66, 62].forEach((n, i) => pitch('wood', n, 0.27 - i * 0.02, i * 0.074))
          break
        case 'lock':
          hit('swish', 0.8, 0.19, 0, -0.1)
          hit('clack', 1.27, 0.43, 0.053)
          hit('rim', 1.8, 0.16, 0.072)
          pitch('coin', 80, 0.12, 0.089, 0.12)
          pitch('coin', 73, 0.065, 0.135)
          break
        case 'camera':
          hit('clack', 1.85, 0.43, 0, -0.12)
          hit('hat', 1.7, 0.09, 0.012)
          hit('swish', 1.45, 0.32, 0.028, 0.1)
          hit('rim', 0.86, 0.22, 0.09)
          hit('clack', 0.93, 0.23, 0.11, 0.08)
          break
        case 'seal':
          hit('kick', 1.65, 0.52)
          hit('rim', 0.72, 0.27, 0.012)
          pitch('marimba', 57, 0.19, 0.07)
          break
      }
    }

    async dispose() {
      if (this.closed) return
      this.closed = true
      clearInterval(this.timer)
      document.removeEventListener('visibilitychange', this.visibility)
      const ctx = this.ctx
      if (!ctx || ctx.state === 'closed') return
      this.master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.035)
      await new Promise((resolve) => setTimeout(resolve, 155))
      for (const source of this.active) {
        try {
          source.stop()
        } catch {
          /* already ended */
        }
      }
      this.active.clear()
      await ctx.close().catch(() => {})
      for (const bus of [
        this.mainScore,
        this.suiteScore,
        this.musicBus,
        this.fxBus,
        this.roomSend,
        this.room,
        this.master,
      ])
        bus.disconnect()
      this.samples = null
      this.ctx = null
    }
  }
})()
