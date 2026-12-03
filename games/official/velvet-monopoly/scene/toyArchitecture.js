import * as T from 'three'
import { bands, seats } from './atelier.js'
import { buildDistrict, crownSculpt } from './districtArchitecture.js'
import { movingPart } from './miniatureMotion.js'
import { streetStalls } from './streetStalls.js'

function hotelBanner(a, p, i) {
  const front = 0.42
  a.cylinder(p, 0.022, 0.028, 0.9, a.cream, 0.32, 0.68, front, 10)
  const pole = 0.32
  a.cylinder(p, 0.019, 0.023, 0.54, a.gold, pole, 1.39, front, 10)
  a.orb(p, 0.048, a.cream, pole, 1.67, front)
  const flag = new T.Group()
  flag.position.set(0.54, 1.48, front + 0.014)
  flag.rotation.x = -0.75
  flag.scale.setScalar(1.18)
  p.add(flag)
  a.prism(
    flag,
    [
      [-0.22, -0.16],
      [0.28, -0.16],
      [0.22, -0.03],
      [0.3, 0.14],
      [-0.22, 0.16],
    ],
    0.035,
    a.glaze(seats[i]),
    0,
    0,
    0,
    0.012,
  )
  const disc = a.cylinder(flag, 0.185, 0.185, 0.028, a.porcelain, -0.009, 0, 0.026, 32)
  disc.rotation.x = Math.PI / 2
  a.ring(flag, 0.165, 0.017, a.glaze(seats[i]), -0.009, 0, 0.045, false)
  p.userData.flagAnchor = { x: 0.53, y: 1.52, z: front + 0.062, width: 0.36, height: 0.36 }
}

function ownerSign(a, p, owner, level) {
  const x = level === 1 ? 0.45 : 0.54,
    z = 0.31,
    y = 0.41
  const paint = a.glaze(seats[owner])
  a.cylinder(p, 0.11, 0.14, 0.065, a.warmStone, x, 0.038, z, 14)
  a.cylinder(p, 0.044, 0.058, 0.33, paint, x, 0.215, z, 14)
  const badge = new T.Group()
  badge.position.set(x, y, z)
  badge.rotation.x = -0.87
  p.add(badge)
  const disc = a.cylinder(badge, 0.215, 0.205, 0.07, paint, 0, 0, 0, 40)
  disc.rotation.x = Math.PI / 2
  a.ring(badge, 0.188, 0.018, a.porcelain, 0, 0, 0.038, false)
  a.ring(badge, 0.208, 0.008, paint, 0, 0, 0.041, false)
  p.userData.flagAnchor = { x, y: y + 0.036, z: z + 0.03, width: 0.335, height: 0.335 }
}

export function building(a, p, level, band, owner, tile = 0) {
  p.userData.steamOrigin = null
  p.userData.crownAnchor = null
  buildDistrict(a, p, Math.max(0, bands.indexOf(band)), level, tile)
  if (level === 3) hotelBanner(a, p, owner)
  if (level < 3) ownerSign(a, p, owner, level)
  const gardenSide = tile % 2 ? 1 : -1
  a.cylinder(p, 0.065, 0.05, 0.09, a.clay, 0.49 * gardenSide, 0.05, -0.11, 10)
  a.orb(p, 0.062, a.glaze(band), 0.49 * gardenSide, 0.142, -0.11)
}

export function crownProp(a, parent, anchor) {
  return crownSculpt(a, parent, anchor.x, anchor.y, anchor.z, anchor.scale, a.gold, a.glaze('#f24472'))
}

