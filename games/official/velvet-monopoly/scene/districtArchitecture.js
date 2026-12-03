import * as T from 'three'
import { movingPart } from './miniatureMotion.js'
import {
  boutiqueShowcase,
  cedarBath,
  cocktailTerrace,
  flowerTrellis,
  loungeSofa,
  lunarFinial,
  mirrorGlobe,
  palaceParterre,
  studioTripod,
  towerWindows,
  vanityMirror,
} from './estateCraft.js'

const palette = [
  { wall: '#fff2f5', paint: '#f6729c', bright: '#ffc2d1', shade: '#bd486f', trim: '#fffdf7' },
  { wall: '#eef9fd', paint: '#3ea9dc', bright: '#9ee0f8', shade: '#276899', trim: '#fffdf7' },
  { wall: '#fff6e6', paint: '#f4a238', bright: '#ffe18f', shade: '#ba6c22', trim: '#fffdf7' },
  { wall: '#f6effd', paint: '#8f5ec7', bright: '#d4b4fa', shade: '#5e3891', trim: '#fffdf7' },
]

function dome(a, p, x, y, z, r, h, mat, segs = 28) {
  const pts = []
  for (let i = 0; i <= 10; i++) {
    const t = i / 10
    const rad = Math.cos(t * Math.PI * 0.5) * r
    const yy = Math.sin(t * Math.PI * 0.5) * h
    pts.push([Math.max(0.002, rad), yy])
  }
  return a.lathe(p, pts, mat, x, y, z, segs)
}

function chimney(a, p, x, y, z, wallMat, capMat) {
  a.cylinder(p, 0.042, 0.048, 0.14, wallMat, x, y + 0.07, z, 12)
  a.cylinder(p, 0.056, 0.056, 0.026, capMat, x, y + 0.145, z, 12)
}

function marqueeBulbs(a, p, x, y, z, w, count = 7, mat = null) {
  const bulbMat = mat || a.neon('#ffe17d', 0.9)
  for (let i = 0; i < count; i++) {
    const bx = x + (i / (count - 1) - 0.5) * w
    a.orb(p, 0.017, bulbMat, bx, y, z)
  }
}

function flowerBox(a, p, x, y, z, w, flowerMat) {
  a.box(p, w, 0.042, 0.065, a.clay, x, y, z, 0.014, 3)
  for (const dx of [-w * 0.28, 0, w * 0.28]) {
    a.orb(p, 0.028, a.moss, x + dx, y + 0.026, z)
    a.orb(p, 0.022, flowerMat, x + dx, y + 0.046, z + 0.006)
  }
}

// Sash, divided glazing and projecting sill read as one shape from the overhead camera.
function sashWindow(a, p, x, y, z, width, height, c, turn = 0) {
  const sash = new T.Group()
  sash.position.set(x, y, z)
  sash.rotation.y = turn
  p.add(sash)
  a.box(sash, width, height, 0.025, c.shade, 0, 0, 0, 0.009, 2)
  a.box(sash, width - 0.02, height - 0.019, 0.009, a.surface('windows'), 0, 0, 0.014)
  a.box(sash, 0.008, height * 0.89, 0.009, c.trim, 0, 0, 0.021)
  a.box(sash, width * 0.91, 0.009, 0.009, c.trim, 0, height * 0.12, 0.022)
  a.box(sash, width + 0.032, 0.018, 0.046, c.trim, 0, -height * 0.5, 0.011, 0.005, 2)
}

function ribbonBow(a, p, x, y, z, scale, mat, trimMat) {
  const g = movingPart(p, x, y, z, (bow, t) => {
    bow.rotation.z = Math.sin(t * 1.17) * 0.085 + Math.sin(t * 2.21) * 0.024
    bow.rotation.y = Math.sin(t * 0.77) * 0.1
  })
  g.scale.setScalar(scale)
  for (const s of [-1, 1]) {
    const loop = a.ring(g, 0.095, 0.036, mat, s * 0.105, 0.04, 0, false)
    loop.scale.set(1.25, 0.85, 0.65)
    loop.rotation.z = s * 0.34
    const tail = a.box(g, 0.055, 0.14, 0.024, mat, s * 0.065, -0.06, 0.01, 0.01, 3)
    tail.rotation.z = s * 0.42
  }
  a.orb(g, 0.046, trimMat, 0, 0.035, 0.01)
}

function perfumeBottle(a, p, x, y, z, scale, glassMat, liquidMat, goldMat) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(scale)
  p.add(g)
  a.box(g, 0.22, 0.19, 0.14, glassMat, 0, 0.095, 0, 0.052, 4)
  a.box(g, 0.17, 0.13, 0.1, liquidMat, 0, 0.082, 0, 0.036, 4)
  a.cylinder(g, 0.045, 0.052, 0.055, goldMat, 0, 0.215, 0, 16)
  a.orb(g, 0.065, glassMat, 0, 0.285, 0)
  a.rod(g, [0.05, 0.22, 0], [0.14, 0.25, 0], 0.01, goldMat)
  a.orb(g, 0.042, liquidMat, 0.16, 0.25, 0)
  a.box(g, 0.104, 0.066, 0.012, a.ivory, 0, 0.102, 0.074, 0.014, 2)
  a.gem(g, 0.018, goldMat, 0, 0.102, 0.083)
  const mist = movingPart(g, 0.18, 0.26, 0.013, (puff, t) => {
    const age = (t * 0.36 + 0.27) % 1
    puff.position.x = 0.18 + age * 0.14
    puff.position.y = 0.26 + age * 0.2
    puff.scale.setScalar(Math.sin(age * Math.PI) * 0.96 + 0.01)
  })
  for (const [dx, dy, r] of [[0, 0, 0.035], [0.035, 0.014, 0.025], [0.055, 0.044, 0.018]]) {
    a.orb(mist, r, a.glass, dx, dy, 0).scale.z = 0.65
  }
}

