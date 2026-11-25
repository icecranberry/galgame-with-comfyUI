import { Howl } from 'howler'

// Short synthesized foley, decoded locally by Howler. No audio request leaves the iframe.
const voices = {
  wood: [0.085, 690, 0.25],
  stone: [0.15, 1160, 0.12],
  tick: [0.045, 1450, 0.45],
  brake: [0.14, 210, 0.65],
  gold: [0.72, 1430, 0.015]
}
function wave([duration, frequency, grain]) {
  const rate = 16000,
    length = Math.round(duration * rate),
    data = new ArrayBuffer(44 + 2 * length),
    view = new DataView(data)
  function label(i, value) {
    ;[...value].forEach((c, j) => view.setUint8(i + j, c.charCodeAt(0)))
  }
  label(0, 'RIFF')
  view.setUint32(4, 36 + length * 2, true)
  label(8, 'WAVE')
  label(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, rate, true)
  view.setUint32(28, rate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  label(36, 'data')
  view.setUint32(40, length * 2, true)
  for (let i = 0; i < length; i++) {
    const t = i / rate,
      a = 2 * Math.PI * frequency * t
    const signal = Math.sin(a) + 0.35 * Math.sin(2.71 * a) + (Math.random() * 2 - 1) * grain
    view.setInt16(
      44 + i * 2,
      Math.round(9700 * signal * Math.min(1, i / 24) * Math.exp((-6 * t) / duration)),
      true
    )
  }
  const bytes = new Uint8Array(data)
  return 'data:audio/wav;base64,' + btoa(String.fromCharCode(...bytes))
}
export function createShrineAudio() {
  const sounds = new Map()
  let muted = false,
    lastWood = 0
  return {
    play(name) {
      if (muted || !voices[name]) return
      const now = performance.now()
      if (name === 'wood' && now - lastWood < 55) return
      if (name === 'wood') lastWood = now
      if (!sounds.has(name))
        sounds.set(
          name,
          new Howl({ src: [wave(voices[name])], format: ['wav'], volume: name === 'tick' ? 0.18 : 0.36, pool: 4 })
        )
      const sound = sounds.get(name),
        id = sound.play()
      sound.rate(0.95 + Math.random() * 0.1, id)
    },
    mute(value) {
      muted = value
      for (const s of sounds.values()) s.mute(value)
    },
    dispose() {
      for (const s of sounds.values()) s.unload()
      sounds.clear()
    }
  }
}
