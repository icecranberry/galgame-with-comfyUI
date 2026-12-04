import * as T from 'three'
import { D, EDGE_STEP, W, lotPlace, outward, place } from './atelier.js'
import {
  TRACK_OUTER_X,
  TRACK_OUTER_Z,
  expandX,
  expandZ,
  islandHeight,
  islandOutline,
  waterfallPath,
} from './islandShape.js'

const tau = Math.PI * 2

function indexedSurface(points, uv, indices) {
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function turf(a, frame, shore) {
  // Follow the inner track rectangle exactly on each ray, giving the park a sunken floor.
  const points = [0, islandHeight(0, 0), 0],
    uv = [0, 0],
    indices = []
  const apron = [0, 0.12, 0.2, 0.27]
  shore.forEach(([x, z], i) => {
    for (const width of apron) {
      const t = Math.min(1, (TRACK_OUTER_X + width) / Math.abs(x), (TRACK_OUTER_Z + width) / Math.abs(z))
      const px = x * t,
        pz = z * t
      points.push(px, islandHeight(px, pz), pz)
      uv.push(px / 3.6, -pz / 3.6)
    }
    points.push(x, 0.459, z)
    uv.push(x / 3.6, -z / 3.6)
    const rings = apron.length + 1,
      start = 1 + rings * i,
      next = 1 + rings * ((i + 1) % shore.length)
    indices.push(0, next, start)
    for (let j = 1; j < rings; j++)
      indices.push(start + j - 1, next + j, start + j, start + j - 1, next + j - 1, next + j)
  })
  const ground = a.geom('island:turf', () => indexedSurface(points, uv, indices))
  a.object(frame, ground, a.surface('grass', '#f4fff2', { roughness: 0.97 }))
}

function cliffs(a, frame, shore) {
  // The wall has a turf lip, a thin root bed and three connected, eroded limestone courses.
  const courses = [
    [0.459, 1, 0],
    [0.386, 1.002, 0.009],
    [0.296, 1, 0.019],
    [0.195, 0.998, 0.045],
    [0.08, 1.001, 0.074],
    [-0.27, 1, 0.14],
    [-0.6, 0.983, 0.21],
    [-0.72, 0.972, 0.21],
    [-1.04, 0.935, 0.24],
    [-1.37, 0.849, 0.29],
    [-1.68, 0.7, 0.26],
  ]
  const materials = [
    a.mat('#95bd67', 0, 0.94),
    a.mat('#799958', 0, 0.95),
    a.mat('#a18660', 0, 0.92),
    a.surface('cliff', '#efdab9'),
    a.surface('cliff', '#fff2dd'),
    a.surface('cliff', '#fff2dd'),
    a.surface('cliff', '#e0bea6'),
    a.surface('cliff', '#e9d5c7'),
    a.surface('cliff', '#c4b6b2'),
    a.surface('cliff', '#b3abaa'),
  ]
  const lengths = [0]
  for (let i = 0; i < shore.length; i++) {
    const [x, z] = shore[i],
      [nx, nz] = shore[(i + 1) % shore.length]
    lengths.push(lengths[i] + Math.hypot(nx - x, nz - z))
  }
  const loops = courses.map(([y, scale, variation], j) =>
    shore.map(([x, z], i) => {
      const t = (i / shore.length) * tau
      const wave =
        Math.sin(5 * t + 0.42) * 0.49 + Math.sin(13 * t + 0.63) * 0.27 + Math.cos(21 * t - j * 0.18) * 0.21
      const cut =
        j < 4 ? 0 : ((Math.cos(17 * t + j * 0.29) * 0.004 + Math.sin(9 * t - 1.4) * 0.008) * (j - 3)) / 5
      const promontory =
        z < expandZ(4.9)
          ? 0
          : Math.exp(-((x - expandX(3.7)) ** 2) / 0.78) + Math.exp(-((x + expandX(2.83)) ** 2) / 0.58)
      const ledge = j < 5 ? 0 : promontory * (j === 5 ? 0.023 : j === 6 ? 0.014 : -0.008)
      const depth = j < 5 ? 0 : 0.29 * promontory * Math.min((j - 4) / 4, 1)
      return [x * (scale + cut), y + variation * wave - depth, z * (scale + cut + ledge)]
    }),
  )
  for (let j = 0; j < materials.length; j++) {
    const points = [],
      uv = [],
      indices = []
    for (let i = 0; i <= shore.length; i++) {
      for (const course of [loops[j + 1], loops[j]]) {
        const pt = course[i % shore.length]
        points.push(...pt)
        uv.push(lengths[i] / 2.78, pt[1] / 2.78)
      }
      if (i < shore.length) {
        const n = i * 2
        indices.push(n, n + 1, n + 3, n, n + 3, n + 2)
      }
    }
    a.object(
      frame,
      a.geom('island:cliff:' + j, () => indexedSurface(points, uv, indices)),
      materials[j],
    )
  }
  const bottom = loops[loops.length - 1],
    points = [0, -2.12, 0],
    uv = [0, 0],
    indices = []
  bottom.forEach(([x, y, z], i) => {
    points.push(x, y, z)
    uv.push(x / 2, z / 2)
    indices.push(0, i + 1, 1 + ((i + 1) % bottom.length))
  })
  a.object(
    frame,
    a.geom('island:undercliff', () => indexedSurface(points, uv, indices)),
    materials.at(-1),
  )
}

function outcrops(a, frame) {
  // A few exposed sandstone ribs grow out of the two headlands. Their buried backs meet the cliff wall.
  const geometry = a.geom('island:weathered-outcrop', () => {
    const rock = new T.IcosahedronGeometry(1, 1)
    const pos = rock.attributes.position,
      uv = rock.attributes.uv
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i)
      const grain = 1 + 0.06 * Math.sin(x * 8 + y * 4 - z * 5)
      const height = Math.max(-0.86, Math.min(0.77, y)) + x * 0.11
      pos.setXYZ(i, x * grain, height, z * grain)
      uv.setXY(i, (x + z * 0.34) * 0.39, height * 0.44)
    }
    rock.computeVertexNormals()
    return rock
  })
  const sandstone = a.surface('cliff', '#eee0cb', { roughness: 0.87 })
  const baseRows = [
    [-3.11, -0.38, 6.28, 0.69, 0.57, 0.35, -0.09],
    [-2.64, -0.7, 6.11, 0.49, 0.55, 0.39, 0.23],
    [-3.42, -0.86, 5.87, 0.48, 0.44, 0.34, -0.18],
    [3.49, -0.32, 6.4, 0.81, 0.45, 0.32, 0.14],
    [4.01, -0.6, 6.21, 0.59, 0.51, 0.34, -0.16],
    [3.71, -1.01, 5.93, 0.51, 0.43, 0.31, 0.26],
    [-7.37, -0.42, 1.7, 0.3, 0.52, 0.72, 0.17],
    [7.33, -0.68, -1.86, 0.33, 0.46, 0.67, -0.1],
  ]
  for (const [x, y, z, w, h, d, tilt] of baseRows) {
    const buttress = a.object(frame, geometry, sandstone, expandX(x), y, expandZ(z))
    buttress.scale.set(w, h, d)
    buttress.rotation.z = tilt
  }
}

