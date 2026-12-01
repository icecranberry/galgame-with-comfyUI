import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { LAMP_LAYER } from './atelierOptics.js'

const TAU = Math.PI * 2,
  HALF = Math.PI / 2
export function put(parent, geometry, material, x = 0, y = 0, z = 0) {
  const obj = new T.Mesh(geometry, material)
  obj.position.set(x, y, z)
  obj.castShadow = obj.receiveShadow = true
  parent.add(obj)
  return obj
}
const group = (parent, x = 0, y = 0, z = 0) => {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
export function box(p, m, x, y, z, w, h, d, r = 0.035) {
  return put(p, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w * 0.42, h * 0.42, d * 0.42)), m, x, y, z)
}
function turned(p, m, x, y, z, profile, n = 48) {
  return put(
    p,
    new T.LatheGeometry(
      profile.map(([u, v]) => new T.Vector2(u, v)),
      n
    ),
    m,
    x,
    y,
    z
  )
}
function piping(p, m, pts, r, segments = 18) {
  return put(
    p,
    new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v))), segments, r, 6, false),
    m
  )
}
function hoop(p, m, x, y, z, r, wire, flat = true) {
  const a = put(p, new T.TorusGeometry(r, wire, 7, 48), m, x, y, z)
  if (flat) a.rotation.x = HALF
  return a
}
function pin(p, m, x, y, z, r = 0.05, angle = 0) {
  const a = group(p, x, y, z)
  a.rotation.y = angle
  const cap = turned(
    a,
    m.brass,
    0,
    0,
    0,
    [
      [0.002, 0],
      [r * 0.82, 0],
      [r, 0.008],
      [r * 0.91, 0.017],
      [r * 0.7, 0.024],
      [0.001, 0.026]
    ],
    16
  )
  cap.rotation.x = HALF
  const slit = box(a, m.ink, 0, 0, 0.026, 1.06 * r, 0.013, 0.003, 0.003)
  slit.rotation.z = 0.35
}
function solidHex(outer, inner, height) {
  const polygon = (r) =>
    Array.from({ length: 6 }, (_, i) => new T.Vector2(r * Math.cos((i * TAU) / 6), r * Math.sin((i * TAU) / 6)))
  const shape = new T.Shape(polygon(outer))
  shape.holes.push(new T.Path(polygon(inner).reverse()))
  const geo = new T.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.014,
    bevelThickness: 0.012
  })
  geo.rotateX(-HALF)
  return geo
}
// Static fittings with the same finish travel as one draw call. Movable axes and hit targets stay independent.
export function batch(root) {
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert(),
    bins = new Map()
  root.traverse((o) => {
    if (
      o === root ||
      !o.isMesh ||
      o.material?.isShaderMaterial ||
      !o.geometry?.attributes.normal
    )
      return
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld))
    if (!bins.has(o.material)) bins.set(o.material, [])
    bins.get(o.material).push([o, geo])
  })
  for (const [mat, rows] of bins) {
    const merged = mergeGeometries(rows.map((v) => v[1]))
    if (merged) {
      for (const [o] of rows) {
        o.removeFromParent()
        o.geometry.dispose()
      }
      put(root, merged, mat)
    }
    for (const [, geo] of rows) geo.dispose()
  }
}
export function contact(p, material, x, z, rx, rz, y = 0.009) {
  const patch = put(p, new T.PlaneGeometry(rx * 2, rz * 2), material, x, y, z)
  patch.rotation.x = -HALF
  patch.receiveShadow = patch.castShadow = false
  patch.renderOrder = 1
  return patch
}
export function craftShaker(g, m) {
  const fixed = group(g)
  const shell = solidHex(0.746, 0.624, 2.6)
  const { position, normal, uv } = shell.attributes
  // Cut each stave along the grain. The extruder's default coordinates run around the barrel.
  for (let i = 0; i < position.count; i++)
    if (Math.abs(normal.getY(i)) < 0.6) {
      const across = position.getX(i) * normal.getZ(i) - position.getZ(i) * normal.getX(i)
      uv.setXY(i, position.getY(i) * 0.35, across * 0.71 + 0.45)
    }
  put(fixed, shell, m.wood, 0, 0.035, 0)
  put(fixed, solidHex(0.625, 0.596, 2.45), m.aged, 0, 0.08, 0)
  turned(
    fixed,
    m.ink,
    0,
    0.04,
    0,
    [
      [0.001, 0],
      [0.6, 0],
      [0.6, 0.06],
      [0.001, 0.06]
    ],
    6
  )
  for (const [y, r, h] of [
    [0.045, 0.77, 0.08],
    [0.235, 0.785, 0.145],
    [2.32, 0.785, 0.15],
    [2.59, 0.768, 0.068]
  ]) {
    put(fixed, solidHex(r, 0.694, h), m.brass, 0, y, 0)
    for (const j of [0, h - 0.01]) put(fixed, solidHex(r + 0.006, r - 0.035, 0.013), m.aged, 0, y + j, 0)
  }
  for (let i = 0; i < 6; i++) {
    const angle = (i * TAU) / 6 + Math.PI / 6,
      face = group(fixed, 0.651 * Math.cos(angle), 0, 0.651 * Math.sin(angle))
    face.rotation.y = HALF - angle
    for (const sx of [-0.28, 0.28]) {
      box(face, m.aged, sx, 1.34, 0.004, 0.012, 1.8, 0.01, 0.003)
      for (const y of [0.31, 2.4]) pin(face, m, sx, y, 0.045, 0.039)
    }
    if (i !== 1)
      for (const y of [0.58, 2.03]) {
        const d = box(face, m.aged, 0, y, 0.013, 0.08, 0.08, 0.009, 0.012)
        d.rotation.z = Math.PI / 4
      }
  }
  for (const z of [-0.44, 0.44]) box(fixed, m.wood, 0, 2.65, z, 1.06, 0.072, 0.35)
  box(fixed, m.aged, 0, 1.4, 0.674, 0.52, 1.7, 0.068)
  box(fixed, m.lacquer, 0, 1.4, 0.716, 0.448, 1.58, 0.035)
  for (const y of [0.67, 2.13]) pin(fixed, m, 0, y, 0.739, 0.022)
  const cord = [
    [-0.46, 2.4, 0.48],
    [-0.64, 2.3, 0.52],
    [-0.66, 1.92, 0.57],
    [-0.59, 1.73, 0.6],
    [-0.53, 1.91, 0.62],
    [-0.59, 2.18, 0.58],
    [-0.61, 2.36, 0.5]
  ]
  piping(fixed, m.cord, cord, 0.032, 40)
  for (let i = 0; i < 7; i++)
    piping(
      fixed,
      m.cord,
      [
        [-0.6, 1.85, 0.59],
        [-0.59 + (i - 3) * 0.022, 1.59, 0.59],
        [-0.53 + (i - 3) * 0.023, 1.36 + 0.024 * Math.cos(i), 0.6]
      ],
      0.012,
      9
    )
  batch(fixed)
}
export function craftSlot(p, m, x) {
  const g = group(p, x, 0, 3.05)
  box(g, m.wood, 0, 0.073, 0, 2.48, 0.128, 0.57, 0.05)
  box(g, m.aged, 0, 0.127, 0, 2.44, 0.047, 0.53, 0.022)
  box(g, m.indigo, 0, 0.155, 0, 2.26, 0.025, 0.4, 0.015)
  for (const u of [-1.12, 1.12]) box(g, m.brass, u, 0.166, 0, 0.064, 0.028, 0.47, 0.012)
  batch(g)
}
export function craftSlat(g, m, tip) {
  const fixed = group(g)
  box(fixed, m.bamboo, 0, 0, 0, 0.345, 2.18, 0.086, 0.04)
  // The lacquer is on the inscribed face. Only bare bamboo shows until the cup tips.
  box(fixed, tip, 0, 0.9, 0.044, 0.314, 0.312, 0.004, 0.002)
  for (const y of [0.705, 0.736, -0.976]) box(fixed, m.aged, 0, y, 0.044, 0.275, 0.012, 0.004, 0.002)
  const diamond = box(fixed, m.brass, 0, 0.89, 0.048, 0.061, 0.061, 0.009, 0.007)
  diamond.rotation.z = Math.PI / 4
  batch(fixed)
}
const symbols = [
  [
    [-0.15, -0.05],
    [0, 0.12],
    [0.15, -0.05],
    [0, -0.16],
    [-0.15, -0.05]
  ],
  [
    [-0.16, 0.09],
    [0, 0.03],
    [0.16, 0.09],
    [0.16, -0.1],
    [0, -0.17],
    [-0.16, -0.1],
    [-0.16, 0.09]
  ],
  [
    [-0.14, 0.04],
    [-0.06, 0.1],
    [0, 0.02],
    [0.08, 0.1],
    [0.15, 0.04],
    [0, -0.14],
    [-0.14, 0.04]
  ],
  [
    [0, 0.15],
    [0.15, 0],
    [0, -0.15],
    [-0.15, 0],
    [0, 0.15]
  ]
]
export function craftTray(g, m, index) {
  const fixed = group(g),
    colors = [m.lacquer, m.blue, m.ceramic, m.aged]
  turned(
    fixed,
    m.wood,
    0,
    0,
    0,
    [
      [0.001, 0],
      [0.28, -0.012],
      [0.65, 0.055],
      [1.02, 0.185],
      [1.13, 0.29],
      [1.12, 0.365],
      [1.08, 0.4],
      [1.02, 0.38],
      [0.93, 0.285],
      [0.59, 0.175],
      [0.001, 0.14]
    ],
    56
  )
  hoop(fixed, m.brass, 0, 0.367, 0, 1.09, 0.027)
  hoop(fixed, m.aged, 0, 0.185, 0, 0.99, 0.019)
  turned(
    fixed,
    colors[index],
    0,
    0.141,
    0,
    [
      [0.001, 0],
      [0.59, 0.015],
      [0.6, 0.025],
      [0.001, 0.025]
    ],
    48
  )
  hoop(fixed, m.brass, 0, 0.174, 0, 0.45, 0.012)
  piping(
    fixed,
    m.brass,
    symbols[index].map(([x, y]) => [x, 0.18, y]),
    0.017
  )
  box(fixed, m.aged, 0, 0.095, 1.055, 1.05, 0.35, 0.065, 0.045)
  box(fixed, m.paper, 0, 0.097, 1.094, 0.91, 0.267, 0.026, 0.035)
  for (const x of [-0.465, 0.465]) pin(fixed, m, x, 0.1, 1.096, 0.025)
  batch(fixed)
}
export function craftScaleBase(scene, m, x, z) {
  const g = group(scene, x, 0, z)
  turned(
    g,
    m.ink,
    0,
    0.02,
    0,
    [
      [0.01, 0],
      [0.68, 0],
      [0.72, 0.055],
      [0.7, 0.09],
      [0.61, 0.11],
      [0.49, 0.17],
      [0.01, 0.17]
    ],
    40
  )
  hoop(g, m.brass, 0, 0.103, 0, 0.62, 0.025)
  const housing = box(g, m.blue, 0, 0.29, 0.82, 1.02, 0.49, 0.47, 0.09)
  housing.rotation.x = -0.25
  const dial = group(g, 0, 0.31, 1.056)
  dial.rotation.x = -0.25
  const face = turned(
    dial,
    m.paper,
    0,
    0,
    0,
    [
      [0.001, 0],
      [0.219, 0],
      [0.219, 0.014],
      [0.001, 0.014]
    ],
    44
  )
  face.rotation.x = HALF
  hoop(dial, m.brass, 0, 0, 0.015, 0.222, 0.024, false)
  for (let i = 0; i <= 10; i++) {
    const a = (-0.68 + i * 0.136) * Math.PI
    const tick = box(
      dial,
      m.ink,
      Math.sin(a) * 0.165,
      Math.cos(a) * 0.165,
      0.024,
      0.014,
      i % 5 === 0 ? 0.06 : 0.032,
      0.009,
      0.002
    )
    tick.rotation.z = -a
  }
  batch(g)
  const pivot = group(scene, x, 0.31, z + 1.09)
  box(pivot, m.lacquer, 0, 0.071, 0.011, 0.024, 0.15, 0.018, 0.006)
  return pivot
}
export function craftWeight(g, m) {
  turned(
    g,
    m.brass,
    0,
    0,
    0,
    [
      [0.001, -0.08],
      [0.16, -0.08],
      [0.199, -0.064],
      [0.203, -0.036],
      [0.195, -0.015],
      [0.191, 0.04],
      [0.166, 0.073],
      [0.001, 0.073]
    ],
    20
  )
  hoop(g, m.aged, 0, 0.019, 0, 0.195, 0.008)
  turned(
    g,
    m.ceramic,
    0,
    0.067,
    0,
    [
      [0.001, 0],
      [0.139, 0],
      [0.14, 0.012],
      [0.115, 0.024],
      [0.001, 0.024]
    ],
    20
  )
  const diamond = box(g, m.aged, 0, 0.097, 0, 0.059, 0.006, 0.059, 0.003)
  diamond.rotation.y = Math.PI / 4
  batch(g)
}
function reelSpool(g, m, x, y) {
  const wheel = group(g, x, y, 0.33)
  const shape = new T.Shape()
  shape.absarc(0, 0, 0.79, 0, TAU, false)
  for (let i = 0; i < 5; i++) {
    const a = (TAU * i) / 5,
      h = new T.Path()
    h.absarc(0.483 * Math.sin(a), 0.483 * Math.cos(a), 0.196, 0, TAU, true)
    shape.holes.push(h)
  }
  for (const z of [-0.1, 0.09]) {
    put(
      wheel,
      new T.ExtrudeGeometry(shape, {
        depth: 0.024,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.014,
        bevelSegments: 2,
        curveSegments: 12
      }),
      m.brass,
      0,
      0,
      z
    )
    hoop(wheel, m.polished, 0, 0, z + 0.028, 0.76, 0.012, false)
  }
  for (let i = 0; i < 5; i++) {
    const a = (TAU * i) / 5
    hoop(wheel, m.polished, 0.483 * Math.sin(a), 0.483 * Math.cos(a), 0.127, 0.198, 0.009, false)
  }
  const roll = turned(
    wheel,
    m.ink,
    0,
    0,
    -0.082,
    [
      [0.001, 0],
      [0.59, 0],
      [0.6, 0.025],
      [0.6, 0.15],
      [0.001, 0.16]
    ],
    48
  )
  roll.rotation.x = HALF
  for (const r of [0.25, 0.31, 0.38, 0.46, 0.54]) hoop(wheel, m.aged, 0, 0, 0.077, r, 0.006, false)
  hoop(wheel, m.aged, 0, 0, 0.123, 0.155, 0.018, false)
  pin(wheel, m, 0, 0, 0.133, 0.105)
  batch(wheel)
  return wheel
}
export function craftProjector(g, m) {
  const fixed = group(g)
  for (const x of [-1.51, 1.51])
    for (const z of [-0.72, 0.67])
      turned(
        fixed,
        m.ink,
        x,
        0.007,
        z,
        [
          [0.001, 0],
          [0.18, 0],
          [0.2, 0.04],
          [0.15, 0.16],
          [0.001, 0.17]
        ],
        24
      )
  box(fixed, m.wood, 0, 0.223, 0, 3.8, 0.25, 2.03, 0.11)
  box(fixed, m.brass, 0, 0.365, 0, 3.68, 0.065, 1.93, 0.055)
  box(fixed, m.blue, 0, 0.86, -0.04, 2.98, 0.95, 1.29, 0.155)
  box(fixed, m.aged, 0, 0.88, 0.608, 2.68, 0.74, 0.05, 0.068)
  box(fixed, m.blue, 0, 0.89, 0.653, 2.55, 0.635, 0.06, 0.055)
  for (let i = 0; i < 9; i++)
    box(fixed, m.ink, -0.99 + (i % 3) * 0.125, 0.78 + Math.floor(i / 3) * 0.089, 0.695, 0.072, 0.043, 0.024, 0.014)
  for (const x of [-1.15, 1.15]) for (const y of [0.64, 1.15]) pin(fixed, m, x, y, 0.696, 0.045)
  for (const x of [-1.03, 1.0]) {
    const arm = box(fixed, m.iron, x, 0.0, 0, 0.2, 1.27, 0.18, 0.07)
    arm.position.y = 1.61
    arm.rotation.z = x * 0.3
    hoop(fixed, m.aged, x, 2.08, 0.08, 0.13, 0.032, false)
  }
  const lens = group(fixed, 0.56, 0.99, 0.697)
  lens.rotation.x = HALF
  turned(
    lens,
    m.iron,
    0,
    0,
    0,
    [
      [0.01, 0],
      [0.285, 0],
      [0.308, 0.05],
      [0.285, 0.16],
      [0.233, 0.22],
      [0.215, 0.37],
      [0.26, 0.38],
      [0.27, 0.46],
      [0.202, 0.5],
      [0.01, 0.5]
    ],
    48
  )
  for (const y of [0.03, 0.085, 0.18, 0.32, 0.44]) hoop(lens, m.polished, 0, y, 0, y < 0.1 ? 0.293 : 0.232, 0.016)
  hoop(lens, m.ink, 0, 0.499, 0, 0.194, 0.018)
  hoop(lens, m.blue, 0, 0.516, 0, 0.164, 0.009)
  turned(
    lens,
    m.lens,
    0,
    0.478,
    0,
    [
      [0.005, 0],
      [0.195, 0],
      [0.194, 0.02],
      [0.15, 0.055],
      [0.001, 0.07]
    ],
    40
  )
  const dial = group(fixed, -0.35, 0.95, 0.7)
  hoop(dial, m.brass, 0, 0, 0.018, 0.165, 0.028, false)
  pin(dial, m, 0, 0, 0.026, 0.1)
  const crank = group(g, 1.47, 0.92, -0.18)
  piping(
    crank,
    m.iron,
    [
      [0, 0, 0],
      [0.19, 0, 0],
      [0.23, 0.06, 0.26],
      [0.24, 0.21, 0.35],
      [0.43, 0.21, 0.35]
    ],
    0.044
  )
  const handle = turned(
    crank,
    m.wood,
    0.37,
    0.21,
    0.35,
    [
      [0.02, 0],
      [0.09, 0.02],
      [0.085, 0.23],
      [0.04, 0.25]
    ],
    24
  )
  handle.rotation.z = -HALF
  piping(
    fixed,
    m.ink,
    [
      [-1.68, 1.85, 0.31],
      [-1.43, 1.3, 0.31],
      [-0.75, 1.185, 0.33],
      [0, 1.27, 0.33],
      [0.75, 1.39, 0.33],
      [1.63, 1.94, 0.31]
    ],
    0.027,
    48
  )
  for (const x of [-0.72, 0.73]) {
    hoop(fixed, m.brass, x, 1.35, 0.31, 0.091, 0.018, false)
    pin(fixed, m, x, 1.35, 0.31, 0.045)
  }
  box(fixed, m.ink, -0.29, 0.56, 0.72, 1.37, 0.105, 0.22, 0.045)
  const light = turned(
    fixed,
    m.lamp,
    -0.66,
    1.105,
    0.704,
    [
      [0.001, 0],
      [0.058, 0],
      [0.058, 0.023],
      [0.035, 0.039],
      [0.001, 0.04]
    ],
    24
  )
  light.rotation.x = HALF
  // Preserve the isolated emissive layer through static mesh batching.
  batch(fixed)
  fixed.traverse((o) => {
    if (o.material === m.lamp) o.layers.enable(LAMP_LAYER)
  })
  return { reels: [reelSpool(g, m, -1.12, 2.12), reelSpool(g, m, 1.12, 2.12)], crank }
}
// A sloping wooden transport console with separate, spring-loaded enamel keys.
export function craftPlaybackControls(base, m) {
  const shell = group(base)
  box(shell, m.aged, 0, .075, 0, 2.94, .15, .92, .055)
  const profile = new T.Shape()
  profile.moveTo(-.39, .12)
  profile.lineTo(.39, .12)
  profile.lineTo(.39, .64)
  profile.lineTo(-.39, .14)
  profile.closePath()
  const wedge = new T.ExtrudeGeometry(profile, {
    depth: 2.82, bevelEnabled: true, bevelThickness: .018, bevelSize: .018, bevelSegments: 2
  })
  wedge.translate(0, 0, -1.41).rotateY(HALF)
  put(shell, wedge, m.wood)
  const face = group(shell, 0, .397, 0)
  face.rotation.x = -1.0
  box(face, m.polished, 0, 0, .018, 2.78, .84, .035, .014)
  box(face, m.iron, 0, 0, .040, 2.70, .77, .035, .014)
  for (const x of [-1.28, 1.28]) for (const y of [-.30, .30]) pin(face, m, x, y, .065, .032)
  const caps = []
  for (const [index, action] of ['pause', 'speed'].entries()) {
    const x = index ? .645 : -.645
    box(face, m.ink, x, 0, .073, 1.23, .65, .065, .028)
    const key = group(base)
    key.position.copy(face.position)
    key.rotation.copy(face.rotation)
    key.translateX(x)
    const cap = group(key, 0, 0, .115)
    box(cap, m.brass, 0, 0, -.017, 1.18, .60, .094, .04)
    box(cap, index ? m.blue : m.lacquer, 0, 0, .028, 1.14, .56, .078, .033)
    batch(cap)
    cap.userData = { action: 'playback', command: action }
    caps.push(cap)
  }
  batch(shell)
  return caps
}
export function teacup(scene, m, x, z) {
  const g = group(scene, x, 0, z)
  turned(
    g,
    m.wood,
    0,
    0.008,
    0,
    [
      [0.001, 0],
      [0.55, 0],
      [0.625, 0.048],
      [0.605, 0.1],
      [0.52, 0.11],
      [0.46, 0.071],
      [0.001, 0.071]
    ],
    48
  )
  hoop(g, m.aged, 0, 0.089, 0, 0.576, 0.01)
  turned(
    g,
    m.ceramic,
    0,
    0.073,
    0,
    [
      [0.001, 0],
      [0.2, 0],
      [0.236, 0.026],
      [0.223, 0.08],
      [0.31, 0.135],
      [0.368, 0.32],
      [0.403, 0.56],
      [0.394, 0.62],
      [0.369, 0.63],
      [0.343, 0.59],
      [0.3, 0.27],
      [0.2, 0.115],
      [0.001, 0.11]
    ],
    52
  )
  hoop(g, m.blue, 0, 0.594, 0, 0.39, 0.008)
  turned(
    g,
    m.tea,
    0,
    0.618,
    0,
    [
      [0.001, 0],
      [0.334, 0],
      [0.357, 0.007],
      [0.342, 0.014],
      [0.001, 0.003]
    ],
    48
  )
  batch(g)
}
