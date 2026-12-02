import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { landmarkDesigns } from './landmarks.js'
import { createWorkshopMaterials } from './workshopMaterials.js'

const TAU = Math.PI * 2
const WATER_Y = 0.125
// Direction, angular speed and height are shared by the GPU surface and hull.
const SWELLS = [
  new THREE.Vector4(2.4, 1.35, .89, .017),
  new THREE.Vector4(-1.16, 3.16, -.72, .011)
]
const Y_AXIS = new THREE.Vector3(0, 1, 0)
const smooth = (lo, hi, x) => THREE.MathUtils.smoothstep(x, lo, hi)
const vec = a => new THREE.Vector3(...a)

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// Project a plank before baking its transform. The UV follows the long axis in
// model units, including a rod tilted into a beam and a stake turned upright.
function timberUV(geometry, scale, transform) {
  if (geometry.userData.cutRail) return
  geometry.computeBoundingBox()
  const extent = geometry.boundingBox.getSize(new THREE.Vector3()).multiply(scale)
  const along = extent.x >= extent.y && extent.x >= extent.z ? 0 : extent.y >= extent.z ? 1 : 2
  const b = (along + 1) % 3, c = (along + 2) % 3
  const { position, normal, uv } = geometry.attributes
  const point = new THREE.Vector3(), face = new THREE.Vector3()
  const offset = transform.elements
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i).multiply(scale)
    face.fromBufferAttribute(normal, i)
    const cross = Math.abs(face.getComponent(b)) > Math.abs(face.getComponent(c)) ? c : b
    const end = Math.abs(face.getComponent(along)) > 0.82
    uv.setXY(i, point.getComponent(end ? b : along) / 2.3 + offset[12] * 0.47 + offset[14],
      point.getComponent(end ? c : cross) / (end ? 0.42 : 0.94) + offset[13] * 0.61 + offset[14] * 0.38)
  }
}

