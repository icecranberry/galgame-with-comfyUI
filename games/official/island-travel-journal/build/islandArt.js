import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { landmarkDesigns } from './landmarks.js'

const TAU = Math.PI * 2
const WATER_Y = 0.125
const Y_AXIS = new THREE.Vector3(0, 1, 0)
const smooth = (lo, hi, x) => THREE.MathUtils.smoothstep(x, lo, hi)
const vec = a => new THREE.Vector3(...a)

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// Small seamless swatches serve as both pigment and surface relief. All texture
// references live on ordinary scene materials for the host's resource traversal.
function grainTexture(wood) {
  const side = 128
  const pixels = new Uint8Array(side * side * 4)
  const random = seededRandom(wood ? 11939 : 8365)
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const u = (TAU * x) / side,
        v = (TAU * y) / side
      const grain = 2 * Math.sin(u + 1.1 * Math.sin(v)) + 0.8 * Math.sin(2 * u - v)
      const latewood = Math.pow(0.5 + 0.5 * Math.sin(9 * v + grain), 5)
      const fiber = wood
        ? 244 - 37 * latewood - 9 * Math.sin(28 * v + 2 * grain) - random() * 9
        : 249 - random() * 11 - 4 * Math.cos(7 * u + 4 * v) * Math.sin(3 * v)
      const i = (y * side + x) * 4
      pixels[i] = pixels[i + 1] = pixels[i + 2] = fiber
      pixels[i + 3] = 255
    }
  }
  const texture = new THREE.DataTexture(pixels, side, side)
  texture.name = wood ? '胡桃木 · 顺纹' : '水彩纸 · 纤维'
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function createWorkshop(root, addLabel, clock, dusk) {
  const timber = grainTexture(true),
    paper = grainTexture(false)
  const surface = options => new THREE.MeshStandardMaterial({ vertexColors: true, ...options })
  const finishes = {
    wood: surface({ map: timber, bumpMap: timber, bumpScale: 0.014, roughnessMap: timber, roughness: 0.86 }),
    paint: surface({ map: paper, roughnessMap: paper, roughness: 0.72 }),
    stone: surface({ map: paper, bumpMap: paper, bumpScale: 0.021, roughness: 0.97 }),
    metal: surface({ metalness: 0.46, roughness: 0.48 }),
    brass: surface({ metalness: 0.85, roughness: 0.28, emissive: 0x52361b, emissiveIntensity: 0.15 }),
    cloth: surface({ map: paper, roughness: 0.95, side: THREE.DoubleSide }),
    curtain: surface({ map: paper, roughness: 0.92, side: THREE.DoubleSide }),
    lens: surface({ roughness: 0.36, emissive: 0xffae62, emissiveIntensity: 0.12 }),
    glass: surface({ transparent: true, opacity: 0.23, roughness: 0.18, depthWrite: false }),
    spring: surface({ transparent: true, opacity: 0.83, roughness: 0.21, metalness: 0.16 })
  }
  finishes.curtain.onBeforeCompile = shader => {
    shader.uniforms.uBreeze = clock
    shader.vertexShader = 'uniform float uBreeze; varying vec2 vPanel;\n' + shader.vertexShader
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vPanel = uv;
      float hem = (1.0 - uv.y) * (1.0 - uv.y);
      transformed.z += hem * (.041 * sin(2.0 * uBreeze + position.x * 5.0)
                              + .018 * sin(uBreeze + uv.x * 7.0));
      transformed.y += hem * .012 * sin(2.0 * uBreeze + position.x * 4.0);`
    )
    shader.fragmentShader = 'varying vec2 vPanel;\n' + shader.fragmentShader
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      vec2 emblem = (vPanel - vec2(.50, .54)) * vec2(.87, 1.);
      float d = length(emblem);
      float ink = (1. - smoothstep(.010, .025, abs(d - .19)))
                + (1. - smoothstep(.006, .018, abs(vPanel.y - .12)));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.94, .78, .54), clamp(ink, 0., 1.) * .76);`
    )
  }

  const owners = new Set([root])
  const pending = [],
    bulbs = [],
    motions = []
  const scratch = new Set(),
    shapes = new Map()
  function cached(key, make) {
    if (!shapes.has(key)) shapes.set(key, make())
    return shapes.get(key)
  }
  function group(parent, name, at = [0, 0, 0], yaw = 0) {
    const node = new THREE.Group()
    node.name = name
    node.position.set(...at)
    node.rotation.y = yaw
    parent.add(node)
    return node
  }
  function batch(node) {
    owners.add(node)
    return node
  }
  function part(parent, finish, color, geometry, at = [0, 0, 0], rot = null, scale = [1, 1, 1]) {
    const rotation = rot?.isQuaternion
      ? rot
      : new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot || [0, 0, 0])))
    pending.push({
      parent,
      finish,
      color,
      geometry,
      matrix: new THREE.Matrix4().compose(vec(at), rotation, vec(scale))
    })
    scratch.add(geometry)
  }
  function box(parent, finish, color, at, size, radius = 0.018, rot) {
    if (radius <= 0) {
      part(
        parent,
        finish,
        color,
        cached('box', () => new THREE.BoxGeometry()),
        at,
        rot,
        size
      )
      return
    }
    const geom = cached(`box/${size}/${radius}`, () => new RoundedBoxGeometry(...size, 1, radius))
    part(parent, finish, color, geom, at, rot)
  }
  function cylinder(parent, finish, color, at, top, bottom, height, sides = 16, rot) {
    const ratio = top / bottom
    const geom = cached(`lathe/${ratio}/${sides}`, () => new THREE.CylinderGeometry(ratio, 1, 1, sides))
    part(parent, finish, color, geom, at, rot, [bottom, height, bottom])
  }
  function oval(parent, finish, color, at, radii, rot) {
    part(
      parent,
      finish,
      color,
      cached('oval', () => new THREE.SphereGeometry(1, 14, 9)),
      at,
      rot,
      radii
    )
  }
  function rod(parent, finish, color, start, end, radius, top = radius, sides = 9) {
    const a = vec(start),
      b = vec(end),
      direction = b.sub(a),
      length = direction.length()
    const rot = new THREE.Quaternion().setFromUnitVectors(Y_AXIS, direction.normalize())
    cylinder(
      parent,
      finish,
      color,
      a.addScaledVector(direction, length / 2).toArray(),
      top,
      radius,
      length,
      sides,
      rot
    )
  }
  function cord(parent, finish, color, points, radius = 0.015, steps = 12) {
    const curve = new THREE.CatmullRomCurve3(points.map(vec))
    part(parent, finish, color, new THREE.TubeGeometry(curve, steps, radius, 5, false))
  }
  function lamp(parent, at, radius, color = '#ffbc68', firefly = false) {
    bulbs.push({ parent, at, radius, color, firefly })
  }
  function plaque(parent, name, at, width, height, size, yaw = 0, backing = '#355f60', ink = '#fff1c8') {
    const sign = group(parent, name + ' · 铭牌', at, yaw)
    box(sign, 'wood', '#694a35', [0, 0, 0], [width + 0.047, height + 0.037, 0.055], 0.019)
    box(sign, 'paint', backing, [0, 0, 0.031], [width, height, 0.028], 0.012)
    for (const x of [-1, 1]) oval(sign, 'brass', '#dfad66', [x * (width / 2 - 0.04), 0, 0.052], [0.014, 0.014, 0.008])
    addLabel?.(sign, name, { x: 0, y: 0, z: 0.053, size, color: ink })
  }

  // Bake static parts once per finish and articulated root. A swinging bamboo
  // tube still has its own pivot, but hundreds of nails and planks cost few draws.
  function finish() {
    root.updateWorldMatrix(true, true)
    const buckets = new Map()
    const inverse = new Map([...owners].map(o => [o, o.matrixWorld.clone().invert()]))
    const tint = new THREE.Color(),
      transform = new THREE.Matrix4()
    for (const p of pending) {
      let owner = p.parent
      while (!owners.has(owner)) owner = owner.parent
      let groups = buckets.get(owner)
      if (!groups) buckets.set(owner, (groups = new Map()))
      if (!groups.has(p.finish)) groups.set(p.finish, [])
      const geo = p.geometry.index ? p.geometry.toNonIndexed() : p.geometry.clone()
      geo.applyMatrix4(transform.multiplyMatrices(inverse.get(owner), p.parent.matrixWorld).multiply(p.matrix))
      tint.set(p.color)
      const count = geo.attributes.position.count
      const colors = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) tint.toArray(colors, i * 3)
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      groups.get(p.finish).push(geo)
    }
    for (const [owner, groups] of buckets) {
      for (const [name, parts] of groups) {
        const mesh = new THREE.Mesh(mergeGeometries(parts, false), finishes[name])
        mesh.name = owner.name + ' · ' + name
        mesh.castShadow = !finishes[name].transparent
        mesh.receiveShadow = true
        if (name === 'lens') mesh.layers.enable(1)
        owner.add(mesh)
        parts.forEach(g => g.dispose())
      }
    }
    scratch.forEach(g => g.dispose())
    scratch.clear()
    shapes.clear()
    pending.length = 0
    makeLampHalos(root, bulbs, clock, dusk, motions)
    bulbs.length = 0
  }
  const beacon = { heading: { value: new THREE.Vector4() }, reach: { value: 3.72 }, seaLevel: WATER_Y }
  return {
    root,
    group,
    batch,
    part,
    box,
    cylinder,
    oval,
    rod,
    cord,
    lamp,
    plaque,
    finish,
    finishes,
    motions,
    clock,
    dusk,
    beacon
  }
}