function retroCamera(a, p, x, y, z, scale, bodyMat, trimMat, goldMat) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(scale)
  p.add(g)
  a.box(g, 0.32, 0.2, 0.15, bodyMat, 0, 0.1, 0, 0.046, 4)
  a.box(g, 0.33, 0.06, 0.16, trimMat, 0, 0.17, 0, 0.022, 3)
  a.cylinder(g, 0.028, 0.028, 0.036, goldMat, -0.1, 0.215, 0.01, 14)
  a.box(g, 0.075, 0.048, 0.04, a.neon('#ffe48f', 0.8), 0.09, 0.175, 0.072, 0.014, 3)
  const lens = a.cylinder(g, 0.078, 0.088, 0.075, trimMat, 0, 0.095, 0.085, 24)
  lens.rotation.x = Math.PI / 2
  const glass = a.cylinder(g, 0.056, 0.056, 0.024, a.seaGlass, 0, 0.095, 0.118, 24)
  glass.rotation.x = Math.PI / 2
  a.ring(g, 0.076, 0.012, goldMat, 0, 0.095, 0.122, false)
  // Two film spools distinguish the studio silhouette from the instant-photo booth.
  for (const [j, rx] of [-0.086, 0.078].entries()) {
    const reel = movingPart(g, rx, 0.257, -0.009, (part, t) => {
      part.rotation.z = t * (j ? 0.48 : -0.55) + j * 0.64
    })
    a.cylinder(reel, 0.084, 0.084, 0.051, trimMat, 0, 0, 0, 20).rotation.x = Math.PI / 2
    a.cylinder(reel, 0.071, 0.071, 0.058, goldMat, 0, 0, 0, 20).rotation.x = Math.PI / 2
    for (let k = 0; k < 3; k++) {
      const angle = (k * 2 * Math.PI) / 3
      a.cylinder(reel, 0.019, 0.019, 0.008, bodyMat, 0.044 * Math.sin(angle), 0.044 * Math.cos(angle), 0.03, 12).rotation.x = Math.PI / 2
    }
  }
}

function cocktailSign(a, p, x, y, z, scale, neonMat, rimMat) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(scale)
  p.add(g)
  a.cylinder(g, 0.09, 0.09, 0.022, rimMat, 0, 0.011, 0, 20)
  a.cylinder(g, 0.018, 0.022, 0.14, rimMat, 0, 0.09, 0, 12)
  a.cylinder(g, 0.145, 0.024, 0.12, neonMat, 0, 0.21, 0, 22)
  a.ring(g, 0.145, 0.013, a.neon('#fff6c9', 0.9), 0, 0.27, 0)
  a.rod(g, [0.02, 0.21, 0], [0.12, 0.35, 0.02], 0.01, a.neon('#ff708e', 0.85))
  a.orb(g, 0.035, a.glaze('#ff5376'), 0.06, 0.255, 0.02)
  const parasol = movingPart(g, -0.079, 0.29, 0.018, (part, t) => {
    part.rotation.y = t * 0.39
    part.rotation.z = -0.22
  })
  a.cylinder(parasol, 0.008, 0.01, 0.105, a.wood, 0, 0.035, 0, 7)
  for (let j = 0; j < 6; j++) {
    const section = a.geom('cocktail-parasol-' + j, () =>
      new T.ConeGeometry(0.099, 0.05, 3, 1, true, j * Math.PI / 3, Math.PI / 3))
    a.object(parasol, section, j % 2 ? a.ivory : a.glaze('#ef947f'), 0, 0.096, 0)
  }
}

function heartSculpt(a, p, x, y, z, scale, mat, trimMat) {
  const heart = movingPart(p, x, y, z, (part, t) => {
    part.rotation.y = 0.58 * Math.sin(t * 0.7)
  })
  const pts = []
  for (let i = 0; i <= 24; i++) {
    const t = (i / 24) * Math.PI * 2
    const hx = 16 * Math.pow(Math.sin(t), 3)
    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
    pts.push([hx * 0.0085 * scale, (hy + 2) * 0.0085 * scale])
  }
  a.prism(heart, pts, 0.06 * scale, mat, 0, 0, 0, 0.014 * scale, 4)
  a.orb(heart, 0.03 * scale, trimMat, -0.04 * scale, 0.04 * scale, 0.028 * scale)
  a.cylinder(p, 0.026, 0.039, 0.095, trimMat, x, y - 0.115 * scale, z, 12)
}

function masqueradeMask(a, p, x, y, z, scale, maskMat, goldMat) {
  const g = movingPart(p, x, y, z, (mask, t) => {
    mask.rotation.x = -0.3 + 0.097 * Math.sin(t * 0.8)
    mask.rotation.z = 0.06 * Math.sin(t * 0.57 + 1.5)
  })
  g.scale.setScalar(scale)
  const mask = a.geom('estate:domino-mask', () => {
    const outline = new T.Shape()
    outline.moveTo(-0.195, 0.139)
    outline.bezierCurveTo(-0.076, 0.164, -0.042, 0.105, 0, 0.101)
    outline.bezierCurveTo(0.042, 0.105, 0.076, 0.164, 0.195, 0.139)
    outline.bezierCurveTo(0.162, 0.048, 0.102, -0.007, 0.042, 0.023)
    outline.lineTo(0, -0.011)
    outline.lineTo(-0.042, 0.023)
    outline.bezierCurveTo(-0.102, -0.007, -0.162, 0.048, -0.195, 0.139)
    for (const s of [-1, 1]) {
      const eye = new T.Path()
      eye.absellipse(s * 0.09, 0.077, 0.049, 0.018, 0, Math.PI * 2, true, s * 0.25)
      outline.holes.push(eye)
    }
    return new T.ExtrudeGeometry(outline, {
      depth: 0.033,
      bevelEnabled: true,
      bevelSize: 0.006,
      bevelThickness: 0.005,
      bevelSegments: 2,
      curveSegments: 12,
    })
  })
  g.rotation.x = -0.3
  a.object(g, mask, maskMat)
  a.gem(g, 0.024, goldMat, 0, 0.085, 0.039)
  for (let j = 0; j < 3; j++) {
    const feather = a.orb(
      g,
      0.038,
      j % 2 ? a.neon('#ffe17d', 0.65) : maskMat,
      0.12 + j * 0.03,
      0.15 + j * 0.03,
      -0.01,
    )
    feather.scale.set(0.6, 1.45, 0.3)
    feather.rotation.z = -0.35 - j * 0.15
  }
}

function crownSculpt(a, p, x, y, z, scale, goldMat, gemMat) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(scale)
  p.add(g)
  a.cylinder(g, 0.135, 0.105, 0.08, goldMat, 0, 0.04, 0, 18)
  a.ring(g, 0.112, 0.014, gemMat, 0, 0.018, 0)
  for (let j = 0; j < 5; j++) {
    const phi = (j * Math.PI * 2) / 5
    const px = Math.sin(phi) * 0.115
    const pz = Math.cos(phi) * 0.115
    a.cylinder(g, 0.008, 0.026, 0.075, goldMat, px, 0.105, pz, 8)
    a.orb(g, 0.024, j % 2 ? gemMat : goldMat, px, 0.145, pz)
  }
  a.orb(g, 0.036, gemMat, 0, 0.1, 0)
  return g
}

