import * as T from 'three'
import { bands, EDGE_STEP, lotPlace, lotTop, outward, parcels, parkTop, W, D, sideStreet } from './atelier.js'
import { estatePath } from './gardenIsland.js'
import { expandX, expandZ } from './islandShape.js'
import { movingPart } from './miniatureMotion.js'
import { courtyardGarden } from './courtyardGarden.js'

export const COURTYARD_FOUNTAIN = [-4.25, -2.25]

export function tree(a, p, x, y, z, size = 1, species = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(size)
  p.add(g)
  a.contact(g, 0, 0, 0, 0.62, 0.49, 0.72)
  a.cylinder(g, 0.044, 0.068, 0.36, a.wood, 0, 0.18, 0, 12)
  const leafPalette = ['#67c782', '#64ba8f', '#89cd6c', '#f5b4ba']
  const litPalette = ['#8be093', '#8adbb4', '#aee084', '#ffd6d9']
  const leaf = a.mat(leafPalette[species % 4], 0.01, 0.65)
  const lit = a.mat(litPalette[species % 4], 0.01, 0.62)

  // Marshmallow puffy clusters formed from fused spheres
  const crown = a.orb(g, 0.215, leaf, 0, 0.46, 0)
  crown.scale.set(1.06, 0.95, 1.02)
  a.orb(g, 0.155, lit, -0.125, 0.41, 0.05)
  a.orb(g, 0.145, leaf, 0.135, 0.4, -0.04)
  a.orb(g, 0.135, lit, 0.03, 0.57, 0.02)
  a.orb(g, 0.125, leaf, -0.04, 0.39, -0.11)
  if (species % 4 === 3) {
    for (const [bx, by, bz] of [
      [-0.1, 0.48, 0.15],
      [0.09, 0.55, 0.12],
      [0.01, 0.37, 0.16],
    ]) {
      a.orb(g, 0.026, a.ivory, bx, by, bz)
    }
  }
}

function flower(a, p, x, y, z, color, size = 1) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(size)
  p.add(g)
  a.cylinder(g, 0.009, 0.012, 0.068, a.moss, 0, 0.034, 0, 8)
  for (let j = 0; j < 5; j++) {
    const phi = (j * Math.PI * 2) / 5
    const petal = a.orb(g, 0.03, color, Math.cos(phi) * 0.032, 0.082, Math.sin(phi) * 0.032)
    petal.scale.y = 0.58
  }
  a.orb(g, 0.021, a.gold, 0, 0.092, 0)
}

function gardenLamp(a, p, x, y, z, scale = 1) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(scale)
  p.add(g)
  a.cylinder(g, 0.028, 0.038, 0.035, a.ink, 0, 0.018, 0, 12)
  a.cylinder(g, 0.014, 0.018, 0.17, a.ink, 0, 0.11, 0, 10)
  a.orb(g, 0.044, a.neon('#ffdf85', 0.85), 0, 0.215, 0)
  a.cylinder(g, 0.016, 0.048, 0.024, a.ink, 0, 0.258, 0, 12)
}

function fence(a, p, x, z, length, alongX = true, n = 5) {
  const g = new T.Group()
  g.position.set(x, 0, z)
  if (!alongX) g.rotation.y = Math.PI / 2
  p.add(g)
  for (const h of [0.075, 0.145]) a.box(g, length, 0.024, 0.026, a.cream, 0, h, 0, 0.01, 3)
  for (let j = 0; j < n; j++) {
    const at = (j / (n - 1) - 0.5) * length
    a.cylinder(g, 0.022, 0.024, 0.175, a.ivory, at, 0.088, 0, 12)
    a.orb(g, 0.026, a.ivory, at, 0.18, 0)
  }
}