function ivy(a, frame, shore) {
  const greens = ['#388767', '#4a9e63', '#76b968'].map((c) => a.mat(c, 0, 0.86, { side: T.DoubleSide }))
  const leaf = a.geom('island:ivy-leaf', () =>
    indexedSurface(
      [
        0, 0, 0, -0.087, -0.037, 0.018, -0.098, -0.102, 0.016, 0, -0.18, 0.024, 0.098, -0.102, 0.016, 0.087,
        -0.037, 0.018, 0, -0.085, 0.043,
      ],
      [0.5, 1, 0, 0.78, 0, 0.4, 0.5, 0, 1, 0.4, 1, 0.78, 0.5, 0.5],
      [0, 1, 6, 1, 2, 6, 2, 3, 6, 3, 4, 6, 4, 5, 6, 5, 0, 6],
    ),
  )
  const patches = [
    [-5.95, 5.63, 2],
    [-4.65, 5.69, 3],
    [-3.19, 6.38, 5],
    [-2.51, 6.29, 3],
    [-0.11, 5.97, 2],
    [3.47, 6.43, 5],
    [4.1, 6.32, 3],
    [6.12, 5.77, 2],
    [7.39, 2.08, 3],
    [7.46, -1.76, 4],
    [4.12, -5.55, 3],
    [-0.42, -6.01, 4],
    [-6.05, -5.84, 2],
    [-7.39, -2.5, 3],
    [-7.4, 2.07, 5],
  ].map(([bx, bz, count]) => [expandX(bx), expandZ(bz), count])
  for (const [px, pz, number] of patches) {
    const i = shore.reduce(
      (best, point, k) =>
        Math.hypot(point[0] - px, point[1] - pz) < Math.hypot(shore[best][0] - px, shore[best][1] - pz)
          ? k
          : best,
      0,
    )
    const [x, z] = shore[i],
      [nx, nz] = shore[(i + 1) % shore.length]
    const angle = Math.atan2(nz - z, nx - x),
      tx = Math.cos(angle),
      tz = Math.sin(angle)
    const ox = tz,
      oz = -tx
    for (let strand = 0; strand < number; strand++) {
      const offset = (strand - (number - 1) / 2) * 0.128
      const length = 0.33 + (0.5 + 0.5 * Math.sin(i * 1.7 + strand * 3.4)) * (number >= 4 ? 1.05 : 0.65)
      const curve = new T.CatmullRomCurve3(
        [0, 0.24, 0.56, 0.81, 1].map((t) => {
          const sway = offset + Math.sin(t * 6 + i) * 0.045
          const overhang = 0.028 - t * t * 0.14
          return new T.Vector3(
            x + sway * tx + ox * overhang,
            0.485 - t * length,
            z + sway * tz + oz * overhang,
          )
        }),
      )
      a.object(
        frame,
        a.geom('island:vine:' + i + ':' + strand, () => new T.TubeGeometry(curve, 6, 0.009, 4, false)),
        greens[0],
      )
      const leaves = Math.max(3, Math.round(length / 0.138))
      for (let k = 0; k < leaves; k++) {
        const t = (k + 0.3) / leaves,
          pos = curve.getPoint(t)
        const mesh = a.object(frame, leaf, greens[(i + strand + k) % greens.length], pos.x, pos.y, pos.z)
        mesh.rotation.order = 'YXZ'
        mesh.rotation.y = Math.atan2(ox, oz)
        mesh.rotation.x = -0.15
        mesh.rotation.z = (k % 2 ? -1 : 1) * (0.75 - t * 0.2)
        mesh.scale.setScalar(0.8 + (1 - t) * 0.4)
      }
    }
  }
}