function roundedPath(path, width, depth, r, hole = false) {
  const x = width / 2,
    y = depth / 2
  // Shape and hole are both expressed in plane coordinates; Three's triangulator
  // resolves winding, while opposite traversal gives correct inner bevel normals.
  if (hole) {
    path.moveTo(-x + r, -y)
    path.quadraticCurveTo(-x, -y, -x, -y + r)
    path.lineTo(-x, y - r)
    path.quadraticCurveTo(-x, y, -x + r, y)
    path.lineTo(x - r, y)
    path.quadraticCurveTo(x, y, x, y - r)
    path.lineTo(x, -y + r)
    path.quadraticCurveTo(x, -y, x - r, -y)
  } else {
    path.moveTo(-x + r, -y)
    path.lineTo(x - r, -y)
    path.quadraticCurveTo(x, -y, x, -y + r)
    path.lineTo(x, y - r)
    path.quadraticCurveTo(x, y, x - r, y)
    path.lineTo(-x + r, y)
    path.quadraticCurveTo(-x, y, -x, y - r)
    path.lineTo(-x, -y + r)
    path.quadraticCurveTo(-x, -y, -x + r, -y)
  }
  path.closePath()
  return path
}

function trayGeometry(w, d, radius, height, bevel, rim = 0) {
  const shape = roundedPath(new THREE.Shape(), w, d, radius)
  if (rim) shape.holes.push(roundedPath(new THREE.Path(), w - 2 * rim, d - 2 * rim, radius - rim, true))
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 8
  })
  geo.rotateX(-Math.PI / 2)
  return geo
}