// =========================================================================
// GROUP 0: 粉红暗香区 — 1: 私人更衣室, 2: 香薰沙龙, 4: 私房摄影棚
// =========================================================================
function buildDressingRoom(a, p, level, c) {
  const w = [0, 0.72, 0.88, 1.02][level]
  const h = [0, 0.34, 0.44, 0.56][level]
  a.bevelBlock(p, w + 0.18, 0.74, 0.07, 0.12, 0.025, a.warmStone, 0, 0.035, 0)
  a.box(p, w, h, 0.54, c.wall, 0, 0.065 + h * 0.5, -0.02, 0.07, 4)
  // Plump macaron dome roof
  const roofY = 0.065 + h
  a.box(p, w + 0.08, 0.05, 0.62, c.trim, 0, roofY, -0.02, 0.022, 3)
  const cap = dome(a, p, 0, roofY + 0.015, -0.02, w * 0.46, 0.24 + level * 0.04, c.roof, 28)
  cap.scale.z = 0.76
  // Scalloped awning & arched mirror door
  a.scallopedAwning(p, 0, 0.08 + h * 0.52, 0.27, w * 0.74, 0.16, c.paint, c.trim, 6)
  a.archedWindow(p, 0, 0.08 + h * 0.35, 0.252, 0.18, h * 0.55, a.warmGlass, c.trim)
  chimney(a, p, -w * 0.3, roofY + 0.08, -0.1, c.trim, c.paint)
  vanityMirror(a, p, -w * 0.31, 0.245, 0.289, level)
  if (level >= 2) {
    // Side vanity turret & upper balcony
    a.cylinder(p, 0.16, 0.17, h * 0.92, c.bright, -w * 0.48, 0.065 + h * 0.46, 0.04, 18)
    dome(a, p, -w * 0.48, 0.065 + h * 0.92, 0.04, 0.18, 0.14, c.paint, 20)
    sashWindow(a, p, -w * 0.48 - 0.108, 0.07 + h * 0.57, 0.169, 0.119, h * 0.29, c, -0.68)
    a.balcony(p, 0.06, roofY + 0.01, 0.28, w * 0.52, 0.12, c.trim, a.warmStone)
    flowerBox(a, p, 0.2, 0.11, 0.265, 0.18, c.paint)
  }
  if (level === 3) {
    a.cylinder(p, 0.16, 0.17, h * 0.92, c.bright, w * 0.48, 0.065 + h * 0.46, 0.04, 18)
    dome(a, p, w * 0.48, 0.065 + h * 0.92, 0.04, 0.18, 0.14, c.paint, 20)
    sashWindow(a, p, w * 0.48 + 0.108, 0.07 + h * 0.57, 0.169, 0.119, h * 0.29, c, 0.68)
    marqueeBulbs(a, p, 0, roofY + 0.015, 0.295, w * 0.65, 7)
  }
  ribbonBow(a, p, 0, roofY + 0.25 + level * 0.04, -0.02, 0.72 + level * 0.18, c.paint, a.gold)
}

function buildAromaSalon(a, p, level, c) {
  const w = [0, 0.74, 0.9, 1.04][level]
  const h = [0, 0.34, 0.45, 0.56][level]
  a.bevelBlock(p, w + 0.18, 0.74, 0.07, 0.14, 0.025, a.warmStone, 0, 0.035, 0)
  a.box(p, w * 0.9, h, 0.52, c.wall, 0, 0.065 + h * 0.5, -0.02, 0.08, 4)
  const roofY = 0.065 + h
  // Curved mansard roof with soft skylight
  a.bevelBlock(p, w * 0.98, 0.6, 0.14, 0.16, 0.05, c.roof, 0, roofY + 0.05, -0.02, 4)
  const skylightWidth = w * 0.27
  a.box(p, skylightWidth + 0.035, 0.03, 0.228, c.trim, -w * 0.23, roofY + 0.117, -0.034, 0.009, 2)
  a.box(p, skylightWidth, 0.025, 0.193, a.turquoise, -w * 0.23, roofY + 0.139, -0.034, 0.007, 2)
  for (const dz of [-0.046, 0.046]) a.box(p, skylightWidth, 0.009, 0.008, c.trim, -w * 0.23, roofY + 0.155, -0.034 + dz)
  a.archedWindow(p, 0, 0.08 + h * 0.42, 0.245, 0.2, h * 0.6, a.warmGlass, c.trim)
  for (const s of [-1, 1]) flowerBox(a, p, s * w * 0.26, 0.11, 0.26, 0.18, c.paint)
  if (level >= 2) {
    // Glass flower bay conservatory on the right
    a.box(p, 0.3, 0.24, 0.36, a.seaGlass, w * 0.42, 0.18, 0.02, 0.05, 4)
    dome(a, p, w * 0.42, 0.29, 0.02, 0.16, 0.12, a.seaGlass, 18)
    sashWindow(a, p, w * 0.42 + 0.152, 0.192, 0.025, 0.127, 0.149, c, Math.PI / 2)
    a.scallopedAwning(p, -0.06, 0.08 + h * 0.6, 0.265, w * 0.55, 0.14, c.bright, c.trim, 5)
  }
  if (level === 3) {
    a.box(p, 0.3, 0.24, 0.36, a.seaGlass, -w * 0.42, 0.18, 0.02, 0.05, 4)
    dome(a, p, -w * 0.42, 0.29, 0.02, 0.16, 0.12, a.seaGlass, 18)
    sashWindow(a, p, -w * 0.42 - 0.152, 0.192, 0.025, 0.127, 0.149, c, -Math.PI / 2)
    a.balcony(p, 0, roofY + 0.09, 0.24, w * 0.55, 0.11, c.trim, a.warmStone)
  }
  flowerTrellis(a, p, -w * 0.32, 0.068, 0.271, c, level)
  perfumeBottle(a, p, 0, roofY + 0.11, -0.02, 0.85 + level * 0.18, a.seaGlass, c.paint, a.gold)
}