function createWorkshop(root, addLabel, clock, dusk, materials, contactField) {
  const surface = (kind, opts = {}) => materials.get(kind, { vertexColors: true, ...opts })
  const finishes = {
    caseWood: surface('wood', { size: 1024 }),
    wood: surface('wood'),
    paint: surface('paper', { roughness: 0.82, bumpScale: 0.0025 }),
    paper: surface('paper', { side: THREE.DoubleSide }),
    glaze: surface('glaze'),
    stone: surface('glaze', { roughness: 1, bumpScale: 0.021, clearcoat: 0 }),
    metal: surface('brass', { metalness: 0.64, roughness: 0.82 }),
    brass: surface('brass'),
    cloth: surface('cloth', { side: THREE.DoubleSide }),
    glass: surface('glass'),
    seaGlass: new THREE.MeshPhysicalMaterial({ vertexColors:true, roughness:.39, ior:1.5,
      clearcoat:.28, clearcoatRoughness:.29, transparent:true, opacity:.84, depthWrite:false }),
    spring: new THREE.MeshPhysicalMaterial({ vertexColors: true, color: 0xffffff, transparent: true,
      opacity: 0.77, depthWrite: false, roughness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.12 }),
    lens: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, emissive: 0xffbc79 })
  }
  finishes.meadow = finishes.paint.clone()
  finishes.meadow.onBeforeCompile = shader => {
    shader.uniforms.uBreeze = clock
    shader.vertexShader = 'uniform float uBreeze; attribute float aTip;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', `#include <begin_vertex>
       vec3 world = (modelMatrix * vec4(position, 1.)).xyz;
       float gust = sin(uBreeze*.93 + dot(world.xz, vec2(.76,.93)));
       transformed.xz += aTip * (.006*gust + .002*sin(uBreeze*1.31 + world.z)) * vec2(1.,.52);`)
  }
  finishes.spring.onBeforeCompile = shader => {
    shader.uniforms.uBreeze = clock
    shader.vertexShader = 'varying vec2 vSpring;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n vSpring=position.xz;')
    shader.fragmentShader = 'uniform float uBreeze; varying vec2 vSpring;\n' + shader.fragmentShader.replace(
      '#include <normal_fragment_maps>', `#include <normal_fragment_maps>
       vec2 glint=.018*cos(vSpring*vec2(12.,9.)+uBreeze*vec2(.84,-.61));
       normal=normalize(normal + mat3(viewMatrix)*vec3(glint.x,0.,glint.y));`)
  }
  finishes.lantern = finishes.paper.clone()
  finishes.lantern.side = THREE.FrontSide
  finishes.lantern.emissive.set(0xffbb76)
  finishes.lantern.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
       float h = vMapUv.y;
       float aa = fwidth(h);
       float pleat = (.5 + .5*cos(37.699*h)) * (1.-smoothstep(.025,.12,aa));
       float core = smoothstep(.02,.35,h) * (1.-smoothstep(.65,.98,h));
       float ink = 1.-smoothstep(.012,.043+aa,abs(h-.21));
       diffuseColor.rgb *= mix(vec3(1.),vec3(.84,.57,.41),ink*.69);
       totalEmissiveRadiance *= (.39+.61*core)*(1.-.23*pleat)*(1.-.50*ink);`)
  }
  // At overview distance these panes are only a few pixels wide. Keep their
  // dielectric window reflection and reserve screen-space refraction for closeups.
  const distantGlass = finishes.glass.clone()
  distantGlass.name = '工坊 · 远景窗光玻璃'
  distantGlass.transmission = 0
  distantGlass.transparent = true
  distantGlass.opacity = 0.37
  distantGlass.depthWrite = false
  finishes.curtain = finishes.cloth.clone()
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
  function contact(parent, x, z, rx, rz, strength, box = false) {
    const center = root.worldToLocal(parent.localToWorld(new THREE.Vector3(x, 0, z)))
    const forward = root.worldToLocal(parent.localToWorld(new THREE.Vector3(x, 0, z + 1))).sub(center)
    contactField.press(center.x, center.z, rx, rz, Math.atan2(forward.x, forward.z), strength, box)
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
    if (radius <= 0.005) {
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
    const radius = Math.max(top, bottom)
    if (radius < 0.05) sides = Math.min(sides, 8)
    else if (radius < 0.13) sides = Math.min(sides, 12)
    const geom = cached(`lathe/${ratio}/${sides}`, () => new THREE.CylinderGeometry(ratio, 1, 1, sides))
    part(parent, finish, color, geom, at, rot, [bottom, height, bottom])
  }
  function oval(parent, finish, color, at, radii, rot) {
    const r = Math.max(...radii)
    const [slices, rings] = r <= 0.065 ? [8, 5] : r <= 0.15 ? [12, 7] : [14, 9]
    part(
      parent,
      finish,
      color,
      cached('oval/' + slices, () => new THREE.SphereGeometry(1, slices, rings)),
      at,
      rot,
      radii
    )
  }
  function sprig(parent, x, y, z, height, yaw, lean, tint, flower) {
    const blade = cached('grass-tip', () => {
      const g = new THREE.ConeGeometry(1, 1, 3).translate(0, .5, 0)
      const pos = g.attributes.position
      g.setAttribute('aTip', new THREE.Float32BufferAttribute(Array.from({length: pos.count}, (_, i) => pos.getY(i)), 1))
      return g
    })
    part(parent, 'meadow', tint, blade, [x,y,z], [0,yaw,lean], [.021,height,.018])
    if (flower) {
      const petals = cached('coast-petals', () => {
        const g = new THREE.SphereGeometry(1, 8, 5)
        g.setAttribute('aTip', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(1), 1))
        return g
      })
      const tip = vec([0,height,0]).applyEuler(new THREE.Euler(0,yaw,lean))
      part(parent, 'meadow', flower, petals, [x+tip.x,y+tip.y,z+tip.z], null, [.03,.019,.031])
    }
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
  function lamp(parent, at, radius, color = '#ffbc68', firefly = false, moving = false) {
    bulbs.push({ parent, at, radius, color, firefly, moving })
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
    const identityIndices = new Map()
    const inverse = new Map([...owners].map(o => [o, o.matrixWorld.clone().invert()]))
    const tint = new THREE.Color(), scale = new THREE.Vector3(),
      transform = new THREE.Matrix4()
    for (const p of pending) {
      let owner = p.parent
      while (!owners.has(owner)) owner = owner.parent
      let groups = buckets.get(owner)
      if (!groups) buckets.set(owner, (groups = new Map()))
      if (!groups.has(p.finish)) groups.set(p.finish, [])
      const geo = p.geometry.clone()
      const count = geo.attributes.position.count
      if (!geo.index) {
        if (!identityIndices.has(count)) {
          const Index = count > 65535 ? Uint32Array : Uint16Array
          identityIndices.set(count, new THREE.BufferAttribute(Index.from({ length: count }, (_, i) => i), 1))
        }
        geo.setIndex(identityIndices.get(count))
      }
      if (p.finish === 'wood' || p.finish === 'caseWood') timberUV(geo, scale.setFromMatrixScale(p.matrix), p.matrix)
      geo.applyMatrix4(transform.multiplyMatrices(inverse.get(owner), p.parent.matrixWorld).multiply(p.matrix))
      tint.set(p.color)
      const colors = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) tint.toArray(colors, i * 3)
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      groups.get(p.finish).push(geo)
    }
    for (const [owner, groups] of buckets) {
      for (const [name, parts] of groups) {
        const mesh = new THREE.Mesh(mergeGeometries(parts, false), finishes[name])
        mesh.name = owner.name + ' · ' + name
        mesh.castShadow = !finishes[name].transparent && !finishes[name].transmission
        mesh.receiveShadow = true
        if (name === 'lens' || name === 'lantern') mesh.layers.enable(1)
        if (name === 'glass') {
          const detail = new THREE.LOD()
          detail.name = owner.name + ' · 玻璃层次'
          const reflection = new THREE.Mesh(mesh.geometry, distantGlass)
          reflection.name = owner.name + ' · 远景玻璃'
          reflection.receiveShadow = true
          detail.addLevel(mesh, 0)
          detail.addLevel(reflection, 17, 0.06)
          owner.add(detail)
        } else {
          owner.add(mesh)
        }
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
    contact,
    shape: cached,
    part,
    box,
    cylinder,
    oval,
    sprig,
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
  // Separate rails meet with a mitre. Carry the grain around each rail's
  // top and over its outside edge instead of stretching the default extrude UV.
  geo.userData.cutRail = true
  const { position, normal, uv } = geo.attributes
  for (let i = 0; i < position.count; i += 3) {
    const x = (position.getX(i) + position.getX(i + 1) + position.getX(i + 2)) / 3
    const z = (position.getZ(i) + position.getZ(i + 1) + position.getZ(i + 2)) / 3
    const alongX = w * 0.5 - Math.abs(x) > d * 0.5 - Math.abs(z)
    for (let j = i; j < i + 3; j++) {
      const a = position.getX(j), b = position.getZ(j)
      const cross = Math.abs(normal.getY(j)) > 0.64 ? (alongX ? b : a) : position.getY(j)
      uv.setXY(j, (alongX ? a : b) / 3.5, cross / 1.28 + (alongX ? 0.17 : 0.61))
    }
  }
  return geo
}

function makeCase(kit, root, addLabel) {
  const frame = kit.batch(kit.group(root, '海岸木作旅行景箱'))
  kit.part(frame, 'caseWood', '#a58869', trayGeometry(15.27, 11.27, 0.87, 0.11, 0.05), [0, -0.5, 0])
  kit.part(frame, 'caseWood', '#daba8e', trayGeometry(15.38, 11.38, 0.92, 0.51, 0.055, 0.34), [0, -0.39, 0])
  kit.part(frame, 'caseWood', '#b49372', trayGeometry(15.492, 11.492, 0.974, 0.019, 0.003, 0.042), [0, -0.293, 0])
  kit.part(frame, 'caseWood', '#ead2ac', trayGeometry(15.36, 11.36, 0.91, 0.035, 0.022, 0.28), [0, 0.137, 0])
  kit.part(frame, 'glaze', '#88b8aa', trayGeometry(14.85, 10.85, 0.655, 0.032, 0.009, 0.043), [0, 0.145, 0])
  const bed = new THREE.ShapeGeometry(roundedPath(new THREE.Shape(), 15.1, 11.1, 0.72)).rotateX(-Math.PI / 2)
  kit.part(frame, 'wood', '#d7c29e', bed, [0, -.34, 0])
  const tail = new THREE.Shape()
  tail.moveTo(-.21,-.053);tail.lineTo(.21,-.053);tail.lineTo(.148,.053);tail.lineTo(-.148,.053);tail.closePath()
  const dovetail = new THREE.ExtrudeGeometry(tail,{depth:.011,bevelEnabled:false})
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const cx = sx * 6.79,
        cz = sz * 4.79
      // Paired end-grain keys pin the front and side rails into their corner.
      for (const y of [-.198,-.009]) {
        kit.part(frame,'caseWood','#ac865e',dovetail,[sx*6.58,y,sz*5.746],[0,sz>0?0:Math.PI,0])
        kit.part(frame,'caseWood','#b3906b',dovetail,[sx*7.746,y,sz*4.53],[0,sx*Math.PI/2,0])
      }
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
      0.29 * falloff(a, cape.angle, 0.24) -
      .37 * falloff(a,.65,.34) - .32 * falloff(a,2.56,.31)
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

// One small linear field for soft contact under planted and built objects.
// The terrain's second UV set samples it across all three cut-paper levels.
function createGroundOcclusion() {
  const width = 384, height = 288, unit = 0.04
  const data = new Uint8Array(width * height).fill(255)
  const map = new THREE.DataTexture(data, width, height, THREE.RedFormat)
  map.name = '岛面 · 落脚阴影'
  map.magFilter = THREE.LinearFilter
  map.minFilter = THREE.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.channel = 1
  map.needsUpdate = true
  function press(x, z, rx, rz, yaw, depth, box = false) {
    const c = Math.cos(yaw), s = Math.sin(yaw)
    const padX = Math.abs(c) * rx + Math.abs(s) * rz, padZ = Math.abs(s) * rx + Math.abs(c) * rz
    const x0 = Math.max(0, Math.floor((x - padX) / unit + width / 2))
    const x1 = Math.min(width - 1, Math.ceil((x + padX) / unit + width / 2))
    const z0 = Math.max(0, Math.floor((z - padZ) / unit + height / 2))
    const z1 = Math.min(height - 1, Math.ceil((z + padZ) / unit + height / 2))
    for (let row = z0; row <= z1; row++) {
      for (let col = x0; col <= x1; col++) {
        const dx = (col + 0.5 - width / 2) * unit - x, dz = (row + 0.5 - height / 2) * unit - z
        const u = Math.abs((dx * c - dz * s) / rx), v = Math.abs((dx * s + dz * c) / rz)
        const radius = box ? Math.max(u, v, (u + v) * 0.59) : Math.sqrt(u * u + v * v)
        const shade = 1 - smooth(box ? 0.56 : 0.18, 1, radius)
        const i = row * width + col
        data[i] = Math.min(data[i], Math.round(255 * (1 - depth * shade)))
      }
    }
  }
  return { map, span: new THREE.Vector2(width * unit, height * unit), press }
}

function makeTerraces(root, coast, paint, contact) {
  const count = 144
  const shore = []
  const material = paint.clone()
  material.roughness = 0.97
  material.aoMap = contact.map
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',
      `#include <aomap_fragment>
       #ifdef USE_AOMAP
       reflectedLight.directDiffuse*=mix(vec3(.61,.69,.72),vec3(1.),ambientOcclusion);
       #endif`)
  }
  const levels = [
    { title: '盐沙滩', y: 0.268, base: 0.08, edge: '#bdab8e', top: '#ece1c7', wash: '#f4edd8' },
    { title: '浅草阶地', y: 0.393, base: 0.244, edge: '#889b7d', top: '#aec99b', wash: '#86b69b' },
    { title: '林间草甸', y: 0.5, base: 0.37, edge: '#678a76', top: '#a1be94', wash: '#6b9f85' }
  ]
  levels.forEach((layer, tier) => {
    const pos = [],
      uv = [],
      aoUV = [],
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
        aoUV.push(0.5 + x / contact.span.x, 0.5 + z / contact.span.y)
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
    aoUV.push(0.5, 0.5)
    colors.push(top.r, top.g, top.b)
    for (let j = 0; j < count; j++) indices.push(inner + j, center, inner + ((j + 1) % count))
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    g.setAttribute('uv1', new THREE.Float32BufferAttribute(aoUV, 2))
    g.setIndex(indices)
    g.computeVertexNormals()
    const mesh = new THREE.Mesh(g, material)
    mesh.name = layer.title
    mesh.receiveShadow = true
    root.add(mesh)
  })
  return shore
}