function bench(a, p, x, y, z, rotation = 0, size = 1) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.rotation.y = rotation
  g.scale.setScalar(size)
  p.add(g)
  for (const dx of [-0.17, 0.17])
    for (const dz of [-0.052, 0.052]) a.box(g, 0.03, 0.095, 0.032, a.turquoise, dx, 0.048, dz, 0.008, 3)
  for (const dz of [-0.055, 0, 0.055]) a.box(g, 0.46, 0.026, 0.042, a.clay, 0, 0.11, dz, 0.008, 3)
  for (const dx of [-0.17, 0.17]) a.box(g, 0.024, 0.11, 0.026, a.turquoise, dx, 0.152, -0.058, 0.006, 3)
  a.box(g, 0.46, 0.058, 0.034, a.wood, 0, 0.2, -0.064, 0.01, 3)
}

function gardenBed(a, p, x, z, scale, seed, rot = 0) {
  const g = new T.Group()
  g.position.set(x, parkTop, z)
  g.rotation.y = rot
  g.scale.setScalar(scale)
  p.add(g)
  const edging = a.cylinder(g, 0.42, 0.45, 0.048, a.cream, 0, 0.024, 0, 28)
  edging.scale.z = 0.65
  const soil = a.cylinder(g, 0.375, 0.38, 0.034, a.moss, 0, 0.055, 0, 28)
  soil.scale.z = 0.63
  for (let j = 0; j < 6; j++) {
    const phi = (j * Math.PI) / 3 + seed
    flower(
      a,
      g,
      Math.cos(phi) * 0.24,
      0.064,
      Math.sin(phi) * 0.13,
      a.glaze(j % 2 ? '#ff8ba7' : '#ffe483'),
      1.06,
    )
  }
}

function fountain(a, p, x, z) {
  const g = new T.Group()
  g.position.set(x, parkTop, z)
  p.add(g)
  a.lathe(
    g,
    [
      [0, 0],
      [0.34, 0],
      [0.37, 0.043],
      [0.345, 0.127],
      [0.3, 0.14],
      [0.282, 0.124],
    ],
    a.cream,
  )
  a.cylinder(g, 0.293, 0.291, 0.022, a.seaGlass, 0, 0.116, 0, 32)
  a.lathe(
    g,
    [
      [0, 0],
      [0.1, 0],
      [0.103, 0.035],
      [0.061, 0.072],
      [0.05, 0.165],
      [0.115, 0.189],
      [0.163, 0.214],
      [0.174, 0.245],
      [0.153, 0.253],
    ],
    a.ivory,
    0,
    0.126,
    0,
  )
  a.cylinder(g, 0.146, 0.128, 0.018, a.seaGlass, 0, 0.363, 0, 24)
  const spout = a.orb(g, 0.058, a.seaGlass, 0, 0.443, 0)
  spout.scale.set(0.67, 1.42, 0.67)
  for (let j = 0; j < 4; j++) {
    const angle = (j * Math.PI) / 2 + 0.34
    const curve = new T.QuadraticBezierCurve3(
      new T.Vector3(0, 0.408, 0),
      new T.Vector3(Math.cos(angle) * 0.16, 0.52, Math.sin(angle) * 0.16),
      new T.Vector3(Math.cos(angle) * 0.23, 0.132, Math.sin(angle) * 0.23),
    )
    a.object(
      g,
      a.geom('fountain-stream' + j, () => new T.TubeGeometry(curve, 12, 0.012, 6, false)),
      a.seaGlass,
    )
  }
}

function mownLawn(a, p) {
  const width = W * 6 - 0.04,
    depth = D * 6 - 0.04
  const material = a.surface('grass', '#d9efcc', { roughness: 0.97 })
  const bed = a.box(p, width, 0.072, depth, material, 0, parkTop - 0.044, 0, 0.065, 3)
  // A world-space map keeps the grass blades the same size in the park and on the shore.
  const original = bed.geometry
  bed.geometry = a.geom('island:park-bed', () => {
    const geo = original.clone(),
      positions = geo.attributes.position,
      uv = geo.attributes.uv
    for (let i = 0; i < positions.count; i++) uv.setXY(i, positions.getX(i) / 3.6, -positions.getZ(i) / 3.6)
    return geo
  })
}