function makeCase(kit, root, addLabel) {
  const frame = kit.batch(kit.group(root, '胡桃木旅行景箱'))
  kit.part(frame, 'wood', '#583824', trayGeometry(15.27, 11.27, 0.87, 0.11, 0.05), [0, -0.5, 0])
  kit.part(frame, 'wood', '#7b4b2a', trayGeometry(15.38, 11.38, 0.92, 0.51, 0.055, 0.34), [0, -0.39, 0])
  kit.part(frame, 'wood', '#b48a61', trayGeometry(15.492, 11.492, 0.974, 0.019, 0.003, 0.042), [0, -0.293, 0])
  kit.part(frame, 'wood', '#bc8a55', trayGeometry(15.36, 11.36, 0.91, 0.035, 0.022, 0.28), [0, 0.137, 0])
  kit.part(frame, 'paint', '#446f6a', trayGeometry(14.85, 10.85, 0.655, 0.032, 0.009, 0.043), [0, 0.145, 0])
  const bed = new THREE.ShapeGeometry(roundedPath(new THREE.Shape(), 15.1, 11.1, 0.72)).rotateX(-Math.PI / 2)
  kit.part(frame, 'paint', '#6da89f', bed, [0, -0.026, 0])
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const cx = sx * 6.79,
        cz = sz * 4.79
      const arc = []
      for (let i = 0; i <= 10; i++) {
        const a = (Math.PI * i) / 20
        arc.push([cx + sx * 0.785 * Math.cos(a), 0.189, cz + sz * 0.785 * Math.sin(a)])
      }
      kit.cord(frame, 'brass', '#d4a463', arc, 0.075, 12)
      for (const [px, pz, turn] of [
        [sx * 7.56, sz * 4.73, 0],
        [sx * 6.73, sz * 5.56, Math.PI / 2]
      ]) {
        kit.box(frame, 'brass', '#c49757', [px, 0.18, pz], [0.2, 0.045, 0.34], 0, [0, turn, 0])
        kit.oval(frame, 'brass', '#ead399', [px, 0.211, pz], [0.048, 0.021, 0.048])
        kit.box(frame, 'metal', '#6a5439', [px, 0.23, pz], [0.043, 0.004, 0.007], 0, [0, 0.65 * sx * sz, 0])
      }
    }
  kit.box(frame, 'brass', '#c59251', [0, -0.118, 5.752], [2.36, 0.34, 0.064], 0.032)
  kit.box(frame, 'paint', '#334e4c', [0, -0.118, 5.79], [2.23, 0.256, 0.024], 0.018)
  for (const x of [-1.03, 1.03]) kit.oval(frame, 'brass', '#f1d899', [x, -0.12, 5.808], [0.034, 0.034, 0.012])
  addLabel?.(frame, 'MINI TOUR', { x: 0, y: -0.118, z: 5.811, size: 0.181, color: '#ffe8ad' })
}

function siteFrames(positions, tileTypes) {
  return landmarkDesigns.map((design, i) => {
    const index = 2 + 4 * i,
      tile = positions[index]
    const before = positions[(index + positions.length - 1) % positions.length]
    const after = positions[(index + 1) % positions.length]
    const out = new THREE.Vector2(after.z - before.z, before.x - after.x).normalize()
    if (out.x * tile.x + out.y * tile.z < 0) out.negate()
    const x = tile.x - out.x * design.inset,
      z = tile.z - out.y * design.inset
    let yaw = Math.atan2(out.x, out.y)
    if (i !== 0) {
      // Present facades towards the front of the case, keeping the long side
      // approximately parallel to the local track even on rounded corners.
      if (out.x * 0.25 + out.y < 0) yaw += Math.PI
      yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw))
      yaw = THREE.MathUtils.clamp(yaw, -1.02, 1.02)
    }
    return {
      ...design,
      name: tileTypes?.[index]?.name || design.name,
      type: tileTypes?.[index]?.type,
      index,
      x,
      z,
      yaw,
      angle: Math.atan2(z, x)
    }
  })
}

// Three nested cut-outs share a polar coastline. A hand-cut inlet crosses the
// pier and a rocky headland supports the beacon for either ordering of the ring.
function makeCoast(sites) {
  const pier = sites[0],
    cape = sites[4]
  const falloff = (a, b, width) => {
    const delta = Math.atan2(Math.sin(a - b), Math.cos(a - b)) / width
    return Math.exp(-delta * delta)
  }
  function outline(a) {
    const side = Math.pow(Math.abs(Math.cos(a) / 6.65), 3.4) + Math.pow(Math.abs(Math.sin(a) / 4.59), 3.4)
    return (
      Math.pow(side, -1 / 3.4) +
      0.15 * Math.sin(5 * a + 0.72) +
      0.1 * Math.cos(9 * a - 0.4) +
      0.052 * Math.sin(17 * a) +
      0.29 * falloff(a, cape.angle, 0.24)
    )
  }
  const cut = Math.max(0.3, outline(pier.angle) - Math.hypot(pier.x, pier.z) + 0.2)
  function radius(a, layer = 0) {
    const shore = outline(a) - cut * falloff(a, pier.angle, 0.235)
    if (layer === 1) return shore - 0.36 - 0.12 * Math.sin(4 * a + 1.0)
    if (layer === 2) return shore - 0.91 - 0.23 * Math.sin(3 * a - 0.3) - 0.12 * Math.cos(7 * a)
    return shore
  }
  function height(x, z) {
    const a = Math.atan2(z, x),
      d = Math.hypot(x, z)
    if (d < radius(a, 2)) return 0.5
    if (d < radius(a, 1)) return 0.393
    if (d < radius(a)) return 0.268
    return WATER_Y
  }
  return { radius, height }
}

