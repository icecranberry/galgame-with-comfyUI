import { isTeamMode } from '../bonds.mjs'
import { advantage, classNames } from '../classes.mjs'
import { royalePodium, portraitRoyalePodium, standingCardY } from './battleMotion.js'
import { wardCorners, wardOutline } from './battleInk.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { HoloCard3D } from './cards.js'
import { arenaPlaques, plaqueClearance, plaqueMesh } from './arenaPlaques.js'
import { arenaGroundSize, arenaGroundLayout, arenaGroundBlend, arenaGroundHeight, arenaGroundSurface, arenaGroundPoint, paintArenaGround } from './arenaGround.js'
import { makeCanvas } from './print.js'
import { brushedMetal, ease, lerp, lines, mesh, metal } from './materials.js'
import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, INK, METAL_INK, PAPER, SERIES_ACCENTS } from './palette.js'

const mono = 'Consolas,"Courier New",monospace'
const bold = '"Arial Black","Microsoft YaHei",Arial,sans-serif'

export const casePose = { x: -0.08, y: 0.50, z: -0.12, pitch: -0.20, yaw: 0.54, roll: 0.25, scale: 1.40, widthScale: 1.14 }
export const restingLidNormal = new T.Vector3(0, 0, 1).applyEuler(new T.Euler(casePose.pitch, casePose.yaw, casePose.roll))
export const casePlinth = { width: 6.4, y: -2.16 }

