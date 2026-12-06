import { brushFoil, paperSpectrum, frameDust } from './paperDiffraction.js'
import { UR_FRAME_BANDS, UR_FRAME_FLOW_RATE } from './opalPearl.js'

// Bright satin silver around a single stepped die-cut. The diffractive marks
// are a separate print, registered to the band in both renderers.
const width = 640, height = 896
const opening = 'M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z'
const ink = ['#708aa7', '#69b6c4', '#fbfdff']
let plate, etching, rim, marks

function gradient(c, x0, y0, x1, y1, stops) {
  const result = c.createLinearGradient(x0, y0, x1, y1)
  for (const [position, colour] of stops) result.addColorStop(position, colour)
  return result
}

function stroke(c, path, colour, weight) {
  c.strokeStyle = colour
  c.lineWidth = weight
  c.stroke(path)
}

function makeEtching() {
  // Closely spaced lens engravings widen and turn through each impression.
  // Short unprinted intervals separate the impressions on the long rails.
  const paths = ink.map(() => new Path2D())
  const lens = new Path2D('M-1.2 0Q-1.2 -4.3 1.4 -7.5Q3.6 -10.5 5.1 -11Q3.5 -7.5 2.5 -3.8L0.8 4.8Q0.1 7.1 -1.6 8.2Z')
  for (const [cx, cy, angle, count, pitch] of [
    [101,18,0,16,5.1], [332,24,0,25,5.0], [625,168,90,22,5.4],
    [621,451,90,32,5.6], [534,871,180,21,5.3], [239,868,180,22,5.1],
    [15,632,-90,24,5.6], [17,283,-90,25,5.2],
  ]) {
    const axis = new DOMMatrix().translate(cx, cy).rotate(angle)
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1), envelope = Math.sin(Math.PI * t)
      const offset = (i - (count - 1) * 0.5) * pitch
      const location = axis.translate(offset, 2.5 * Math.sin(t * Math.PI * 2)).rotate(25 * (t - 0.5))
      const groove = location.scale(0.90, 0.35 + 0.76 * envelope)
      paths[i % 7 < 3 ? 1 : 0].addPath(lens, groove)
      paths[2].addPath(lens, groove.translate(1.9, -0.3).scale(0.50, 0.93))
    }
  }
  return paths
}

export function urBezelPlate() {
  if (plate) return plate
  plate = document.createElement('canvas')
  plate.width = width * 2
  plate.height = height * 2
  const c = plate.getContext('2d')
  c.scale(2, 2)
  const aperture = new Path2D(opening)
  rim = new Path2D(aperture)
  rim.rect(0, 0, width, height)
  c.save()
  c.clip(rim, 'evenodd')
  c.fillStyle = gradient(c, 0, 0, width * 0.94, height * 0.67, [
    [0, '#d2e8ed'], [0.21, '#f2f6f6'], [0.44, '#d7e2ed'],
    [0.64, '#edf3f6'], [0.81, '#ccdee4'], [1, '#f0f5f4'],
  ])
  c.fillRect(0, 0, width, height)

  // A pair of long polished facets gives the pale mount thickness at card size.
  c.fillStyle = gradient(c, 0, 0, width, height, [[0, '#ffffffd9'], [0.5, '#9db7c461'], [1, '#e6f6f9aa']])
  c.fill(new Path2D('M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z'))
  const bevel = gradient(c, 0, 0, width, height * 0.74, [
    [0, '#8299a7'], [0.28, '#b7cbd2'], [0.48, '#f5faf9'], [0.69, '#91a6b8'], [1, '#b6cbd1'],
  ])
  stroke(c, aperture, bevel, 9)
  stroke(c, aperture, '#f4fafb', 4.0)
  stroke(c, aperture, '#5b7384', 1.6)
  c.restore()
  marks = makeEtching()
  return plate
}

export function urBezelEtching() {
  if (etching) return etching
  urBezelPlate()
  etching = document.createElement('canvas')
  etching.width = width
  etching.height = height
  const c = etching.getContext('2d')
  c.clip(rim, 'evenodd')
  marks.forEach((path, i) => {
    c.fillStyle = ink[i]
    c.fill(path)
  })
  return etching
}

export function drawUrBezel(c, tilt, lift, time, isFoil = false) {
  urBezelPlate()
  c.save()
  c.clip(rim, 'evenodd')
  c.drawImage(plate,0,0,width,height)
  const frameTime = time * UR_FRAME_FLOW_RATE
  for (const [i, band] of UR_FRAME_BANDS.entries()) {
    const strength = i === 0 ? .95 : .79 + .16 * Math.abs(tilt)
    c.fillStyle = paperSpectrum(c, tilt, lift, frameTime, band.outer, band.center, strength, band.inner)
    c.fillRect(0, 0, width, height)
  }
  brushFoil(c)
  c.globalCompositeOperation = 'screen'
  c.globalAlpha *= isFoil ? 0.34 : 0.10
  c.drawImage(urBezelEtching(), 0, 0, width, height)
  if (isFoil) {
    c.globalAlpha = 0.36
    c.fillStyle = paperSpectrum(c, tilt, lift, frameTime * 1.25, .42, .05, .85, .10)
    c.fillRect(0, 0, width, height)
  }
  c.restore()
  c.save()
  c.clip(rim, 'evenodd')
  stroke(c, new Path2D(opening), isFoil ? '#bdf7ffd4' : '#f4f6ffb0', isFoil ? 3.5 : 3)
  c.strokeStyle = isFoil ? '#ff9ee0cc' : '#fff9'
  c.lineWidth = isFoil ? 2.4 : 1.8
  c.strokeRect(0.9, 0.9, width-1.8, height-1.8)
  frameDust(c,time)
  c.restore()
}
