import * as T from 'three'
import { parkTop } from './atelier.js'
import { movingPart } from './miniatureMotion.js'

// The two attractions sit in the flanks of the expanded courtyard. The
// 2.06-unit dice kerb, the four approaches and the entire track stay clear.
const pond = [-3.72, 0.08]
const pavilion = [3.64, -0.18]
const tau = Math.PI * 2
const walkControls = [
  [-4.98, -1.48],
  [-4.48, -2.99],
  [-3.02, -3.32],
  [-1.55, -3.13],
  [0, -2.67],
  [1.58, -3.15],
  [3.45, -3.35],
  [4.65, -2.89],
  [5.07, -1.4],
  [5.03, 0.9],
  [4.35, 2.8],
  [2.85, 3.24],
  [1.36, 3.03],
  [0, 2.65],
  [-1.57, 3.1],
  [-3.38, 3.23],
  [-4.69, 2.58],
  [-5.1, 1.12],
]

function loop(points, steps) {
  return new T.CatmullRomCurve3(
    points.map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  )
    .getSpacedPoints(steps)
    .slice(0, -1)
}
const promenade = loop(walkControls, 128)
const bank = loop(
  [
    [-1.02, -0.33],
    [-0.9, -1.19],
    [-0.43, -1.53],
    [0.23, -1.43],
    [0.64, -1.02],
    [0.55, -0.59],
    [0.73, -0.16],
    [1, 0.35],
    [0.83, 0.92],
    [0.23, 1.24],
    [-0.54, 1.16],
    [-0.98, 0.73],
  ],
  64,
)

function walkMesh(points, width) {
  const xyz = [],
    uv = [],
    faces = []
  for (let i = 0; i < points.length; i++) {
    const at = points[i],
      direction = points[(i + 1) % points.length]
        .clone()
        .sub(points[(i + points.length - 1) % points.length])
        .normalize()
    for (const side of [-1, 1]) {
      const x = at.x - direction.z * width * 0.5 * side
      const z = at.z + direction.x * width * 0.5 * side
      xyz.push(x, 0, z)
      uv.push(x / 1.1, -z / 1.1)
    }
    const l = i * 2,
      n = ((i + 1) % points.length) * 2
    faces.push(l, l + 1, n + 1, l, n + 1, n)
  }
  const mesh = new T.BufferGeometry()
  mesh.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  mesh.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  mesh.setIndex(faces)
  mesh.computeVertexNormals()
  return mesh
}

function flatShape(points) {
  const shape = new T.Shape(points.map(({ x, z }) => new T.Vector2(x, -z)))
  return new T.ShapeGeometry(shape).rotateX(-Math.PI / 2)
}

function boatPosition(seconds) {
  const angle = seconds * 0.25 + 0.34
  return [
    Math.cos(angle) * 0.45,
    Math.sin(angle) * 0.64,
    Math.atan2(-0.45 * Math.sin(angle), 0.64 * Math.cos(angle)),
  ]
}