function buildPhotoStudio(a, p, level, c) {
  const w = [0, 0.76, 0.92, 1.05][level]
  const h = [0, 0.35, 0.46, 0.58][level]
  a.bevelBlock(p, w + 0.18, 0.74, 0.07, 0.12, 0.025, a.warmStone, 0, 0.035, 0)
  a.box(p, w, h, 0.52, c.wall, 0, 0.065 + h * 0.5, -0.02, 0.07, 4)
  const roofY = 0.065 + h
  // Studio loft gable roof
  a.prism(
    p,
    [
      [-w * 0.54, 0],
      [w * 0.54, 0],
      [w * 0.32, 0.18],
      [-w * 0.32, 0.18],
    ],
    0.58,
    c.roofShade,
    0,
    roofY + 0.08,
    -0.02,
    0.035,
    4,
  )
  // Round studio spotlight window
  for (const s of [-1, 1]) {
    a.box(p, 0.029, h * 0.76, 0.035, c.shade, s * w * 0.409, h * 0.53 + 0.071, 0.228, 0.007, 2)
    if (level >= 2) sashWindow(a, p, s * w * 0.297, h * 0.72 + 0.069, 0.244, 0.105, h * 0.196, c)
  }
  a.cylinder(p, 0.13, 0.13, 0.038, c.trim, 0, 0.08 + h * 0.5, 0.248, 24).rotation.x = Math.PI / 2
  a.cylinder(p, 0.1, 0.1, 0.038, a.warmGlass, 0, 0.08 + h * 0.5, 0.254, 24).rotation.x = Math.PI / 2
  a.scallopedAwning(p, 0, 0.08 + h * 0.28, 0.28, w * 0.68, 0.15, c.paint, c.trim, 6)
  if (level >= 2) {
    a.box(p, 0.28, h * 0.74, 0.38, a.seaGlass, -w * 0.42, 0.065 + h * 0.37, 0.02, 0.055, 4)
    marqueeBulbs(a, p, 0, roofY + 0.02, 0.26, w * 0.72, 6)
  }
  if (level === 3) {
    a.box(p, 0.28, h * 0.74, 0.38, c.bright, w * 0.42, 0.065 + h * 0.37, 0.02, 0.055, 4)
    a.balcony(p, 0, roofY + 0.02, 0.26, w * 0.6, 0.12, c.trim, a.warmStone)
  }
  studioTripod(a, p, -w * 0.38, 0.069, 0.24)
  retroCamera(a, p, -0.06, roofY + 0.286, 0.062, 0.86 + level * 0.19, a.glaze('#495674'), c.trim, a.gold)
}

// =========================================================================
// GROUP 1: 天蓝微醺区 — 6: 暗光调酒间, 8: 月光水疗池, 9: 露天温泉
// =========================================================================
function buildCocktailBar(a, p, level, c) {
  const w = [0, 0.74, 0.9, 1.04][level]
  const h = [0, 0.34, 0.44, 0.55][level]
  a.bevelBlock(p, w + 0.2, 0.76, 0.07, 0.12, 0.026, a.wood, 0, 0.035, 0)
  a.box(p, w, h, 0.5, c.shade, 0, 0.065 + h * 0.5, -0.03, 0.07, 4)
  const roofY = 0.065 + h
  // Curved barrel bistro roof
  const barrel = a.cylinder(p, 0.29, 0.29, w + 0.06, c.roof, 0, roofY + 0.01, -0.03, 24)
  barrel.rotation.z = Math.PI / 2
  barrel.scale.set(0.55, 1, 0.92)
  const shell = barrel.geometry
  barrel.geometry = a.geom('estate:barrel-roof-uv:' + w, () => {
    const g = shell.clone(),
      pos = g.attributes.position,
      uv = g.attributes.uv
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getY(i) / 0.51 + 0.5, pos.getX(i) / 0.27)
    return g
  })
  barrel.userData.roofMapped = true
  a.scallopedAwning(p, 0, 0.08 + h * 0.52, 0.25, w * 0.82, 0.17, c.paint, c.trim, 6)
  for (const sx of [-0.16, 0.16])
    a.archedWindow(p, sx, 0.08 + h * 0.4, 0.225, 0.14, h * 0.52, a.warmGlass, c.trim)
  for (const s of [-1, 1]) a.box(p, 0.028, h * 0.8, 0.033, a.wood, s * w * 0.42, 0.073 + h * 0.43, 0.218, 0.006, 2)
  if (level >= 2) {
    // Cozy outdoor bistro umbrella & terrace deck
    a.cylinder(p, 0.12, 0.12, 0.025, c.trim, w * 0.42, 0.14, 0.22, 16)
    a.cylinder(p, 0.014, 0.014, 0.2, a.wood, w * 0.42, 0.24, 0.22, 8)
    dome(a, p, w * 0.42, 0.33, 0.22, 0.17, 0.08, c.paint, 16)
    marqueeBulbs(a, p, 0, roofY + 0.02, 0.24, w * 0.75, 7)
  }
  if (level === 3) {
    a.box(p, 0.32, h * 0.75, 0.38, a.seaGlass, -w * 0.42, 0.065 + h * 0.38, 0.02, 0.05, 4)
    sashWindow(a, p, -w * 0.42 - 0.161, 0.09 + h * 0.39, 0.026, 0.15, h * 0.34, c, -Math.PI / 2)
    a.balcony(p, 0, roofY + 0.03, 0.23, w * 0.56, 0.12, c.trim, a.warmStone)
  }
  cocktailTerrace(a, p, -w * 0.27, 0.066, 0.225, c, level)
  cocktailSign(a, p, 0, roofY + 0.14, -0.01, 0.76 + level * 0.17, a.glaze('#67d6dd'), a.gold)
}