function makeTerraces(root, coast, paper) {
  const count = 144
  const shore = []
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, map: paper, roughness: 0.96 })
  const levels = [
    { title: '盐沙滩', y: 0.268, base: 0.08, edge: '#b29873', top: '#e8d5b5', wash: '#f5e2b8' },
    { title: '浅草阶地', y: 0.393, base: 0.244, edge: '#a69968', top: '#a3bf7d', wash: '#88b872' },
    { title: '林间草甸', y: 0.5, base: 0.37, edge: '#718457', top: '#9abb78', wash: '#588b57' }
  ]
  levels.forEach((layer, tier) => {
    const pos = [],
      uv = [],
      colors = [],
      indices = []
    const top = new THREE.Color(layer.top),
      wash = new THREE.Color(layer.wash),
      edge = new THREE.Color(layer.edge)
    const color = new THREE.Color()
    function ring(ratio, offset, y, side = false) {
      const start = pos.length / 3
      for (let j = 0; j < count; j++) {
        const a = (TAU * j) / count,
          r = Math.max(0, coast.radius(a, tier) * ratio + offset)
        const x = Math.cos(a) * r,
          z = Math.sin(a) * r
        const shade = 0.44 + 0.21 * Math.sin(1.32 * x + 0.77 * z) + 0.15 * Math.cos(z * 1.74 - x * 0.53)
        color.copy(side ? edge : top).lerp(side ? top : wash, side ? 0.16 + shade * 0.24 : shade)
        pos.push(x, y, z)
        uv.push(x / 2.1, z / 2.1)
        colors.push(color.r, color.g, color.b)
        if (start) {
          const next = (j + 1) % count,
            prev = start - count
          indices.push(prev + j, start + j, prev + next, prev + next, start + j, start + next)
        }
        if (!tier && side && !start) shore.push(new THREE.Vector2(x, z))
      }
    }
    ring(1, 0, layer.base, true)
    ring(1, 0, layer.y - 0.042, true)
    ring(1, -0.038, layer.y)
    for (let i = 9; i >= 1; i--) ring(i / 10, 0, layer.y)
    const center = pos.length / 3,
      inner = center - count
    pos.push(0, layer.y, 0)
    uv.push(0, 0)
    colors.push(top.r, top.g, top.b)
    for (let j = 0; j < count; j++) indices.push(inner + j, center, inner + ((j + 1) % count))
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    g.setIndex(indices)
    g.computeVertexNormals()
    const mesh = new THREE.Mesh(g, material)
    mesh.name = layer.title
    mesh.receiveShadow = true
    root.add(mesh)
  })
  return shore
}