function topRibbon(a, frame, id, line, width, lift, material, loop = false) {
  const points = [],
    uv = [],
    indices = []
  for (let i = 0; i < line.length; i++) {
    const [x, z] = line[i]
    const prev = line[loop ? (i + line.length - 1) % line.length : Math.max(0, i - 1)]
    const next = line[loop ? (i + 1) % line.length : Math.min(line.length - 1, i + 1)]
    const len = Math.hypot(next[0] - prev[0], next[1] - prev[1]) || 1
    const sx = (-(next[1] - prev[1]) / len) * width * 0.5,
      sz = ((next[0] - prev[0]) / len) * width * 0.5
    for (const side of [-1, 1]) {
      const px = x + sx * side,
        pz = z + sz * side
      points.push(px, islandHeight(px, pz) + lift, pz)
      uv.push(px / 1.12, -pz / 1.12)
    }
    if (loop || i < line.length - 1) {
      const n = 2 * i,
        m = 2 * ((i + 1) % line.length)
      indices.push(n, n + 1, m + 1, n, m + 1, m)
    }
  }
  a.object(
    frame,
    a.geom('island:path:' + id, () => indexedSurface(points, uv, indices)),
    material,
  )
}

const promenade = [
  [-4.7, -4.28],
  [-2.8, -4.26],
  [0, -4.26],
  [2.8, -4.26],
  [4.65, -4.28],
  [5.3, -4.3],
  [5.69, -4.05],
  [5.88, -3.57],
  [5.89, -2.0],
  [5.88, 0],
  [5.89, 2.0],
  [5.88, 3.55],
  [5.69, 4.05],
  [5.29, 4.29],
  [4.65, 4.28],
  [2.85, 4.26],
  [0, 4.26],
  [-2.8, 4.26],
  [-4.7, 4.28],
  [-5.29, 4.29],
  [-5.69, 4.05],
  [-5.88, 3.55],
  [-5.89, 2],
  [-5.88, 0],
  [-5.89, -2],
  [-5.88, -3.57],
  [-5.69, -4.05],
  [-5.3, -4.3],
].map(([x, z]) => [expandX(x), expandZ(z)])