function buildMoonSpa(a, p, level, c) {
  const r = [0, 0.36, 0.42, 0.48][level]
  const h = [0, 0.28, 0.36, 0.44][level]
  a.bevelBlock(p, r * 2.5, 0.78, 0.075, 0.18, 0.025, a.warmStone, 0, 0.038, 0)
  // Curved glass conservatory greenhouse dome with cream structural ribs
  a.cylinder(p, r * 0.94, r * 0.98, 0.09, c.trim, 0, 0.11, -0.02, 28)
  a.cylinder(p, r * 0.88, r * 0.9, h, a.seaGlass, 0, 0.14 + h * 0.5, -0.02, 28)
  dome(a, p, 0, 0.14 + h, -0.02, r * 0.9, r * 0.62, a.seaGlass, 28)
  for (let j = 0; j < 6; j++) {
    const phi = (j * Math.PI) / 3
    a.cylinder(
      p,
      0.014,
      0.016,
      h + 0.04,
      c.trim,
      Math.sin(phi) * r * 0.9,
      0.14 + h * 0.5,
      -0.02 + Math.cos(phi) * r * 0.9,
      8,
    )
    const rib = a.object(
      p,
      a.geom('spa-rib-' + r, () => new T.TorusGeometry(r * 0.9, 0.013, 8, 24, Math.PI)),
      c.trim,
      0,
      0.14 + h,
      -0.02,
    )
    rib.rotation.y = phi
    rib.scale.y = 0.68
  }
  // Glowing turquoise spa pool terrace in front
  a.cylinder(p, 0.24, 0.27, 0.06, c.trim, 0, 0.095, 0.22, 24).scale.z = 0.7
  a.cylinder(p, 0.2, 0.2, 0.065, a.neon('#6eeeff', 0.45), 0, 0.098, 0.22, 24).scale.z = 0.7
  const ripple = movingPart(p, 0, 0.135, 0.227, (ring, t) => {
    const spread = 0.54 + 0.41 * Math.sin(t * 1.25 + 0.46)
    ring.scale.set(spread, 1, spread * 0.7)
  })
  a.ring(ripple, 0.175, 0.009, a.ivory, 0, 0, 0)
  if (level >= 2) {
    for (const s of [-1, 1]) {
      a.box(p, 0.26, 0.22, 0.34, a.seaGlass, s * (r + 0.12), 0.18, 0.02, 0.05, 4)
      dome(a, p, s * (r + 0.12), 0.29, 0.02, 0.14, 0.11, c.paint, 16)
    }
  }
  if (level === 3) {
    a.cylinder(p, 0.14, 0.16, 0.16, a.warmGlass, 0, 0.14 + h + r * 0.55, -0.02, 16)
    dome(a, p, 0, 0.28 + h + r * 0.55, -0.02, 0.16, 0.12, c.paint, 16)
  }
  lunarFinial(a, p, 0, 0.22 + h + r * 0.62 + (level === 3 ? 0.18 : 0), -0.02, level)
}

function bathhouseRoof(a, p, x, y, z, width, depth, tile) {
  const eave = depth / 2
  const roof = a.prism(
    p,
    [
      [-eave, 0.04],
      [-0.8 * eave, 0.024],
      [0, 0.158],
      [0.8 * eave, 0.024],
      [eave, 0.04],
      [0.93 * eave, 0],
      [0.77 * eave, -0.005],
      [0, 0.108],
      [-0.77 * eave, -0.005],
      [-0.93 * eave, 0],
    ],
    width,
    tile,
    x,
    y,
    z,
    0.012,
    3,
  )
  roof.rotation.y = Math.PI / 2
  a.rod(
    p,
    [x - width / 2 - 0.018, y + 0.166, z],
    [x + width / 2 + 0.018, y + 0.166, z],
    0.018,
    a.wood,
    0.018,
    12,
  )
}

function buildHotSpring(a, p, level, c) {
  const w = [0, 0.68, 0.82, 0.94][level]
  const h = [0, 0.3, 0.38, 0.48][level]
  a.bevelBlock(p, w + 0.24, 0.8, 0.075, 0.15, 0.025, a.warmStone, 0, 0.038, 0)
  // Cozy rounded bathhouse pavilion at back
  a.box(p, w * 0.78, h, 0.42, a.wood, -0.1, 0.065 + h * 0.5, -0.14, 0.06, 4)
  a.archedWindow(p, -0.1, 0.08 + h * 0.45, 0.072, 0.18, h * 0.52, a.warmGlass, c.trim)
  sashWindow(a, p, -0.1 - w * 0.257, 0.069 + h * 0.52, 0.074, w * 0.15, h * 0.36, c)
  for (const s of [-1, 1]) a.box(p, w * 0.72, 0.018, 0.021, a.clay, -0.1, 0.07 + h * (s === -1 ? 0.16 : 0.86), 0.074)
  const roofY = 0.065 + h
  bathhouseRoof(a, p, -0.1, roofY + 0.015, -0.14, w * 0.94, 0.54, c.roofShade)
  if (level === 3) {
    a.box(p, w * 0.56, 0.22, 0.32, c.wall, -0.1, roofY + 0.16, -0.14, 0.05, 4)
    for (const s of [-1, 1]) sashWindow(a, p, -0.1 + s * w * 0.131, roofY + 0.177, 0.024, w * 0.126, 0.094, c)
    bathhouseRoof(a, p, -0.1, roofY + 0.26, -0.14, w * 0.67, 0.41, c.roof)
    a.orb(p, 0.044, a.gold, -0.1, roofY + 0.45, -0.14)
  }
  // Round Cedar Hinoki Wood Onsen Tub in foreground with glowing steaming aqua pool
  const tubX = level === 1 ? 0.16 : 0.24
  const tubZ = 0.14
  const tubR = 0.21 + level * 0.032
  a.cylinder(p, tubR + 0.03, tubR + 0.04, 0.14, a.clay, tubX, 0.13, tubZ, 24)
  a.ring(p, tubR + 0.015, 0.026, a.wood, tubX, 0.195, tubZ)
  a.cylinder(p, tubR - 0.01, tubR - 0.01, 0.025, a.neon('#78e7f4', 0.45), tubX, 0.188, tubZ, 24)
  // Decorative bamboo spout & stones
  a.rod(p, [tubX - tubR, 0.22, tubZ - 0.04], [tubX - tubR * 0.65, 0.24, tubZ - 0.02], 0.018, a.moss)
  a.rod(p, [tubX - tubR * 0.65, 0.237, tubZ - 0.02], [tubX - tubR * 0.61, 0.195, tubZ], 0.009, a.seaGlass)
  for (const [rx, rz] of [
    [tubX + tubR * 0.85, tubZ + 0.1],
    [tubX - tubR * 0.75, tubZ + 0.14],
  ]) {
    const rock = a.orb(p, 0.055, a.dark, rx, 0.1, rz)
    rock.scale.set(1.2, 0.6, 0.9)
  }
  if (level >= 2) {
    // Stone garden lantern
    a.cylinder(p, 0.03, 0.045, 0.14, a.warmStone, -0.36, 0.13, 0.22, 10)
    a.box(p, 0.07, 0.06, 0.07, a.neon('#ffe07e', 0.75), -0.36, 0.22, 0.22, 0.015, 3)
    a.cylinder(p, 0.01, 0.075, 0.045, c.shade, -0.36, 0.27, 0.22, 8)
  }
  cedarBath(a, p, tubX, tubZ, tubR, c, level)
  p.userData.steamOrigin = { x: tubX, y: 0.22, z: tubZ }
}