function makeSea(root, shore, clock, phase, beacon) {
  const g = new THREE.PlaneGeometry(14.98, 10.98, 112, 84).rotateX(-Math.PI / 2)
  const points = g.attributes.position,
    distances = new Float32Array(points.count)
  const segments = shore.map((a, i) => {
    const b = shore[(i + 1) % shore.length],
      dx = b.x - a.x,
      dz = b.y - a.y
    return { x: a.x, z: a.y, dx, dz, lengthSq: dx * dx + dz * dz }
  })
  // Signed distance to the actual sand lip, sampled once at mesh vertices.
  // No coastline texture, per-fragment polygon walk or render target is needed.
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i),
      z = points.getZ(i)
    let minSq = Infinity,
      inside = false
    for (const s of segments) {
      const ax = x - s.x,
        az = z - s.z
      const t = THREE.MathUtils.clamp((ax * s.dx + az * s.dz) / s.lengthSq, 0, 1)
      minSq = Math.min(minSq, (ax - s.dx * t) ** 2 + (az - s.dz * t) ** 2)
      if (s.z > z !== s.z + s.dz > z && ax < (s.dx * az) / s.dz) inside = !inside
    }
    distances[i] = Math.sqrt(minSq) * (inside ? -1 : 1)
  }
  g.setAttribute('aCoast', new THREE.BufferAttribute(distances, 1))
  const color = value => ({ value: new THREE.Color(value) })
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: clock,
      uTimeOfDay: phase,
      uBeacon: beacon.heading,
      uReach: beacon.reach,
      uDeep: color('#438f97'),
      uShallow: color('#9bd7c4'),
      uFoam: color('#fff8df'),
      uNight: color('#294965'),
      uGold: color('#ffb260')
    },
    vertexShader: `
      uniform float uTime;
      attribute float aCoast;
      varying float vCoast; varying vec2 vSea;
      void main() {
        vCoast = aCoast; vSea = position.xz;
        vec3 p = position;
        p.y += .014 * sin(2.6*p.x + 1.6*p.z + uTime*1.08) + .009*sin(4.1*p.z - .84*uTime);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }`,
    fragmentShader: `
      uniform float uTime, uTimeOfDay, uReach;
      uniform vec4 uBeacon;
      uniform vec3 uDeep, uShallow, uFoam, uNight, uGold;
      varying float vCoast; varying vec2 vSea;
      vec2 hash22(vec2 p) {
        vec3 v = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        v += dot(v,v.yzx+33.33);
        return fract((v.xx+v.yz)*v.zy);
      }
      float cellRim(vec2 p) {
        vec2 grid = floor(p), local = fract(p);
        float first = 4., second = 4.;
        for (int y=-1; y<=1; y++) for (int x=-1; x<=1; x++) {
          vec2 cell=vec2(float(x),float(y));
          vec2 d=cell + .18 + .64*hash22(grid+cell) - local;
          float ds=dot(d,d);
          if(ds < first) { second=first; first=ds; } else { second=min(second,ds); }
        }
        return 1. - smoothstep(.014,.11,second-first);
      }
      void main() {
        vec2 q = abs(vSea) - vec2(6.79,4.79);
        if (length(max(q,0.)) + min(max(q.x,q.y),0.) > .66) discard;
        float night = smoothstep(1.72,2.99,uTimeOfDay)*(1.-smoothstep(3.03,4.,uTimeOfDay));
        float sunset = 1.-smoothstep(.10,.94,abs(uTimeOfDay-2.));
        float t=uTime, d=max(0.,vCoast);
        float swell=sin(vSea.x*2.7+vSea.y*3.8-t*.94)+.48*sin(vSea.y*6.-vSea.x*.8+t*.69);
        float shallow=exp(-d*.98)*(.91+.045*swell);
        vec3 sea=mix(uDeep,uShallow,shallow);
        sea*=.97+.035*swell;
        sea=mix(sea,uNight*(1.+shallow*.55),night*.87);
        float wave=sin(vSea.x*3.2-vSea.y*2.7+t*.8)*.029 + sin(vSea.y*5.2+t*.71)*.019;
        float wet=d+wave;
        float front=.085+.053*sin(t*1.06);
        float first=1.-smoothstep(.022,.065,abs(wet-front));
        float back=.34+.068*sin(t*.91+.9);
        float second=1.-smoothstep(.013,.042,abs(wet-back));
        float foam=0.;
        if (d<.56) {
          float net=cellRim(vSea*vec2(7.1,8.5)+vec2(.23*t,.12*t));
          float broken=smoothstep(-.65,.56,sin(vSea.x*9.+vSea.y*5.+t*.71)+.55*swell);
          foam=first*(.65+.34*net)+second*(.25+.64*broken)
              +net*(1.-smoothstep(.08,.24,wet))*.38;
        }
        float ripple=sin(vSea.y*26.+vSea.x*1.1+2.2*sin(vSea.x*3.8+.5*t)-1.27*t);
        float streak=smoothstep(.82,.986,ripple)*smoothstep(.10,.90,sin(vSea.x*5.6-vSea.y*1.4+t*.43));
        float reflectedX=vSea.x+2.4+.46*vSea.y;
        float sunpath=exp(-.23*reflectedX*reflectedX);
        sea=mix(sea,uGold,(.30+.56*streak)*sunpath*sunset);
        sea+=uShallow*streak*(.07+.07*shallow)*(1.-night);
        sea=mix(sea,mix(uFoam,vec3(.23,.36,.40),night),clamp(foam,0.,1.)*(.88-.36*night));
        vec2 ray=vSea-uBeacon.xy;
        float along=dot(ray,uBeacon.zw), across=dot(ray,vec2(-uBeacon.w,uBeacon.z));
        vec2 footprint=vec2((along-uReach)/.88,across/.35);
        float spill=exp(-dot(footprint,footprint))*night;
        sea+=uGold*spill*(.19+.44*streak);
        gl_FragColor=vec4(sea,.966-.19*shallow+.034*clamp(foam,0.,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const mesh = new THREE.Mesh(g, material)
  mesh.name = '潮池 · 双层岸浪'
  mesh.position.y = WATER_Y
  root.add(mesh)
}

// A single draw for the paper-lantern halos, lens glint and six drifting foxfires.
// Quad sizes are in scene units so the dots also work in cropped landmark photos.
function makeLampHalos(root, bulbs, clock, dusk, motions) {
  const pos = [],
    uv = [],
    params = [],
    colors = [],
    indices = []
  const toRoot = root.matrixWorld.clone().invert(),
    color = new THREE.Color()
  const nightLights = new THREE.Group()
  nightLights.name = '沿线灯笼与路灯'
  root.add(nightLights)
  const lamps = []
  bulbs.forEach((b, i) => {
    const p = vec(b.at).applyMatrix4(b.parent.matrixWorld).applyMatrix4(toRoot)
    color.set(b.color)
    const seed = (i * 0.6180339) % 1
    if (!b.firefly) {
      const light = new THREE.PointLight(color, 0, Math.max(0.9, b.radius * 4.8), 2)
      light.position.copy(p)
      nightLights.add(light)
      lamps.push({ light, seed, peak: b.radius * 1.35 })
    }
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ]) {
      pos.push(p.x, p.y, p.z)
      uv.push(u, v)
      colors.push(color.r, color.g, color.b)
      params.push(b.radius, seed, b.firefly ? 1 : 0)
    }
    const n = i * 4
    indices.push(n, n + 1, n + 2, n, n + 2, n + 3)
  })
  // Switch the group as a whole so individual lamps fading in do not compile
  // a new shader for each light count. These short-range lights cast no shadows.
  let lastDusk = -1
  motions.push((time, night) => {
    if (night === lastDusk) return
    lastDusk = night
    nightLights.visible = night > 0
    for (const { light, seed, peak } of lamps) {
      light.intensity = peak * smooth(seed * 0.5, 0.58 + seed * 0.41, night)
    }
  })
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  g.setAttribute('aGlow', new THREE.Float32BufferAttribute(params, 3))
  g.setIndex(indices)
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: clock, uDusk: dusk },
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float uTime, uDusk; attribute vec3 aGlow;
      varying vec2 vUv; varying vec3 vColor; varying float vPower, vFly;
      void main() {
        vUv=uv*2.-1.; vColor=color; vFly=aGlow.z;
        float seed=aGlow.y*6.28318, t=uTime*.8+seed;
        vec3 p=position+vFly*vec3(.094*sin(t),.095*sin(1.24*t+seed),.066*cos(t));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=vUv*aGlow.x*vec2(1.,1.+vFly*.23);
        vPower=smoothstep(aGlow.y*.50,.58+aGlow.y*.41,uDusk);
        vPower=(.055+.96*vPower+vFly*.20)*(.95+.05*sin(t*2.4));
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `
      varying vec2 vUv; varying vec3 vColor; varying float vPower, vFly;
      void main() {
        float d=length(vUv);
        if(d>=1.) discard;
        float halo=pow(1.-d,3.1)*.68;
        float core=exp(-d*d*mix(92.,46.,vFly));
        gl_FragColor=vec4(mix(vColor,vec3(1.,.90,.59),core*.56),vPower*(halo+core));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const mesh = new THREE.Mesh(g, material)
  mesh.name = '全岛灯火'
  mesh.renderOrder = 4
  mesh.layers.enable(1)
  mesh.frustumCulled = false
  root.add(mesh)
}