function courtyardMosaicPaths(a, g) {
  const pathMats = [a.warmStone, a.cream, a.mat('#e7cfb1'), a.mat('#dce6c4')]
  // Short side approaches stop at the jetty and pavilion apron.
  const dirs = [
    [1, 0, 2],
    [-1, 0, 2],
    [0, 1, 6],
    [0, -1, 6],
  ]
  for (const [dx, dz, steps] of dirs) {
    for (let s = 0; s < steps; s++) {
      const dist = 2.15 + s * 0.255
      const px = dx * dist
      const pz = dz * dist
      const mainStone = a.orb(g, 0.13, pathMats[s % pathMats.length], px, parkTop + 0.008, pz)
      mainStone.scale.set(1.1, 0.16, 0.85)
      mainStone.rotation.y = s * 0.45
      for (const side of [-1, 1]) {
        const sx = px + dz * side * 0.17
        const sz = pz + dx * side * 0.17
        const sub = a.orb(g, 0.068, pathMats[(s + 1) % pathMats.length], sx, parkTop + 0.006, sz)
        sub.scale.set(1, 0.16, 0.8)
      }
    }
  }
}

export function park(a, g) {
  mownLawn(a, g)

  // Flat collision-free circular dice arena matching Cannon-es floor & kerbRadius = 1.975
  a.cylinder(g, 2.02, 2.06, 0.056, a.warmStone, 0, parkTop - 0.025, 0, 64)
  a.cylinder(g, 1.94, 1.94, 0.036, a.surface('roundel'), 0, parkTop - 0.006, 0, 64)

  // Distinct, plump rounded light-beige pebble stones lining the circular dice arena
  const radius = 1.985,
    pebbleCount = 32
  for (let j = 0; j < pebbleCount; j++) {
    const phi = ((j + 0.5) * Math.PI * 2) / pebbleCount
    const pebble = a.orb(
      g,
      0.135,
      j % 2 ? a.cream : a.warmStone,
      Math.sin(phi) * radius,
      parkTop + 0.032,
      Math.cos(phi) * radius,
    )
    pebble.scale.set(1.38, 0.66, 0.92)
    pebble.rotation.y = phi
  }

  courtyardGarden(a, g)
  courtyardMosaicPaths(a, g)

  // Expanded 4 corner courtyard garden vignettes + 2 east/west promenade garden clusters
  // Top-left corner
  fountain(a, g, COURTYARD_FOUNTAIN[0], COURTYARD_FOUNTAIN[1])
  gardenBed(a, g, -3.28, -2.72, 0.92, 0.5, 0.25)
  tree(a, g, -4.85, parkTop, -1.62, 0.62, 0)
  gardenLamp(a, g, -3.72, parkTop, -1.52, 0.95)

  // Top-right corner
  tree(a, g, 4.55, parkTop, -2.55, 0.72, 2)
  a.puffyBush(g, 3.85, parkTop, -2.85, 0.25, a.moss, a.grass)
  bench(a, g, 4.18, parkTop, -1.78, 2.45, 0.88)
  gardenBed(a, g, 3.25, -2.5, 0.84, 1.4, -0.3)
  gardenLamp(a, g, 3.55, parkTop, -2.05, 0.95)

  // Bottom-left corner
  gardenBed(a, g, -4.18, 2.38, 0.94, 1.8, -0.3)
  bench(a, g, -4.45, parkTop, 1.42, -0.45, 0.88)
  tree(a, g, -4.92, parkTop, 2.65, 0.65, 3)
  a.puffyBush(g, -3.32, parkTop, 2.75, 0.22, a.mat('#6ac782'), a.mat('#94e09a'))
  gardenLamp(a, g, -3.65, parkTop, 1.88, 0.95)

  // Bottom-right corner
  tree(a, g, 4.6, parkTop, 2.45, 0.68, 3)
  gardenBed(a, g, 3.52, 2.62, 0.86, 0.9, 0.35)
  bench(a, g, 4.35, parkTop, 1.48, 0.55, 0.88)
  gardenLamp(a, g, 3.72, parkTop, 1.82, 0.95)

}