function lagoonSurface() {
  const positions = [0, 0, 0],
    colors = [],
    uv = [0.5, 0.5],
    faces = []
  new T.Color('#418f99').toArray(colors)
  const rings = [
    [0.42, '#4e9eaa'],
    [0.76, '#65b2ac'],
    [0.92, '#9ac5af'],
    [1, '#c2d2ad'],
  ]
  for (let r = 0; r < rings.length; r++) {
    const [radius, tint] = rings[r]
    const color = new T.Color(tint)
    bank.forEach(({ x, z }, i) => {
      positions.push(x * radius, 0, z * radius)
      const sheen = 0.97 + 0.045 * Math.cos(x * 5 + z * 7)
      colors.push(color.r * sheen, color.g * sheen, color.b * sheen)
      uv.push(x * 0.5 + 0.5, z / 3 + 0.5)
      const p = 1 + r * bank.length + i,
        n = 1 + r * bank.length + ((i + 1) % bank.length)
      if (r === 0) faces.push(0, n, p)
      else faces.push(p - bank.length, n - bank.length, n, p - bank.length, n, p)
    })
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  return geo
}

function koiPosition(time, i) {
  const angle = time * (i ? -0.56 : 0.44) + i * 2
  const sign = i ? -1 : 1
  return [
    (i ? -0.44 : 0.23) + 0.23 * Math.cos(angle),
    (i ? 0.07 : 0.53) + 0.24 * Math.sin(angle),
    Math.atan2(-sign * 0.23 * Math.sin(angle), sign * 0.24 * Math.cos(angle)),
  ]
}

function koi(a, site, i) {
  const fish = movingPart(site, 0, 0.041, 0, (joint, t) => {
    const [x, z, heading] = koiPosition(t, i)
    joint.position.set(x, 0.041, z)
    joint.rotation.y = heading + Math.sin(t * 4.4 + i) * 0.105
  })
  const vermilion = a.mat('#ed9a70')
  const fishBody = a.orb(fish, 0.094, i ? a.warmStone : vermilion)
  fishBody.scale.set(0.62, 0.19, 1.55)
  a.orb(fish, 0.043, i ? vermilion : a.cream, 0.003, 0.015, 0.044).scale.set(0.8, 0.32, 1.1)
  for (const side of [-1, 1]) {
    const tail = a.orb(fish, 0.051, a.clay, side * 0.027, 0.003, -0.14)
    tail.scale.set(0.4, 0.18, 1.25)
    tail.rotation.y = side * -0.54
  }
}

function sailingPond(a, garden) {
  const site = new T.Group()
  site.position.set(pond[0], parkTop, pond[1])
  garden.add(site)
  const outline = a.geom('garden:pond-outline', () => flatShape(bank))
  a.object(site, outline, a.warmStone, 0, 0.015, 0).scale.set(1.085, 1, 1.065)
  a.object(
    site,
    a.geom('garden:lagoon', lagoonSurface),
    a.mat('#ffffff', 0.045, 0.34, { vertexColors: true }),
    0,
    0.027,
    0,
  )
  koi(a, site, 0)
  koi(a, site, 1)
  // Reed beds interrupt the stone bank where the water is shallow.
  const boulder = a.geom('garden:river-rock', () => new T.IcosahedronGeometry(1, 1))
  for (const [x, z, az] of [
    [-0.94, 0.55, 1.1],
    [0.55, -0.79, -0.6],
    [-0.67, -1.34, 2.3],
  ]) {
    for (let j = 0; j < 3; j++) {
      const rock = a.object(
        site,
        boulder,
        j % 2 ? a.warmStone : a.mat('#aeb9aa'),
        x + Math.cos(az + j * 2.1) * 0.108,
        0.04,
        z + Math.sin(az + j * 2.1) * 0.108,
      )
      rock.scale.set(0.139 - j * 0.012, 0.087 - j * 0.01, 0.098)
      rock.rotation.y = j * 1.4
    }
    for (let j = 0; j < 6; j++) {
      const phi = j * 2.4 + az,
        h = 0.17 + 0.09 * (1 + Math.sin(j * 2))
      const tip = [x + 0.15 * Math.sin(phi), h, z + 0.09 * Math.cos(phi)]
      a.rod(site, [x, 0.04, z], tip, 0.022, j % 2 ? a.grass : a.moss, 0.003, 5)
      if (j % 3 === 0) a.orb(site, 0.025, a.wood, ...tip).scale.set(0.58, 1.65, 0.58)
    }
  }
  // The wake follows the waterline as the hull turns around the pond.
  const boat = movingPart(site, 0, 0, 0, (joint, t) => {
    const [x, z, bearing] = boatPosition(t)
    joint.position.set(x, 0.052 + Math.sin(t * 2) * 0.009, z)
    joint.rotation.set(0, bearing, Math.sin(t * 1.6) * 0.045, 'YXZ')
  })
  boat.scale.setScalar(1.1)
  const rim = [
    [0, 0.38],
    [0.101, 0.2],
    [0.147, -0.03],
    [0.115, -0.27],
    [0, -0.31],
    [-0.115, -0.27],
    [-0.147, -0.03],
    [-0.101, 0.2],
  ]
  const hull = a.prism(boat, rim, 0.082, a.turquoise, 0, 0.07, 0, 0.014, 2)
  hull.rotation.x = Math.PI / 2
  const deck = a.prism(boat, rim, 0.018, a.cream, 0, 0.115, 0, 0.006, 2)
  deck.rotation.x = Math.PI / 2
  deck.scale.set(0.96, 0.97, 1)
  a.box(boat, 0.16, 0.025, 0.15, a.wood, 0, 0.13, -0.11, 0.02, 2)
  a.cylinder(boat, 0.012, 0.018, 0.5, a.wood, 0, 0.36, 0, 10)
  const sail = (points, mat) => {
    const panel = a.prism(boat, points, 0.014, mat, 0.008, 0, 0, 0.003, 1)
    panel.rotation.y = -Math.PI / 2
  }
  sail(
    [
      [-0.244, 0.175],
      [-0.028, 0.575],
      [-0.028, 0.21],
    ],
    a.ivory,
  )
  sail(
    [
      [0.028, 0.22],
      [0.027, 0.526],
      [0.235, 0.192],
    ],
    a.glaze('#eb846a'),
  )
  a.orb(boat, 0.023, a.gold, 0, 0.62, 0)
  for (const dx of [-1, 1]) {
    a.rod(boat, [dx * 0.09, 0.001, -0.21], [dx * 0.16, 0.004, -0.43], 0.013, a.seaGlass, 0.004, 6)
  }
  // A humpback timber footbridge spans the narrow upstream end of the pool.
  const bridgeZ = -1.09,
    span = 1.62
  for (let i = 0; i < 13; i++) {
    const u = i / 12,
      h = 0.1 + Math.sin(u * Math.PI) * 0.14
    const x = (u - 0.5) * span - 0.12
    const slat = a.box(site, span / 12 - 0.009, 0.045, 0.36, i % 3 ? a.wood : a.clay, x, h, bridgeZ, 0.009, 2)
    slat.rotation.z = Math.atan(((0.14 * Math.PI) / span) * Math.cos(u * Math.PI))
    if (i % 3 === 0) {
      for (const side of [-1, 1]) {
        const z = bridgeZ + side * 0.174
        a.cylinder(site, 0.018, 0.025, 0.22, a.ivory, x, h + 0.095, z, 8)
        if (i < 12) {
          const nextH = 0.1 + Math.sin(((i + 3) / 12) * Math.PI) * 0.14
          a.rod(site, [x, h + 0.197, z], [x + span / 4, nextH + 0.197, z], 0.018, a.wood)
        }
      }
    }
  }
  for (const [x, z, size] of [
    [-0.64, 0.54, 0.15],
    [-0.45, 0.69, 0.105],
    [0.72, 0.41, 0.13],
    [0.39, -0.79, 0.108],
  ]) {
    const pad = a.cylinder(site, size, size, 0.012, a.moss, x, 0.045, z, 18)
    pad.scale.z = 0.8
    if (size > 0.12) {
      for (let j = 0; j < 5; j++) {
        const t = (j * tau) / 5
        const petal = a.orb(
          site,
          0.034,
          a.glaze('#ffb1b5'),
          x + Math.cos(t) * 0.032,
          0.074,
          z + Math.sin(t) * 0.032,
        )
        petal.scale.y = 0.65
      }
      a.orb(site, 0.019, a.gold, x, 0.088, z)
    }
  }
}

function canopyWedge(a, slice) {
  const profile = [
    [0.035, 1.69],
    [0.17, 1.53],
    [0.35, 1.43],
    [0.6, 1.36],
    [0.78, 1.28],
  ]
  return a.geom('garden:canopy:' + slice, () => {
    const vertices = [],
      uv = [],
      faces = []
    for (const [r, h] of profile) {
      for (let j = 0; j < 4; j++) {
        const t = ((slice + j / 3) * tau) / 12
        const drape = Math.sin((j / 3) * Math.PI) * r * 0.029
        vertices.push(r * Math.sin(t), h - drape, r * Math.cos(t))
        uv.push(j / 3, r)
      }
    }
    for (let r = 0; r < profile.length - 1; r++) {
      for (let j = 0; j < 3; j++) {
        const v = r * 4 + j
        faces.push(v, v + 4, v + 1, v + 1, v + 4, v + 5)
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setIndex(faces)
    geo.computeVertexNormals()
    return geo
  })
}

function carousel(a, garden) {
  const site = new T.Group()
  site.position.set(pavilion[0], parkTop, pavilion[1])
  garden.add(site)
  const rose = a.glaze('#e78274'),
    sage = a.glaze('#71b7aa')
  const cherry = a.glaze('#c55458'),
    teal = a.glaze('#388c90')
  a.contact(site, 0, 0.002, 0, 2.28, 2.08, 0.82)
  a.cylinder(site, 0.94, 0.99, 0.07, a.warmStone, 0, 0.035, 0, 40)
  a.lathe(
    site,
    [
      [0, 0],
      [0.79, 0],
      [0.84, 0.044],
      [0.84, 0.09],
      [0.79, 0.119],
      [0, 0.119],
    ],
    sage,
    0,
    0.07,
    0,
  )
  a.ring(site, 0.822, 0.019, a.gold, 0, 0.155, 0)
  a.cylinder(site, 0.79, 0.79, 0.023, a.cream, 0, 0.193, 0, 40)
  a.lathe(
    site,
    [
      [0.19, 0],
      [0.21, 0.07],
      [0.15, 0.17],
      [0.124, 0.25],
      [0.124, 0.75],
      [0.19, 0.85],
      [0.19, 1.01],
    ],
    teal,
    0,
    0.2,
    0,
  )
  for (const y of [0.33, 0.97, 1.13]) a.ring(site, y === 0.33 ? 0.17 : 0.18, 0.017, a.gold, 0, y, 0)
  a.cylinder(site, 0.767, 0.745, 0.095, teal, 0, 1.23, 0, 48)
  a.ring(site, 0.753, 0.016, a.gold, 0, 1.19, 0)
  // Cantilevered brass brackets hold the shafts beyond the eaves, so the
  // horses stay visible from the elevated board camera.
  for (let j = 0; j < 6; j++) {
    const angle = (j * tau) / 6
    a.rod(
      site,
      [0.13 * Math.sin(angle), 1.0, 0.13 * Math.cos(angle)],
      [0.73 * Math.sin(angle), 1.22, 0.73 * Math.cos(angle)],
      0.023,
      a.gold,
    )
  }
  for (let j = 0; j < 12; j++) {
    a.object(site, canopyWedge(a, j), j % 2 ? a.ivory : rose)
    const phi = ((j + 0.5) * tau) / 12
    const scallop = a.orb(
      site,
      0.118,
      j % 2 ? a.ivory : rose,
      0.756 * Math.sin(phi),
      1.265,
      0.756 * Math.cos(phi),
    )
    scallop.scale.set(1.64, 0.49, 0.3)
    scallop.rotation.y = phi
  }
  a.orb(site, 0.066, a.gold, 0, 1.69, 0)
  a.cylinder(site, 0.018, 0.025, 0.22, a.gold, 0, 1.8, 0, 10)
  const pennant = a.prism(
    site,
    [
      [0, 0],
      [0.28, 0.045],
      [0, 0.145],
    ],
    0.02,
    teal,
    0,
    1.77,
    0,
    0.005,
    2,
  )
  pennant.rotation.y = -0.35
  const turntable = movingPart(site, 0, 0, 0, (joint, seconds) => {
    joint.rotation.y = seconds * 0.27
  })
  const pony = [
    [-0.21, 0.071],
    [-0.174, 0.025],
    [-0.196, -0.095],
    [-0.151, -0.1],
    [-0.105, -0.022],
    [0.077, -0.006],
    [0.13, -0.091],
    [0.174, -0.087],
    [0.129, 0.052],
    [0.173, 0.164],
    [0.24, 0.14],
    [0.25, 0.18],
    [0.187, 0.213],
    [0.155, 0.273],
    [0.123, 0.223],
    [0.073, 0.227],
    [0.034, 0.143],
    [-0.086, 0.137],
    [-0.16, 0.119],
    [-0.23, 0.148],
  ]
  for (let j = 0; j < 4; j++) {
    const angle = ((j + 0.38) * tau) / 4,
      x = 0.715 * Math.sin(angle),
      z = 0.715 * Math.cos(angle)
    const mount = new T.Group()
    mount.position.set(x, 0.46 + (j % 2) * 0.1, z)
    mount.scale.setScalar(1.35)
    mount.rotation.y = angle
    turntable.add(mount)
    a.cylinder(turntable, 0.021, 0.021, 0.983, a.gold, x, 0.7, z, 10)
    a.prism(mount, pony, 0.112, [cherry, teal, a.wood, a.ivory][j], 0, 0, 0, 0.013, 2)
    a.box(mount, 0.137, 0.076, 0.135, j === 0 ? a.cream : rose, -0.025, 0.135, 0, 0.026, 2)
    for (const side of [-1, 1]) a.orb(mount, 0.015, a.ink, 0.168, 0.193, side * 0.056)
  }
}

function ribbonBeds(a, garden) {
  const clump = a.geom('garden:flower-head', () => new T.IcosahedronGeometry(1, 0))
  const petals = ['#d88fbd', '#e7b0d3', '#fcc583', '#f9df9e'].map((c) => a.mat(c))
  for (const side of [-1, 1]) {
    for (const depth of [-1, 1]) {
      const bedShape = []
      for (const edge of [-1, 1]) {
        for (let sample = 0; sample <= 18; sample++) {
          const t = edge === 1 ? 1 - sample / 18 : sample / 18
          const bulb = Math.sin(Math.PI * t)
          bedShape.push({
            x: side * (1.24 + 1.72 * t),
            z: depth * (2.61 + 0.25 * bulb + edge * (0.018 + 0.144 * bulb ** 0.65)),
          })
        }
      }
      a.object(
        garden,
        a.geom('garden:border:' + side + ':' + depth, () => flatShape(bedShape)),
        a.mat('#879960'),
        0,
        parkTop + 0.012,
        0,
      )
      for (let j = 0; j < 13; j++) {
        const t = j / 12,
          x = side * (1.36 + 1.48 * t),
          z = depth * (2.61 + 0.25 * Math.sin(t * Math.PI))
        const foliage = a.object(garden, clump, a.moss, x, parkTop + 0.058, z)
        foliage.scale.set(0.15, 0.088, 0.115)
        for (let k = 0; k < 2; k++) {
          const head = a.object(
            garden,
            clump,
            petals[(depth > 0 ? 2 : 0) + ((j + k) % 2)],
            x + 0.048 * (k ? 1 : -1),
            parkTop + 0.116 + 0.026 * Math.sin(j * 2),
            z + 0.043 * Math.cos(j + k * 3),
          )
          head.scale.set(0.064, 0.054, 0.065)
        }
      }
    }
  }
}

export function courtyardGarden(a, garden) {
  const curb = a.geom('garden:walk-edge', () => walkMesh(promenade, 0.34))
  const pavers = a.geom('garden:walk-inlay', () => walkMesh(promenade, 0.265))
  a.object(garden, curb, a.warmStone, 0, parkTop + 0.004, 0)
  a.object(
    garden,
    pavers,
    a.surface('pavers', '#fff8eb', {
      roughness: 0.93,
      emissive: '#e3d0b8',
      emissiveIntensity: 0.3,
    }),
    0,
    parkTop + 0.009,
    0,
  )
  sailingPond(a, garden)
  carousel(a, garden)
  ribbonBeds(a, garden)
}

// The low-power canvas view uses the same footprint, route and boat bearing.
export function drawCourtyardGarden(stage, time) {
  const c = stage.ctx,
    s = stage.s,
    sy = Math.sin(stage.frame.elevation)
  function path(points, x = 0, z = 0, lift = 0) {
    c.beginPath()
    points.forEach((pt, i) => {
      const at = stage.screen(x + pt.x, parkTop + lift, z + pt.z)
      if (i) c.lineTo(at.x, at.y)
      else c.moveTo(at.x, at.y)
    })
    c.closePath()
  }
  c.save()
  path(promenade)
  c.lineJoin = 'round'
  c.lineWidth = 0.32 * s
  c.strokeStyle = '#cdad83'
  c.stroke()
  c.lineWidth = 0.24 * s
  c.strokeStyle = '#f5dfb4'
  c.stroke()
  path(bank, ...pond)
  c.lineWidth = 0.07 * s
  c.strokeStyle = '#e8ce9e'
  c.stroke()
  const middle = stage.screen(pond[0], parkTop, pond[1])
  const water = c.createRadialGradient(middle.x, middle.y, s * 0.09, middle.x, middle.y, s * 1.22)
  water.addColorStop(0, '#579da4')
  water.addColorStop(0.7, '#76b8ad')
  water.addColorStop(1, '#b7d0ad')
  c.fillStyle = water
  c.fill()
  for (let i = 0; i < 2; i++) {
    const [x, z] = koiPosition(time * 0.001, i)
    const fish = stage.screen(pond[0] + x, parkTop + 0.04, pond[1] + z)
    stage.ellipse(fish.x, fish.y, s * 0.073, s * 0.035, i ? '#ebc394' : '#ea9e79')
  }
  const bridge = stage.screen(pond[0] - 0.12, parkTop + 0.15, pond[1] - 1.09)
  stage.box(
    bridge.x,
    bridge.y,
    s * (stage.frame.tall ? 0.34 : 1.62),
    sy * s * (stage.frame.tall ? 1.62 : 0.34),
    s * 0.07,
    '#c48a60',
    '#f8d6ae',
  )
  const [bx, bz, bearing] = boatPosition(time * 0.001)
  const boat = stage.screen(pond[0] + bx, parkTop + 0.1, pond[1] + bz)
  stage.ellipse(boat.x, boat.y, s * 0.22, s * 0.09, '#f5ead0', '#408e92')
  c.beginPath()
  c.moveTo(boat.x, boat.y - 0.5 * s)
  c.lineTo(boat.x, boat.y - 0.09 * s)
  c.lineTo(boat.x + s * (0.15 + 0.08 * Math.sin(bearing)), boat.y - s * 0.12)
  c.fillStyle = '#ed9880'
  c.fill()
  const tent = stage.screen(pavilion[0], parkTop, pavilion[1])
  stage.ellipse(tent.x, tent.y, 0.91 * s, 0.91 * s * sy, '#e6c99b', '#f8e2bc')
  const ce = Math.cos(stage.frame.elevation)
  for (let j = 0; j < 4; j++) {
    const angle = time * 0.00027 + (j * tau) / 4
    const horse = stage.screen(
      pavilion[0] + 0.715 * Math.sin(angle),
      parkTop + 0.5,
      pavilion[1] + 0.715 * Math.cos(angle),
    )
    stage.box(horse.x, horse.y, s * 0.26, s * 0.17, 0.04 * s, ['#be575b', '#408f91', '#bb895c', '#fff0d1'][j])
  }
  for (const dx of [-0.71, 0.71])
    stage.box(tent.x + dx * s, tent.y - 0.7 * s * ce, 0.041 * s, 0.98 * s * ce, 0.01 * s, '#c59c67')
  const eaveY = tent.y - 1.28 * s * ce
  stage.ellipse(tent.x, eaveY, 0.78 * s, 0.78 * s * sy, '#edab92', '#dfb383')
  for (let j = 0; j < 12; j++) {
    const a = (j * tau) / 12,
      b = ((j + 1) * tau) / 12
    c.beginPath()
    c.moveTo(tent.x, tent.y - 1.69 * s * ce)
    c.lineTo(tent.x + 0.78 * s * Math.cos(a), eaveY + 0.78 * s * sy * Math.sin(a))
    c.lineTo(tent.x + 0.78 * s * Math.cos(b), eaveY + 0.78 * s * sy * Math.sin(b))
    c.closePath()
    c.fillStyle = j % 2 ? '#fff1d7' : '#df8575'
    c.fill()
  }
  c.restore()
}