function makeTrails(kit, root, coast, sites) {
  const trailPoints = [],
    positions = [],
    colors = [],
    index = []
  const pathInk = new THREE.Color('#cdc090'),
    edge = new THREE.Color('#a8a978'),
    tint = new THREE.Color()
  function apron(site, offset) {
    const p = new THREE.Vector3(site.x, 0, site.z)
    return p.clone().addScaledVector(p.normalize(), -offset)
  }
  function trail(a, b, bend, phase) {
    const direction = b.clone().sub(a).normalize()
    const side = new THREE.Vector3(-direction.z, 0, direction.x)
    const control = [
      a,
      a.clone().lerp(b, 0.29).addScaledVector(side, bend),
      a
        .clone()
        .lerp(b, 0.69)
        .addScaledVector(side, -bend * 0.27),
      b
    ]
    const curve = new THREE.CatmullRomCurve3(control)
    let previous = -1
    for (let i = 0; i <= 48; i++) {
      const t = i / 48,
        p = curve.getPoint(t),
        tangent = curve.getTangent(t)
      const y = coast.height(p.x, p.z)
      if (y < 0.38) {
        previous = -1
        continue
      }
      const width = (0.11 + 0.015 * Math.sin(t * 17 + phase)) * (0.51 + 0.49 * Math.sin(t * Math.PI))
      const start = positions.length / 3
      for (const across of [-1, -0.65, 0, 0.65, 1]) {
        const x = p.x - tangent.z * width * across,
          z = p.z + tangent.x * width * across
        positions.push(x, coast.height(x, z) + 0.006, z)
        tint.copy(pathInk).lerp(edge, Math.abs(across) * 0.6 + 0.07 * Math.sin(t * 29 + phase))
        colors.push(tint.r, tint.g, tint.b, (1 - Math.abs(across) ** 3) * (0.54 + 0.27 * Math.sin(t * Math.PI)))
      }
      if (previous !== -1)
        for (let j = 0; j < 4; j++) {
          index.push(previous + j, previous + j + 1, start + j, start + j, previous + j + 1, start + j + 1)
        }
      if (i % 3 === 0) trailPoints.push(p)
      previous = start
    }
  }
  const junction = apron(sites[3], 0.91)
  trail(apron(sites[4], 0.56), junction, 0.43, 0)
  trail(junction, apron(sites[1], 0.8), 0.59, 2)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4))
  g.setIndex(index)
  g.computeVertexNormals()
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.96,
    transparent: true,
    depthWrite: false
  })
  const mesh = new THREE.Mesh(g, mat)
  mesh.receiveShadow = true
  mesh.name = '草甸里的步道'
  root.add(mesh)
  const shrine = apron(sites[2], 0.85)
  const nearest = trailPoints.reduce((a, b) => (b.distanceToSquared(shrine) < a.distanceToSquared(shrine) ? b : a))
  const pebble = new THREE.IcosahedronGeometry(1, 0)
  const length = nearest.distanceTo(shrine)
  for (let i = 0; i < Math.floor(length / 0.22); i++) {
    const at = shrine.clone().lerp(nearest, ((i + 0.45) * 0.22) / length)
    at.x += 0.039 * Math.sin(i * 3 + 0.45)
    at.y = coast.height(at.x, at.z) + 0.009
    kit.part(
      root,
      'stone',
      i % 3 ? '#b4b098' : '#c0bba1',
      pebble,
      at.toArray(),
      [0, i * 0.87, 0],
      [0.12, 0.019, 0.086]
    )
  }
  return trailPoints
}

