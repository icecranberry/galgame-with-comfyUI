import { paperSpectrum } from './paperDiffraction.js'
import { UR_FRAME_BANDS, UR_FRAME_FLOW_RATE } from './opalPearl.js'

// Bright satin silver around a single stepped die-cut.
const width = 640, height = 896
const opening = 'M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z'
let plate, rim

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
  return plate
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
  if (isFoil) {
    c.globalCompositeOperation = 'screen'
    c.globalAlpha *= 0.36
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
  c.restore()
}
