import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { HoloCard3D } from './cards.js'
import { CLASSES, makeCanvas } from './print.js'
import { brushedMetal, lines, mesh, metal, roundedShape } from './materials.js'

const LIME = 0xccff00,
  CYAN = 0x00efff
const EDGE = { saber: 'caster', caster: 'shielder', shielder: 'ranger', ranger: 'saber' }
const mono = 'Consolas,"Courier New",monospace'
const bold = '"Arial Black","Microsoft YaHei",Arial,sans-serif'

export function deckCaseFrame(count) {
  return { width: Math.max(6.32, Math.min(count, 5) * 2.1 + 0.8), height: 5.26 }
}

export function arcSlot(i, total) {
  const t = i - (total - 1) / 2
  const distance = Math.abs(t)
  const hero = i === Math.floor(total / 2)
  return {
    x: t * (distance === 2 ? 2.0 : 2.05) + (hero ? 0.25 : t > 0 ? 0.09 : 0),
    y: 0.57 - distance * distance * 0.15 + t * 0.065,
    z: 0.98 - distance * 0.37,
    yaw: -t * 0.13 - 0.06,
    roll: -t * 0.068 + (hero ? -0.085 : 0.035),
    scale: hero ? 1.08 : distance > 1 ? 0.86 : 0.94,
  }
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
    if (!enemy.length) {
      const slots = options.mode === 'relay' ? 3 : 1
      for (let i = 0; i < slots; i++) sides.push(placeholder('enemy', i))
    }
  }
  const players = sides.filter((f) => f.side === 'player'),
    foes = sides.filter((f) => f.side !== 'player')
  return sides.map((f, i) => {
    const side = f.side === 'player' ? -1 : 1,
      sideList = side < 0 ? players : foes,
      ord = sideList.indexOf(f)
    if (!preview && sides.length > 6) {
      const lower = i < 4,
        col = i % 4
      return {
        f,
        x: (col - 1.5) * 1.91 * (lower ? 1 : -1),
        y: (lower ? -1 : 1) * (1.08 + Math.sin((Math.PI * col) / 3) * 0.14),
        z: 0.3,
        scale: 0.83,
        roll: (col - 1.5) * (lower ? 0.034 : -0.034),
        yaw: 0.025 * (col - 1.5),
      }
    }
    if (sideList.length === 1 || ord === 0) {
      return {
        f,
        x: side * (sideList.length === 1 ? 2.05 : 1.83),
        y: 0.14,
        z: 0.53,
        scale: sideList.length === 1 ? 1.4 : 1.2,
        roll: side * 0.055,
        yaw: -side * 0.19,
      }
    }
    return {
      f,
      x: side * (ord === 1 ? 3.03 : 3.58),
      y: ord === 1 ? 0.54 : -0.64,
      z: -0.54 - ord * 0.13,
      scale: 0.83,
      roll: side * (ord === 1 ? 0.09 : 0.16),
      yaw: -side * 0.29,
    }
  })
}
export function openingArenaLineup(fighters, mode) {
  if (mode !== 'relay') return fighters
  return ['player', 'enemy'].map(side => fighters.find(fighter => fighter.side === side)).filter(Boolean)
}
export function compactArenaFrame(total, portrait) {
  if (portrait) return { width: total > 2 ? 3.0 : 1.84, height: 4.67 }
  return { width: total > 2 ? 4.6 : 3.46, height: 2.43 }
}
export function compactArenaSlots(slots, pair, portrait) {
  const front = slots.filter(({ f }) => pair.includes(f.key)).sort((a, b) => a.x - b.x || a.y - b.y)
  let reserve = 0
  return slots.map((slot) => {
    const index = front.indexOf(slot)
    if (index >= 0) {
      const side = index === 0 ? -1 : 1
      return { ...slot, x: side * (portrait ? 0.095 : 0.84), y: portrait ? -side * 1.135 : 0,
        z: 0.17, scale: 1, yaw: -side * 0.05, roll: side * 0.026 }
    }
    const side = reserve % 2 === 0 ? -1 : 1
    const row = Math.floor(reserve++ / 2)
    return { ...slot, x: side * (portrait ? 1.16 : 1.96), y: (1 - row) * (portrait ? 0.93 : 0.77),
      z: -0.22, scale: portrait ? 0.35 : 0.3, yaw: 0, roll: 0 }
  })
}
export function matchup(from, to) {
  const attacker = from?.f,
    defender = to?.f
  if (!attacker?.classId || !defender?.classId || attacker.mystery || defender.mystery)
    return { top: 'VS', bottom: '对手待揭晓', active: false }
  // The upper card takes the right label when a royale column shares one X position.
  const fromRight = from.x > to.x || (from.x === to.x && from.y > to.y)
  const attackerName = CLASSES[attacker.classId],
    defenderName = CLASSES[defender.classId]
  const factor = attacker.classId === 'ex' ? 1.1 : EDGE[attacker.classId] === defender.classId ? 1.25 : 1
  return {
    top: fromRight ? defenderName + ' ← ' + attackerName : attackerName + ' → ' + defenderName,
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
    c.fillStyle = accent ? '#caff00' : '#e8edf0'
    c.beginPath()
    c.moveTo(17, 0)
    c.lineTo(sw, 0)
    c.lineTo(sw - 18, sh)
    c.lineTo(0, sh)
    c.fill()
    c.fillStyle = '#111317'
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
  return new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(1.55), toneMapped: false })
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
function podium(parent, width, y, depth = 2.3) {
  const root = new T.Group()
  root.position.y = y
  root.rotation.set(0.2, -0.12, 0)
  parent.add(root)
  const dark = new T.MeshStandardMaterial({ color: 0x101319, roughness: 0.66, metalness: 0.34 })
  const top = metal(0x242a32, 0.58)
  box(root, width, 0.22, depth, 0.055, dark, 0, -0.18, 0)
  box(root, width * 0.9, 0.22, depth * 0.88, 0.038, top, 0, 0.035, -0.04)
  return root
}
function caseImprint() {
  return printPlate(512, 768, (c, w, h) => {
    c.fillStyle = '#181d24'
    c.fillRect(0, 0, w, h)
    c.strokeStyle = '#363e49'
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
    c.fillStyle = '#e5ebee'
    c.font = 'italic 900 74px ' + bold
    c.fillText('PRISM', 0, 0)
    c.fillStyle = '#b8c3cc'
    c.font = '700 20px ' + mono
    c.fillText('COLLECTOR   /   ARCHIVE', 3, 35)
    c.restore()
    c.fillStyle = '#aebbc6'
    for (let x = 30; x < 190; x += 8) c.fillRect(x, 680, (x % 3) + 2, 28)
  })
}
function caseHardware(parent) {
  const root = new T.Group()
  root.position.set(-0.64, -0.07, -0.45)
  root.rotation.set(0.07, -0.43, (-Math.PI * 16) / 180)
  parent.add(root)
  const brush = brushedMetal()
  const satin = metal(0x7e8a97, 0.39)
  satin.bumpMap = brush
  satin.bumpScale = 0.018
  const polished = metal(0xaebbc4, 0.24)
  const graphite = metal(0x252c35, 0.44)
  const core = new T.MeshStandardMaterial({ color: 0x101319, roughness: 0.71, metalness: 0.22 })
  const indicators = glow(LIME)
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
    box(root, 0.086, 0.23, 0.022, 0.008, indicators, 0.28 + i * 0.146, -0.9, 0.555).rotation.z = -0.45
  return root
}
export function shelfSlot(i, selected) {
  return { x: (i - 1.5) * 2.04, y: (i - 1.5) * 0.21, z: i === selected ? 0.42 : -0.16 }
}
export function displayShelf(parent, series, selected) {
  for (const [i, edition] of series.entries()) {
    const slot = shelfSlot(i, -1)
    const base = podium(parent, 2.11, slot.y - 1.5, 1.65)
    base.position.x = slot.x
    base.rotation.y = -0.18
    const tag = printPlate(360, 64, (c, w, h) => {
      c.fillStyle = edition.id === selected ? '#ccff00' : '#edf1f5'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#101319'
      for (let n = 0; n < 11; n++) c.fillRect(12 + n * 7, 10, (n % 3) + 2, 44)
      c.font = '900 37px ' + bold
      c.fillText('0' + edition.id + '  /  ' + edition.price, 111, 46, 223)
    })
    mesh(
      base,
      new T.PlaneGeometry(1.04, 0.185),
      new T.MeshBasicMaterial({ map: tag, toneMapped: false }),
      0,
      -0.18,
      0.839,
    )
  }
}
function arenaFloor(root) {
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
  lines(table, rails, LIME)
  box(table, 7.7, 0.036, 0.018, 0.005, glow(0xdce7ee), 0, -0.075, 2.205)
  for (let i = 0; i < 5; i++) {
    const mark = box(table, 0.13, 0.063, 0.02, 0.005, glow(LIME), -0.48 + 0.23 * i, -0.17, 2.21)
    mark.rotation.z = -0.26
  }
  for (const side of [-1, 1])
    box(table, 1.18, 0.036, 0.025, 0.006, glow(side < 0 ? CYAN : LIME), side * 3.04, -0.14, 2.21)
}
export function cardOutline(card) {
  const border = roundedShape(1.565, 2.185, 0.068)
  border.holes.push(roundedShape(1.545, 2.165, 0.063))
  const outline = mesh(
    card,
    new T.ShapeGeometry(border),
    new T.MeshBasicMaterial({
      color: 0x434b58,
      side: T.DoubleSide,
      toneMapped: false,
    }),
  )
  outline.raycast = () => {}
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
function mountCollection(root, prints, cards) {
  return cards.map((data, i) => {
    const slot = arcSlot(i, cards.length),
      card = HoloCard3D(prints, data, { printWidth: prints.tableWidth, fullBack: false })
    card.userData.index = i
    card.userData.slot = slot
    card.userData.focus = 0
    card.rotation.set(-0.026, slot.yaw, slot.roll)
    card.scale.setScalar(slot.scale)
    card.position.set(slot.x, slot.y, slot.z)
    cardOutline(card)
    cardAirShadow(card)
    root.add(card)
    return card
  })
}
export function DeckCase3D(prints, cards, cameraDistance) {
  const root = new T.Group()
  const floorShadow = contact(root, 0, 0, 6.7, 2.2)
  floorShadow.position.set(0.08, -2.03, -0.3)
  floorShadow.rotation.x = -1.12
  floorShadow.material.opacity = 0.4
  const base = podium(root, 5.48, -1.72)
  const shadow = contact(base, -0.54, 0.01, 3.65, 1.5)
  shadow.position.y = 0.152
  const stamp = label(base, -1.44, -0.15, 1.16, 1.14, 0.15, 'PRISM  /  05')
  stamp.rotation.x = -0.04
  const cassette = caseHardware(root)
  // A separate foreground plane gives the cards clearance above the beveled case.
  const fan = new T.Group()
  fan.scale.setScalar(0.78)
  fan.position.z = cameraDistance * (1 - fan.scale.x)
  root.add(fan)
  return {
    root,
    cassette,
    cards: mountCollection(fan, prints, cards),
    refill(next) {
      const outgoing = new T.Group()
      fan.add(outgoing)
      for (const card of this.cards) outgoing.add(card)
      this.cards = mountCollection(fan, prints, next)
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
    ctx.fillStyle = '#0d1015'
    ctx.beginPath()
    ctx.moveTo(66, 39)
    ctx.lineTo(641, 39)
    ctx.lineTo(583, 254)
    ctx.lineTo(8, 254)
    ctx.fill()
    ctx.strokeStyle = '#697783'
    ctx.lineWidth = 5
    ctx.stroke()
    ctx.fillStyle = info.active ? '#caff00' : '#eff4f5'
    ctx.font = 'italic 900 ' + (info.top === 'VS' ? 177 : 95) + 'px ' + bold
    ctx.fillText(info.top, 326, 216, 560)
    ctx.fillStyle = info.active ? '#caff00' : '#b7c8ce'
    ctx.fillRect(80, 255, 485, 65)
    ctx.fillStyle = '#101316'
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
  if (!options.compact) arenaFloor(root)
  const slots = arenaSlots(fighters, options),
    entries = new Map()
  const panel = options.compact ? null : displayTexture()
  if (panel) {
    const plaque = mesh(
      root,
      new T.PlaneGeometry(1.67, 0.94),
      new T.MeshBasicMaterial({ map: panel.map, transparent: true, depthWrite: false, toneMapped: false }),
      0,
      0.15,
      0.14,
    )
    if (slots.length > 6) {
      plaque.scale.setScalar(0.67)
      plaque.position.set(0, 0.0, 0.12)
    }
  }
  const printWidth = slots.length > 2 ? prints.tableWidth : Math.min(1536, prints.detailWidth)
  for (const [i, slot] of slots.entries()) {
    const { f, x, y, z, roll, scale, yaw } = slot
    const card = HoloCard3D(prints, f, { printWidth, backFacing: !!f.mystery, fullBack: false })
    board.add(card)
    card.position.set(x, y, z)
    card.rotation.set(-0.018, yaw + (f.mystery ? Math.PI : 0), roll)
    card.scale.setScalar(scale)
    card.userData.index = f.mystery ? -1 : i
    const shadow = options.compact ? null : contact(board, x, z, 2.1 * scale, 1.16 * scale)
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
      0.95,
    )
    cracks.visible = false
    if (f.mystery && f.side === 'enemy' && slots.find((s) => s.f.side === 'enemy') === slot) {
      const tag = label(board, x, y - 1.38 * scale, z + 0.22, 1.66, 0.35, 'CHALLENGER', true)
      tag.rotation.z = roll
    }
    entries.set(f.key, {
      card,
      slot,
      shadow,
      cracks,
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
  return { root, board, entries, slots, matchup: panel?.update }
}
