import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, INK, METAL_INK } from './palette.js'

// Shared desktop preparation/combat stage. Mobile keeps its existing layout.
export const arenaGroundSize = { width: 8.15, depth: 3.4, top: .145, thickness: .12, cut: .28 }
export function arenaGroundLayout(slots, { preview, mode } = {}) {
  const width = preview && slots.length <= 2 ? 7.6 : arenaGroundSize.width
  // The lowest relay reserve is already below the nameplates in the preview.
  // Allow for its hover without lowering the front edge out of the camera frame.
  const clearance = !preview ? .16 : mode === 'relay' ? .035 : .48
  return { ...arenaGroundSize, width, clearance }
}
export function arenaGroundBlend(time, reduced) {
  const p = reduced ? 1 : Math.max(0, Math.min(1, time / .3))
  return p * p * (3 - 2 * p)
}
export function arenaGroundHeight(slots, layout) {
  if (slots[0]?.grounded) return slots[0].grounded.y
  return Math.min(...slots.map(s => s.y - s.scale * (1.085 * Math.abs(Math.cos(s.roll))
    + .775 * Math.abs(Math.sin(s.roll))) + s.z * Math.tan(.2))) - .145 / Math.cos(.2) - layout.clearance
}
export function arenaGroundSurface(y, z) {
  return y + .145 / Math.cos(.2) - z * Math.tan(.2)
}
export function arenaGroundPoint(x, z) {
  return { x, z: (z - .145 * Math.sin(.2)) / Math.cos(.2) }
}
export function arenaGroundOutline(inset = 0, layout = arenaGroundSize) {
  const x = layout.width / 2 - inset, z = layout.depth / 2 - inset
  const cut = layout.cut
  return [[-x + cut, -z], [x - cut, -z], [x, -z + cut], [x, z - cut],
    [x - cut, z], [-x + cut, z], [-x, z - cut], [-x, -z + cut]]
}
// Printed marks, not light emitters: shared by WebGL and the desktop canvas fallback.
export function paintArenaGround(c, width, height, slots, layout = arenaGroundSize) {
  const { width: w, depth: d } = layout
  c.save()
  c.scale(width / w, height / d)
  c.translate(w / 2, d / 2)
  const path = points => {
    c.beginPath()
    points.forEach(([x, z], i) => i ? c.lineTo(x, z) : c.moveTo(x, z))
    c.closePath()
  }
  path(arenaGroundOutline(0, layout))
  c.clip()
  c.fillStyle = METAL_INK
  c.fillRect(-w / 2, -d / 2, w, d)
  path(arenaGroundOutline(.08, layout))
  c.strokeStyle = FOIL_SILVER
  c.globalAlpha = .18
  c.lineWidth = .018
  c.stroke()
  c.setLineDash([.15, .12])
  c.beginPath(); c.moveTo(0, -d / 2 + .3); c.lineTo(0, d / 2 - .3)
  c.stroke()
  c.setLineDash([])
  for (const slot of slots) {
    const point = arenaGroundPoint(slot.x, slot.z)
    const main = slot.scale >= 1
    const half = Math.min(1.13, slot.scale * .86), depth = main ? .62 : .30
    c.save()
    c.translate(Math.max(-w / 2 + half + .08, Math.min(w / 2 - half - .08, point.x)), point.z)
    c.strokeStyle = slot.f.side === 'player' ? CHROME_YELLOW : ELECTRIC_VIOLET
    c.fillStyle = c.strokeStyle
    c.globalAlpha = main ? .09 : .04
    path([[-half + .15, -depth], [half, -depth], [half - .15, depth], [-half, depth]])
    c.fill()
    c.globalAlpha = main ? .9 : .4
    c.lineWidth = main ? .035 : .024
    c.beginPath()
    c.moveTo(-half, depth * .1); c.lineTo(-half, depth); c.lineTo(-half + .38, depth)
    c.moveTo(half, -depth * .1); c.lineTo(half, -depth); c.lineTo(half - .38, -depth)
    c.stroke()
    c.fillRect(-half + .16, depth - .025, main ? .65 : .26, .045)
    c.restore()
  }
  c.globalAlpha = 1
  c.strokeStyle = INK
  c.lineWidth = .06
  path(arenaGroundOutline(.025, layout)); c.stroke()
  c.restore()
}