export function plot(a, frame, i) {
  const [x, z] = lotPlace(i),
    [dx, dz] = outward(i)
  const plotGroup = new T.Group()
  plotGroup.position.set(x, 0, z)
  frame.add(plotGroup)

  const corner = i % EDGE_STEP === 0,
    side = sideStreet(i)
  const w = corner ? 1.92 : side ? 1.72 : 1.58,
    d = corner ? 1.58 : side ? 1.24 : 1.4
  const band = parcels.has(i) ? a.glaze(bands[Math.floor(i / EDGE_STEP)]) : a.cream
  const top = new T.Group()
  top.position.y = lotTop
  plotGroup.add(top)
  estatePath(a, frame, i, band)

  if (!corner) {
    const backX = side ? dx * w * 0.41 : 0,
      backZ = side ? 0 : dz * d * 0.405
    fence(a, top, backX, backZ, side ? d * 0.66 : w * 0.72, !side, 5)
    const treeX = side ? dx * 0.5 : i % 2 ? 0.56 : -0.56
    const treeZ = side ? (i % 2 ? 0.39 : -0.39) : dz * 0.36
    tree(a, top, treeX, 0, treeZ, i % 4 === 0 ? 0.56 : 0.46, i % 4)
    a.puffyBush(top, -treeX * 0.86, 0, treeZ * 0.82, 0.14, a.moss, a.grass)
    flower(a, top, -treeX * 0.65, 0, -treeZ * 0.9, band, 0.92)
    gardenLamp(a, top, treeX * 0.74, 0, -treeZ * 0.92, 0.72)
  } else {
    tree(a, top, -0.66, 0, -0.3, 0.6, i === EDGE_STEP * 2 ? 3 : 1)
    a.puffyBush(top, 0.62, 0, -0.32, 0.15, a.moss, a.grass)
    flower(a, top, 0.64, 0, 0.36, band, 1.25)
    gardenLamp(a, top, -0.56, 0, 0.36, 0.78)
  }
}

function cloud(a, p, x, y, z, size, stretch = 1) {
  const g = movingPart(p, x, y, z, (bank, t) => {
    bank.position.x = x + Math.sin(t * 0.059 + z) * 0.39
    bank.position.z = z + Math.cos(t * 0.039 + x) * 0.13
  })
  g.scale.set(size * stretch, size * 0.67, size)
  const shade = a.mat('#ecf7f5', 0, 0.95)
  for (const [dx, dy, dz, r] of [
    [-0.53, 0.01, 0.02, 0.41],
    [-0.17, 0.15, -0.02, 0.49],
    [0.22, 0.12, 0.03, 0.46],
    [0.56, 0.0, 0.01, 0.34],
    [0.06, -0.02, 0.15, 0.47],
  ]) {
    const puff = a.orb(g, r, shade, dx, dy, dz)
    puff.scale.y = 0.67
  }
}

