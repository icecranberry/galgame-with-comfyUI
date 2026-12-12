import * as T from 'three'
import { windowShadows } from './windowShadows.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
export const PITCH = 2.02
export function windowGlow() {
  const glint = document.createElement('canvas')
  glint.width = glint.height = 128
  const g = glint.getContext('2d'),
    ramp = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [t, c] of [
    [0, '#ffecb7'],
    [0.28, '#ffae5460'],
    [0.61, '#fa83391c'],
    [1, '#fa813300'],
  ])
    ramp.addColorStop(t, c)
  g.fillStyle = ramp
  g.fillRect(0, 0, 128, 128)
  const tex = new T.CanvasTexture(glint)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}

// Build one rigid, self-contained piece, in local coordinates. The attic includes the clock and aerial.
export function buildPiece(kind, level, wing, tex) {
  const apt = new T.Group(),
    bulbs = [],
    halos = [],
    hands = []
  // The two facade designs share one local origin at the underside of the floor.
  const j = kind === 'base' ? 0 : level % 2 ? 1 : 2
  const rail = [0x76555a, 0x27626a, 0x516686, 0x965537][(level + wing) % 4]
  const geos = []
  const pi = Math.PI,
    brick = 0xb26148,
    cream = 0xffe2ac,
    ink = 0x282d44,
    roof = wing ? 0x644052 : 0x304865,
    red = 0xce5242,
    wood = 0x874939,
    teal = 0x27626a
  let seed = 87 + level * 401 + wing * 39
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function push(g, col, x, y, z, rx = 0, ry = 0, rz = 0) {
    const g2 = g.index ? g.toNonIndexed() : g
    g2.deleteAttribute('uv')
    g2.rotateX(rx)
    g2.rotateY(ry)
    g2.rotateZ(rz)
    g2.translate(x, y, z)
    const c = new T.Color(col),
      a = new Float32Array(g2.attributes.position.count * 3)
    for (let i = 0; i < a.length; i += 3) c.toArray(a, i)
    g2.setAttribute('color', new T.BufferAttribute(a, 3))
    geos.push(g2)
  }
  const box = (c, x, y, z, w, h, d, ...rot) => push(new T.BoxGeometry(w, h, d), c, x, y, z, ...rot)
  const cylinder = (c, x, y, z, rad, h, ...rot) => push(new T.CylinderGeometry(rad, rad, h, 12), c, x, y, z, ...rot)
  const bud = (c, x, y, z, a, b = a, d = a, ang = 0) =>
    push(new T.IcosahedronGeometry(1, 1).scale(a, b, d), c, x, y, z, 0, 0, ang)
  const disc = (c, x, y, z, rad, d = 0.03) => cylinder(c, x, y, z, rad, d, pi / 2)
  function halo(x, y, z, w, h, i) {
    const m = new T.Sprite(
      new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
    )
    m.position.set(x, y, z)
    m.scale.set(w, h, 1)
    apt.add(m)
    halos.push([m, i])
    return m
  }
  function lamp(x, y, z, w, h, i) {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, 0.06), new T.MeshBasicMaterial({ color: 0xffbd57 }))
    mesh.position.set(x, y, z)
    apt.add(mesh)
    bulbs.push([mesh, i])
    return mesh
  }
  function plant(x, y, z, s) {
    push(new T.CylinderGeometry(0.18 * s, 0.13 * s, 0.28 * s, 9), r() > 0.4 ? brick : cream, x, y + 0.13 * s, z)
    cylinder(wood, x, y + 0.26 * s, z, 0.192 * s, 0.045 * s)
    for (let j = 0; j < 6; j++)
      bud(
        [0x407766, 0x73a565, 0x94b355][j % 3],
        x + (r() - 0.5) * 0.34 * s,
        y + (0.34 + 0.22 * r()) * s,
        z + (r() - 0.5) * 0.28 * s,
        0.072 * s,
        (0.17 + r() * 0.09) * s,
        0.072 * s,
        (r() - 0.5) * 2.25,
      )
  }
  function windowUnit(x, y, w, h, i) {
    box(wood, x, y, 1.88, w + 0.24, h + 0.22, 0.19)
    box(ink, x, y, 1.99, w + 0.1, h + 0.1, 0.09)
    lamp(x, y, 2.045, w, h, i)
    halo(x, y, 2.145, w * 2.3, h * 2.3, i)
    for (const s of [-1, 1]) {
      box(0x995042, x + s * (w / 2 - 0.082), y, 2.11, 0.135, h, 0.047)
      box(cream, x + s * (w / 2 + 0.045), y, 2.11, 0.055, h + 0.17, 0.065)
    }
    box(wood, x, y, 2.11, 0.057, h, 0.077)
    box(wood, x, y + h * 0.21, 2.11, w, 0.051, 0.077)
    box(cream, x, y - h / 2 - 0.08, 2.03, w + 0.33, 0.095, 0.38)
    box(roof, x, y + h / 2 + 0.127, 2.01, w + 0.36, 0.079, 0.38)
    for (let j = 0; j < 5; j++)
      box(j % 2 ? wood : 0x43635e, x - w * 0.35 + j * 0.1, y - h * 0.5 + 0.08, 2.105, 0.075, 0.13 + 0.09 * r(), 0.04)
  }

  if (kind === 'roof') {
    // Gabled tiled roof
    const tri = new T.Shape()
    tri.moveTo(-2.68, 0)
    tri.lineTo(0, 1.35)
    tri.lineTo(2.68, 0)
    push(new T.ExtrudeGeometry(tri, { depth: 3.6, bevelEnabled: false }), cream, 0, 6.23, -1.8)
    box(wood, 0, 6.23, 0, 5.9, 0.19, 3.95)
    for (const s of [-1, 1]) {
      const ang = -s * 0.46365
      box(ink, s * 1.5, 6.91, 0, 3.47, 0.23, 4.42, 0, 0, ang)
      for (let j = 0; j < 11; j++) {
        const x = 0.127 + j * 0.285
        box(
          (wing ? [0x753f4b, 0x995653, 0xa36159] : [0x324764, 0x405678, 0x436284])[j % 3],
          s * x,
          7.78 - 0.5 * x,
          0,
          0.36,
          0.13,
          4.42,
          0,
          0,
          ang,
        )
      }
      for (let j = -7; j <= 7; j++) box(roof, s * 1.52, 7.09, j * 0.3, 3.46, 0.08, 0.069, 0, 0, ang)
      box(wood, s * 1.52, 6.93, 2.23, 3.48, 0.19, 0.12, 0, 0, ang)
      box(cream, s * 1.52, 7.02, 2.29, 3.48, 0.045, 0.05, 0, 0, ang)
      cylinder(ink, 3.1 * s, 6.17, 0, 0.094, 4.49, pi / 2)
    }
    cylinder(ink, 0, 7.82, 0, 0.122, 4.56, pi / 2)
    box(brick, 1.97, 7.22, -0.65, 0.64, 1.96, 0.72)
    box(ink, 1.97, 8.21, -0.65, 0.77, 0.17, 0.83)
    for (let j = 0; j < 5; j++) box(0xdd926b, 1.97, 7.01 + 0.21 * j, -0.651, 0.655, 0.035, 0.733)
    disc(wood, 0, 6.87, 1.85, 0.42, 0.15)
    disc(ink, 0, 6.87, 1.95, 0.334)
    disc(cream, 0, 6.87, 1.97, 0.274)
    for (const [k, len] of [0.151, 0.222].entries()) {
      const geo = new T.BoxGeometry(k ? 0.024 : 0.035, len, 0.025)
      geo.translate(0, len / 2, 0)
      const hand = new T.Mesh(geo, new T.MeshBasicMaterial({ color: k ? 0xa04235 : ink }))
      hand.position.set(0, 6.87, 2.011 + k * 0.02)
      apt.add(hand)
      hands.push(hand)
    }
    // Crossbars and radio aerial
    cylinder(ink, -1.35, 7.49, -0.73, 0.026, 2.17)
    for (let k = 0; k < 3; k++) {
      box(ink, -1.35, 8.09 + k * 0.19, -0.73, 1.01 - k * 0.14, 0.034, 0.046, 0, 0.36)
    }
  } else {
    const y = 0.37 + PITCH * j
    box(j === 0 ? teal : [0xe9c599, 0xecd2b7, 0xe6b69a, 0xebc8b2][level % 4], 0, y + 0.94, 0, 5.36, 1.88, 3.6)
    box(ink, 0, y - 0.015, 0, 5.62, 0.15, 3.87)
    box(j === 0 ? 0x7e888c : wood, 0, y + 0.078, 0, 5.54, 0.08, 3.8)
    for (let s of [-1, 1]) {
      box(wood, s * 2.59, y + 0.95, 1.82, 0.15, 1.92, 0.15)
      box(wood, s * 2.59, y + 0.95, -1.81, 0.14, 1.92, 0.14)
    }
    for (let k = 0; k < 7; k++) box(j === 0 ? 0x204857 : 0xc69875, 0, y + 0.35 + 0.225 * k, 1.806, 5.22, 0.016, 0.012)

    if (kind === 'base') {
      // Stone foundation, steps, paving and clapboard
      box(ink, 0, -0.25, 0, 7.85, 0.44, 6.35)
      box(0x607289, 0, -0.02, 0, 7.96, 0.14, 6.46)
      for (let i = 0; i < 13; i++)
        for (let j = 0; j < 3; j++)
          box(
            [0x88939a, 0x7e8c99, 0x97a2a3][Math.floor(r() * 3)],
            (i - 6) * 0.602,
            0.065,
            1.9 + 0.51 * j,
            0.591,
            0.07,
            0.497,
          )
      box(ink, 0, 0.27, 0, 5.54, 0.5, 3.7)
      // Common kitchen, striped canopy and porch
      windowUnit(-0.93, 1.32, 2.43, 1.04, 2)
      box(ink, 1.54, 1.28, 1.92, 1.21, 1.95, 0.3)
      box(wood, 1.54, 1.29, 2.11, 1, 1.81, 0.13)
      lamp(1.54, 1.52, 2.19, 0.78, 0.99, 2)
      box(wood, 1.54, 1.52, 2.24, 0.045, 1, 0.036)
      box(wood, 1.54, 1.58, 2.24, 0.8, 0.044, 0.036)
      bud(cream, 1.17, 1.02, 2.258, 0.071)
      for (let j = 0; j < 3; j++) box(0xb6aa98, 1.55, 0.135 + j * 0.09, 2.69 - 0.225 * j, 1.49, 0.108, 0.5)
      for (let j = 0; j < 16; j++) {
        const col = j % 2 ? 0xf4dbb9 : 0xd45443,
          x = (j - 7.5) * 0.314
        box(col, x, 2.155, 2.265, 0.315, 0.09, 0.95, 0.376)
        box(col, x, 1.934, 2.69, 0.316, 0.16, 0.084)
        disc(col, x, 1.856, 2.69, 0.157, 0.088)
      }
      plant(-2.36, 0.108, 2.51, 1.4)
      plant(0.43, 0.108, 2.4, 0.94)
      cylinder(ink, -3.18, 1.37, 2.41, 0.067, 2.63)
      cylinder(ink, -3.18, 0.26, 2.41, 0.18, 0.34)
      cylinder(ink, -3.18, 2.48, 2.41, 0.22, 0.1)
      cylinder(ink, -3.18, 3.04, 2.41, 0.3, 0.12)
      lamp(-3.18, 2.73, 2.43, 0.335, 0.47, 3)
      halo(-3.18, 2.73, 2.55, 1.94, 2.31, 3)
      for (const s of [-1, 1]) cylinder(ink, -3.18 + s * 0.176, 2.75, 2.458, 0.023, 0.5)
      push(new T.ConeGeometry(0.35, 0.32, 6), teal, -3.18, 3.23, 2.41)
      box(red, 3.22, 0.83, 2.34, 0.52, 0.7, 0.45)
      box(ink, 3.22, 0.962, 2.575, 0.395, 0.058, 0.023)
      box(cream, 3.22, 0.746, 2.575, 0.29, 0.14, 0.023)
      cylinder(wood, 3.22, 0.37, 2.34, 0.07, 0.56)
    } else {
      for (const s of [-1, 1]) windowUnit(s * 1.19, 1.34 + PITCH * j, 1.64, j === 1 ? 1.21 : 1.1, level)
      if (j === 1) {
        // Balcony, pots & casements
        box(ink, 0, 2.57, 2.25, 4.98, 0.16, 1.04)
        box(wood, 0, 2.64, 2.24, 4.91, 0.05, 1)
        for (let j = -9; j <= 9; j++) box(rail, j * 0.262, 2.96, 2.69, 0.04, 0.66, 0.044)
        for (const s of [-1, 1]) {
          box(rail, 2.395 * s, 3.27, 2.25, 0.07, 0.086, 0.91)
          box(ink, 2.395 * s, 2.96, 2.68, 0.08, 0.74, 0.085)
        }
        box(rail, 0, 3.27, 2.69, 4.93, 0.09, 0.075)
        box(cream, 0, 3.32, 2.69, 4.93, 0.025, 0.075)
        for (let j of [-2, -1.55, 1.12, 1.57, 2]) plant(j, 2.675, 2.363, 0.8 + r() * 0.52)
      } else {
        for (const s of [-1, 1]) {
          box(brick, 1.18 * s, 4.69, 2.26, 1.35, 0.22, 0.29)
          for (let j = -4; j <= 4; j++) {
            bud(0x548445, 1.18 * s + j * 0.136, 4.86, 2.26, 0.13, 0.14, 0.115)
            bud(
              [red, 0xe58994, cream, 0xffb739, 0xb3b1e9][(j + 6 + level) % 5],
              1.18 * s + j * 0.136,
              4.945 + r() * 0.08,
              2.36,
              0.062,
            )
          }
        }
      }
    }
    for (const s of [-1, 1]) {
      cylinder(roof, 2.83 * s, 1.38 + PITCH * j, 1.53, 0.063, 2.026)
      const y = 1.34 + j * 2.02
      box(ink, s * 2.72, y, -0.23, 0.15, 1.28, 1.69)
      const m = lamp(s * 2.81, y, -0.23, 1.49, 1.13, 2 - j)
      m.rotation.y = pi / 2
      box(wood, s * 2.86, y, -0.23, 0.076, 1.15, 0.067)
      box(wood, s * 2.86, y + 0.17, -0.23, 0.068, 0.064, 1.59)
      box(roof, s * 2.86, y + 0.69, -0.23, 0.46, 0.13, 1.91)
      box(wood, s * 2.86, y - 0.62, -0.23, 0.35, 0.085, 1.74)

      if (kind === 'base') {
        for (let j = 0; j < 7; j++)
          bud([0x427e65, 0x367255, 0x749648][j % 3], 3.28 * s, 0.21, -1.8 + j * 0.5, 0.43, 0.36 + r() * 0.3, 0.5)
      }
      for (let k = 0; k < 11; k++) {
        const y = 2.25 + PITCH * j - k * 0.176
        const x = s * (2.47 + 0.08 * Math.sin(k / 2 + level))
        bud(k % 2 ? 0x477b63 : 0x799952, x, y, 1.97, 0.17 + 0.09 * r(), 0.17, 0.12, k * 0.66)
        if (k % 3 === 0) bud(0x628b46, x - 0.198 * s, y - 0.136, 1.969, 0.127, 0.165, 0.09, -s * 0.88)
      }
    }
  }
  const wall = new T.Mesh(
    mergeGeometries(geos),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, flatShading: true }),
  )
  wall.castShadow = true
  wall.receiveShadow = true
  apt.add(wall)
  geos.forEach((g) => g.dispose())
  const anchor = new T.Group()
  apt.position.y = kind === 'roof' ? -PITCH * 2 - 0.37 : -PITCH * j - 0.37
  anchor.add(apt)
  const windows = kind === 'room' ? windowShadows(apt, 1.34 + PITCH * j, j === 1 ? 1.21 : 1.1) : null
  function light(state, hour) {
    const occupied = windows ? state?.light === 'on' : Boolean(state)
    const dim = windows && state?.light === 'dim'
    windows?.set(state)
    const day = hour >= 6 && hour < 18
    for (const [m, i] of bulbs) {
      const lit = kind === 'base' && i === 3 ? !day : occupied
      m.material.color.set(dim ? 0xee9b59 : lit ? (day ? 0xffdb95 : 0xffcb68) : day ? 0x789cae : 0x243858)
    }
    for (const [m, i] of halos) {
      const lit = kind === 'base' && i === 3 ? !day : occupied
      m.material.opacity = dim ? 0.15 : lit ? (day ? 0.28 : 0.72) : 0
    }
    if (hands.length) {
      hands[0].rotation.z = (-Math.PI * (hour % 12)) / 6
      hands[1].rotation.z = -Math.PI * 2 * (hour % 1)
    }
  }
  return { anchor, light, wall, windows }
}