// =========================================================================
// GROUP 2: 橙金霓虹区 — 11: 霓虹精品屋, 12: 假面贵宾厅, 14: 丝绒卡座
// =========================================================================
function buildNeonBoutique(a, p, level, c) {
  const w = [0, 0.74, 0.9, 1.04][level]
  const h = [0, 0.34, 0.46, 0.58][level]
  a.bevelBlock(p, w + 0.18, 0.74, 0.07, 0.12, 0.025, a.warmStone, 0, 0.035, 0)
  a.box(p, w, h, 0.5, c.wall, 0, 0.065 + h * 0.5, -0.02, 0.07, 4)
  const roofY = 0.065 + h
  a.bevelBlock(p, w + 0.08, 0.58, 0.09, 0.12, 0.032, c.roof, 0, roofY + 0.035, -0.02, 4)
  a.scallopedAwning(p, 0, 0.08 + h * 0.52, 0.26, w * 0.78, 0.16, c.paint, c.trim, 6)
  for (const sx of [-0.18, 0.18])
    a.archedWindow(p, sx, 0.08 + h * 0.36, 0.232, 0.15, h * 0.48, a.warmGlass, c.trim)
  if (level >= 2) {
    a.box(p, w * 0.65, 0.22, 0.38, c.bright, 0, roofY + 0.15, -0.03, 0.05, 4)
    for (const s of [-1, 1]) sashWindow(a, p, s * w * 0.163, roofY + 0.174, 0.163, w * 0.166, 0.123, c)
    a.bevelBlock(p, w * 0.691, 0.413, 0.034, 0.07, 0.009, c.trim, 0, roofY + 0.263, -0.03, 2)
    a.balcony(p, 0, roofY + 0.06, 0.22, w * 0.58, 0.11, c.trim, a.warmStone)
    marqueeBulbs(a, p, 0, roofY + 0.035, 0.275, w * 0.78, 7)
  }
  if (level === 3) {
    for (const s of [-1, 1]) {
      a.cylinder(p, 0.12, 0.14, h * 0.85, c.bright, s * w * 0.46, 0.065 + h * 0.42, 0.02, 16)
      dome(a, p, s * w * 0.46, 0.065 + h * 0.85, 0.02, 0.14, 0.12, c.paint, 16)
    }
  }
  boutiqueShowcase(a, p, -w * 0.32, 0.076, 0.24, c)
  heartSculpt(
    a,
    p,
    0,
    roofY + (level >= 2 ? 0.36 : 0.2),
    -0.02,
    0.98 + level * 0.19,
    a.neon('#f4587a', 0.5),
    a.gold,
  )
}

function buildMasqueradeHall(a, p, level, c) {
  const w = [0, 0.76, 0.92, 1.06][level]
  const h = [0, 0.36, 0.48, 0.6][level]
  a.bevelBlock(p, w + 0.18, 0.74, 0.07, 0.12, 0.025, a.warmStone, 0, 0.035, 0)
  a.box(p, w, h, 0.52, c.bright, 0, 0.065 + h * 0.5, -0.02, 0.07, 4)
  const roofY = 0.065 + h
  // Retro candy theater arched dome + glowing warm-gold bulb marquee portal
  dome(a, p, 0, roofY, -0.02, w * 0.42, 0.24 + level * 0.04, c.roof, 24).scale.z = 0.74
  a.box(p, w * 0.66, h * 0.65, 0.12, c.shade, 0, 0.065 + h * 0.34, 0.23, 0.04, 4)
  a.archedWindow(p, 0, 0.08 + h * 0.32, 0.275, w * 0.38, h * 0.54, a.warmGlass, a.gold)
  // Glowing marquee fascia
  a.box(p, w * 0.8, 0.08, 0.15, c.paint, 0, 0.08 + h * 0.72, 0.26, 0.025, 3)
  marqueeBulbs(a, p, 0, 0.08 + h * 0.72, 0.34, w * 0.68, 7)
  if (level >= 2) {
    for (const s of [-1, 1]) {
      a.cylinder(p, 0.045, 0.055, h * 0.78, a.gold, s * w * 0.38, 0.065 + h * 0.39, 0.22, 12)
      a.orb(p, 0.05, a.neon('#ffe17d', 0.85), s * w * 0.38, 0.08 + h * 0.82, 0.22)
      a.box(p, 0.068, h * 0.54, 0.032, c.shade, s * w * 0.287, 0.078 + h * 0.41, 0.248, 0.009, 2)
      a.box(p, 0.041, h * 0.39, 0.01, a.surface('windows'), s * w * 0.287, 0.078 + h * 0.44, 0.269)
    }
  }
  if (level === 3) {
    a.balcony(p, 0, roofY + 0.01, 0.25, w * 0.74, 0.12, a.gold, a.warmStone)
    marqueeBulbs(a, p, 0, roofY + 0.01, 0.32, w * 0.68, 8)
  }
  masqueradeMask(a, p, 0, roofY + 0.25 + level * 0.04, 0.02, 0.96 + level * 0.22, c.shade, a.gold)
}

