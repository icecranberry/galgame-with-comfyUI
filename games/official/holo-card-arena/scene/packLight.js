import { makeCanvas, random } from './print.js'

// Positions and attenuation lengths use pack widths. Pulling the seal only exposes
// new parts of this aperture. It never changes the size or spacing of the field.
export const fieldWidth = 1.9
export const fieldAbove = 0.84
export const fieldBelow = 0.055
const samples = 512
const layers = 3

const tiers = [
  { colors: [[194, 208, 232]], reach: 0.060, power: 0.68, dust: 3, rim: '#dee9ff' },
  { colors: [[89, 166, 253]], reach: 0.105, power: 0.92, dust: 8, rim: '#8bc7ff' },
  { colors: [[156, 99, 250], [207, 145, 255]], reach: 0.16, power: 1.13, dust: 16, rim: '#bf8aff' },
  { colors: [[255, 168, 51], [255, 209, 103]], reach: 0.235, power: 1.42, dust: 28, rim: '#ffba50',
    burst: { hold: 0.26, duration: 0.42, colors: [[255, 158, 24], [255, 221, 132], [255, 178, 44]], angles: [-0.22, 0.03, 0.24] } },
  { colors: [[99, 221, 244], [178, 126, 254], [251, 144, 187], [255, 194, 104]], reach: 0.30, power: 1.65, dust: 41, rim: '#ffe1c0',
    burst: { hold: 0.62, duration: 0.80, spread: 2.7, colors: [[0, 199, 255], [255, 240, 211], [224, 21, 247]], angles: [-1.27, 0.02, 1.18] } },
]
export const packLightTier = rank => tiers[rank] ?? tiers[0]
const clamp01 = x => Math.min(1, Math.max(0, x))
export const mouthLightOpacity = exit => (1 - clamp01(exit / 0.28)) ** 2

export function prismReflection(tear, reduced) {
  if (reduced || tear?.rank !== 4 || !tear.burstAge) return null
  const t = (tear.burstAge - 0.065) / 0.53
  if (t <= 0 || t >= 1) return null
  return { offset: 0.04 + 0.47 * t, drop: 0.035 + 0.44 * t,
    power: clamp01(t * 11) * (1 - t) * mouthLightOpacity(tear.exit) }
}

// Diffraction from a hot point at the lip. Its horizontal streak stays close to
// the wrapper, so it is still readable when the tops of the plumes are offscreen.
function bakePrismFlare(spread, width, height) {
  const radiance = new Float32Array(width * height)
  for (let y = 0; y < height; y++) {
    const h = fieldAbove - (y + 0.5) / height * (fieldAbove + fieldBelow)
    for (let x = 0; x < width; x++) {
      const offset = ((x + 0.5) / width - 0.5) * spread
      const r = Math.abs(offset)
      const falloff = clamp01((spread / 2 - r) / 0.22) * Math.exp(-r * 1.1)
      const slit = h - 0.051 - offset * 0.038
      const streak = Math.exp(-Math.abs(slit) / (0.009 + r * 0.006))
      const halo = Math.exp(-Math.abs(slit) / 0.046 - r * 1.4)
      // The wide caustic splits into a family of filaments away from the slit.
      const crest = 0.052 + r * (0.09 + 0.18 * r) + 0.018 * Math.sin(offset * 8)
      const across = (h - crest) / (0.015 + r * 0.058)
      const wisps = Math.exp(-across * across) * (0.32 + 0.68 * Math.cos(4.2 * across + 4 * offset) ** 4)
      radiance[y * width + x] = falloff * (3.6 * streak + 0.48 * halo + 1.8 * wisps)
        * clamp01((h + fieldBelow) / 0.034)
    }
  }
  return radiance
}

// A packet of light rises through each plume. Its leading edge travels away from the
// slit, while the afterglow at the source decays. The emitter geometry stays fixed.
function releasePulse(phase, distance, lane, prism) {
  const age = phase - distance * (prism ? 0.39 : 0.32) - (prism ? Math.abs(lane - 1) * 0.13 : 0)
  return age > 0 ? clamp01(age / 0.085) * Math.exp(-age * (prism && lane === 1 ? 8 : 4.8)) * clamp01((1 - phase) * 8) : 0
}