export function estatePath(a, frame, i, accent) {
  const [x, z] = place(i),
    [dx, dz] = outward(i),
    [lx, lz] = lotPlace(i)
  const edge = Math.min(dx ? (W * 0.5) / Math.abs(dx) : Infinity, dz ? (D * 0.5) / Math.abs(dz) : Infinity)
  const end = Math.hypot(lx - x, lz - z) - 0.05,
    begin = edge + 0.012
  const corner = i % EDGE_STEP === 0,
    width = corner ? 0.49 : 0.36
  const bend = (i % 2 ? -1 : 1) * (corner ? 0.21 : 0.12)
  const center = (t) => {
    const d = begin + (end - begin) * t
    const lateral = Math.sin(Math.PI * t) ** 2 * bend
    return [x + dx * d - dz * lateral, z + dz * d + dx * lateral]
  }
  const line = Array.from({ length: 14 }, (_, j) => center(j / 13))
  topRibbon(a, frame, 'curb' + i, line, width + 0.075, 0.013, a.mat('#d6c7a2', 0, 0.88))
  topRibbon(a, frame, 'entry' + i, line, width, 0.017, a.surface('pavers', '#fff5df', { roughness: 0.88 }))
  const [px, pz] = center(0.53)
  const coin = a.cylinder(frame, 0.094, 0.095, 0.009, accent, px, islandHeight(px, pz) + 0.023, pz, 16)
  coin.scale.set(1, 1, 0.85)
  a.ring(frame, 0.077, 0.007, a.cream, px, islandHeight(px, pz) + 0.03, pz)
}