function buildVelvetBooth(a, p, level, c) {
  const r = [0, 0.34, 0.4, 0.46][level]
  const h = [0, 0.3, 0.38, 0.48][level]
  a.bevelBlock(p, r * 2.5, 0.76, 0.07, 0.18, 0.026, a.warmStone, 0, 0.035, 0)
  a.cylinder(p, r, r * 1.04, h, c.wall, 0, 0.065 + h * 0.5, -0.02, 24)
  const roofY = 0.065 + h
  // Draped striped lounge cupola
  for (let j = 0; j < 8; j++) {
    const g = a.geom(
      'booth-dome-' + r + '-' + j,
      () => new T.ConeGeometry(r * 1.12, 0.26 + level * 0.04, 6, 1, true, (j * Math.PI) / 4, Math.PI / 4),
    )
    a.object(p, g, j % 2 ? c.paint : c.bright, 0, roofY + 0.13 + level * 0.02, -0.02)
  }
  a.ring(p, r * 1.08, 0.024, a.gold, 0, roofY + 0.01, -0.02)
  a.archedWindow(p, 0, 0.08 + h * 0.42, r - 0.02, 0.19, h * 0.56, a.warmGlass, a.gold)
  if (level >= 2) {
    // Velvet pergola lounge terrace
    for (const s of [-1, 1]) {
      a.box(p, 0.28, 0.18, 0.36, c.bright, s * (r + 0.1), 0.15, 0.04, 0.05, 4)
      a.scallopedAwning(p, s * (r + 0.1), 0.25, 0.18, 0.28, 0.14, c.paint, c.trim, 4)
    }
  }
  if (level === 3) {
    marqueeBulbs(a, p, 0, roofY + 0.01, r + 0.02, r * 1.2, 5)
    a.cylinder(p, r * 0.55, r * 0.62, 0.14, c.paint, 0, roofY + 0.26, -0.02, 20)
  }
  loungeSofa(a, p, -r * 0.78, 0.068, r * 0.69, c, 0.82 + level * 0.1)
  for (let j = 0; j < 8; j++) {
    const angle = (Math.PI * j) / 4
    const px = Math.sin(angle) * r * 1.08,
      pz = -0.02 + Math.cos(angle) * r * 1.08
    a.cylinder(p, 0.009, 0.014, 0.043, a.gold, px, roofY - 0.009, pz, 7)
  }
  a.orb(p, 0.065, a.gold, 0, roofY + 0.28 + level * 0.04 + (level === 3 ? 0.1 : 0), -0.02)
  // Silken valance under the curved eave, suspended from two ceiling hooks.
  a.rod(p, [-r * 0.47, roofY, r * 0.88], [r * 0.47, roofY, r * 0.88], 0.009, a.gold)
  const fringe = movingPart(p, 0, roofY, r * 0.88, (fabric, t) => {
    fabric.rotation.x = -0.12 + 0.19 * Math.sin(t * 1.12)
  })
  for (let i = -2; i <= 2; i++) {
    const drop = 0.091 - Math.abs(i) * 0.012
    const px = (i * r) / 5
    a.cylinder(fringe, 0.009, 0.014, drop, c.shade, px, -drop / 2, 0, 7)
    a.orb(fringe, 0.014, a.gold, px, -drop, 0)
  }
}

// =========================================================================
// GROUP 3: 紫罗兰禁忌区 — 16: 全镜面舞厅, 18: 顶层套房, 19: 红丝绒宫
// =========================================================================
function buildMirrorBallroom(a, p, level, c) {
  const r = [0, 0.36, 0.42, 0.48][level]
  const h = [0, 0.36, 0.46, 0.58][level]
  const mirrorMat = a.glaze('#d4b9f7', { metalness: 0.28, roughness: 0.08, clearcoat: 0.92 })
  a.bevelBlock(p, r * 2.55, 0.78, 0.075, 0.18, 0.026, a.warmStone, 0, 0.038, 0)
  // Curved reflective glass curtain wall
  a.cylinder(p, r, r, h, mirrorMat, 0, 0.065 + h * 0.5, -0.02, 28)
  for (let j = 0; j < 8; j++) {
    const phi = (j * Math.PI) / 4
    a.cylinder(
      p,
      0.013,
      0.015,
      h + 0.02,
      a.gold,
      Math.sin(phi) * r,
      0.065 + h * 0.5,
      -0.02 + Math.cos(phi) * r,
      8,
    )
  }
  a.archedWindow(p, 0, 0.08 + h * 0.4, r - 0.01, 0.2, h * 0.56, a.warmGlass, a.gold)
  const roofY = 0.065 + h
  a.ring(p, r * 1.03, 0.022, a.gold, 0, roofY, -0.02)
  dome(a, p, 0, roofY, -0.02, r * 0.96, 0.26 + level * 0.04, c.roof, 28)
  if (level >= 2) {
    for (const s of [-1, 1]) {
      a.cylinder(p, 0.15, 0.16, h * 0.78, mirrorMat, s * (r + 0.08), 0.065 + h * 0.39, 0.04, 18)
      dome(a, p, s * (r + 0.08), 0.065 + h * 0.78, 0.04, 0.16, 0.14, c.shade, 18)
      sashWindow(a, p, s * (r + 0.08), 0.076 + h * 0.42, 0.196, 0.115, h * 0.32, c)
    }
  }
  if (level === 3) {
    a.balcony(p, 0, roofY + 0.01, r * 0.9, r * 1.1, 0.1, a.gold, a.warmStone)
    marqueeBulbs(a, p, 0, roofY + 0.01, r + 0.04, r * 1.1, 6)
  }
  mirrorGlobe(a, p, 0, roofY + 0.34 + level * 0.055, -0.02, 0.107 + level * 0.02)
}

function buildPenthouseSuite(a, p, level, c) {
  const w = [0, 0.72, 0.88, 1.02][level]
  const h = [0, 0.38, 0.5, 0.64][level]
  a.bevelBlock(p, w + 0.18, 0.76, 0.075, 0.14, 0.025, a.warmStone, 0, 0.038, 0)
  // Fairytale crystal castle round tower villa
  a.box(p, w * 0.86, h, 0.48, c.wall, 0, 0.065 + h * 0.5, -0.03, 0.07, 4)
  const roofY = 0.065 + h
  a.bevelBlock(p, w * 0.94, 0.54, 0.08, 0.12, 0.03, c.paint, 0, roofY + 0.02, -0.03, 4)
  // A planted roof terrace with a stepped parapet beside the tower.
  const terraceX = level === 1 ? -w * 0.187 : w * 0.097
  if (level < 3) {
    a.box(p, w * 0.31, 0.022, 0.223, a.surface('pavers'), terraceX, roofY + 0.071, -0.072, 0.007, 2)
    for (const s of [-1, 1]) {
      a.box(p, 0.021, 0.059, 0.252, c.trim, terraceX + s * w * 0.161, roofY + 0.085, -0.071, 0.006, 2)
      a.box(p, 0.022, 0.065, 0.023, a.warmStone, terraceX + s * w * 0.161, roofY + 0.093, 0.054, 0.006, 2)
    }
    a.box(p, w * 0.345, 0.045, 0.02, c.trim, terraceX, roofY + 0.084, -0.193, 0.006, 2)
  }
  a.archedWindow(p, 0, 0.08 + h * 0.38, 0.215, 0.2, h * 0.5, a.warmGlass, a.gold)
  // Round corner turret
  const turretX = level === 1 ? 0.26 : -w * 0.42
  a.cylinder(p, 0.16, 0.175, h + 0.18, c.bright, turretX, 0.065 + (h + 0.18) * 0.5, 0.04, 20)
  towerWindows(a, p, turretX, 0.04, h + 0.135, c.trim, 0.165)
  a.cylinder(p, 0.01, 0.19, 0.26, c.roof, turretX, 0.065 + h + 0.3, 0.04, 20)
  a.orb(p, 0.045, a.gold, turretX, 0.065 + h + 0.44, 0.04)
  a.cylinder(p, 0.009, 0.012, 0.12, a.gold, turretX, h + 0.552, 0.04, 8)
  const vane = movingPart(p, turretX, h + 0.603, 0.04, (needle, t) => {
    needle.rotation.y = Math.sin(t * 0.51) * 0.81 + Math.sin(t * 1.11) * 0.13
  })
  a.rod(vane, [-0.148, 0, 0], [0.158, 0, 0], 0.011, a.gold)
  a.prism(vane, [[0.102, 0.038], [0.176, 0], [0.102, -0.038]], 0.02, a.gold, 0, 0, 0, 0.003, 2)
  a.prism(vane, [[-0.16, 0.037], [-0.094, 0.013], [-0.094, -0.013], [-0.16, -0.037]], 0.019, c.paint, 0, 0, 0, 0.002, 2)
  if (level >= 2) {
    a.balcony(p, 0.06, 0.08 + h * 0.65, 0.25, w * 0.6, 0.12, a.gold, a.warmStone)
    a.scallopedAwning(p, 0.06, 0.08 + h * 0.88, 0.25, w * 0.58, 0.14, c.paint, c.trim, 5)
  }
  if (level === 3) {
    a.cylinder(p, 0.16, 0.175, h + 0.18, c.bright, w * 0.42, 0.065 + (h + 0.18) * 0.5, 0.04, 20)
    towerWindows(a, p, w * 0.42, 0.04, h + 0.135, c.trim, 0.165)
    a.cylinder(p, 0.01, 0.19, 0.26, c.roof, w * 0.42, 0.065 + h + 0.3, 0.04, 20)
    a.orb(p, 0.045, a.gold, w * 0.42, 0.065 + h + 0.44, 0.04)
    dome(a, p, 0, roofY + 0.06, -0.03, w * 0.3, 0.22, c.shade, 20)
  }
}