export function packFlashReflection(tear, reduced) {
  const burst = !reduced && packLightTier(tear.rank).burst
  if (!burst || !tear.burstAge || tear.burstAge >= burst.duration) return 0
  return releasePulse(tear.burstAge / burst.duration, 0, 1, tear.rank === 4)
}

// Each sample traces a fixed ray back to the foil slit. Animate its intensity
// along that path so the contour and the point of emission stay registered.
function bakeVolume(tier, width, height) {
  const spreadWidth = tier.burst?.spread ?? fieldWidth
  const rng = random(7193)
  const folds = Array.from({ length: 27 }, () => ({
    x: rng(), radius: 0.003 + rng() ** 2 * 0.051, transmission: 0.16 + rng() ** 2 * 1.2,
  }))
  const transmission = new Float32Array(samples)
  for (let i = 0; i < samples; i++) {
    const u = i / (samples - 1)
    let value = 0.09
    for (const fold of folds) value += fold.transmission * Math.exp(-(((u - fold.x) / fold.radius) ** 2))
    transmission[i] = value
  }

  const count = width * height
  const origins = new Uint16Array(count * layers)
  const energy = new Float32Array(count * layers)
  const plumes = tier.burst ? new Float32Array(count * layers) : null
  const core = new Float32Array(height)
  const filaments = Float32Array.from({ length: samples }, (_, i) => {
    const u = i / (samples - 1)
    const inside = clamp01((u - 0.016) / 0.045) * clamp01((0.48 - u) / 0.18)
    return inside * (0.5 + 0.5 * Math.cos(113 * u + Math.sin(21 * u))) ** 4
  })
  for (let row = 0; row < height; row++) {
    const h = fieldAbove - (row + 0.5) / height * (fieldAbove + fieldBelow)
    core[row] = Math.exp(-Math.abs(h) / 0.019)
    for (let k = 0; k < layers; k++) {
      const distance = Math.max(0, h)
      const spread = 1 + distance * (0.58 + 0.42 * k)
      const drift = distance * (k - 0.85) * 0.19
      const attenuation = Math.exp(-distance / (tier.reach * (0.76 + k * 0.20)))
        * Math.exp(Math.min(0, h) / 0.009) * clamp01((fieldAbove - h) / 0.14)
      for (let col = 0; col < width; col++) {
        const x = ((col + 0.5) / width - 0.5) * spreadWidth
        if (plumes) {
          const slope = tier.burst.angles[k]
          const foot = (k - 1) * 0.155
          const radius = 0.088 + distance * (k === 1 ? 0.13 : 0.23)
          const across = (x - foot - slope * distance) / radius
          const filament = Math.cos(across * 10 + k) * 0.5 + 0.5
          const skirt = clamp01((spreadWidth / 2 - Math.abs(x)) / 0.13)
          plumes[(row * width + col) * layers + k] = Math.exp(-across * across - distance * 2.6)
            * (0.6 + filament ** 3) * skirt * clamp01((fieldAbove - h) / 0.16) * Math.exp(Math.min(0, h) / 0.009)
        }
        const u = 0.5 + (x - drift) / spread
        if (u <= 0 || u >= 1) continue
        const i = Math.round(u * (samples - 1))
        const index = (row * width + col) * layers + k
        origins[index] = i
        const edge = clamp01(Math.min(u, 1 - u) / 0.018)
        energy[index] = attenuation * edge * (0.19 + transmission[i] * (0.62 - k * 0.12))
      }
    }
  }
  const flare = tier.burst?.spread ? bakePrismFlare(spreadWidth, width, height) : null
  return { origins, energy, core, plumes, flare, filaments }
}

function mistNoise() {
  const rng = random(1231)
  const grid = Float32Array.from({ length: 256 }, () => rng())
  const noise = new Float32Array(128 * 128)
  function sample(x, y, xMask) {
    const i = Math.floor(x), j = Math.floor(y)
    const fx = x - i, fy = y - j
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy)
    const get = (a, b) => grid[(a & xMask) + (b & 15) * 16]
    return (get(i,j) * (1-u) + get(i+1,j) * u) * (1-v)
      + (get(i,j+1) * (1-u) + get(i+1,j+1) * u) * v
  }
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++)
    noise[y * 128 + x] = 0.45 + sample(x/16, y/8, 7) * 0.62 + sample(x/4, y/4, 15) * 0.21
  return noise
}

