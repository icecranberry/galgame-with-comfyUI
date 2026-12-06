import * as T from 'three'
import { CHROME_YELLOW, MAGENTA } from './palette.js'

const lights = new Map()
function glow(c, x, y, rx, ry, stops, angle = 0) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(rx, ry)
  const light = c.createRadialGradient(0, 0, 0, 0, 0, 1)
  for (const [at, color] of stops) light.addColorStop(at, color)
  c.fillStyle = light
  c.fillRect(-1, -1, 2, 2)
  c.restore()
}

// Soft, additive light plates. The outer edges of every light fall to zero alpha.
function lightPlate(kind) {
  if (lights.has(kind)) return lights.get(kind)
  const canvas = document.createElement('canvas')
  canvas.width = 384
  canvas.height = 256
  const c = canvas.getContext('2d')
  c.globalCompositeOperation = 'lighter'
  if (kind === 'impact') {
    const halo = [[0, '#ffffff'], [.20, '#fffaffd8'], [.54, '#e8ddff64'], [1, '#d7cfff00']]
    const core = [[0, '#ffffff'], [.28, '#fffffff2'], [.66, '#fff8ff5a'], [1, '#ffffff00']]
    glow(c, 192, 128, 152, 120, halo)
    glow(c, 192, 128, 191, 15, core, -.07)
    glow(c, 192, 128, 98, 7, core, -.92)
    glow(c, 192, 128, 48, 45, core)
  } else if (kind === 'curse') {
    c.globalCompositeOperation = 'source-over'
    const deepFog = [[0, '#180630e0'], [.46, '#391368a8'], [.78, '#551c914d'], [1, '#260a4700']]
    const plumFog = [[0, '#4c145acc'], [.52, '#7d207c70'], [1, '#310a4400']]
    // Billowing dark-violet miasma pooled at the base and framing the sides, leaving the portrait center clear.
    glow(c, 192, 242, 204, 56, deepFog)
    glow(c, 118, 232, 134, 48, plumFog, -.14)
    glow(c, 266, 232, 134, 48, plumFog, .14)
    for (const side of [-1, 1]) {
      const edge = 192 + side * 168
      glow(c, edge, 142, 54, 130, deepFog)
      glow(c, edge - 18 * side, 206, 56, 74, plumFog, side * .22)
      glow(c, edge - 10 * side, 76, 40, 74, deepFog, -side * .15)
    }
    glow(c, 192, 10, 174, 24, [[0, '#300f5988'], [.65, '#3b146e38'], [1, '#20083c00']])
  } else if (kind === 'curseGlow') {
    const violetVeil = [[0, '#9e5eff96'], [.44, '#7030ec4c'], [1, '#4f1db800']]
    const crimsonVeil = [[0, '#e62e8a7e'], [.48, '#a41c6438'], [1, '#68104000']]
    glow(c, 192, 238, 172, 42, violetVeil)
    glow(c, 192, 248, 128, 28, crimsonVeil)
    for (const side of [-1, 1]) {
      const edge = 192 + side * 166
      glow(c, edge, 152, 34, 106, violetVeil, side * .06)
      glow(c, edge - 12 * side, 196, 26, 62, crimsonVeil, side * .18)
      glow(c, edge - 6 * side, 94, 22, 58, violetVeil, -side * .12)
    }
  } else {
    const buff = kind === 'buff'
    const tint = buff ? CHROME_YELLOW : MAGENTA
    const fringe = buff ? '#ff9a19' : '#884bff'
    const veil = [[0, tint + 'c0'], [.43, fringe + '85'], [1, fringe + '00']]
    const filament = [[0, buff ? '#fff5c5' : '#ffc4fc'], [.28, tint + 'cb'], [1, tint + '00']]
    // Light pools at the edges and spills softly across the face as the wave passes.
    glow(c, 192, 128, 186, 76, [[0, tint + '46'], [.65, tint + '24'], [1, tint + '00']])
    for (const side of [-1, 1]) {
      const edge = 192 + side * 143
      glow(c, edge, 130, 44, 117, veil)
      glow(c, edge, 128, 10, 109, filament, side * .035)
      glow(c, edge - side * 18, 142 + side * 12, 5, 66, veil, side * .08)
      glow(c, edge + side * 6, 112, 21, 33, filament)
    }
  }
  lights.set(kind, canvas)
  return canvas
}