function makeGrove(kit, root, coast, sites, tiles, trailPoints) {
  const random = seededRandom(24763)
  function clear(x, z, pad) {
    for (const t of tiles) if ((x - t.x) ** 2 + (z - t.z) ** 2 < (0.72 + pad) ** 2) return false
    for (const s of sites) {
      const dx = x - s.x,
        dz = z - s.z,
        c = Math.cos(s.yaw),
        sn = Math.sin(s.yaw)
      if (Math.abs(dx * c - dz * sn) < s.extent[0] + pad && Math.abs(dx * sn + dz * c) < s.extent[1] + pad)
        return false
    }
    return true
  }
  const trees = []
  for (let attempt = 0; attempt < 6500 && trees.length < 32; attempt++) {
    // Seed small groves between stations, leaving a central clearing for the dice.
    const nearby = trees.length && attempt % 3 !== 0 ? trees[Math.floor(random() * trees.length)] : null
    const a = random() * TAU,
      r = nearby ? 0.43 + random() * 0.68 : coast.radius(a, 1) * (0.49 + random() * 0.53)
    const x = (nearby?.x || 0) + Math.cos(a) * r,
      z = (nearby?.z || 0) + Math.sin(a) * r
    const y = coast.height(x, z)
    if (y < 0.39 || (x / 2.35) ** 2 + (z / 1.58) ** 2 < 1 || !clear(x, z, 0.27)) continue
    const hidesFront = sites.some(s => {
      const dx = x - s.x,
        dz = z - s.z
      const ahead = 0.316 * dx + 0.949 * dz,
        across = 0.949 * dx - 0.316 * dz
      return ahead > 0.16 && ahead < 1.72 && Math.abs(across) < 0.83
    })
    if (hidesFront || trailPoints.some(p => (p.x - x) ** 2 + (p.z - z) ** 2 < 0.24 ** 2)) continue
    if (trees.some(p => (x - p.x) ** 2 + (z - p.z) ** 2 < 0.43 ** 2)) continue
    trees.push({ x, y, z, h: (0.58 + random() * 0.64) * (z > 1.4 ? 0.84 : 1), pine: random() < 0.45 })
  }
  const trunk = [],
    cedar = [],
    crown = []
  const green = ['#527f58', '#65946a', '#739c65', '#80a562', '#84a957', '#96ae68']
  for (const tree of trees) {
    const { x, y, z, h } = tree,
      yaw = random() * TAU
    trunk.push([x, y, z, 0.066 * h, 0.51 * h, 0.066 * h, yaw, '#876448'])
    if (tree.pine) {
      for (let j = 0; j < 3; j++) {
        const w = h * (0.28 - j * 0.055)
        cedar.push([
          x,
          y + h * (0.2 + j * 0.23),
          z,
          w,
          h * (0.47 - 0.04 * j),
          w,
          yaw + j * 0.56,
          green[j + Math.floor(random() * 2)]
        ])
      }
    } else {
      const tint = 1 + Math.floor(random() * 3)
      for (let j = 0; j < 4; j++) {
        const a = yaw + (j * TAU) / 3,
          spread = j === 3 ? 0 : 0.15 * h
        const w = h * (0.224 + random() * 0.025)
        crown.push([
          x + Math.cos(a) * spread,
          y + h * (j === 3 ? 0.87 : 0.64),
          z + Math.sin(a) * spread,
          w,
          h * (j === 3 ? 0.27 : 0.25),
          w,
          a,
          green[Math.min(5, tint + (j === 3 ? 1 : 0))]
        ])
      }
    }
  }
  const bark = new THREE.MeshStandardMaterial({ roughness: 0.94 })
  const leaves = new THREE.MeshStandardMaterial({ roughness: 0.91, vertexColors: true })
  leaves.onBeforeCompile = shader => {
    shader.uniforms.uWind = kit.clock
    shader.vertexShader = 'uniform float uWind;\n' + shader.vertexShader
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float phase=instanceMatrix[3].x*.76+instanceMatrix[3].z*.93;
      float weight=clamp(position.y+.65,0.,1.6);
      transformed.x += weight*.061*sin(uWind*1.36+phase);
      transformed.z += weight*.031*cos(uWind*1.07+phase);`
    )
  }
  const trunkGeo = new THREE.CylinderGeometry(0.69, 1, 1, 7).translate(0, 0.5, 0)
  const cedarGeo = new THREE.LatheGeometry(
    [
      [0.53, 0],
      [0.91, 0.015],
      [1, 0.086],
      [0.74, 0.31],
      [0.42, 0.64],
      [0.07, 0.986],
      [0, 1]
    ].map(p => new THREE.Vector2(...p)),
    11
  )
  const crownGeo = new THREE.IcosahedronGeometry(1, 1)
  for (const geo of [cedarGeo, crownGeo]) {
    const p = geo.attributes.position,
      colors = []
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        a = Math.atan2(z, x)
      const carving = 0.055 * Math.sin(3 * a + 0.41) + 0.038 * Math.cos(5 * a + y * 3)
      p.setXYZ(i, x * (1 + carving) + 0.045 * y * y, y + 0.034 * carving * Math.sin(3 * a), z * (1 + carving))
      const f = 0.82 + 0.14 * y + 0.052 * Math.cos(4 * x + z * 2) + carving * 0.37
      colors.push(f, f + 0.014, f - 0.022)
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  }
  const dummy = new THREE.Object3D(),
    color = new THREE.Color()
  for (const [items, geom, material, name] of [
    [trunk, trunkGeo, bark, '树干'],
    [cedar, cedarGeo, leaves, '杉林'],
    [crown, crownGeo, leaves, '阔叶树冠']
  ]) {
    const mesh = new THREE.InstancedMesh(geom, material, items.length)
    items.forEach(([x, y, z, sx, sy, sz, yaw, tint], i) => {
      dummy.position.set(x, y, z)
      dummy.scale.set(sx, sy, sz)
      dummy.rotation.set(0, yaw, 0)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      mesh.setColorAt(i, color.set(tint))
    })
    mesh.name = name
    mesh.castShadow = mesh.receiveShadow = true
    root.add(mesh)
  }

  // Shore stones follow the tide line. Grass, flowers and small trail lights
  // share the spaces between trees, away from the readable faces of the tiles.
  const details = kit.batch(kit.group(root, '礁石、野花与路灯'))
  const pebble = new THREE.IcosahedronGeometry(1, 0)
  for (let i = 0; i < 62; i++) {
    const a = random() * TAU,
      r = coast.radius(a) + 0.06 + 0.49 * random()
    const x = Math.cos(a) * r,
      z = Math.sin(a) * r
    if (Math.abs(x) > 7.18 || Math.abs(z) > 5.08 || !clear(x, z, 0)) continue
    for (let j = 0; j < 2; j++) {
      const s = 0.075 + random() * 0.12
      kit.part(
        details,
        'stone',
        j ? '#a5b5a8' : '#83958a',
        pebble,
        [x + j * 0.16, WATER_Y - 0.01, z + j * 0.1],
        [0.13, random() * TAU, 0.16],
        [s, s * 0.56, s * 0.8]
      )
    }
  }
  const grass = new THREE.ConeGeometry(1, 1, 3).translate(0, 0.5, 0)
  for (let i = 0; i < 125; i++) {
    const x = (random() - 0.5) * 12,
      z = (random() - 0.5) * 7.8,
      y = coast.height(x, z)
    if (y < 0.39 || !clear(x, z, 0.03)) continue
    const flower = i % 4 === 0
    for (let j = 0; j < 3; j++) {
      const dx = x + random() * 0.17,
        dz = z + random() * 0.13,
        h = 0.052 + random() * 0.074
      kit.part(
        details,
        'paint',
        j % 2 ? '#72935b' : '#87a45c',
        grass,
        [dx, y - 0.01, dz],
        [0, j, 0.29 - j * 0.22],
        [0.021, h, 0.018]
      )
      if (flower)
        kit.oval(details, 'paint', j === 0 ? '#edba62' : '#f7eacf', [dx, y + h - 0.013, dz], [0.03, 0.019, 0.031])
    }
  }
  for (const t of trees.filter((_, i) => i % 6 === 1)) {
    const x = t.x + 0.17,
      z = t.z + 0.16,
      y = coast.height(x, z)
    kit.cylinder(details, 'wood', '#846649', [x, y + 0.15, z], 0.033, 0.052, 0.3, 8)
    kit.box(details, 'lens', '#ffe6a1', [x, y + 0.324, z], [0.098, 0.114, 0.098], 0.013)
    kit.cylinder(details, 'metal', '#536358', [x, y + 0.4, z], 0.027, 0.095, 0.066, 6)
    kit.lamp(details, [x, y + 0.33, z], 0.23)
  }
}

/**
 * Adds a removable, scene-owned diorama to an existing Three r176 scene.
 * tilePositions are the 24 ordered tile centers; addLabel places upright text
 * in its parent's local space. Time is absolute seconds, phase is 0..3 (wrap 4).
 */
export function buildIsland(scene, tilePositions, tileTypes, addLabel) {
  const root = new THREE.Group()
  root.name = '纸盒环岛手账 · 景箱'
  scene.add(root)
  const clock = { value: 0 },
    phase = { value: 0 },
    dusk = { value: 0 }
  const kit = createWorkshop(root, addLabel, clock, dusk)
  const sites = siteFrames(tilePositions, tileTypes),
    coast = makeCoast(sites)
  makeCase(kit, root, addLabel)
  const shore = makeTerraces(root, coast, kit.finishes.paint.map)
  makeSea(root, shore, clock, phase, kit.beacon)
  for (const site of sites) {
    const y = site.index === 2 ? WATER_Y : coast.height(site.x, site.z)
    const model = kit.batch(kit.group(root, site.name, [site.x, y, site.z], site.yaw))
    model.userData.tileIndex = site.index
    model.userData.tileType = site.type
    site.build(kit, model, site.name)
  }
  const trails = makeTrails(kit, root, coast, sites)
  makeGrove(kit, root, coast, sites, tilePositions, trails)
  kit.finish()
  function update(elapsedSeconds, dayPhase) {
    const t = Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0
    const p = Number.isFinite(dayPhase) ? THREE.MathUtils.euclideanModulo(dayPhase, 4) : 0
    clock.value = t
    phase.value = p
    dusk.value = smooth(1.55, 2.86, p) * (1 - smooth(3.04, 4, p))
    kit.finishes.lens.emissiveIntensity = 0.1 + 1.65 * dusk.value
    for (const animate of kit.motions) animate(t, dusk.value)
  }
  update(0, 0)
  return {
    update,
    // The host owns scene geometry, textures and materials. Instancing also
    // allocates instance-specific GPU buffers, released by the mesh itself.
    dispose() {
      root.traverse(object => {
        if (object.isInstancedMesh) object.dispose()
      })
    }
  }
}