export function seal(a, p, i, band) {
  const sign = new T.Group()
  sign.position.set(-0.08, 0, -0.03)
  sign.rotation.z = i % 2 ? -0.08 : 0.075
  sign.rotation.y = i % 3 ? 0.11 : -0.11
  p.add(sign)
  a.box(sign, 0.074, 0.68, 0.074, a.wood, -0.2, 0.33, 0, 0.02, 3)
  a.box(sign, 0.62, 0.076, 0.09, a.wood, 0.016, 0.64, 0, 0.02, 3)
  const board = movingPart(sign, 0.07, 0.592, 0.021, (part, t) => {
    part.rotation.x = Math.sin(t * 1.09 + i * 0.77) * (0.05 + 0.055 * Math.cos(t * 0.31 + i))
  })
  a.box(board, 0.53, 0.29, 0.076, a.warmStone, 0, -0.147, 0, 0.03, 3)
  a.box(board, 0.49, 0.258, 0.024, a.porcelain, 0, -0.147, 0.045, 0.014, 3)
  const label = a.plaque(board, 'FOR SALE', 0.45, 0.21, '#463c45', '#fff4d6', { border: '#de856d' })
  label.position.set(0, -0.147, 0.061)
  for (const x of [-0.125, 0.259]) a.cylinder(sign, 0.012, 0.012, 0.09, a.dark, x, 0.59, 0.014, 8)
  const post = 0.4
  a.cylinder(p, 0.038, 0.046, 0.25, a.wood, post, 0.125, 0.11, 10)
  a.box(p, 0.195, 0.14, 0.15, a.glaze(band), post, 0.28, 0.11, 0.048, 4)
  a.box(p, 0.145, 0.012, 0.012, a.ink, post, 0.29, 0.188)
  a.rod(p, [post + 0.096, 0.29, 0.11], [post + 0.096, 0.39, 0.11], 0.009, a.cream)
  a.box(p, 0.075, 0.04, 0.014, a.glaze('#f56c5f'), post + 0.128, 0.388, 0.11, 0.005, 3)
}

function star(a, p, x, y, z, r, mat, depth = 0.046) {
  const pts = Array.from({ length: 10 }, (_, j) => {
    const v = j % 2 ? r * 0.46 : r,
      t = Math.PI / 2 + (j * Math.PI) / 5
    return [Math.cos(t) * v, Math.sin(t) * v]
  })
  return a.prism(p, pts, depth, mat, x, y, z, 0.008, 3)
}

function climbingRoses(a, p, side) {
  const stem = a.mat('#589675'),
    petals = [a.glaze('#eb7891'), a.glaze('#f5a7b6')]
  const curve = new T.CatmullRomCurve3(
    [
      [side * 0.54, 0.15, 0.146],
      [side * 0.48, 0.31, 0.17],
      [side * 0.565, 0.48, 0.159],
      [side * 0.43, 0.6, 0.116],
    ].map((v) => new T.Vector3(...v)),
  )
  a.object(
    p,
    a.geom('gate:rose-stem' + side, () => new T.TubeGeometry(curve, 12, 0.014, 6, false)),
    stem,
  )
  for (const [j, t] of [0.26, 0.6, 0.8, 0.97].entries()) {
    const at = curve.getPoint(t)
    for (let k = 0; k < 5; k++) {
      const angle = (k * Math.PI * 2) / 5
      const petal = a.orb(
        p,
        0.021,
        petals[j % 2],
        at.x + Math.cos(angle) * 0.023,
        at.y + Math.sin(angle) * 0.023,
        at.z + 0.016,
      )
      petal.scale.z = 0.63
    }
    a.orb(p, 0.015, a.gold, at.x, at.y, at.z + 0.031)
  }
}

function rainbow(a, p) {
  for (const s of [-1, 1]) {
    a.bevelBlock(p, 0.34, 0.44, 0.13, 0.09, 0.03, a.warmStone, s * 0.49, 0.065, 0)
    a.box(p, 0.24, 0.46, 0.29, a.porcelain, s * 0.49, 0.33, 0, 0.045, 4)
    a.box(p, 0.28, 0.095, 0.33, a.glaze(s === 1 ? bands[1] : bands[0]), s * 0.49, 0.565, 0, 0.03, 4)
    a.orb(p, 0.065, a.gold, s * 0.49, 0.65, 0.017)
    climbingRoses(a, p, s)
  }
  const colors = ['#f18885', '#ffbd68', '#f8df74', '#73c995', '#6abbe0', '#ac92d4']
  for (let i = 0; i < 6; i++) {
    const r = 0.54 - i * 0.031
    a.object(
      p,
      a.geom('rainbow' + r, () => new T.TorusGeometry(r, 0.023, 10, 40, Math.PI)),
      a.glaze(colors[i]),
      0,
      0.521,
      0.025,
    )
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const q = a.orb(p, 0.088, a.ivory, s * (0.36 + 0.088 * j), 0.535 + Math.sin(j * 1.62) * 0.051, 0.08)
      q.scale.z = 0.67
    }
  }
  star(a, p, 0, 1.127, 0, 0.088, a.gold)
  for (const s of [-1, 1]) {
    a.rod(p, [s * 0.63, 0.105, -0.14], [s * 0.63, 0.721, -0.14], 0.014, a.gold)
    const tether = movingPart(p, s * 0.63, 0.713, -0.14, (part, t) => {
      part.rotation.y = s * (0.2 + 0.31 * Math.sin(t * 1.07 + s) + 0.08 * Math.sin(t * 2.19))
    })
    a.prism(
      tether,
      [
        [0, 0],
        [s * 0.19, -0.061],
        [0, -0.114],
      ],
      0.018,
      a.glaze(colors[s > 0 ? 0 : 4]),
      0,
      0,
      0,
      0.004,
    )
  }
}

