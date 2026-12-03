import * as T from 'three'
import { movingPart } from './miniatureMotion.js'

function framedOval(a, parent, x, y, z, width, height, face, frame) {
  const disc = a.cylinder(parent, 0.5, 0.5, 0.027, face, x, y, z, 28)
  disc.rotation.x = Math.PI / 2
  disc.scale.set(width, 1, height)
  const edge = a.ring(parent, 0.5, 0.035, frame, x, y, z + 0.016, false)
  edge.scale.set(width, height, Math.min(width, height))
}

export function vanityMirror(a, p, x, y, z, level) {
  const glass = a.glaze('#a4e7ed', { metalness: 0.33, roughness: 0.09 })
  framedOval(a, p, x, y, z, 0.172, 0.222, glass, a.gold)
  for (const s of [-1, 1]) {
    a.rod(p, [x + s * 0.092, y - 0.024, z], [x + s * 0.1, y - 0.127, z + 0.02], 0.009, a.gold)
    a.orb(p, 0.015, a.warmGlass, x + s * 0.103, y + 0.028, z + 0.014)
  }
  a.box(p, 0.249, 0.027, 0.094, a.cream, x, y - 0.115, z + 0.015, 0.011, 2)
  if (level >= 2) a.orb(p, 0.02, a.glaze('#ed789b'), x - 0.093, y - 0.088, z + 0.022)
}

export function flowerTrellis(a, p, x, y, z, c, level) {
  const arches = a.geom('estate:trellis-arch', () => new T.TorusGeometry(0.114, 0.01, 5, 16, Math.PI))
  const green = a.mat('#519c77')
  const bloom = a.glaze('#f6a1b6')
  for (let j = 0; j < (level === 3 ? 3 : 2); j++) {
    const pz = z - j * 0.09
    for (const s of [-1, 1]) a.cylinder(p, 0.009, 0.011, 0.189, c.trim, x + s * 0.114, y + 0.094, pz, 7)
    a.object(p, arches, c.trim, x, y + 0.189, pz)
  }
  for (let k = 0; k < 7; k++) {
    const t = (k / 6) * Math.PI
    const leaf = a.orb(
      p,
      0.031,
      k % 2 ? green : bloom,
      x + Math.cos(t) * 0.118,
      y + 0.187 + Math.sin(t) * 0.116,
      z + 0.014,
    )
    leaf.scale.set(1, 0.75, 0.85)
  }
}

export function studioTripod(a, p, x, y, z) {
  const shift = [-0.1, 0.08, -0.01],
    depth = [0.06, 0.075, -0.09]
  for (let j = 0; j < shift.length; j++)
    a.rod(p, [x + shift[j], y, z + depth[j]], [x, y + 0.18, z], 0.012, a.wood, 0.009)
  const base = a.glaze('#334f67'),
    lens = a.glaze('#8bd5e3')
  a.box(p, 0.15, 0.1, 0.095, base, x, y + 0.212, z, 0.015, 3)
  for (let j = 0; j < 3; j++)
    a.box(p, 0.1 - j * 0.012, 0.08 - j * 0.009, 0.019, a.dark, x, y + 0.21, z + 0.05 + j * 0.017, 0.006, 2)
  framedOval(a, p, x, y + 0.211, z + 0.096, 0.06, 0.06, lens, a.gold)
}

export function cocktailTerrace(a, p, x, y, z, c, level) {
  a.box(p, 0.3, 0.024, 0.09, a.wood, x, y + 0.11, z, 0.009, 2)
  const colors = [a.glaze('#e48a77'), a.turquoise, a.glaze('#f3bd68')]
  for (let i = 0; i < 3; i++) {
    const px = x - 0.085 + 0.065 * i,
      height = 0.042 + (i % 2) * 0.022
    a.cylinder(p, 0.014, 0.017, height, colors[i], px, y + 0.124 + height / 2, z, 10)
    a.cylinder(p, 0.007, 0.01, 0.025, colors[i], px, y + 0.134 + height, z, 8)
  }
  for (let i = 0; i < Math.min(2, level); i++) {
    const px = x + i * 0.14 - 0.03
    a.cylinder(p, 0.013, 0.034, 0.076, a.gold, px, y + 0.04, z + 0.106, 10)
    a.cylinder(p, 0.044, 0.046, 0.025, c.shade, px, y + 0.086, z + 0.106, 16)
  }
}

export function lunarFinial(a, p, x, y, z, level) {
  const shape = new T.Shape()
  shape.moveTo(0.085, 0.105)
  shape.bezierCurveTo(-0.101, 0.154, -0.177, -0.062, -0.048, -0.112)
  shape.bezierCurveTo(0.03, -0.145, 0.11, -0.089, 0.122, -0.041)
  shape.bezierCurveTo(-0.01, -0.116, -0.087, 0.034, 0.085, 0.105)
  const moon = a.object(
    p,
    a.geom(
      'estate:crescent',
      () =>
        new T.ExtrudeGeometry(shape, {
          depth: 0.026,
          bevelEnabled: true,
          bevelSegments: 2,
          bevelThickness: 0.008,
          bevelSize: 0.008,
          curveSegments: 9,
        }),
    ),
    a.gold,
    x,
    y,
    z,
  )
  moon.rotation.x = -0.36
  moon.scale.setScalar(0.75 + level * 0.18)
  a.orb(p, 0.024, a.porcelain, x + 0.074, y + 0.04, z + 0.028)
}

