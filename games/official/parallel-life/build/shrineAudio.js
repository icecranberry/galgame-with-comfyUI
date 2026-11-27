import { Howl } from 'howler'

// Short synthesized foley, decoded locally by Howler. No audio request leaves the iframe.
const voices = {
  wood: [0.085, 690, 0.25],
  stone: [0.15, 1160, 0.12],
  tick: [0.045, 1450, 0.45],
  brake: [0.14, 210, 0.65],
  gold: [0.72, 1430, 0.015],
  paper: [0.19, 320, 0.7],
  open: [0.23, 470, 0.2],
  stamp: [0.21, 130, 0.38],
  coin: [0.48, 1570, 0.08]
}
function wave(name, [duration, frequency, grain]) {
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
  let previousNoise = 0
  for (let i = 0; i < length; i++) {
    const t = i / rate,
      a = 2 * Math.PI * frequency * t
    const noise = Math.random() * 2 - 1
    let signal = Math.sin(a) + 0.35 * Math.sin(2.71 * a) + noise * grain
    if (name === 'paper')
      signal = (noise - previousNoise) * Math.sin((Math.PI * t) / duration) * (0.6 + 0.22 * Math.sin(t * 117))
    else if (name === 'stamp')
      signal = Math.sin(a * Math.exp(-t * 4)) + noise * Math.exp(-t * 57) + 0.25 * Math.sin(2 * a)
    else if (name === 'coin' || name === 'open')
      signal += 0.36 * Math.sin(1.49 * a) + (t > 0.055 ? 0.48 * Math.sin(2.06 * a) : 0)
    previousNoise = noise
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
          new Howl({
            src: [wave(name, voices[name])],
            format: ['wav'],
            volume: name === 'tick' ? 0.18 : 0.36,
            pool: 4
          })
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