function glassHouse(a, p) {
  a.bevelBlock(p, 0.98, 0.66, 0.08, 0.14, 0.026, a.warmStone, 0, 0.04, 0)
  a.bevelBlock(p, 0.85, 0.54, 0.075, 0.12, 0.022, a.turquoise, 0, 0.098, 0)
  // Rounded translucent glass conservatory walls & ribs
  a.box(p, 0.78, 0.43, 0.026, a.glass, 0, 0.33, -0.205, 0.012, 3)
  for (const s of [-1, 1]) {
    a.box(p, 0.03, 0.43, 0.42, a.glass, s * 0.382, 0.33, 0, 0.012, 3)
    for (const z of [-0.214, 0.214]) a.cylinder(p, 0.02, 0.022, 0.51, a.turquoise, s * 0.38, 0.355, z, 10)
  }
  a.box(p, 0.76, 0.022, 0.022, a.cream, 0, 0.386, -0.18)
  a.box(p, 0.52, 0.052, 0.132, a.wood, 0, 0.211, -0.087, 0.02, 3)
  for (const x of [-0.2, 0.2]) a.box(p, 0.038, 0.11, 0.079, a.cream, x, 0.138, -0.086, 0.01, 3)
  // Curved arched conservatory skylight roof
  const glazing = a.geom(
    'gate:glass-vault',
    () => new T.CylinderGeometry(0.3, 0.3, 0.86, 26, 1, true, 0, Math.PI),
  )
  const domeRoof = a.object(p, glazing, a.glass, 0, 0.58, 0)
  domeRoof.rotation.z = Math.PI / 2
  domeRoof.scale.set(0.55, 1, 0.98)
  const vault = a.geom('gate:vault-rib', () => new T.TorusGeometry(0.294, 0.014, 7, 26, Math.PI))
  for (const x of [-0.432, -0.216, 0, 0.216, 0.432]) {
    const hoop = a.object(p, vault, a.turquoise, x, 0.58, 0)
    hoop.rotation.y = Math.PI / 2
    hoop.scale.y = 0.57
  }
  a.box(p, 0.89, 0.035, 0.034, a.gold, 0, 0.742, 0, 0.012, 2)
  a.box(p, 0.93, 0.044, 0.062, a.cream, 0, 0.58, 0.26, 0.015, 3)
  // Golden padlock emblem on front
  a.ring(p, 0.051, 0.013, a.gold, 0.31, 0.394, 0.228, false)
  a.box(p, 0.113, 0.081, 0.032, a.gold, 0.31, 0.344, 0.236, 0.02, 4)
  // A clock visible through the glass, with a brass bob suspended beneath the dial.
  a.cylinder(p, 0.081, 0.081, 0.028, a.ivory, -0.206, 0.485, 0.208, 18).rotation.x = Math.PI / 2
  a.ring(p, 0.079, 0.009, a.gold, -0.206, 0.485, 0.222, false)
  a.rod(p, [-0.206, 0.52, 0.229], [-0.206, 0.485, 0.229], 0.006, a.ink)
  a.rod(p, [-0.206, 0.485, 0.229], [-0.174, 0.494, 0.229], 0.005, a.ink)
  const pendulum = movingPart(p, -0.206, 0.41, 0.212, (bob, t) => { bob.rotation.z = Math.sin(t * 2.2) * 0.26 })
  a.rod(pendulum, [0, -0.002, 0], [0, -0.09, 0], 0.006, a.gold)
  a.orb(pendulum, 0.027, a.gold, 0, -0.1, 0).scale.z = 0.53
}