function falls(a, frame) {
  const water = a.glaze('#78cfc8', { roughness: 0.17, clearcoat: 0.8 })
  const light = a.mat('#c6fff3', 0, 0.45)
  const stream = new T.CatmullRomCurve3(waterfallPath.map((v) => new T.Vector3(...v)))
  const pondX = expandX(-4.25),
    pondZ = expandZ(5.13)
  const rim = a.cylinder(frame, 0.43, 0.43, 0.036, a.warmStone, pondX, 0.461, pondZ, 36)
  rim.scale.set(1.1, 1, 1.04)
  const pond = a.cylinder(frame, 0.408, 0.408, 0.012, water, pondX, 0.48, pondZ, 36)
  pond.scale.set(1.11, 1, 1.04)
  for (const [dx, dz, r] of [
    [-0.36, -0.12, 0.105],
    [-0.31, -0.29, 0.072],
    [0.26, 0.25, 0.116],
    [0.35, 0.13, 0.081],
  ]) {
    const rock = a.orb(frame, r, a.surface('cliff', '#eee8cf'), pondX + dx, 0.469, pondZ + dz)
    rock.scale.set(1.2, 0.7, 0.95)
  }
  const crossSection = [-0.5, -0.35, -0.15, 0.06, 0.28, 0.5]
  const vertices = [],
    uv = [],
    indices = []
  const segments = 25
  for (let j = 0; j <= segments; j++) {
    const along = j / segments
    for (let k = 0; k < crossSection.length; k++) {
      const t = along * (0.73 + 0.092 * Math.sin(k * 2.11 + 0.28))
      const at = stream.getPoint(t)
      const width = (0.32 - t * 0.105) * (1 - Math.pow(along, 5) * 0.69)
      const rip = 0.014 * Math.sin(t * 9 + k * 1.25)
      vertices.push(at.x + crossSection[k] * width, at.y + rip * (1 - t), at.z + 0.013 + rip * t)
      uv.push(k / (crossSection.length - 1), along)
      if (k && j) {
        const v = j * crossSection.length + k,
          before = v - crossSection.length
        indices.push(before - 1, v - 1, v, before - 1, v, before)
      }
    }
  }
  a.object(
    frame,
    a.geom('island:waterfall', () => indexedSurface(vertices, uv, indices)),
    water,
  )
  for (const [i, offset] of [-0.106, -0.018, 0.084].entries()) {
    const end = [0.91, 1, 0.86][i],
      thread = []
    for (let j = 0; j <= 20; j++) {
      const t = j / 20,
        at = stream.getPoint(t * end)
      at.x += offset * (1 + t * t * 0.64) + Math.sin(t * 14 + i) * 0.011
      at.z += 0.025 + t * t * 0.035
      at.y += 0.016
      thread.push(at)
    }
    const curve = new T.CatmullRomCurve3(thread)
    const strand = a.geom('island:water-thread' + i, () => {
      const g = new T.TubeGeometry(curve, 24, i === 1 ? 0.018 : 0.014, 6, false)
      const position = g.attributes.position
      const pos = new T.Vector3()
      for (let j = 0; j <= 24; j++) {
        const t = j / 24,
          point = curve.getPointAt(t),
          taper = 1 - Math.pow(t, 7) * 0.95
        for (let k = 0; k <= 6; k++) {
          const index = j * 7 + k
          pos.fromBufferAttribute(position, index).sub(point).multiplyScalar(taper).add(point)
          position.setXYZ(index, pos.x, pos.y, pos.z)
        }
      }
      return g
    })
    a.object(frame, strand, i === 1 ? water : light)
    const last = thread.at(-1)
    for (let k = 0; k < 3; k++) {
      const bead = a.orb(
        frame,
        0.022 - k * 0.004,
        i % 2 ? water : light,
        last.x + ((k % 2) - 0.5) * 0.028,
        last.y - 0.07 - k * 0.106,
        last.z + 0.018 * k,
      )
      bead.scale.y = 1.65 - k * 0.2
    }
  }
}

export function carnivalIsland(a, frame) {
  const shore = islandOutline()
  turf(a, frame, shore)
  cliffs(a, frame, shore)
  outcrops(a, frame)
  ivy(a, frame, shore)
  const loop = new T.CatmullRomCurve3(
    promenade.map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  )
  const line = loop
    .getSpacedPoints(196)
    .slice(0, -1)
    .map((v) => [v.x, v.z])
  topRibbon(a, frame, 'promenade-border', line, 0.38, 0.006, a.mat('#cbbc95', 0, 0.88), true)
  topRibbon(
    a,
    frame,
    'promenade',
    line,
    0.325,
    0.01,
    a.surface('pavers', '#fffae7', { roughness: 0.9 }),
    true,
  )
  falls(a, frame)
}