function poolDepth(x, z, shoreDistance) {
  const channel = .35 + .044 * Math.sin(x*.68-z*.47) + .023*Math.cos(z*1.31)
  return .028 + channel*smooth(-.045,1.37,shoreDistance)
}

function makeSea(root, shore, clock, phase, beacon, contact, materials) {
  const g = new THREE.PlaneGeometry(14.98,10.98,112,84).rotateX(-Math.PI/2)
  const points = g.attributes.position, uv = g.attributes.uv
  const distances = new Float32Array(points.count), depths = new Float32Array(points.count)
  const segments = shore.map((a,i) => {
    const b=shore[(i+1)%shore.length], dx=b.x-a.x, dz=b.y-a.y
    return {x:a.x,z:a.y,dx,dz,lengthSq:dx*dx+dz*dz}
  })
  // Both skins end at the same rounded sill. The bottom descends continuously
  // away from the exact sand lip; its displaced UV uses the same metric as the ray.
  const sandScale = .46
  function shoreDistance(x, z) {
    let minSq=Infinity, inside=false
    for (const edge of segments) {
      const ax=x-edge.x, az=z-edge.z
      const t=THREE.MathUtils.clamp((ax*edge.dx+az*edge.dz)/edge.lengthSq,0,1)
      minSq=Math.min(minSq,(ax-edge.dx*t)**2+(az-edge.dz*t)**2)
      if ((edge.z>z)!==(edge.z+edge.dz>z) && ax<edge.dx*az/edge.dz) inside=!inside
    }
    return Math.sqrt(minSq)*(inside ? -1 : 1)
  }
  for (let i=0;i<points.count;i++) {
    let x=points.getX(i), z=points.getZ(i)
    const cx=THREE.MathUtils.clamp(x,-6.79,6.79), cz=THREE.MathUtils.clamp(z,-4.79,4.79)
    const radius=Math.hypot(x-cx,z-cz)
    if (radius>.66) {
      x=cx+(x-cx)*.66/radius; z=cz+(z-cz)*.66/radius
      points.setXYZ(i,x,0,z)
    }
    distances[i]=shoreDistance(x,z)
    depths[i]=poolDepth(x,z,distances[i])
    uv.setXY(i,x*sandScale,z*sandScale)
  }
  const original=g.index.array, visible=[]
  for (let i=0;i<original.length;i+=3) {
    const a=original[i], b=original[i+1], c=original[i+2]
    if (Math.max(distances[a],distances[b],distances[c])>=-.22) visible.push(a,b,c)
  }
  g.setIndex(visible)
  const floor=g.clone(), bedPaint=materials.get('paper',{roughness:.97,bumpScale:.0018}).clone()
  bedPaint.color.set('#ead8b1')
  for (let i=0;i<points.count;i++) floor.attributes.position.setY(i,-depths[i])
  floor.computeVertexNormals()
  const bed=new THREE.Mesh(floor,bedPaint)
  bed.name='潮池 · 沉砂与贝屑';bed.position.y=WATER_Y;bed.receiveShadow=true;root.add(bed)
  const sandMap={value:bedPaint.map}
  materials.loadCoastalAlbedo('sandbar-floor',true,map=>{
    bedPaint.map=map;bedPaint.needsUpdate=true;sandMap.value=map
  })
  g.setAttribute('aCoast',new THREE.BufferAttribute(distances,1))
  g.setAttribute('aDepth',new THREE.BufferAttribute(depths,1))

  // Use the room's existing PMREM, lights and shadow map for the air/water
  // interface. Snell refraction into the local sand bed needs no scene copy.
  const water=new THREE.MeshPhysicalMaterial({
    color:0xffffff, ior:1.333, metalness:0, roughness:.16, transparent:true, depthWrite:false
  })
  const uniforms={
    uSwellA:{value:SWELLS[0]}, uSwellB:{value:SWELLS[1]},
    uTideTime:clock, uTidePhase:phase, uPoolSand:sandMap, uSandScale:{value:sandScale},
    uSandTint:{value:bedPaint.color}, uOpenWater:{value:new THREE.Color('#328d98')},
    uShoreAO:{value:contact.map}, uShoreSpan:{value:contact.span},
    uWick:beacon.heading, uWickRange:beacon.reach
  }
  water.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms)
    const wavePhases = `float w1=dot(vPoolXZ,uSwellA.xy)+uTideTime*uSwellA.z;
                        float w2=dot(vPoolXZ,uSwellB.xy)+uTideTime*uSwellB.z;`
    shader.vertexShader='uniform vec4 uSwellA,uSwellB; uniform float uTideTime; attribute float aCoast, aDepth; varying vec2 vPoolXZ; varying vec2 vPoolProfile; varying vec3 vPoolWorld;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        vPoolXZ=position.xz; vPoolProfile=vec2(aCoast,aDepth);
        ${wavePhases}
        transformed.y+=(uSwellA.w*sin(w1)+uSwellB.w*sin(w2))*smoothstep(.016,.17,aDepth);
        vPoolWorld=(modelMatrix*vec4(transformed,1.)).xyz;`)
    shader.fragmentShader=`uniform vec4 uSwellA,uSwellB; uniform float uTideTime,uTidePhase,uSandScale,uWickRange;
      uniform vec3 uSandTint,uOpenWater; uniform sampler2D uPoolSand,uShoreAO;
      uniform vec2 uShoreSpan; uniform vec4 uWick;
      varying vec2 vPoolXZ,vPoolProfile; varying vec3 vPoolWorld;
      `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        float tideDepth=vPoolProfile.y, tideNight=smoothstep(1.75,2.97,uTidePhase);
        ${wavePhases}
        vec2 slope=(uSwellA.w*uSwellA.xy*cos(w1)+uSwellB.w*uSwellB.xy*cos(w2))*smoothstep(.016,.17,tideDepth);
        slope+=.014*vec2(.7,1.)*cos(w1*2.6-w2*.72)*smoothstep(.01,.19,tideDepth);
        vec3 poolNormal=normalize(vec3(-slope.x,1.,-slope.y));
        vec3 poolView=normalize(cameraPosition-vPoolWorld);
        vec3 sandRay=refract(-poolView,poolNormal,1./1.333);
        float rayLength=tideDepth/max(.25,-sandRay.y);
        vec2 bedXZ=vPoolXZ+sandRay.xz*rayLength;
        vec3 sand=texture2D(uPoolSand,bedXZ*uSandScale).rgb*uSandTint;
        float folds=abs(sin(dot(bedXZ,vec2(4.3,1.37))+.67*sin(w2)-.29*uTideTime)
                       +.71*sin(dot(bedXZ,vec2(-1.65,4.08))+.51*sin(w1)+.27*uTideTime));
        float caustic=1.-smoothstep(.028,.20+fwidth(folds),folds);
        sand*=.97+caustic*.32*(1.-tideNight);
        vec3 passThrough=exp(-vec3(8.6,3.35,2.05)*rayLength);
        vec3 medium=mix(uOpenWater,uOpenWater*vec3(.53,.70,1.18),tideNight);
        vec3 pool=mix(medium,sand,passThrough);
        float tideAO=texture2D(uShoreAO,bedXZ/uShoreSpan+.5).r;
        pool*=mix(.59,1.,tideAO);
        float wash=vPoolProfile.x-.065-.027*sin(w1)-.019*sin(w2);
        float foam=(1.-smoothstep(.009,.045+fwidth(wash),abs(wash)))*
                   smoothstep(.1,.91,.55+.34*sin(w1*1.53)+.25*sin(w2));
        diffuseColor.rgb=mix(pool,vec3(.84,.92,.83),foam*.60);
        diffuseColor.a=clamp(.20+.72*smoothstep(.025,.33,tideDepth)+foam*.23,0.,.97);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        normal=normalize(mat3(viewMatrix)*poolNormal);`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        vec2 toWick=vPoolXZ-uWick.xy;
        vec2 wickFoot=vec2((dot(toWick,uWick.zw)-uWickRange)/.84,dot(toWick,vec2(-uWick.w,uWick.z))/.32);
        totalEmissiveRadiance+=vec3(1.,.63,.26)*exp(-dot(wickFoot,wickFoot))*tideNight*(.17+.19*caustic);`)
  }
  water.customProgramCacheKey=()=> 'island-tidal-water'
  const surface=new THREE.Mesh(g,water)
  surface.name='潮池 · 折光水面';surface.position.y=WATER_Y;surface.receiveShadow=true;surface.renderOrder=1
  root.add(surface)
  return (x,z) => poolDepth(x,z,shoreDistance(x,z))
}

function makeDinghy(kit, pier, depthAt) {
  const berth = vec([-.49, 0, 1.09]).applyAxisAngle(Y_AXIS, pier.yaw)
  const x = pier.x + berth.x, z = pier.z + berth.z
  const attenuation = smooth(.016, .17, depthAt(x,z))
  const hull = kit.batch(kit.group(kit.root, '栈桥泊舟', [x,WATER_Y,z]))
  const sides = [[],[]], positions = [], indices = [], uv = []
  // A thin turned-in lip and a hollow interior run through every cross section.
  for (let i=0; i<=12; i++) {
    const s = i/6-1, beam = .015+.126*(1-s*s), rim = .082+.054*s*s
    const section = [[-beam,rim],[-beam*.90,.019],[-beam*.39,-.039],[beam*.39,-.039],
      [beam*.90,.019],[beam,rim],[beam-.009,rim],[(beam-.009)*.55,-.01],
      [-(beam-.009)*.55,-.01],[-beam+.009,rim]]
    sides[0].push([s*.38,rim,-beam]); sides[1].push([s*.38,rim,beam])
    section.forEach(([width,h],j) => {
      positions.push(s*.38,h,width);uv.push(i/12,j/section.length)
      const a=i*section.length+j, b=i*section.length+(j+1)%section.length
      if (i) indices.push(a-section.length,a,b-section.length,b-section.length,a,b)
    })
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
  kit.part(hull,'paint','#81aaa1',g)
  for (const rail of sides) kit.cord(hull,'wood','#dfb98a',rail,.011,18)
  for (const [end,y] of [sides[0][0],sides[0].at(-1)]) kit.rod(hull,'wood','#bd9470',[end,-.021,0],[end,y,0],.017,.021)
  for (const seat of [-.124,.119]) kit.box(hull,'wood','#d5b791',[seat,.055,0],[.064,.015,.211],.008)
  kit.rod(hull,'wood','#ad7956',[-.26,.067,.062],[.19,.088,-.079],.008)
  kit.oval(hull,'wood','#c79765',[.222,.089,-.089],[.06,.007,.022],[0,.29,0])
  const yaw = pier.yaw + .14, cosYaw=Math.cos(yaw), sinYaw=Math.sin(yaw)
  hull.rotation.order='YXZ';hull.rotation.y=yaw
  kit.motions.push(time => {
    let lift=0, dx=0, dz=0
    for (const wave of SWELLS) {
      const phase=wave.x*x+wave.y*z+wave.z*time, amplitude=wave.w*attenuation
      lift+=amplitude*Math.sin(phase)
      dx+=amplitude*wave.x*Math.cos(phase);dz+=amplitude*wave.y*Math.cos(phase)
    }
    hull.position.y=WATER_Y+lift
    hull.rotation.z=THREE.MathUtils.clamp(Math.atan(dx*cosYaw-dz*sinYaw),-.035,.035)
    hull.rotation.x=THREE.MathUtils.clamp(-Math.atan(dx*sinYaw+dz*cosYaw),-.035,.035)
  })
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
  const clusters = new Map()
  const hanging = []
  bulbs.forEach((b, i) => {
    const p = vec(b.at).applyMatrix4(b.parent.matrixWorld).applyMatrix4(toRoot)
    color.set(b.color)
    const seed = (i * 0.6180339) % 1
    if (b.moving) hanging.push({ parent: b.parent, at: vec(b.at), index: i*4 })
    if (!b.firefly) {
      let site = b.parent
      while (site !== root && !Number.isInteger(site.userData.tileIndex)) site = site.parent
      const area = site === root ? (p.x < 0 ? '树间西灯' : '树间东灯') : site.name
      if (!clusters.has(area)) clusters.set(area, [])
      clusters.get(area).push({ p, color: color.clone(), radius: b.radius, seed })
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
  // Keep every wick, halo and foxfire. Nearby lanterns share one short-range
  // pool of indirect light; place it at a real lamp nearest the group's centre.
  const lamps = []
  for (const [area, members] of clusters) {
    const center = new THREE.Vector3(), tone = new THREE.Color(0)
    for (const lamp of members) { center.add(lamp.p); tone.add(lamp.color) }
    center.multiplyScalar(1 / members.length)
    tone.multiplyScalar(1 / members.length)
    const wick = members.reduce((a, b) => b.p.distanceToSquared(center) < a.p.distanceToSquared(center) ? b : a)
    const market=area==='星火夜市'
    const light = new THREE.PointLight(tone, 0, market?5.2:Math.min(2.65, 1.05 + wick.radius * 3.6), 2)
    light.name = area + ' · 反照'
    light.position.copy(wick.p)
    nightLights.add(light)
    lamps.push({ light, seed: wick.seed, peak: wick.radius * (market?3.7:1.65 + 0.19 * Math.min(5, members.length)) })
  }
  // A constant light count during the fade avoids per-lamp shader variants.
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
  if (hanging.length) {
    const positions = g.attributes.position.setUsage(THREE.DynamicDrawUsage)
    const point = new THREE.Vector3()
    let lastTime
    motions.push(time => {
      if (lastTime === time) return
      lastTime = time
      for (const wick of hanging) {
        wick.parent.updateWorldMatrix(true,false)
        point.copy(wick.at).applyMatrix4(wick.parent.matrixWorld).applyMatrix4(toRoot)
        for (let i=0;i<4;i++) positions.setXYZ(wick.index+i,point.x,point.y,point.z)
      }
      positions.needsUpdate = true
    })
  }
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
        float seed=aGlow.y*6.28318, t=uTime*.43+seed;
        vec3 p=position+vFly*vec3(.115*sin(t)+.021*sin(1.7*t),.107*sin(.83*t+seed),.079*cos(.97*t));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=vUv*aGlow.x*vec2(1.,1.+vFly*.23);
        vPower=smoothstep(aGlow.y*.50,.58+aGlow.y*.41,uDusk);
        float breath=mix(1.,.82+.18*sin(t*1.24+seed),vFly);
        vPower=(.055+.96*vPower+vFly*.18)*breath;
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

// A carved bough has an off-centre ridge, a scooped underside and unequal
// lobes on its two flanks. Sections follow the grain from the stem to the tip.
function carvedSpray(cedar) {
  const xs=[-.96,-.80,-.57,-.40,-.19,.01,.20,.36,.51,.70,.86,1.04]
  const widths=cedar?[0,.65,.94,.86,.91,.77,.76,.60,.53,.36,.21,0]:
    [0,.48,.80,.83,.98,.94,1,.86,.85,.61,.36,0]
  const section=[[-.12,.98],[.20,.84],[.34,.71],[.49,.81],[.74,.61],[.96,.24],
    [1,-.05],[.78,-.38],[.28,-.61],[-.19,-.66],[-.72,-.43],[-1,-.06],
    [-.91,.27],[-.69,.62],[-.47,.73],[-.34,.63]]
  const pos=[], uv=[], colors=[], indices=[]
  for(let i=0;i<xs.length;i++){
    const x=xs[i], w=widths[i], t=i/(xs.length-1)
    for(let j=0;j<section.length;j++){
      const [side,face]=section[j], width=side>0?w:w*(.86+.12*Math.sin(t*9.6))
      const y=face*Math.pow(w,.72)*(.93-.18*t)+.21*Math.sin(t*Math.PI)+.13*t*t
      pos.push(x,y,side*width+.14*Math.sin(5*t)*w)
      uv.push(t*.84, .51+side*.30+.074*Math.sin(t*5))
      const light=.83+.11*t+.078*face
      colors.push(light+.020*t,light+.012,light-.025*t)
      if(i===xs.length-1)continue
      const a=i*section.length+j, b=i*section.length+(j+1)%section.length
      indices.push(a,b,a+section.length,b,b+section.length,a+section.length)
    }
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  return geo
}

function makeGrove(kit, root, coast, sites, tiles, trailPoints, contact, materials) {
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
  const trunk=[], cedar=[], crown=[]
  const green=['#477864','#5a886e','#709575','#84a078','#96b084','#a7b988']
  const pier=sites[0], signX=pier.x+.43, signZ=pier.z-.52
  // Branches and stems share the same instanced timber mesh. Local +Y grows
  // from a real crotch to the first third of its leaf cluster.
  function limb(x,y,z,dx,dy,dz,r,tint) {
    const run=Math.hypot(dx,dz)
    trunk.push([x,y,z,r,Math.hypot(run,dy),r,Math.atan2(-dz,dx),tint,-Math.atan2(run,dy),0])
  }
  for (const tree of trees) {
    const {x,y,z}=tree, yaw=random()*TAU
    const dx=x-signX, dz=z-signZ, ahead=dx*.72+dz*.69, across=dx*.69-dz*.72
    const h=ahead>0 && ahead<2.5 && Math.abs(across)<.87 ? Math.min(tree.h,.40+.12*ahead) : tree.h
    const leanX=.095*h*Math.cos(yaw), leanZ=-.095*h*Math.sin(yaw)
    contact.press(x,z,h*.42,h*.33,yaw,.40)
    contact.press(x,z,h*.15,h*.13,yaw,.79)
    limb(x,y-.015,z,leanX,h*.46+.015,leanZ,h*.071,'#9b7e61')
    limb(x+leanX,y+h*.46,z+leanZ,leanX*.52,h*.38,leanZ*.52,h*.047,'#aa8c69')
    const conifer=tree.pine, count=conifer?7:4+Number(random()>.56)
    const sprays=conifer?cedar:crown
    const tint=(conifer?0:1)+Math.floor(random()*3)
    for(let j=0;j<count;j++){
      const level=j/(count-1), a=yaw+j*2.40+random()*.51
      const leader=j===count-1
      const out=(leader?.045:conifer?.205-.105*level:.16+.062*random())*h
      const elevation=(conifer?.46+.45*level:.58+.19*level+.085*random())*h
      const height=(conifer?.21+.05*level:.24+.058*random())*h
      const bx=x+leanX*(.78+.54*level), bz=z+leanZ*(.78+.54*level)
      const runX=Math.cos(a)*out, runZ=-Math.sin(a)*out
      limb(bx,y+elevation-h*.18,bz,runX*.96,h*.20,runZ*.96,h*(.034-.012*level),'#b39370')
      const length=(conifer?.31-.11*level:.27+.069*random())*h
      const width=(conifer?.23-.095*level:.205+.061*random())*h
      const pitch=(leader?1.04:conifer?.16+.65*level:.14+.39*level)+random()*.17
      sprays.push([bx+runX,y+elevation,bz+runZ,length,height,width,a,
        green[Math.min(5,tint+Number(level>.49))],pitch,(random()-.5)*.47])
    }
  }
  const bark=materials.get('wood',{roughness:.92,bumpScale:.0018})
  const leaves=materials.get('wood',{vertexColors:true,roughness:.92,bumpScale:.0007}).clone()
  leaves.onBeforeCompile=shader=>{
    shader.uniforms.uWind=kit.clock
    shader.vertexShader='uniform float uWind;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
       float branchWind=instanceMatrix[3].x*.76+instanceMatrix[3].z*.93;
       float tip=smoothstep(-.75,1.,position.x);
       transformed.y+=tip*.045*sin(uWind*1.16+branchWind);
       transformed.z+=tip*.026*cos(uWind*.92+branchWind);`)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      `#ifdef USE_MAP
       diffuseColor.rgb*=mix(vec3(1.),texture2D(map,vMapUv).rgb,.28);
       #endif`)
  }
  const trunkGeo=new THREE.CylinderGeometry(.65,1,1,9).translate(0,.5,0)
  const dummy=new THREE.Object3D(), color=new THREE.Color()
  for(const [items,geom,material,name] of [
    [trunk,trunkGeo,bark,'露木的树干与短侧枝'],
    [cedar,carvedSpray(true),leaves,'杉林'],
    [crown,carvedSpray(false),leaves,'阔叶树冠']
  ]){
    const mesh=new THREE.InstancedMesh(geom,material,items.length)
    items.forEach(([x,y,z,sx,sy,sz,yaw,tint,tilt,bank],i)=>{
      dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz)
      dummy.rotation.set(bank,yaw,tilt,'YXZ');dummy.updateMatrix()
      mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,color.set(tint))
    })
    mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)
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
      const px=x+j*.16, pz=z+j*.1, gap=Math.hypot(px,pz)-coast.radius(Math.atan2(pz,px))
      const glass=j===1 && i%5===0
      kit.part(
        details,
        glass ? 'seaGlass' : 'stone',
        glass ? '#8ccfbb' : j ? '#acb8ab' : '#85998c',
        pebble,
        [px, WATER_Y-poolDepth(px,pz,gap)+s*.32, pz],
        [0.13, random() * TAU, 0.16],
        [s, s * 0.56, s * 0.8]
      )
    }
  }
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
      kit.sprig(details,dx,y-.01,dz,h,j,.29-j*.22,j%2?'#72935b':'#87a45c',
        flower && (j===0?'#edba62':'#f7eacf'))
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
 * in its parent's local space. Pass the scene's material pack as the fifth
 * argument. Time is absolute seconds, phase is 0..3 (wrap 4).
 */