function ticketBooth(a, p) {
  a.bevelBlock(p, 1.06, 0.58, 0.07, 0.14, 0.024, a.warmStone, 0, 0.035, 0)
  // Rounded ticket checkpoint kiosk
  a.cylinder(p, 0.26, 0.28, 0.44, a.porcelain, -0.18, 0.26, 0, 24)
  a.cylinder(p, 0.24, 0.25, 0.22, a.turquoise, -0.18, 0.56, 0, 24)
  for (const phi of [-0.45, 0, 0.45]) {
    a.box(
      p,
      0.1,
      0.14,
      0.036,
      a.seaGlass,
      -0.18 + Math.sin(phi) * 0.24,
      0.56,
      Math.cos(phi) * 0.24,
      0.014,
      3,
    ).rotation.y = phi
  }
  a.cylinder(p, 0.31, 0.31, 0.065, a.glaze('#ef816c'), -0.18, 0.71, 0, 24)
  // Curved cupola dome + glowing ruby red checkpoint beacon on top
  a.cylinder(p, 0.06, 0.28, 0.16, a.surface('roof', '#ed8b76'), -0.18, 0.81, 0, 24)
  a.cylinder(p, 0.075, 0.085, 0.048, a.ink, -0.18, 0.91, 0, 16)
  a.orb(p, 0.075, a.neon('#ff4764', 0.9), -0.18, 0.975, 0)
  const plaque = a.plaque(p, 'TICKET', 0.314, 0.103, '#275e65', '#fff1cc')
  plaque.position.set(-0.18, 0.315, 0.28)
  a.box(p, 0.09, 0.22, 0.09, a.turquoise, 0.3, 0.14, 0.12, 0.025, 4)
  a.cylinder(p, 0.033, 0.035, 0.045, a.gold, 0.29, 0.24, 0.148, 12).rotation.x = Math.PI / 2
  const gate = movingPart(p, 0.29, 0.24, 0.12, (barrier, t) => {
    barrier.rotation.z = 0.13 + T.MathUtils.smoothstep(Math.sin(t * 0.61 + 0.5), -0.42, 0.61) * 0.76
  })
  for (let j = 0; j < 5; j++)
    a.box(gate, 0.068, 0.04, 0.042, j % 2 ? a.ivory : a.glaze('#e96c62'), 0.028 + j * 0.067, 0, 0, 0.012, 3)
}

export function wheelStand(a, p) {
  a.bevelBlock(p, 0.92, 0.56, 0.085, 0.14, 0.028, a.warmStone, 0, 0.042, 0)
  for (const s of [-1, 1]) {
    a.rod(p, [s * 0.3, 0.089, -0.116], [0, 0.88, -0.122], 0.044, a.turquoise)
    a.rod(p, [s * 0.26, 0.089, 0.164], [0, 0.88, 0.158], 0.028, a.gold)
  }
  a.cylinder(p, 0.052, 0.052, 0.355, a.ink, 0, 0.88, 0.0).rotation.x = Math.PI / 2
  a.rod(p, [0, 0.88, -0.14], [0, 1.552, -0.14], 0.025, a.cream)
  a.prism(
    p,
    [
      [-0.073, 0],
      [0.073, 0],
      [0, -0.12],
    ],
    0.086,
    a.ink,
    0,
    1.54,
    0.087,
    0.01,
  )
}