function blossomTree(a, p, x, z, size) {
  const g = new T.Group()
  g.position.set(x, lotTop, z)
  g.scale.setScalar(size)
  p.add(g)
  const bark = a.mat('#947152', 0.01, 0.83)
  const blossoms = ['#eaa6ab', '#efbdc1', '#f5cfd0', '#dba2ac'].map((c) => a.mat(c, 0, 0.78))
  a.contact(g, 0, 0, 0, 0.98, 0.65, 0.75)
  a.rod(g, [0, 0, 0], [0.065, 0.37, -0.028], 0.058, bark, 0.039)
  for (const [dx, dy, dz, r, n] of [
    [-0.24, 0.49, 0.01, 0.19, 0],
    [-0.075, 0.65, -0.056, 0.195, 2],
    [0.13, 0.59, -0.11, 0.195, 1],
    [0.24, 0.52, 0.075, 0.148, 3],
  ]) {
    a.rod(g, [0.059, 0.26, -0.024], [dx, dy - 0.065, dz], 0.03, bark, 0.011)
    const crown = a.orb(g, r, blossoms[n], dx, dy, dz)
    crown.scale.set(1.18, 0.85, 1)
    const side = a.orb(g, r * 0.67, blossoms[(n + 1) % 3], dx - r * 0.5, dy + 0.025, dz + r * 0.29)
    side.scale.y = 0.84
  }
}

function archedLamp(a, p, x, z, rotation) {
  const g = new T.Group()
  g.position.set(x, lotTop, z)
  g.rotation.y = rotation
  p.add(g)
  const enamel = a.glaze('#568f82', { roughness: 0.41, clearcoat: 0.38 })
  a.lathe(
    g,
    [
      [0, 0],
      [0.079, 0],
      [0.084, 0.033],
      [0.056, 0.046],
      [0.047, 0.092],
      [0.037, 0.103],
      [0.028, 0.51],
    ],
    enamel,
    0,
    0,
    0,
    16,
  )
  a.ring(g, 0.036, 0.007, a.gold, 0, 0.16, 0)
  const bow = a.geom('estate:lamp-crook', () => {
    const curve = new T.CatmullRomCurve3(
      [
        [0, 0.5, 0],
        [-0.006, 0.62, 0],
        [0.063, 0.7, 0],
        [0.17, 0.69, 0],
        [0.206, 0.61, 0],
      ].map((v) => new T.Vector3(...v)),
    )
    return new T.TubeGeometry(curve, 14, 0.021, 7, false)
  })
  a.object(g, bow, enamel)
  a.cylinder(g, 0.023, 0.091, 0.052, enamel, 0.206, 0.593, 0, 16)
  a.orb(g, 0.057, a.warmGlass, 0.206, 0.548, 0).scale.set(1, 1.25, 1)
  a.ring(g, 0.056, 0.008, a.gold, 0.206, 0.536, 0)
  a.contact(g, 0, 0, 0, 0.23, 0.2, 0.68)
}

export function shoreGardens(a, frame) {
  const green = a.mat('#75ad62'),
    highlight = a.mat('#a6cf78'),
    blooms = a.glaze('#ed95a3')
  blossomTree(a, frame, expandX(3.9), expandZ(5.71), 1.3)
  blossomTree(a, frame, expandX(-3.3), expandZ(5.91), 0.9)
  archedLamp(a, frame, expandX(4.16), expandZ(5.49), 0.28)
  archedLamp(a, frame, expandX(-4.65), expandZ(-4.85), 2.95)
  for (const [bx, bz, color] of [
    [3.62, 6.07, '#ed93b1'],
    [3.87, 6.02, '#e6a6bb'],
    [3.52, 6.18, '#f1c7a5'],
    [-2.73, 6.02, '#99a6cd'],
    [-2.96, 6.14, '#c0add9'],
  ]) {
    const x = expandX(bx),
      z = expandZ(bz)
    const blossom = a.mat(color, 0, 0.8)
    a.puffyBush(frame, x, lotTop, z, 0.17, green, highlight)
    for (const [dx, dy, dz, r] of [
      [-0.067, 0.155, 0.042, 0.062],
      [0.045, 0.158, -0.03, 0.064],
      [0.069, 0.115, 0.066, 0.052],
    ])
      a.orb(frame, r, blossom, x + dx, lotTop + dy, z + dz)
  }
  for (const [bx, bz, turn, species] of [
    [-4.38, -5.15, 0.25, 1],
    [4.46, -5.0, -0.26, 3],
    [-6.71, -3.24, 1.35, 2],
    [6.68, 3.28, -1.4, 1],
    [4.36, 5.12, -0.25, 2],
    [-6.58, 3.16, 1.96, 3],
    [0, -5.55, 0, 3],
    [0, 5.65, Math.PI, 1],
  ]) {
    const g = new T.Group()
    g.position.set(expandX(bx), lotTop, expandZ(bz))
    g.rotation.y = turn
    frame.add(g)
    tree(a, g, 0.12, 0, -0.035, 0.84, species)
    a.puffyBush(g, -0.12, 0, 0.018, 0.24, green, highlight)
    a.contact(g, -0.14, 0, 0.018, 0.46, 0.37, 0.65)
    for (const [dx, dz] of [
      [-0.3, 0.05],
      [-0.06, 0.16],
      [0.26, 0.1],
    ])
      flower(a, g, dx, 0, dz, blooms, 1.1)
  }
  for (const [bx, bz, angle] of [
    [-4.1, -4.66, Math.PI],
    [4.45, -4.6, Math.PI],
    [-6.2, 3.14, Math.PI / 2],
    [4.15, 4.65, 0],
    [-4.83, 4.67, 0],
    [6.2, -3.16, -Math.PI / 2],
  ]) {
    const x = expandX(bx),
      z = expandZ(bz)
    bench(a, frame, x, lotTop, z, angle, 1.06)
    gardenLamp(a, frame, x + Math.cos(angle) * 0.33, lotTop, z - Math.sin(angle) * 0.33, 1.32)
  }
}