export function buildIsland(scene, tilePositions, tileTypes, addLabel, sharedMaterials) {
  const root = new THREE.Group()
  root.name = '纸盒环岛手账 · 景箱'
  scene.add(root)
  const clock = { value: 0 },
    phase = { value: 0 },
    dusk = { value: 0 }
  const materials = sharedMaterials ?? createWorkshopMaterials()
  // Legacy hosts traverse scene resources before removing the root.
  if (!sharedMaterials) root.addEventListener('removed', () => materials.dispose())
  const contact = createGroundOcclusion()
  const kit = createWorkshop(root, addLabel, clock, dusk, materials, contact)
  const sites = siteFrames(tilePositions, tileTypes),
    coast = makeCoast(sites)
  makeCase(kit, root, addLabel)
  const shore = makeTerraces(root, coast, kit.finishes.paint, contact)
  const depthAt = makeSea(root, shore, clock, phase, kit.beacon, contact, materials)
  makeDinghy(kit, sites[0], depthAt)
  tilePositions.forEach((p,i)=>{
    const a=tilePositions[(i+23)%24], b=tilePositions[(i+1)%24]
    contact.press(p.x,p.z,.62,.45,-Math.atan2(b.z-a.z,b.x-a.x),.52,true)
  })
  for (const site of sites) {
    const y = site.index === 2 ? WATER_Y+.075 : coast.height(site.x, site.z)
    const model = kit.batch(kit.group(root, site.name, [site.x, y, site.z], site.yaw))
    model.userData.tileIndex = site.index
    model.userData.tileType = site.type
    if(site.index===2){
      // Drive each pile down to its own terrace or submerged sand elevation.
      const foot=new THREE.Vector3()
      site.build(kit,model,site.name,(x,z)=>{
        model.localToWorld(foot.set(x,0,z))
        const gap=Math.hypot(foot.x,foot.z)-coast.radius(Math.atan2(foot.z,foot.x))
        return (gap>0?WATER_Y-poolDepth(foot.x,foot.z,gap):coast.height(foot.x,foot.z))-y
      })
    }else site.build(kit, model, site.name)
  }
  const trails = makeTrails(kit, root, coast, sites)
  makeGrove(kit, root, coast, sites, tilePositions, trails, contact, materials)
  kit.finish()
  function update(elapsedSeconds, dayPhase) {
    const t = Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0
    const p = Number.isFinite(dayPhase) ? THREE.MathUtils.euclideanModulo(dayPhase, 4) : 0
    clock.value = t
    phase.value = p
    dusk.value = smooth(1.55, 2.86, p) * (1 - smooth(3.04, 4, p))
    kit.finishes.lens.emissiveIntensity = 0.1 + 1.65 * dusk.value
    kit.finishes.lantern.emissiveIntensity = 0.045 + 0.96 * dusk.value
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