function wheel(a, p) {
  const back = a.cylinder(p, 0.595, 0.595, 0.09, a.porcelain, 0, 0, 0, 48)
  back.rotation.x = Math.PI / 2
  const wheelColors = ['#f47c91', '#ffbf63', '#7ac1cf', '#a891d8', '#76c994', '#f29b6e']
  for (let j = 0; j < 12; j++) {
    const start = (j * Math.PI) / 6,
      span = Math.PI / 6 - 0.012
    const slice = a.object(
      p,
      a.geom('wheel-sector' + j, () => new T.CircleGeometry(0.536, 8, start, span)),
      a.glaze(wheelColors[j % 6]),
      0,
      0,
      0.051,
    )
    slice.material.side = T.DoubleSide
    const angle = start + span / 2
    a.orb(
      p,
      0.026,
      j % 2 ? a.neon('#ffe48a', 0.8) : a.ivory,
      0.551 * Math.cos(angle),
      0.551 * Math.sin(angle),
      0.07,
    )
    if (j % 2 === 0)
      star(a, p, 0.365 * Math.cos(angle), 0.365 * Math.sin(angle), 0.063, 0.045, a.ivory, 0.018)
  }
  a.ring(p, 0.557, 0.02, a.gold, 0, 0, 0.065, false)
  a.cylinder(p, 0.119, 0.119, 0.034, a.gold, 0, 0, 0.086, 24).rotation.x = Math.PI / 2
  star(a, p, 0, 0, 0.119, 0.087, a.ivory)
}

export function landmark(a, p, i) {
  if (i === 0) {
    rainbow(a, p)
    return
  }
  if (i === 7) {
    glassHouse(a, p)
    return
  }
  if (i === 14) {
    wheel(a, p)
    return
  }
  if (i === 23) {
    ticketBooth(a, p)
    return
  }
  if (i === 21) {
    // Warp Elevator (21): Golden Archway Portal + Glowing Turquoise Mirror + Brass Up/Down Pointers
    a.bevelBlock(p, 0.96, 0.6, 0.08, 0.14, 0.024, a.warmStone, 0, 0.04, 0)
    a.box(p, 0.72, 0.72, 0.24, a.porcelain, 0, 0.42, 0, 0.055, 4)
    a.box(p, 0.5, 0.56, 0.12, a.glaze('#4ec7cd'), 0, 0.39, 0.08, 0.035, 3)
    a.box(p, 0.38, 0.44, 0.05, a.neon('#84f7ff', 0.65), 0, 0.39, 0.13, 0.02, 3)
    for (const x of [-0.195, 0.195]) a.cylinder(p, 0.01, 0.013, 0.424, a.gold, x, 0.389, 0.163, 10)
    a.box(p, 0.29, 0.09, 0.024, a.ink, 0, 0.704, 0.132, 0.018, 2)
    for (const x of [-0.082, 0, 0.082]) a.orb(p, 0.014, a.warmGlass, x, 0.706, 0.147)
    const lift = movingPart(p, 0, 0.324, 0.167, (car, t) => {
      car.position.y = 0.337 + (T.MathUtils.smoothstep(Math.sin(t * 0.73), -0.68, 0.68) - 0.5) * 0.211
    })
    a.box(lift, 0.257, 0.107, 0.023, a.ivory, 0, 0, 0, 0.024, 2)
    for (const x of [-0.054, 0.054]) a.box(lift, 0.086, 0.072, 0.013, a.turquoise, x, 0.006, 0.016, 0.015, 2)
    a.box(lift, 0.318, 0.018, 0.048, a.gold, 0, -0.059, 0.007, 0.005, 2)
    a.box(p, 0.82, 0.11, 0.3, a.gold, 0, 0.82, 0, 0.03, 3)
    a.ring(p, 0.11, 0.02, a.gold, 0, 0.99, 0, false)
    a.gem(p, 0.065, a.neon('#7ef7ff', 0.85), 0, 0.99, 0)
    return
  }
  const buildStall = streetStalls.get(i)
  if (buildStall) {
    const stall = new T.Group()
    stall.scale.setScalar(1.23)
    p.add(stall)
    buildStall(a, stall)
  }
}

export function incense(a, p) {
  a.lathe(
    p,
    [
      [0, 0],
      [0.132, 0],
      [0.137, 0.033],
      [0.096, 0.068],
      [0.15, 0.101],
      [0.16, 0.163],
      [0.124, 0.217],
      [0.088, 0.218],
      [0.061, 0.248],
    ],
    a.glaze('#b59bd7'),
  )
  a.ring(p, 0.129, 0.013, a.cream, 0, 0.188, 0)
  a.orb(p, 0.036, a.gold, 0, 0.26, 0)
}
