import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { HoloCard3D } from './cards.js'
import { CLASSES, makeCanvas, random } from './print.js'
import { TAU, ellipse, brushedMetal, lines, mesh, metal, vec } from './materials.js'

const STEEL = 0xaebac5,
  LIME = 0xcaff00,
  CYAN = 0x00efff
const EDGE = { saber: 'caster', caster: 'shielder', shielder: 'ranger', ranger: 'saber' }
const mono = 'Consolas,"Courier New",monospace'
const bold = '"Arial Black","Microsoft YaHei",Arial,sans-serif'

export const DECK_CASE_FRAME = { width: 8.93, height: 5.56 }

export function arcSlot(i, total) {
  // An open horseshoe keeps the metal case in view even on a full nine-card page.
  const count = Math.min(9, Math.max(1, total)),
    top = Math.min(5, Math.ceil(count * 0.55))
  if (i < top) {
    const t = top === 1 ? 0 : (i / (top - 1) - 0.5) * 2
    return {
      x: t * Math.min(3.18, (top - 1) * 0.84),
      y: 1.28 - 0.52 * t * t,
      z: 0.12 + 0.23 * t * t,
      yaw: -t * 0.22,
      roll: -t * 0.105,
      scale: count < 4 ? 0.99 : 0.83,
    }
  }
  const remaining = count - top,
    j = i - top,
    side = j < Math.ceil(remaining / 2) ? -1 : 1
  const onSide = side < 0 ? Math.ceil(remaining / 2) : Math.floor(remaining / 2)
  const ordinal = side < 0 ? j : j - Math.ceil(remaining / 2)
  const distance = onSide === 1 ? 2.56 : 1.86 + ordinal * 1.42
  return {
    x: side * distance,
    y: -0.88 - (distance - 1.86) * 0.16,
    z: 0.45 + 0.13 * (distance - 1.86),
    yaw: -side * 0.2,
    roll: -side * 0.08,
    scale: 0.88,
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
function floorPrint() {
  return printPlate(1536, 768, (c, w, h) => {
    const rng = random(759)
    c.fillStyle = '#16191e'
    c.fillRect(0, 0, w, h)
    for (let i = 0; i < 38000; i++) {
      c.fillStyle = rng() < 0.5 ? '#00000021' : '#c2d6e409'
      c.fillRect(rng() * w, rng() * h, rng() * 2.5 + 0.6, 1)
    }
    for (let x = 0; x < w; x += 48) {
      c.fillStyle = x % 192 ? '#82919a1d' : '#9faeb831'
      c.fillRect(x, 0, 1.5, h)
    }
    for (let y = 0; y < h; y += 48) {
      c.fillStyle = y % 192 ? '#82919a1d' : '#9faeb831'
      c.fillRect(0, y, w, 1.5)
    }
    c.strokeStyle = '#67737d'
    c.lineWidth = 2
    for (let i = 0; i < 4; i++)
      for (const side of [-1, 1]) {
        const x = w / 2 + side * (250 + i * 34)
        c.beginPath()
        c.moveTo(x, 0)
        c.lineTo(x, h * 0.3)
        c.lineTo(x + side * 87, h * 0.46)
        c.lineTo(x + side * 87, h * 0.83)
        c.stroke()
      }
    for (let i = 0; i < 14; i++) {
      const x = 130 + i * 93
      for (const y of [108, 617]) {
        c.fillStyle = i % 3 ? '#7c8991' : '#d7fb25'
        c.save()
        c.translate(x, y)
        c.transform(1, 0, -0.45, 1, 0, 0)
        c.fillRect(0, 0, 18, 5)
        c.restore()
      }
    }
    const horizon = c.createLinearGradient(0, 0, 0, 112)
    horizon.addColorStop(0, 'rgba(0,0,0,0)')
    horizon.addColorStop(1, 'black')
    c.globalCompositeOperation = 'destination-in'
    c.fillStyle = horizon
    c.fillRect(0, 0, w, h)
  })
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
function ground(parent, reflect) {
  const floor = new T.Group()
  floor.position.set(0, -1.86, 0)
  floor.rotation.x = -1.42
  parent.add(floor)
  const skin = new T.MeshPhysicalMaterial({
    map: floorPrint(),
    color: 0xa7afb7,
    metalness: 0.06,
    roughness: 0.79,
    specularIntensity: 0.18,
    envMapIntensity: 0.18,
    transparent: true,
  })
  const ground = mesh(floor, new T.PlaneGeometry(27, 11.5), skin)
  ground.receiveShadow = true
  if (reflect) {
    const mirror = new Reflector(new T.PlaneGeometry(9.4, 2.85), {
      color: 0x32363a,
      textureWidth: 448,
      textureHeight: 208,
      clipBias: 0.006,
      multisample: 0,
      shader: {
        name: 'BrushedFloorReflection',
        uniforms: Reflector.ReflectorShader.uniforms,
        vertexShader: [
          'uniform mat4 textureMatrix; varying vec4 projectionUV;varying vec2 tile;',
          'void main(){tile=uv;projectionUV=textureMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        ].join('\n'),
        fragmentShader: [
          'uniform sampler2D tDiffuse;varying vec4 projectionUV;varying vec2 tile;',
          'void main(){vec2 uv=projectionUV.xy/projectionUV.w;',
          'vec3 reflected=texture2D(tDiffuse,uv).rgb*.36;',
          'reflected+=(texture2D(tDiffuse,uv+vec2(.0028,.005)).rgb+texture2D(tDiffuse,uv-vec2(.0028,.005)).rgb)*.20;',
          'reflected+=(texture2D(tDiffuse,uv+vec2(.005,-.007)).rgb+texture2D(tDiffuse,uv-vec2(.005,-.007)).rgb)*.12;',
          'float fade=smoothstep(.0,.17,min(tile.y,1.-tile.y))*smoothstep(.0,.10,min(tile.x,1.-tile.x));',
          'gl_FragColor=vec4(reflected*.65,.31*fade);',
          '#include <tonemapping_fragment>',
          '#include <colorspace_fragment>',
          '}',
        ].join('\n'),
      },
    })
    mirror.material.transparent = true
    mirror.material.depthWrite = false
    mirror.renderOrder = 1
    mirror.position.set(0, -1.05, 0.008)
    floor.add(mirror)
    // The reflector owns its own frame buffer independently of its sampling material.
    mirror.userData.disposeTarget = () => mirror.getRenderTarget().dispose()
  }
  const tracks = [],
    glints = []
  for (const s of [-1, 1]) {
    tracks.push([
      [s * 1.1, -5.4, 0.025],
      [s * 1.75, -2.2, 0.025],
      [s * 3.2, -1.1, 0.025],
      [s * 4.5, 3.6, 0.025],
      [s * 8.2, 4.4, 0.025],
    ])
    tracks.push([
      [s * 3.65, -5.4, 0.025],
      [s * 3.65, -3.8, 0.025],
      [s * 5.48, -2.55, 0.025],
      [s * 6.08, 3.85, 0.025],
    ])
    glints.push([
      [s * 5.1, 0, 0.031],
      [s * 4.94, -0.8, 0.031],
      [s * 4.03, -1.58, 0.031],
    ])
    for (let i = 0; i < 22; i++) {
      const x = s * (0.72 + i * 0.18)
      tracks.push([
        [x, -2.7, 0.024],
        [x + s * 0.06, -2.55, 0.024],
      ])
    }
  }
  lines(floor, tracks, 0x80939d, 0.66)
  lines(floor, glints, CYAN, 0.95)
  lines(floor, [ellipse(0, 0, 2.92, 2.52, 0.026), ellipse(0, 0, 3.03, 2.63, 0.026)], 0xaeb4a5, 0.58)
  const beacons = []
  for (let i = 0; i < 6; i++)
    beacons.push(ellipse(0, 0, 3.02, 2.61, 0.03, ((i + 0.1) * TAU) / 6, ((i + 0.44) * TAU) / 6, 20))
  lines(floor, beacons, LIME, 0.93)
  return floor
}
function badgeFace() {
  return printPlate(840, 288, (c, w, h) => {
    c.fillStyle = '#15171b'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#ced3d8'
    c.fillRect(0, 0, w, 13)
    c.fillRect(0, h - 7, w, 7)
    c.fillStyle = '#caff00'
    c.beginPath()
    c.moveTo(44, 55)
    c.lineTo(172, 55)
    c.lineTo(121, 166)
    c.lineTo(0, 166)
    c.fill()
    c.fillStyle = '#121519'
    c.font = 'italic 900 104px ' + bold
    c.fillText('9', 39, 149)
    c.fillStyle = '#f1f4f6'
    c.font = 'italic 900 74px ' + bold
    c.fillText('DECK CASE', 179, 133, 620)
    c.font = '700 24px ' + mono
    c.fillStyle = '#b4bec6'
    c.fillText('ARCHIVE   /   HCA - 09', 184, 189)
    const rand = random(567)
    let x = 46
    while (x < 150) {
      const b = 2 + Math.floor(rand() * 5)
      c.fillStyle = '#d6dfe3'
      c.fillRect(x, 187, b, 45)
      x += b + 3
    }
    c.fillStyle = '#caff00'
    for (let i = 0; i < 5; i++) {
      c.save()
      c.translate(575 + i * 39, 213)
      c.transform(1, 0, -0.45, 1, 0, 0)
      c.fillRect(0, 0, 23, 20)
      c.restore()
    }
  })
}
function caseHardware(parent) {
  const gun = metal(0x252a31, 0.35),
    bright = metal(STEEL, 0.3),
    rubber = new T.MeshStandardMaterial({ color: 0x101215, roughness: 0.87, metalness: 0.02 })
  const brush = brushedMetal()
  bright.bumpMap = brush
  bright.bumpScale = 0.013
  const blackPlate = new T.MeshStandardMaterial({
    color: 0x151a20,
    roughness: 0.49,
    metalness: 0.32,
    bumpMap: brush,
    bumpScale: 0.013,
  })
  const green = glow(LIME),
    cyan = glow(CYAN),
    root = new T.Group()
  root.position.set(0, -1.21, -0.14)
  root.rotation.set(0.225, -0.31, 0.026)
  root.scale.setScalar(0.98)
  parent.add(root)
  // Four apart walls show the actual hollow cassette. The lid is mounted on a hinge barrel behind the liners.
  box(root, 3.14, 0.18, 1.63, 0.095, gun, 0, -0.44, 0)
  for (const side of [-1, 1]) {
    box(root, 0.15, 0.83, 1.6, 0.057, bright, side * 1.49, -0.01, 0)
    box(root, 0.08, 0.67, 1.46, 0.034, blackPlate, side * 1.58, -0.03, 0)
    box(root, 0.12, 0.088, 1.47, 0.025, rubber, side * 1.5, 0.405, 0)
    for (const z of [-0.54, 0.54]) {
      box(root, 0.31, 0.135, 0.37, 0.053, rubber, side * 1.22, -0.56, z)
      box(root, 0.225, 0.38, 0.1, 0.04, bright, side * 1.36, -0.25, z > 0 ? 0.86 : -0.81)
    }
  }
  box(root, 2.97, 0.82, 0.12, 0.047, blackPlate, 0, -0.005, 0.75)
  box(root, 2.97, 0.78, 0.13, 0.043, bright, 0, -0.02, -0.72)
  box(root, 2.9, 0.16, 1.34, 0.04, rubber, 0, -0.24, 0)
  for (let i = 0; i < 14; i++) {
    const tile = box(root, 2.53, 0.44, 0.034, 0.013, i % 5 === 0 ? bright : gun, 0, 0.04, -0.52 + i * 0.078)
    tile.rotation.x = -0.1
  }
  const lid = new T.Group()
  lid.position.set(0, 0.43, -0.72)
  lid.rotation.x = -0.37
  root.add(lid)
  box(lid, 3.13, 1.38, 0.22, 0.1, bright, 0, 0.68, 0)
  box(lid, 2.96, 1.23, 0.12, 0.071, blackPlate, 0, 0.68, 0.13)
  box(lid, 2.68, 1.0, 0.045, 0.043, rubber, 0, 0.67, 0.2)
  const map = badgeFace()
  mesh(
    lid,
    new T.PlaneGeometry(2.32, 0.79),
    new T.MeshBasicMaterial({ map, toneMapped: false }),
    0,
    0.68,
    0.229,
  )
  const recess = new T.CylinderGeometry(0.047, 0.047, 0.025, 12),
    hex = new T.CylinderGeometry(0.018, 0.018, 0.012, 6)
  for (const s of [-1, 1])
    for (const y of [0.19, 1.16]) {
      const bolt = mesh(lid, recess, bright, s * 1.35, y, 0.211)
      bolt.rotation.x = Math.PI / 2
      const inset = mesh(lid, hex, rubber, s * 1.35, y, 0.227)
      inset.rotation.x = Math.PI / 2
    }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const barrel = mesh(
        root,
        new T.CylinderGeometry(0.124, 0.124, 0.23, 24),
        i === 1 ? gun : bright,
        s * 0.95 + (i - 1) * 0.252,
        0.41,
        -0.7,
      )
      barrel.rotation.z = Math.PI / 2
    }
    box(root, 0.3, 0.4, 0.13, 0.032, bright, s * 1.02, 0.12, 0.85)
    box(root, 0.2, 0.24, 0.022, 0.018, rubber, s * 1.02, 0.11, 0.926)
    box(root, 0.2, 0.055, 0.03, 0.012, green, s * 1.02, 0.16, 0.944)
    for (let i = 0; i < 3; i++) box(root, 0.082, 0.04, 0.018, 0.006, gun, s * (0.77 - i * 0.12), -0.19, 0.824)
  }
  const handle = new T.CatmullRomCurve3([
    vec(-0.48, 0.1, 0.84),
    vec(-0.48, -0.04, 1.01),
    vec(-0.31, -0.1, 1.07),
    vec(0.31, -0.1, 1.07),
    vec(0.48, -0.04, 1.01),
    vec(0.48, 0.1, 0.84),
  ])
  mesh(root, new T.TubeGeometry(handle, 28, 0.045, 10, false), bright)
  box(root, 0.69, 0.145, 0.11, 0.048, rubber, 0, -0.101, 1.07)
  for (let i = 0; i < 3; i++) {
    const indicator = box(root, 0.128, 0.061, 0.017, 0.005, green, -0.18 + i * 0.165, -0.268, 0.819)
    indicator.rotation.z = -0.21
  }
  box(root, 1.52, 0.027, 0.024, 0.007, cyan, 0, 0.346, 0.826)
  return root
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
    root.add(card)
    return card
  })
}
export function DeckCase3D(prints, cards, reflect, cameraDistance) {
  const root = new T.Group()
  ground(root, reflect)
  contact(root, 0.05, -0.1, 4.85, 2.82)
  const cassette = caseHardware(root)
  // Move and scale the entire fan toward the camera along its sightlines. This preserves
  // its projected spacing and keeps both pages in front of the case throughout the slide.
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
export function ArenaMat3D(prints, fighters, options = {}, reflect = false) {
  const root = new T.Group(),
    board = new T.Group()
  root.add(board)
  ground(root, reflect)
  const slots = arenaSlots(fighters, options),
    entries = new Map()
  const panel = displayTexture()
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
  const printWidth = slots.length > 2 ? prints.tableWidth : Math.min(1536, prints.detailWidth)
  for (const [i, slot] of slots.entries()) {
    const { f, x, y, z, roll, scale, yaw } = slot
    const card = HoloCard3D(prints, f, { printWidth, backFacing: !!f.mystery, fullBack: false })
    board.add(card)
    card.position.set(x, y, z)
    card.rotation.set(-0.018, yaw + (f.mystery ? Math.PI : 0), roll)
    card.scale.setScalar(scale)
    card.userData.index = f.mystery ? -1 : i
    const shadow = contact(board, x, z, 2.1 * scale, 1.16 * scale)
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
  panel.update(player, enemy)
  return { root, board, entries, matchup: panel.update }
}