// Projected centers follow the reference from the low left wing to the high right wing.
// Depth puts the wings behind the metal case and the featured print in front of it.
const mountedScale = 1.16
export const mountedPose = { yaw: -0.31, z: 0.86 }
const collectionSlots = [
  { x: -4.83, y: -0.55, z: -2.22, roll: 0.20, yaw: 0.17, scale: 0.95 },
  { x: -3.15, y: -0.01, z: -1.78, roll: 0.19, yaw: 0.18, scale: 1.03 },
  { mounted: true, x: casePose.x - 0.07, y: casePose.y + 0.07, z: 1, roll: casePose.roll, yaw: casePose.yaw + mountedPose.yaw, scale: casePose.scale * mountedScale },
  { x:  3.02, y:  0.89, z: -1.68, roll: 0.28, yaw: 0.16, scale: 1.06 },
  { x:  4.70, y:  0.91, z: -2.18, roll: 0.26, yaw: 0.14, scale: 0.94 },
]
export function collectionSlot(i, total) {
  return collectionSlots[2 + i - Math.floor(total / 2)]
}
export function deckCaseFrame(count) {
  return { width: count >= 4 ? 12.2 : count >= 2 ? 8.9 : 7.4, height: 6.38 }
}
// The matchup plaque sits midway between the two four-card rows.
export const royalePlaqueY = 0.70
export function homePreviewFrame(total, portrait = false) {
  if (portrait && total === 3) return { width: 3.5, height: 3.45 }
  return { width: total === 1 ? 1.98 : total === 2 ? 3.48 : 4.28, height: 2.52 }
}
export function arenaSlots(fighters, options = {}) {
  const friendly = fighters.filter((f) => f.side === 'player'),
    enemy = fighters.filter((f) => f.side !== 'player')
  const preview = Boolean(options.preview || !enemy.length)
  const sides = [...fighters]
  const placeholder = (side, n) => ({
    id: 'sealed-' + side + n,
    key: 'sealed-' + side + n,
    side,
    mystery: true,
    name: side === 'player' ? '待编队' : '挑战者',
    seriesId: 1,
    rarity: 'N',
    artIndex: 0,
  })
  if (preview) {
    if (!friendly.length) sides.push(placeholder('player', 0))
    if (!enemy.length && !options.homePreview) {
      const slots = options.mode === 'royale' ? 4 : isTeamMode(options.mode) ? 3 : 1
      for (let i = 0; i < slots; i++) sides.push(placeholder('enemy', i))
    }
  }
  if (options.homePreview) {
    return sides.map((f, i) => {
      const center = sides.length !== 3 || i === 0
      const side = sides.length === 2 ? i * 2 - 1 : center ? 0 : i === 1 ? -1 : 1
      if (options.portraitPreview && sides.length === 3) {
        return { f, x: side * .93, y: center ? -.46 : .53, z: center ? .38 : -.16,
          scale: center ? 1.08 : .91, roll: side * -.045, yaw: side * -.10 }
      }
      return { f, x: side * (center ? .86 : 1.36), y: center ? .03 : .14, z: center ? .38 : -.16,
        scale: sides.length === 2 ? .96 : center ? 1.04 : .86, roll: side * -.045, yaw: side * -.10 }
    })
  }
  const players = sides.filter((f) => f.side === 'player'),
    foes = sides.filter((f) => f.side !== 'player')
  return sides.map((f, i) => {
    const side = f.side === 'player' ? -1 : 1,
      sideList = side < 0 ? players : foes,
      ord = sideList.indexOf(f)
    if (options.mode === 'royale' && sides.length === 5) {
      const lane = side < 0 ? 0 : [-2, -1, 1, 2][ord]
      const depth = Math.abs(lane), z = 1.12 - depth * .99
      const scale = 1.03 - depth * .05, roll = -lane * .034
      return { f, x: lane * 1.51, y: standingCardY(royalePodium, z, roll, scale), z, scale, roll, yaw: -lane * .105, grounded: royalePodium }
    }
    if (!preview && sides.length > 6) {
      const lower = i < 4,
        col = i % 4
      return {
        f,
        x: (col - 1.5) * 1.91 * (lower ? 1 : -1),
        // Leave clearance over the tilted podium and a gap between the two rows.
        y: (lower ? -0.20 : 1.60) + Math.sin((Math.PI * col) / 3) * (lower ? -0.06 : 0.06),
        z: 0.3,
        scale: 0.69,
        roll: (col - 1.5) * (lower ? 0.034 : -0.034),
        yaw: 0.025 * (col - 1.5),
      }
    }
    if (sideList.length === 1 || ord === 0) {
      return {
        f,
        x: side * (sideList.length === 1 ? 2.05 : 1.83),
        y: !preview && sideList.length > 1 ? 0.44 : 0.14,
        z: 0.53,
        scale: sideList.length === 1 ? 1.4 : 1.2,
        roll: side * 0.055,
        yaw: -side * 0.19,
      }
    }
    return {
      f,
      x: side * (ord === 1 ? 3.03 : 3.58),
      y: preview ? (ord === 1 ? 0.54 : -0.64) : (ord === 1 ? 1.64 : 0.02),
      z: -0.54 - ord * 0.13,
      scale: preview ? 0.83 : 0.69,
      roll: side * (ord === 1 ? 0.09 : 0.16),
      yaw: -side * 0.29,
    }
  })
}
// Measured from the card centre so the nameplate clears the tilted podium at the lowest hover phase.
export function previewCardLift(time, index, reduced) {
  return .32 + (reduced ? 0 : .04 * Math.sin(time * 1.55 + index * 2.3))
}
export function openingArenaLineup(fighters, mode) {
  if (!isTeamMode(mode)) return fighters
  return ['player', 'enemy'].map(side => fighters.find(fighter => fighter.side === side)).filter(Boolean)
}
export function compactArenaFrame(total, portrait, battle = false) {
  if (battle && total === 5) return portrait ? { width: 3.65, height: 4.75 } : { width: 9.3, height: 4.05 }
  if (battle && total > 2) return portrait ? { width: 3.62, height: 6.08 } : { width: 4.85, height: 3.25 }
  if (portrait) return { width: total > 2 ? 3.0 : 1.84, height: battle ? 5.7 : 4.67 }
  return { width: total > 2 ? 4.6 : 3.46, height: 2.43 }
}
// Anchor captions to the lowest edge of the resting slot, including its printed tilt.
export function arenaSlotFoot(center, roll, scale, unit, width, height) {
  const sin = Math.sin(roll)
  const bottom = scale * (1.085 * Math.cos(roll) + .775 * Math.abs(sin))
  return {
    x: width / 2 + unit * (center.x + scale * 1.085 * sin),
    y: height / 2 + unit * (bottom - center.y),
  }
}
export const arenaCardCorners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
export function arenaCardSilhouette(corners, depth) {
  const xs = corners.map(([x]) => x)
  const ys = corners.map(([, y]) => y)
  return { corners, depth, left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) }
}
export function compactArenaSlots(slots, pair, portrait, battle = false) {
  const front = slots.filter(({ f }) => pair.includes(f.key)).sort((a, b) => a.x - b.x || a.y - b.y)
  const teamRows = battle && slots.length === 6
  const frontEnemy = front.find(slot => slot.f.side !== 'player')
  let reserve = 0
  return slots.map((slot) => {
    const index = front.indexOf(slot)
    if (slot.grounded) {
      if (!portrait) return slot
      if (battle) {
        const player = slot.f.side === 'player'
        const lead = player || slot === frontEnemy
        const wing = lead ? 0 : reserve++ % 2 ? 1 : -1
        return { ...slot, grounded: false, x: lead ? 0 : wing * 1.18,
          y: player ? -1.16 : lead ? 1.16 : 1.37 - Math.floor((reserve - 1) / 2) * .20,
          z: lead ? .17 : -.25, scale: lead ? .86 : .46, yaw: 0, roll: lead ? 0 : wing * .04 }
      }
      const frontRow = index >= 0
      const x = frontRow ? (index - .5) * 1.62 : (reserve++ - 1) * 1.08
      const z = frontRow ? 1.28 : -1.3, scale = frontRow ? .88 : .61, roll = -x * .025
      return { ...slot, x, z, scale, roll, yaw: -x * .06, grounded: portraitRoyalePodium,
        y: standingCardY(portraitRoyalePodium, z, roll, scale) }
    }
    if (index >= 0) {
      const side = portrait && battle ? (slot.f.side === 'player' ? 1 : -1) : index === 0 ? -1 : 1
      return { ...slot, x: side * (portrait ? 0.095 : 0.84), y: portrait ? -side * (battle ? 1.46 : 1.135) + (battle && side < 0 ? .10 : 0) : 0,
        z: 0.17, scale: 1, yaw: -side * 0.05, roll: side * 0.026 }
    }
    if (teamRows) {
      const side = slot.f.side === 'player' ? 1 : -1
      const wing = Math.abs(slot.x) < 3.3 ? -1 : 1
      if (!portrait) {
        return { ...slot, x: -side * 1.78, y: -wing * .59, z: -.22 - wing * .04, scale: .58,
          yaw: side * .10, roll: -side * .038 }
      }
      return { ...slot, x: wing * 1.23, y: -side * 1.46 + .27 + (side < 0 ? .10 : 0), z: -0.22, scale: .72,
        yaw: -wing * .07, roll: wing * .025 }
    }
    const side = reserve % 2 === 0 ? -1 : 1
    const row = Math.floor(reserve++ / 2)
    return { ...slot, x: side * (portrait ? 1.16 : 1.96), y: (1 - row) * (portrait ? 0.93 : 0.77),
      z: -0.22, scale: portrait ? 0.35 : 0.3, yaw: 0, roll: 0 }
  })
}
export function matchup(from, to, vertical = false) {
  const attacker = from?.f,
    defender = to?.f
  if (!attacker?.classId || !defender?.classId || attacker.mystery || defender.mystery)
    return { top: 'VS', bottom: '对手待揭晓', active: false }
  // The upper card takes the right label when a royale column shares one X position.
  const fromRight = vertical ? attacker.side === 'enemy' : from.x > to.x || (from.x === to.x && from.y > to.y)
  const attackerName = classNames[attacker.classId],
    defenderName = classNames[defender.classId]
  const base = advantage(attacker.classId, defender.classId)
  const factor = base + (base > 1 ? attacker.advantageBonus || 0 : 0)
  if (vertical) {
    // Keep teams anchored while the arrow describes class advantage, not turn order.
    const swap = attacker.side !== defender.side ? attacker.side !== 'player' : attacker.key > defender.key
    const left = swap ? defender : attacker, right = swap ? attacker : defender
    const leftFactor = advantage(left.classId, right.classId)
    const rightFactor = advantage(right.classId, left.classId)
    const leftStrong = leftFactor > 1, rightStrong = rightFactor > 1
    const arrow = leftStrong && rightStrong ? '↔' : leftStrong ? '→' : rightStrong ? '←' : '—'
    const leftRate = leftFactor + (leftStrong ? left.advantageBonus || 0 : 0)
    const rightRate = rightFactor + (rightStrong ? right.advantageBonus || 0 : 0)
    return {
      top: `${classNames[left.classId]} ${arrow} ${classNames[right.classId]}`,
      bottom: leftStrong && rightStrong && leftRate !== rightRate ? `×${leftRate.toFixed(2)} / ×${rightRate.toFixed(2)}`
        : `×${(leftStrong ? leftRate : rightStrong ? rightRate : 1).toFixed(2)}`,
      active: leftStrong || rightStrong,
    }
  }
  return {
    top: fromRight ? defenderName + (vertical ? ' ↑ ' : ' ← ') + attackerName
      : attackerName + (vertical ? ' ↓ ' : ' → ') + defenderName,
    bottom: (factor > 1 ? '克制  ×' : '伤害  ×') + factor.toFixed(2),
    active: factor > 1,
  }
}
function texture(cv) {
  const t = new T.CanvasTexture(cv)
  t.colorSpace = T.SRGBColorSpace
  return t
}
function box(parent, w, h, d, r, material, x, y, z) {
  const n = mesh(parent, new RoundedBoxGeometry(w, h, d, 2, r), material, x, y, z)
  n.castShadow = true
  n.receiveShadow = true
  return n
}
function printPlate(w, h, draw) {
  const cv = makeCanvas(w, h),
    c = cv.getContext('2d')
  draw(c, w, h)
  return texture(cv)
}
function label(parent, x, y, z, w, h, text, accent = false) {
  const map = printPlate(512, 112, (c, sw, sh) => {
    c.fillStyle = accent ? CHROME_YELLOW : PAPER
    c.beginPath()
    c.moveTo(17, 0)
    c.lineTo(sw, 0)
    c.lineTo(sw - 18, sh)
    c.lineTo(0, sh)
    c.fill()
    c.fillStyle = INK
    c.font = '900 54px ' + bold
    c.textBaseline = 'middle'
    c.fillText(text, 26, sh * 0.5, sw - 52)
  })
  return mesh(
    parent,
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }),
    x,
    y,
    z,
  )
}
function glow(color) {
  return new T.MeshBasicMaterial({ color, toneMapped: false })
}
function registrationMark(c, x, y, radius, color) {
  c.strokeStyle = color
  c.lineWidth = Math.max(2, radius * 0.16)
  c.beginPath()
  c.arc(x, y, radius, 0, Math.PI * 2)
  c.moveTo(x - radius, y)
  c.lineTo(x + radius, y)
  c.moveTo(x, y - radius)
  c.lineTo(x, y + radius)
  c.stroke()
}
function contact(parent, x, z, w, h) {
  const map = printPlate(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 4, 64, 64, 62)
    g.addColorStop(0, 'rgba(0,0,0,.9)')
    g.addColorStop(0.59, 'rgba(0,0,0,.60)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  })
  const node = mesh(
    parent,
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    x,
    -1.73 + z * 0.11,
    z,
  )
  node.rotation.x = -Math.PI / 2 + 0.06
  node.renderOrder = 1
  return node
}
// Chamfered aluminum plates have a continuous bevel around the cut corners.
function plate(parent, w, h, depth, cut, material, x, y, z) {
  const path = new T.Shape()
  const corners = [
    [-w / 2 + cut, -h / 2],
    [w / 2 - cut, -h / 2],
    [w / 2, -h / 2 + cut],
    [w / 2, h / 2 - cut],
    [w / 2 - cut, h / 2],
    [-w / 2 + cut, h / 2],
    [-w / 2, h / 2 - cut],
    [-w / 2, -h / 2 + cut],
  ]
  corners.forEach(([px, py], i) => (i ? path.lineTo(px, py) : path.moveTo(px, py)))
  path.closePath()
  const geometry = new T.ExtrudeGeometry(path, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.018,
    bevelSegments: 2,
  })
  geometry.translate(0, 0, -depth / 2)
  const part = mesh(parent, geometry, material, x, y, z)
  part.castShadow = part.receiveShadow = true
  return part
}
function podium(parent, width, y, depth = 2.3, top = metal(METAL_INK, 0.58)) {
  const root = new T.Group()
  root.position.y = y
  root.rotation.set(0.2, -0.12, 0)
  parent.add(root)
  const dark = new T.MeshStandardMaterial({ color: INK, roughness: 0.66, metalness: 0.34 })
  box(root, width, 0.22, depth, 0.055, dark, 0, -0.18, 0)
  box(root, width * 0.9, 0.22, depth * 0.88, 0.038, top, 0, 0.035, -0.04)
  return root
}
function caseImprint() {
  return printPlate(512, 768, (c, w, h) => {
    c.fillStyle = INK
    c.fillRect(0, 0, w, h)
    c.strokeStyle = '#3a2e58'
    c.lineWidth = 5
    for (let i = -3; i < 11; i++) {
      c.beginPath()
      c.moveTo(i * 69, 0)
      c.lineTo(i * 69 - 215, h)
      c.stroke()
    }
    c.save()
    c.translate(83, 570)
    c.rotate(-Math.PI / 2)
    c.fillStyle = PAPER
    c.font = 'italic 900 74px ' + bold
    c.fillText('PRISM', 0, 0)
    c.fillStyle = FOIL_SILVER
    c.font = '700 20px ' + mono
    c.fillText('COLLECTOR   /   ARCHIVE', 3, 35)
    c.restore()
    registrationMark(c, 56, 693, 16, CHROME_YELLOW)
    c.lineWidth = 3
    c.strokeStyle = FOIL_SILVER
    c.beginPath()
    c.moveTo(87, 693)
    c.lineTo(174, 693)
    c.stroke()
  })
}
function caseHardware(parent) {
  const root = new T.Group()
  root.position.set(casePose.x, casePose.y, casePose.z)
  root.rotation.set(casePose.pitch, casePose.yaw, casePose.roll)
  root.scale.setScalar(casePose.scale)
  root.scale.x *= casePose.widthScale
  parent.add(root)
  const brush = brushedMetal()
  const satin = metal(0x7e8a97, 0.39)
  satin.bumpMap = brush
  satin.bumpScale = 0.018
  const polished = metal(0xaebbc4, 0.24)
  const graphite = metal(METAL_INK, 0.44)
  const core = new T.MeshStandardMaterial({ color: INK, roughness: 0.71, metalness: 0.22 })
  const indicators = [glow(CHROME_YELLOW), glow(ELECTRIC_VIOLET)]
  plate(root, 1.93, 2.65, 0.69, 0.2, graphite, 0, 0, 0)
  for (const side of [-1, 1]) {
    plate(root, 1.99, 2.72, 0.14, 0.21, satin, 0, 0, side * 0.36)
    for (let i = 0; i < 6; i++) box(root, 0.025, 0.068, 0.45, 0.01, core, side * 0.976, -0.78 + i * 0.23, 0)
  }
  plate(root, 1.67, 2.4, 0.065, 0.15, polished, 0, 0, 0.435)
  plate(root, 1.59, 2.32, 0.07, 0.13, core, 0, 0, 0.48)
  mesh(
    root,
    new T.PlaneGeometry(1.26, 2.02),
    new T.MeshBasicMaterial({ map: caseImprint(), toneMapped: false }),
    0,
    0,
    0.541,
  )
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const tooth = box(
        root,
        0.16,
        0.024,
        0.014,
        0.004,
        graphite,
        sign * 0.84,
        sign * (0.42 + j * 0.082),
        0.446,
      )
      tooth.rotation.z = -0.52
    }
    box(root, 0.04, 0.58, 0.13, 0.009, satin, sign * 1.004, 0.53, -0.12)
  }
  // The cap wraps around the sidewall. Its rebate reads as a lid seam at three-quarter view.
  plate(root, 2.02, 0.4, 0.81, 0.13, satin, 0, 1.12, 0)
  box(root, 1.81, 0.038, 0.05, 0.01, graphite, 0, 0.88, 0.53)
  for (const side of [-1, 1]) {
    box(root, 0.038, 0.09, 0.84, 0.012, core, side * 0.994, 0.89, 0)
    box(root, 0.045, 0.2, 0.58, 0.016, graphite, side * 1.005, -0.72, 0)
  }
  const head = new T.CylinderGeometry(0.072, 0.072, 0.022, 16)
  const hex = new T.CylinderGeometry(0.031, 0.031, 0.013, 6)
  for (const sx of [-1, 1])
    for (const sy of [-1, 1]) {
      mesh(root, head, graphite, sx * 0.853, sy * 1.166, 0.445).rotation.x = Math.PI / 2
      mesh(root, hex, core, sx * 0.853, sy * 1.166, 0.462).rotation.x = Math.PI / 2
    }
  for (let i = 0; i < 3; i++)
    box(root, 0.086, 0.23, 0.022, 0.008, indicators[i % 2], 0.28 + i * 0.146, -0.9, 0.555).rotation.z = -0.45
  return root
}
export function shelfSlot(i, selected) {
  return { x: (i - 1.5) * 2.04, y: (i - 1.5) * 0.21, z: i === selected ? 0.42 : -0.16 }
}
export function displayShelf(parent, series, selected) {
  const paper = new T.Color(PAPER)
  const plates = series.map((edition, i) => {
    const slot = shelfSlot(i, -1)
    const accent = new T.Color(SERIES_ACCENTS[edition.id - 1] || CHROME_YELLOW)
    const top = metal(METAL_INK, 0.58)
    top.emissive.copy(accent)
    const base = podium(parent, 2.11, slot.y - 1.5, 1.65, top)
    base.position.x = slot.x
    base.rotation.y = -0.18
    const stock = new T.MeshBasicMaterial({ color: PAPER, toneMapped: false })
    const shape = new T.PlaneGeometry(1.14, 0.203)
    mesh(base, shape, stock, 0, -0.16, 0.84)
    const tag = printPlate(360, 64, (c) => {
      registrationMark(c, 34, 32, 13, INK)
      c.fillStyle = INK
      c.font = '900 37px ' + bold
      c.fillText('0' + edition.id + '  /  ' + edition.price, 68, 46, 262)
    })
    mesh(
      base,
      shape,
      new T.MeshBasicMaterial({ map: tag, transparent: true, depthWrite: false, toneMapped: false }),
      0,
      -0.16,
      0.844,
    )
    const amount = Number(edition.id === selected)
    stock.color.lerpColors(paper, accent, amount)
    top.emissiveIntensity = 0.12 * amount
    return { id: edition.id, accent, stock, top, amount, previous: amount }
  })
  const duration = 0.24
  let elapsed = duration
  return {
    select(id) {
      if (id === selected) return
      selected = id
      elapsed = 0
      for (const plate of plates) plate.previous = plate.amount
    },
    update(dt, reduced) {
      if (elapsed === duration) return
      elapsed = reduced ? duration : Math.min(duration, elapsed + dt)
      const progress = ease(elapsed / duration)
      for (const plate of plates) {
        plate.amount = lerp(plate.previous, Number(plate.id === selected), progress)
        plate.stock.color.lerpColors(paper, plate.accent, plate.amount)
        plate.top.emissiveIntensity = 0.12 * plate.amount
      }
    },
  }
}
function arenaFloor(root, combatSlots, layout = arenaGroundSize) {
  if (combatSlots) {
    const table = new T.Group()
    table.position.y = arenaGroundHeight(combatSlots, layout.preview)
    table.rotation.x = .2
    root.add(table)
    const { width, depth, thickness, top, cut } = layout
    const body = plate(table, width, depth, thickness, cut,
      new T.MeshStandardMaterial({ color: INK, roughness: .92, metalness: 0 }), 0, top - thickness / 2, 0)
    body.rotation.x = -Math.PI / 2
    const map = printPlate(1536, 608, (c, w, h) => paintArenaGround(c, w, h, combatSlots, layout))
    const surface = mesh(table, new T.PlaneGeometry(width, depth),
      new T.MeshBasicMaterial({ map, transparent: true, toneMapped: false }), 0, top + .022, 0)
    surface.rotation.x = -Math.PI / 2
    table.userData.combatGround = true
    return table
  }
  const table = podium(root, 9.8, -1.72, 4.4)
  table.scale.x = 0.86
  const rails = [
    [
      [-4.36, 0.16, 1.62],
      [-3.84, 0.16, 1.91],
      [3.83, 0.16, 1.91],
      [4.36, 0.16, 1.62],
    ],
  ]
  lines(table, rails, ELECTRIC_VIOLET).material.toneMapped = false
  box(table, 7.7, 0.036, 0.018, 0.005, glow(FOIL_SILVER), 0, -0.075, 2.205)
  for (let i = 0; i < 5; i++) {
    const mark = box(table, 0.13, 0.063, 0.02, 0.005, glow(CHROME_YELLOW), -0.48 + 0.23 * i, -0.17, 2.21)
    mark.rotation.z = -0.26
  }
  for (const side of [-1, 1])
    box(table, 1.18, 0.036, 0.025, 0.006, glow(side < 0 ? ELECTRIC_VIOLET : CHROME_YELLOW), side * 3.04, -0.14, 2.21)
  return table
}
export function cardAirShadow(parent) {
  const shade = printPlate(144, 184, c => {
    c.shadowColor = 'rgba(42,54,76,0.46)'
    c.shadowBlur = 9
    c.fillStyle = 'rgba(47,59,76,0.23)'
    c.fillRect(18, 19, 108, 146)
  })
  const air = mesh(
    parent,
    new T.PlaneGeometry(2.07, 2.71),
    new T.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false }),
    0.034,
    -0.05,
    -0.11,
  )
  air.raycast = () => {}
  return air
}
function mountCollection(root, cassette, prints, cards, cameraDistance, retained = []) {
  return cards.map((data, i) => {
    const pose = collectionSlot(i, cards.length)
    const perspective = (cameraDistance - pose.z) / cameraDistance
    const slot = { ...pose, x: pose.x * perspective, y: pose.y * perspective, scale: pose.scale * perspective }
    const card = retained[i] ?? HoloCard3D(prints, data, { printWidth: prints.tableWidth, fullBack: false })
    card.userData.card = data
    card.userData.index = i
    card.userData.slot = slot
    card.userData.focus = 0
    if (pose.mounted) {
      // Lift the right long edge around the lid’s vertical axis.
      slot.scale = mountedScale
      card.scale.set(mountedScale / casePose.widthScale, mountedScale, mountedScale)
      card.position.set(0, 0, mountedPose.z)
      card.rotation.set(0, mountedPose.yaw, 0)
      cassette.add(card)
      return card
    }
    card.rotation.set(-0.026, slot.yaw, slot.roll)
    card.scale.setScalar(slot.scale)
    card.position.set(slot.x, slot.y, slot.z)
    if (!retained[i]) cardAirShadow(card)
    root.add(card)
    return card
  })
}
export function DeckCase3D(prints, cards, cameraDistance) {
  const root = new T.Group()
  const floorShadow = contact(root, 0, 0, 6.7, 2.2)
  floorShadow.position.set(0.08, casePlinth.y - 0.31, -0.3)
  floorShadow.rotation.x = -1.12
  floorShadow.material.opacity = 0.4
  const base = podium(root, casePlinth.width, casePlinth.y)
  base.rotation.y = 0.12
  const shadow = contact(base, casePose.x, 0.01, 3.65, 1.5)
  shadow.position.y = 0.152
  const stamp = label(base, -1.44, -0.15, 1.16, 1.14, 0.15, 'PRISM  /  05')
  stamp.rotation.x = -0.04
  const cassette = caseHardware(root)
  const fan = new T.Group()
  root.add(fan)
  return {
    root,
    cassette,
    base,
    cards: mountCollection(fan, cassette, prints, cards, cameraDistance),
    refill(next, reusable = []) {
      const outgoing = new T.Group()
      fan.add(outgoing)
      const retained = reusable.map((previousIndex, index) => {
        const card = this.cards[previousIndex]
        return card && card.userData.slot.mounted === collectionSlot(index, next.length).mounted ? card : null
      })
      for (const card of this.cards) if (!retained.includes(card)) outgoing.attach(card)
      this.cards = mountCollection(fan, cassette, prints, next, cameraDistance, retained)
      return outgoing
    },
  }
}
function displayTexture() {
  const cv = makeCanvas(650, 350),
    ctx = cv.getContext('2d'),
    map = texture(cv)
  let shown = ''
  function update(a, b) {
    const info = matchup(a, b),
      key = info.top + info.bottom
    if (key === shown) return
    shown = key
    ctx.clearRect(0, 0, 650, 350)
    ctx.textAlign = 'center'
    ctx.fillStyle = INK
    ctx.beginPath()
    ctx.moveTo(66, 39)
    ctx.lineTo(641, 39)
    ctx.lineTo(583, 254)
    ctx.lineTo(8, 254)
    ctx.fill()
    ctx.strokeStyle = ELECTRIC_VIOLET
    ctx.lineWidth = 5
    ctx.stroke()
    ctx.fillStyle = info.active ? CHROME_YELLOW : PAPER
    ctx.font = 'italic 900 ' + (info.top === 'VS' ? 177 : 95) + 'px ' + bold
    ctx.fillText(info.top, 326, 216, 560)
    ctx.fillStyle = info.active ? CHROME_YELLOW : FOIL_SILVER
    ctx.fillRect(80, 255, 485, 65)
    ctx.fillStyle = INK
    ctx.font = '900 40px ' + bold
    ctx.fillText(info.bottom, 325, 303, 460)
    map.needsUpdate = true
  }
  return { map, update }
}
export function ArenaMat3D(prints, fighters, options = {}) {
  const root = new T.Group(),
    board = new T.Group()
  root.add(board)
  const slots = arenaSlots(fighters, options),
    entries = new Map()
  const fiveCard = options.mode === 'royale' && slots.length === 5
  const desktopGround = !options.compact && !options.homePreview
  const groundLayout = arenaGroundLayout(slots, options.preview)
  const floor = desktopGround || fiveCard ? arenaFloor(root, desktopGround ? slots : null, groundLayout) : null
  if (fiveCard && !desktopGround) floor.position.y = royalePodium.y
  const plates = arenaPlaques(slots, options.preview && !options.homePreview)
  const panel = options.compact || options.homePreview ? null : displayTexture()
  if (panel) {
    const plaque = mesh(
      root,
      new T.PlaneGeometry(1.67, 0.94),
      new T.MeshBasicMaterial({ map: panel.map, transparent: true, depthWrite: false, toneMapped: false }),
      0,
      0.15,
      0.14,
    )
    if (fiveCard) {
      plaque.position.set(0, 1.83, 0)
      plaque.scale.setScalar(.80)
    } else if (slots.length > 6) {
      plaque.scale.setScalar(0.67)
      plaque.position.set(0, royalePlaqueY, 0.12)
    }
  }
  const printWidth = slots.length > 2 || options.compact || options.homePreview ? prints.tableWidth : Math.min(1536, prints.detailWidth)
  for (const [i, slot] of slots.entries()) {
    const { f, x, y, z, roll, scale, yaw } = slot
    const card = HoloCard3D(prints, f, {
      printWidth, backFacing: !!f.mystery, fullBack: false, flatFront: f.compactArtwork,
      compactEffects: f.compactArtwork ? options.preview ? 'display' : 'battle' : undefined,
    })
    board.add(card)
    card.position.set(x, y, z)
    card.rotation.set(-0.018, yaw + (f.mystery ? Math.PI : 0), roll)
    card.scale.setScalar(scale)
    card.userData.index = f.mystery ? -1 : i
    let shadow = null
    if (desktopGround && floor) {
      const foot = arenaGroundPoint(x, z)
      shadow = contact(floor, foot.x, foot.z, 1.9, .62)
      shadow.position.y = arenaGroundSize.top + .027
      shadow.rotation.x = -Math.PI / 2
      card.traverse(part => { part.castShadow = false })
    } else if ((options.preview || fiveCard) && floor && !options.compact) {
      // Keep the soft print parallel to the upper plate, just above its local top face (.145).
      const foot = floor.worldToLocal(new T.Vector3(x, floor.position.y, z))
      shadow = contact(floor, foot.x, foot.z, 2.4 * scale, 1.05 * scale)
      shadow.rotation.x = -Math.PI / 2
      shadow.position.y = .15
      shadow.material.opacity = .29
      card.traverse(part => { part.castShadow = false })
    } else if (floor && !options.compact) shadow = contact(board, x, z, 2.1 * scale, 1.16 * scale)
    const cracks = lines(
      card,
      [
        [
          [0.7, 0.92, 0.068],
          [0.51, 0.71, 0.068],
          [0.53, 0.55, 0.068],
          [0.32, 0.36, 0.068],
          [0.38, 0.12, 0.068],
          [0.15, -0.02, 0.068],
        ],
        [
          [0.53, 0.55, 0.068],
          [0.3, 0.61, 0.068],
          [0.18, 0.53, 0.068],
        ],
        [
          [-0.68, -0.41, 0.068],
          [-0.46, -0.26, 0.068],
          [-0.49, -0.13, 0.068],
          [-0.31, -0.01, 0.068],
        ],
      ],
      0xff787b,
      0.40,
    )
    const ward = lines(card, [wardOutline, ...wardCorners].map(path => path.map(([x,y]) => [x,y,.10])), FOIL_SILVER, .78)
    ward.visible = false
    cracks.visible = false
    let tag = null
    const tagOffset = 1.085 * scale + plaqueClearance
    if (plates.has(f.key)) {
      tag = plaqueMesh(plates.get(f.key))
      board.add(tag)
      tag.position.set(x, y + (desktopGround ? 0 : previewCardLift(0, i, true)) - tagOffset, z + .16)
    }
    entries.set(f.key, {
      card,
      slot,
      shadow,
      cracks, ward, yaw, tag, tagOffset,
      home: card.position.clone(),
      scale,
      angle: roll,
      hp: f.hp || 1,
      totalHp: f.hp || 1,
    })
  }
  const player = slots.find((s) => s.f.side === 'player'),
    enemy = slots.find((s) => s.f.side === 'enemy')
  panel?.update(player, enemy)
  function floatPreview(time, reduced) {
    for (const [i, slot] of slots.entries()) {
      const { card, tag, tagOffset } = entries.get(slot.f.key)
      card.position.y = slot.y + (options.homePreview ? 0 : desktopGround ? reduced ? 0 : .025 * Math.sin(time * 1.55 + i * 2.3) : previewCardLift(time, i, reduced))
      if (tag) tag.position.y = card.position.y - tagOffset
    }
  }
  function updateGroundShadows() {
    const width = groundLayout.width * floor.scale.x, depth = groundLayout.depth
    for (const { card, shadow } of entries.values()) {
      if (!shadow || !shadow.visible) continue
      const scale = card.scale.y
      const foot = arenaGroundPoint(card.position.x, card.position.z)
      const bottom = card.position.y - scale * (1.085 * Math.abs(Math.cos(card.rotation.z))
        + .775 * Math.abs(Math.sin(card.rotation.z)))
      const height = Math.max(0, bottom - arenaGroundSurface(floor.position.y, card.position.z))
      const spread = 1 + Math.min(height, 2) * .17
      shadow.position.x = foot.x / floor.scale.x
      shadow.position.z = foot.z
      // Fade before the print could overhang a cut corner or the stage edge during a lunge.
      const edge = Math.max(0, Math.min(1, (width / 2 - .14 - Math.abs(foot.x)) / (scale * spread),
        (depth / 2 - .14 - Math.abs(foot.z)) / (.45 * scale * spread)))
      shadow.scale.set(scale * spread * edge / floor.scale.x, scale * spread * edge, 1)
      shadow.material.opacity = card.visible ? .48 * edge / (1 + height * .8) : 0
    }
  }
  let transition = null
  function beginGroundTransition(previous) {
    if (!desktopGround || !previous?.preview || options.preview) return
    const overlay = mesh(floor, new T.PlaneGeometry(groundLayout.width, groundLayout.depth),
      new T.MeshBasicMaterial({ map: printPlate(1536, 608, (c, w, h) => paintArenaGround(c, w, h, previous.slots, previous.layout)),
        transparent: true, depthWrite: false, toneMapped: false }), 0, arenaGroundSize.top + .024, 0)
    overlay.rotation.x = -Math.PI / 2
    overlay.renderOrder = 2
    transition = { previous, overlay, y: floor.position.y }
    updateGroundTransition(0, false)
  }
  function updateGroundTransition(time, reduced) {
    if (!transition) return
    const p = arenaGroundBlend(time, reduced), { previous, overlay, y } = transition
    floor.scale.x = lerp(previous.layout.width / groundLayout.width, 1, p)
    floor.position.y = lerp(previous.y, y, p)
    overlay.material.opacity = 1 - p
    for (const entry of entries.values()) {
      const start = previous.slots.find(s => s.f.id === entry.slot.f.id && entry.slot.f.side === 'player')
      if (start) {
        entry.card.position.set(lerp(start.x, entry.home.x, p), lerp(start.y, entry.home.y, p), lerp(start.z, entry.home.z, p))
        entry.card.scale.setScalar(lerp(start.scale, entry.scale, p))
        entry.card.rotation.y = lerp(start.yaw, entry.yaw, p)
        entry.card.rotation.z = lerp(start.roll, entry.angle, p)
      } else {
        entry.card.scale.setScalar(entry.scale * (.88 + .12 * p))
        entry.card.visible = p > 0
      }
    }
    if (p === 1) {
      overlay.removeFromParent()
      overlay.geometry.dispose(); overlay.material.map.dispose(); overlay.material.dispose()
      transition = null
    }
  }
  if (desktopGround) updateGroundShadows()
  return { root, board, floor, entries, slots, matchup: panel?.update, floatPreview: options.preview ? floatPreview : null,
    groundState: desktopGround ? { slots, layout: groundLayout, y: floor.position.y, preview: !!options.preview } : null,
    beginGroundTransition, updateGroundTransition,
    updateGroundShadows: desktopGround ? updateGroundShadows : null }
}