export function scenery(a, p) {
  for (const [bx, y, bz, size, stretch] of [
    [-9.1, -1.9, 2.0, 1.21, 1.3],
    [8.1, -1.7, 2.3, 1.05, 1.43],
    [-6.6, -1.32, -5.3, 1.14, 1.23],
    [4.2, -1.76, -6.7, 1.22, 1.45],
    [8.2, -0.1, -3.55, 0.84, 1.2],
    [-9.4, 0.13, -2.6, 0.67, 1.4],
  ])
    cloud(a, p, expandX(bx), y, expandZ(bz), size, stretch)

  const balloonX = expandX(7.52)
  const balloon = movingPart(p, balloonX, 1.04, expandZ(-3.92), (envelope, t) => {
    envelope.position.y = 1.04 + 0.155 * Math.sin(t * 0.63)
    envelope.position.x = balloonX + 0.112 * Math.sin(t * 0.31)
    envelope.rotation.z = -0.085 + 0.041 * Math.sin(t * 0.51 + 0.6)
    envelope.rotation.y = 0.24 * Math.sin(t * 0.3)
  })
  const stripes = ['#fa866e', '#ffd274', '#fff2cd', '#74bec4']
  for (let j = 0; j < 12; j++) {
    const g = a.geom(
      'balloon-seam' + j,
      () => new T.SphereGeometry(0.49, 8, 14, (j * Math.PI) / 6, Math.PI / 6 + 0.002),
    )
    const stripe = a.object(balloon, g, a.glaze(stripes[j % 4]), 0, 0.78, 0)
    stripe.scale.set(1, 1.22, 1)
  }
  a.cylinder(balloon, 0.122, 0.085, 0.11, a.gold, 0, 0.198, 0, 14)
  for (const x of [-0.084, 0.084]) {
    for (const z of [-0.054, 0.054]) a.rod(balloon, [x, 0.16, z], [x * 0.95, -0.013, z], 0.009, a.wood)
  }
  a.ring(balloon, 0.103, 0.011, a.ivory, 0, 0.188, 0)
  a.box(balloon, 0.195, 0.124, 0.15, a.wood, 0, -0.06, 0, 0.022, 3)
  for (const dy of [-0.092, -0.058, -0.013]) a.box(balloon, 0.198, 0.014, 0.155, a.clay, 0, dy, 0, 0.006, 2)
}
