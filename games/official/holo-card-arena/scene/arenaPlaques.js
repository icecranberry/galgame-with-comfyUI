import * as T from 'three'
import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, INK, PAPER } from './palette.js'

// A single scale converts both axes of the die drawing into stage units.
const height = 78
export const plaqueClearance = .225
const shell = (w, inset) => [
  [inset, 18 + inset], [18 + inset, inset], [w - inset, inset],
  [w - inset, height - 20 - inset], [w - 20 - inset, height - inset], [inset, height - inset],
]
const bar = (x, y, w, h) => [[x + 4, y], [x + w, y], [x + w - 4, y + h], [x, y + h]]

export function arenaPlaques(slots, preview) {
  const plates = new Map()
  if (!preview) return plates
  for (const side of ['player', 'enemy']) {
    const slot = slots.find(s => s.f.side === side)
    if (!slot) continue
    const { f } = slot, player = side === 'player'
    if (player ? !Number.isInteger(f.stamina) || !(f.maxStamina > 0) : !f.mystery) continue
    const w = player ? 438 : 385
    const accent = player ? (f.stamina <= 1 ? CHROME_YELLOW : FOIL_SILVER) : '#af96ff'
    const layers = []
    function relief(points, color, top, depth) { layers.push({ points, color, top, depth }) }
    relief(shell(w, 0), '#9e9caf', 0, 13)
    relief(shell(w, 3), '#393547', 2, 2)
    relief(shell(w, 7), INK, 4, 2)
    relief([[11,24],[25,10],[83,10],[63,67],[11,67]], player ? accent : ELECTRIC_VIOLET, 7, 3)
    if (player) {
      relief([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]], INK, 9, 2)
      const span = 127 / f.maxStamina
      for (let i = 0; i < f.maxStamina; i++) {
        relief(bar(91 + i * span, 52, span - 3, 9), i < f.stamina ? accent : '#554d61', 6, 2)
      }
      if (f.stamina <= 1) relief(bar(w - 100, 17, 84, 44), accent, 6, 2)
    } else {
      // Two crossing edges form a cut-metal visor on the opponent's enamel badge.
      relief([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]], PAPER, 9, 2)
      relief(bar(90, 59, w - 123, 3), ELECTRIC_VIOLET, 6, 2)
    }
    plates.set(f.key, { w, layers, card: f, player, scale: slot.scale * .0036 })
  }
  return plates
}

function lettering(c, { player, card, w }) {
  c.textBaseline = 'middle'
  c.textAlign = 'left'
  c.fillStyle = PAPER
  const sans = '"Microsoft YaHei",Arial,sans-serif'
  if (player) {
    c.font = '800 31px ' + sans
    c.fillText('精力', 91, 32)
    c.font = '900 50px Consolas,monospace'
    c.textAlign = 'center'
    c.fillText(card.stamina + '/' + card.maxStamina, card.stamina <= 1 ? 265 : 315, 40)
    if (card.stamina <= 1) {
      c.fillStyle = INK
      c.font = '900 27px ' + sans
      c.fillText(card.stamina === 0 ? '过热' : '微热', w - 58, 40)
    }
  } else {
    c.font = 'italic 900 34px Arial,sans-serif'
    c.fillText('CHALLENGER', 92, 37)
  }
}

export function plaqueMesh(plate) {
  const group = new T.Group()
  const wall = new T.MeshStandardMaterial({ color: '#585467', metalness: .55, roughness: .42 })
  for (const { points, color, top, depth } of plate.layers) {
    const path = new T.Shape(points.map(([x, y]) => new T.Vector2(x - plate.w / 2, height / 2 - y)))
    const geometry = new T.ExtrudeGeometry(path, { depth, bevelEnabled: false })
    const face = new T.MeshBasicMaterial({ color, toneMapped: false })
    const part = new T.Mesh(geometry, [face, wall])
    part.position.z = top - depth
    group.add(part)
  }
  const canvas = document.createElement('canvas')
  canvas.width = plate.w * 2
  canvas.height = height * 2
  const c = canvas.getContext('2d')
  c.scale(2, 2)
  lettering(c, plate)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  const type = new T.Mesh(new T.PlaneGeometry(plate.w, height),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }))
  type.position.z = 9.5
  group.add(type)
  group.scale.setScalar(plate.scale)
  group.rotation.x = -.095
  return group
}

export function drawPaperPlaque(c, plate, x, y, unit) {
  c.save()
  c.translate(x, y)
  c.scale(unit * plate.scale, unit * plate.scale)
  c.translate(-plate.w / 2, -height / 2)
  function face(points, color, offset) {
    c.fillStyle = color
    c.beginPath()
    points.forEach(([px, py], i) => {
      if (i === 0) c.moveTo(px, py + offset)
      else c.lineTo(px, py + offset)
    })
    c.closePath()
    c.fill()
  }
  for (const { points, color, depth, top } of plate.layers) {
    face(points, '#393545', (depth - top) * .48)
    face(points, color, -top * .48)
  }
  c.translate(0, -3)
  lettering(c, plate)
  c.restore()
}