export function cedarBath(a, p, x, z, r, c, level) {
  const cedar = a.mat('#bd895d', 0.01, 0.67)
  for (let i = 0; i < 20; i++) {
    const t = (i * Math.PI) / 10
    a.cylinder(
      p,
      0.007,
      0.009,
      0.098,
      cedar,
      x + Math.sin(t) * (r + 0.031),
      0.133,
      z + Math.cos(t) * (r + 0.031),
      6,
    )
  }
  a.ring(p, r + 0.037, 0.009, a.dark, x, 0.112, z)
  a.ring(p, r + 0.018, 0.008, a.gold, x, 0.183, z)
  const dye = a.glaze('#678fac')
  for (let j = 0; j < 3; j++)
    a.box(p, 0.061, 0.088, 0.017, dye, -0.18 + j * 0.064, 0.27 + (level - 1) * 0.04, 0.096, 0.005, 2)
  a.box(p, 0.237, 0.018, 0.023, c.trim, -0.116, 0.319 + (level - 1) * 0.04, 0.092, 0.005, 2)
}

export function boutiqueShowcase(a, p, x, y, z, c) {
  const highlight = a.glaze('#f29b95'),
    velvet = a.glaze('#eee0cf')
  a.box(p, 0.17, 0.205, 0.037, c.shade, x, y + 0.102, z, 0.026, 3)
  a.box(p, 0.141, 0.17, 0.019, a.surface('windows', '#ffe6cc'), x, y + 0.101, z + 0.024, 0.019, 3)
  a.lathe(
    p,
    [
      [0.05, 0],
      [0.053, 0.017],
      [0.027, 0.06],
      [0.049, 0.094],
      [0.038, 0.106],
      [0.014, 0.108],
    ],
    highlight,
    x,
    y + 0.037,
    z + 0.044,
    16,
  )
  a.orb(p, 0.018, velvet, x, y + 0.159, z + 0.044)
}

export function loungeSofa(a, p, x, y, z, c, scale = 1) {
  const group = new T.Group()
  group.position.set(x, y, z)
  group.scale.setScalar(scale)
  p.add(group)
  const velvet = a.glaze('#c46b6b', { roughness: 0.65, clearcoat: 0.16 })
  a.box(group, 0.24, 0.051, 0.127, c.shade, 0, 0.03, 0, 0.018, 3)
  a.box(group, 0.22, 0.04, 0.114, velvet, 0, 0.063, 0, 0.018, 3)
  a.box(group, 0.214, 0.096, 0.044, velvet, 0, 0.089, -0.055, 0.02, 3)
  for (const s of [-1, 1]) a.box(group, 0.031, 0.08, 0.12, c.paint, s * 0.113, 0.069, 0, 0.013, 3)
  for (const s of [-1, 0, 1]) a.orb(group, 0.007, a.gold, s * 0.062, 0.101, -0.029)
}

export function mirrorGlobe(a, p, x, y, z, r) {
  // Separate mirror tiles follow the curved shell. The narrow seams remain visible at inspection zoom.
  const ball = movingPart(p, x, y, z, (part, t) => {
    part.rotation.y = t * 0.57
  })
  a.orb(ball, r * 0.98, a.mat('#617a9c', 0.38, 0.32))
  a.cylinder(p, r * 0.19, r * 0.29, r * 0.53, a.gold, x, y - r * 0.98, z, 12)
  const shades = ['#f0e8fd', '#a6d8e3', '#c1bcf0', '#d4e3fa']
  const rings = 6,
    columns = 12
  for (let color = 0; color < shades.length; color++) {
    const geo = a.geom('estate:mirror-globe:' + color, () => {
      const positions = [],
        uv = [],
        indices = []
      for (let row = 0; row < rings; row++)
        for (let col = 0; col < columns; col++) {
          if ((3 * row + col + Math.floor(col / 3)) % 4 !== color) continue
          const k = positions.length / 3
          for (const [ds, dt] of [
            [0.03, 0.035],
            [0.97, 0.035],
            [0.97, 0.965],
            [0.03, 0.965],
          ]) {
            const longitude = ((col + ds) * Math.PI * 2) / columns,
              latitude = ((row + dt) * Math.PI) / rings
            positions.push(
              Math.sin(latitude) * Math.sin(longitude),
              Math.cos(latitude),
              Math.sin(latitude) * Math.cos(longitude),
            )
            uv.push(ds, dt)
          }
          indices.push(k, k + 2, k + 1, k, k + 3, k + 2)
        }
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
      g.setIndex(indices)
      g.computeVertexNormals()
      return g
    })
    const tiles = a.object(
      ball,
      geo,
      a.glaze(shades[color], { metalness: 0.36, roughness: 0.13, clearcoat: 0.85 }),
    )
    tiles.scale.setScalar(r)
  }
}

export function towerWindows(a, p, x, z, h, wall, radius) {
  for (const angle of [-0.86, 0, 0.86]) {
    const g = new T.Group()
    g.position.set(x + Math.sin(angle) * radius, h, z + Math.cos(angle) * radius)
    g.rotation.y = angle
    p.add(g)
    a.archedWindow(g, 0, 0, 0, 0.065, 0.136, a.warmGlass, wall)
  }
}

export function palaceParterre(a, p, z, level, c) {
  a.bevelBlock(p, 0.46, 0.13, 0.03, 0.042, 0.01, a.warmStone, 0, 0.085, z, 2)
  a.box(p, 0.176, 0.009, 0.135, c.shade, 0, 0.105, z, 0.003, 2)
  for (const s of [-1, 1]) {
    a.cylinder(p, 0.019, 0.03, 0.105, a.gold, s * 0.172, 0.148, z + 0.035, 10)
    a.orb(p, 0.03, a.warmGlass, s * 0.172, 0.21, z + 0.035)
  }
  if (level >= 2) {
    for (const s of [-1, 1]) {
      const rosette = a.orb(p, 0.048, c.paint, s * 0.135, 0.27 + (level - 2) * 0.063, z - 0.06)
      rosette.scale.z = 0.39
    }
  }
}