export function createPackRadiance(light = false) {
  const width = light ? 176 : 352
  const height = Math.round(width * (fieldAbove + fieldBelow) / fieldWidth)
  const canvas = makeCanvas(width, height)
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(width, height)
  const aperture = new Float32Array(samples), noise = mistNoise()
  const rng = random(923)
  const dust = Array.from({ length: 41 }, () => ({
    u: rng(), phase: rng(), speed: 0.3 + rng() * 0.48, size: 0.45 + rng() ** 2 * 1.1,
    drift: (rng() - 0.5) * 0.12, rise: 0.12 + rng() * 0.88,
  }))
  const pulse = new Float32Array(layers)
  const stream = new Float32Array(layers)
  const lateralPulse = new Float32Array(width)
  let lastTier, volume, lastFrame, lastProgress, lastStrength, lastExit, lastDirection, lastPhase
  function paint(tear, time, reduced) {
    const tier = packLightTier(tear.rank)
    const { progress, direction, strength, exit } = tear
    const phase = !reduced && tier.burst && tear.burstAge > 0 && tear.burstAge < tier.burst.duration
      ? tear.burstAge / tier.burst.duration : 0
    const spreadWidth = tier.burst?.spread ?? fieldWidth
    const frame = reduced ? -1 : Math.floor(time * 30)
    if (tier === lastTier && frame === lastFrame && progress === lastProgress && exit === lastExit &&
        strength === lastStrength && direction === lastDirection && phase === lastPhase) return false
    if (tier !== lastTier) volume = bakeVolume(tier, width, height)
    lastTier = tier
    lastFrame = frame
    lastProgress = progress
    lastExit = exit
    lastStrength = strength
    lastDirection = direction
    lastPhase = phase

    for (let i = 0; i < samples; i++) {
      const u = i / (samples - 1)
      const exposed = progress - (direction > 0 ? u : 1-u)
      const flutter = tier.burst && !reduced
        ? 1 + 0.34 * Math.sin(time * 5.1 - direction * u * 16) + 0.18 * Math.sin(time * 3.8 + u * 31)
        : 1
      aperture[i] = clamp01(exposed / 0.045) * strength * flutter
    }
    const { origins, energy, core, plumes, flare, filaments } = volume
    const { colors } = tier
    const data = image.data
    const seconds = Math.max(0, frame) / 30
    const flowX = Math.floor(seconds * 4), flowY = Math.floor(seconds * 12)
    const gain = tier.power
    const motion = reduced ? 0 : 1 - clamp01((tear.burstAge ?? 0) / 0.16)
    if (flare && phase) {
      for (let x = 0; x < width; x++) {
        const radius = Math.abs((x + 0.5) / width - 0.5) * 2
        const age = phase - 0.09 - radius * 0.34
        lateralPulse[x] = age > 0 ? 28 * clamp01(age / 0.055) * Math.exp(-5.2 * age) * clamp01((1 - phase) * 7) : 0
      }
    }
    for (let y = 0, pixel = 0; y < height; y++) {
      const near = core[y]
      const rowGain = reduced ? gain * near : gain
      const noiseRow = ((y + flowY) & 127) * 128
      const distance = Math.max(0, fieldAbove - (y + 0.5) / height * (fieldAbove + fieldBelow))
      const shimmer = motion * clamp01((distance - 0.015) / 0.09)
      for (let k = 0; k < layers; k++) {
        const crest = 0.5 + 0.5 * Math.cos(seconds * 4.1 - distance * 12.5 + k * 0.85)
        stream[k] = 0.58 * shimmer * crest * crest
      }
      if (phase) {
        for (let k = 0; k < layers; k++) pulse[k] = 24 * releasePulse(phase, distance, k, tear.rank === 4)
      }
      for (let x = 0; x < width; x++, pixel++) {
        const base = pixel * layers
        let light = 0, source = 0
        for (let k = 0; k < layers; k++) {
          const u = origins[base + k]
          const contribution = energy[base + k] * aperture[u] * (1 + filaments[u] * stream[k])
          light += contribution
          source += u * contribution
        }
        const dst = pixel * 4
        const left = phase ? pulse[0] * plumes[base] : 0
        const middle = phase ? pulse[1] * plumes[base + 1] : 0
        const right = phase ? pulse[2] * plumes[base + 2] : 0
        const streak = flare && phase ? flare[pixel] * lateralPulse[x] : 0
        const flash = left + middle + right + streak
        if (light + flash < 0.002 || rowGain < 0.002) { data[dst + 3] = 0; continue }
        const hue = (source / Math.max(0.000001, light)) / (samples - 1) * (colors.length - 1)
        const band = Math.min(colors.length - 1, Math.floor(hue))
        const color = colors[band], next = colors[Math.min(colors.length - 1, band + 1)]
        const mix = hue - band
        const density = noise[noiseRow + ((x + flowX) & 127)]
        const glow = light * rowGain * (density + near * 0.48)
        const flux = glow + flash
        const hot = clamp01((glow * 0.40 + near * 0.74) * Math.min(1, light) + near * flash * 0.19)
        for (let c = 0; c < 3; c++) {
          let tint = color[c] + (next[c] - color[c]) * mix
          if (flash) {
            const inks = tier.burst.colors
            const wing = x < width / 2 ? inks[0] : inks[2]
            const white = Math.min(0.95, streak * 0.022)
            const spectral = wing[c] + (255 - wing[c]) * white
            tint = (tint * glow + inks[0][c] * left + inks[1][c] * middle + inks[2][c] * right + spectral * streak) / flux
          }
          data[dst + c] = tint + (255 - tint) * hot
        }
        data[dst + 3] = 255 * (flux / (1 + flux))
      }
    }
    ctx.putImageData(image, 0, 0)
    if (!reduced) {
      ctx.fillStyle = tier.rim
      ctx.shadowColor = tier.rim
      ctx.shadowBlur = 2
      for (let i = 0; i < tier.dust; i++) {
        const p = dust[i], age = (p.phase + seconds * p.speed) % 1
        const exposed = aperture[Math.round(p.u * (samples - 1))]
        if (!exposed) continue
        const x = (0.5 + (p.u - 0.5 + p.drift * age) / spreadWidth) * width
        const h = age * p.rise * tier.reach * (1.4 + exit)
        const y = (fieldAbove - h) / (fieldAbove + fieldBelow) * height
        ctx.globalAlpha = clamp01(exposed * Math.sin(Math.PI * age) ** 2 * 0.85)
        ctx.beginPath()
        ctx.arc(x, y, p.size, 0, 2 * Math.PI)
        ctx.fill()
      }
      // One spray per release. Each ember travels from its own point on the slit.
      if (phase) {
        const prism = tear.rank === 4
        const unitX = width / spreadWidth, unitY = height / (fieldAbove + fieldBelow)
        ctx.lineCap = 'round'
        for (let i = 0; i < tier.dust; i++) {
          const p = dust[i], age = phase - 0.20 * p.phase
          if (age <= 0) continue
          const lane = p.u - 0.5
          const vx = lane * (prism ? 3.6 : 0.56) + p.drift
          const vy = 0.28 + p.rise * (prism ? 0.86 : 0.72)
          const x = width / 2 + (lane * 0.83 + vx * age) * unitX
          const y = (fieldAbove - age * vy + 0.16 * age * age) * unitY
          ctx.strokeStyle = prism ? (lane < 0 ? '#64f6ff' : '#ff8eff') : '#ffcb63'
          ctx.globalAlpha = clamp01(age * 24) * (1 - phase) * clamp01(y / 8) * clamp01(Math.min(x, width - x) / 8)
          ctx.lineWidth = p.size
          ctx.beginPath()
          ctx.moveTo(x - vx * unitX * 0.025, y + vy * unitY * 0.025)
          ctx.lineTo(x, y)
          ctx.stroke()
          if (prism && i % 3 === 0) {
            const glint = Math.sin(age * 16 + p.phase * 5) ** 6
            ctx.save()
            ctx.translate(x, y)
            ctx.rotate(p.phase * 4 + age * (5 + p.speed * 9))
            ctx.fillStyle = glint > 0.5 ? '#fff6ce' : ctx.strokeStyle
            ctx.shadowColor = ctx.fillStyle
            ctx.shadowBlur = 2 + glint * 4
            ctx.beginPath()
            ctx.ellipse(0, 0, 1 + p.size * 1.8, 0.3 + glint, 0, 0, 2 * Math.PI)
            ctx.fill()
            ctx.restore()
          }
        }
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
    }
    return true
  }
  return { canvas, paint }
}