function buildVelvetPalace(a, p, level, c) {
  const w = [0, 0.76, 0.94, 1.08][level]
  const h = [0, 0.38, 0.52, 0.68][level]
  const velvetRed = a.glaze('#d4446e', { roughness: 0.32, clearcoat: 0.68 })
  a.bevelBlock(p, w + 0.2, 0.78, 0.08, 0.14, 0.026, a.warmStone, 0, 0.04, 0)
  a.box(p, w * 0.84, h, 0.5, c.wall, 0, 0.07 + h * 0.5, -0.02, 0.08, 4)
  const roofY = 0.07 + h
  a.archedWindow(p, 0, 0.09 + h * 0.36, 0.235, 0.22, h * 0.55, a.warmGlass, a.gold)
  // Crimson velvet entrance drapes
  for (const s of [-1, 1]) {
    const drape = a.orb(p, 0.08, velvetRed, s * 0.13, 0.09 + h * 0.36, 0.245)
    drape.scale.set(0.6, h * 3.0, 0.4)
  }
  dome(a, p, 0, roofY, -0.02, w * 0.36, 0.26 + level * 0.04, a.surface('roof', '#e2557c'), 24)
  a.ring(p, w * 0.38, 0.02, a.gold, 0, roofY + 0.01, -0.02)
  for (const s of [-1, 1]) {
    sashWindow(a, p, s * w * 0.294, 0.082 + h * 0.52, 0.232, w * 0.122, h * 0.32, c)
  }
  if (level >= 2) {
    for (const s of [-1, 1]) {
      a.cylinder(p, 0.15, 0.165, h * 0.95, c.bright, s * w * 0.46, 0.07 + h * 0.47, 0.02, 18)
      dome(a, p, s * w * 0.46, 0.07 + h * 0.95, 0.02, 0.175, 0.16, c.shade, 18)
      sashWindow(a, p, s * (w * 0.46 + 0.061), 0.07 + h * 0.68, 0.17, 0.112, 0.139, c, s * 0.38)
    }
    a.balcony(p, 0, 0.07 + h * 0.7, 0.26, w * 0.54, 0.11, a.gold, a.warmStone)
  }
  if (level === 3) {
    marqueeBulbs(a, p, 0, roofY + 0.01, 0.29, w * 0.6, 7)
    a.cylinder(p, 0.15, 0.17, 0.16, a.gold, 0, roofY + 0.26, -0.02, 20)
  }
  palaceParterre(a, p, 0.303, level, c)
  const crownY = roofY + (level === 3 ? 0.36 : 0.27 + level * 0.03)
  p.userData.crownAnchor = { x: 0, y: crownY, z: -0.02, scale: 0.72 + level * 0.18 }
}

const byTile = {
  1: buildDressingRoom,
  3: buildAromaSalon,
  5: buildPhotoStudio,
  8: buildCocktailBar,
  10: buildMoonSpa,
  12: buildHotSpring,
  15: buildNeonBoutique,
  17: buildMasqueradeHall,
  19: buildVelvetBooth,
  22: buildMirrorBallroom,
  24: buildPenthouseSuite,
  26: buildVelvetPalace,
}
const fallbackMakers = [buildDressingRoom, buildCocktailBar, buildNeonBoutique, buildVelvetPalace]

export function buildDistrict(a, p, group, level, tile = 0) {
  const pal = palette[group] || palette[0]
  const c = {
    wall: a.surface('plaster', pal.wall),
    roof: a.surface('roof', pal.paint),
    roofShade: a.surface('roof', pal.shade),
    paint: a.glaze(pal.paint, { roughness: 0.25, clearcoat: 0.72 }),
    bright: a.glaze(pal.bright, { roughness: 0.3, clearcoat: 0.58 }),
    shade: a.glaze(pal.shade, { roughness: 0.28, clearcoat: 0.65 }),
    trim: a.porcelain,
  }
  const builder = byTile[tile] || fallbackMakers[group] || buildDressingRoom
  builder(a, p, level, c)
  // Each shared roof mesh receives its own unwrapped coordinates once, before material batching.
  p.traverse((mesh) => {
    if (!mesh.isMesh || mesh.material.name !== 'Island roof' || mesh.userData.roofMapped) return
    const original = mesh.geometry
    mesh.geometry = a.geom('estate:roof-tiles:' + original.uuid, () => {
      const g = original.clone(),
        uv = g.attributes.uv
      const round = original.type === 'LatheGeometry' || original.type === 'CylinderGeometry'
      for (let i = 0; i < uv.count; i++)
        uv.setXY(i, uv.getX(i) * (round ? 2.75 : 1.9), uv.getY(i) * (round ? 1.18 : 1.85))
      return g
    })
  })
}

export { crownSculpt }