function lightMaterial(kind) {
  const map = new T.CanvasTexture(lightPlate(kind))
  map.colorSpace = T.SRGBColorSpace
  return new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false,
    blending: kind === 'curse' ? T.NormalBlending : T.AdditiveBlending, toneMapped: false })
}

const width = 2.04, height = 1.43
const inkSize = kind => kind === 'curse' || kind === 'curseGlow' ? [1.62, 2.24] : [width, height]
function sweep(kind, after, reduced) {
  const direction = kind === 'buff' ? 1 : -1
  return {
    y: direction * (reduced ? -.05 : -.74 + 1.52 * after),
    opacity: reduced ? .60 : Math.min(1, .32 + after * 6, (1 - after) * 4),
  }
}

export function paintStatusInk(c, kind, after, reduced, cw, ch, exposure, time = 0) {
  if (kind === 'curse') {
    const [w, h] = inkSize('curse')
    const pulse = reduced ? .85 : .74 + .26 * Math.sin(time * 5.2)
    c.save()
    c.scale(cw / 1.55, ch / 2.17)
    c.globalCompositeOperation = 'source-over'
    c.globalAlpha *= exposure
    c.drawImage(lightPlate('curse'), -w / 2, -h / 2, w, h)
    c.globalCompositeOperation = 'lighter'
    c.globalAlpha *= pulse
    c.drawImage(lightPlate('curseGlow'), -w / 2, -h / 2, w, h)
    c.restore()
    return
  }
  const pose = sweep(kind, after, reduced)
  const [w, h] = inkSize(kind)
  c.save()
  c.scale(cw / 1.55, ch / 2.17)
  c.globalCompositeOperation = 'lighter'
  c.globalAlpha *= pose.opacity
  c.drawImage(lightPlate(kind), -w / 2, -pose.y - h / 2, w, h)
  c.restore()
}

export function updateStatusInk(card, kind, after, reduced, exposure, time = 0) {
  const curse = kind === 'curse'
  const lights = card.userData.statusInk ??= {}
  if (curse) {
    const active = exposure > .005
    if (!active && !lights.curse && !lights.curseGlow) return
    for (const [layerKind, order, z, mult] of [
      ['curse', 7, .10, 1],
      ['curseGlow', 10, .13, reduced ? .85 : .74 + .26 * Math.sin(time * 5.2)],
    ]) {
      let light = lights[layerKind]
      if (!light) {
        if (!active) continue
        light = lights[layerKind] = new T.Mesh(new T.PlaneGeometry(...inkSize(layerKind)), lightMaterial(layerKind))
        card.add(light)
        light.renderOrder = order
      }
      light.visible = active
      light.position.set(0, 0, z)
      light.material.opacity = exposure * mult
    }
    return
  }
  let light = lights[kind]
  if (!light) {
    light = lights[kind] = new T.Mesh(new T.PlaneGeometry(...inkSize(kind)), lightMaterial(kind))
    card.add(light)
    light.renderOrder = 12
  }
  const pose = sweep(kind, after, reduced)
  light.visible = after < 1
  light.position.set(0, pose.y, .12)
  light.material.opacity = pose.opacity
}

export function paintKnockoutFlash(c, x, y, width, opacity) {
  c.save()
  c.globalCompositeOperation = 'lighter'
  c.globalAlpha *= opacity
  c.drawImage(lightPlate('impact'), x - width / 2, y - width / 3, width, width * 2 / 3)
  c.restore()
}

export function updateKnockoutFlash(arena, x, y, z, size, opacity) {
  let light = arena.impactLight
  if (!light && opacity > 0) {
    light = arena.impactLight = new T.Mesh(new T.PlaneGeometry(1, 2 / 3), lightMaterial('impact'))
    light.material.depthTest = false
    light.renderOrder = 18
    arena.board.add(light)
  }
  if (!light) return
  light.visible = opacity > 0
  light.material.opacity = opacity
  light.position.set(x, y, z)
  light.scale.setScalar(size)
}
