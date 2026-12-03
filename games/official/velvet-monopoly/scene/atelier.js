import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { MaterialLibrary } from './materialLibrary.js'
export { building, incense, landmark, seal } from './toyArchitecture.js'

export const W = 1.86,
  D = 1.34
export const TILE_COUNT = 28,
  EDGE_STEP = 7
export const trackTop = 0.42,
  lotTop = 0.46,
  parkTop = 0.14
export const bands = ['#fa82a6', '#5bb9e1', '#ffd45a', '#ac8ce0']
export const seats = ['#229ddd', '#fa668c', '#9468da', '#11ac87']
export const parcels = new Set([1, 3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26])

const HALF_SPAN = 3.5

export function place(index) {
  const i = ((index % TILE_COUNT) + TILE_COUNT) % TILE_COUNT
  if (i <= EDGE_STEP) return [(i - HALF_SPAN) * W, HALF_SPAN * D]
  if (i <= EDGE_STEP * 2) return [HALF_SPAN * W, (EDGE_STEP * 1.5 - i) * D]
  if (i <= EDGE_STEP * 3) return [(EDGE_STEP * 2.5 - i) * W, -HALF_SPAN * D]
  return [-HALF_SPAN * W, (i - EDGE_STEP * 3.5) * D]
}
export function sideStreet(i) {
  return (i > EDGE_STEP && i < EDGE_STEP * 2) || (i > EDGE_STEP * 3 && i < TILE_COUNT)
}
export function outward(i) {
  if (i % EDGE_STEP === 0) {
    const [x, z] = place(i)
    return [Math.sign(x) * 0.7071, Math.sign(z) * 0.7071]
  }
  return [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ][Math.floor(i / EDGE_STEP)]
}
export function modelOffset(i) {
  const [dx, dz] = outward(i)
  return i % EDGE_STEP === 0 ? [dx * 1.98, dz * 1.98] : [dx * 1.82, dz * 1.6]
}
export function lotPlace(i) {
  const [x, z] = place(i),
    [dx, dz] = modelOffset(i)
  return [x + dx, z + dz]
}

export function roundedRectShape(w, d, r) {
  const hw = w * 0.5,
    hd = d * 0.5,
    rad = Math.min(r, hw * 0.9, hd * 0.9)
  const s = new T.Shape()
  s.moveTo(-hw + rad, -hd)
  s.lineTo(hw - rad, -hd)
  s.quadraticCurveTo(hw, -hd, hw, -hd + rad)
  s.lineTo(hw, hd - rad)
  s.quadraticCurveTo(hw, hd, hw - rad, hd)
  s.lineTo(-hw + rad, hd)
  s.quadraticCurveTo(-hw, hd, -hw, hd - rad)
  s.lineTo(-hw, -hd + rad)
  s.quadraticCurveTo(-hw, -hd, -hw + rad, -hd)
  return s
}

export class Atelier {
  constructor(anisotropy, draw) {
    this.geometries = new Map()
    this.materials = new Map()
    this.textures = []
    this.paint = new MaterialLibrary(anisotropy, draw)
    this.cream = this.mat('#fff1d2', 0.02, 0.55)
    this.ivory = this.mat('#fffdf6', 0.02, 0.58)
    this.porcelain = this.glaze('#fff9ee', { roughness: 0.25, clearcoat: 0.72 })
    this.cornerPorcelain = this.glaze('#ffebc0', { roughness: 0.24, clearcoat: 0.74 })
    this.dark = this.mat('#435363', 0.04, 0.55)
    this.ink = this.mat('#344952', 0.04, 0.54)
    this.wood = this.mat('#b87447', 0.02, 0.62)
    this.gold = this.glaze('#ffbc4c', { metalness: 0.24, roughness: 0.26, clearcoat: 0.8 })
    this.grass = this.mat('#8ccf78', 0.01, 0.85)
    this.moss = this.mat('#5eac68', 0.01, 0.82)
    this.soil = this.mat('#b87b51', 0.01, 0.78)
    this.clay = this.mat('#dfa872', 0.02, 0.68)
    this.warmStone = this.mat('#efd3a6', 0.02, 0.65)
    this.turquoise = this.glaze('#5ac3c7', { roughness: 0.28, clearcoat: 0.6 })
    this.seaGlass = this.glaze('#9de5ea', { roughness: 0.14, clearcoat: 0.86, transparent: true, opacity: 0.8 })
    this.warmGlass = this.glaze('#ffe59c', {
      emissive: '#ffbd51', emissiveIntensity: 0.49, roughness: 0.19, clearcoat: 0.81,
    })
    this.glass = this.glaze('#a8edf2', {
      roughness: 0.1,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
  }
  surface(name, tint = '#ffffff', options = {}) {
    const key = 'surface/' + name + '/' + tint + '/' + JSON.stringify(options)
    if (!this.materials.has(key)) this.materials.set(key, this.paint.material(name, tint, options))
    return this.materials.get(key)
  }
  contact(parent, x, y, z, width, depth, strength = 1) {
    if (!this.contactStamp) {
      const stamp = document.createElement('canvas')
      stamp.width = stamp.height = 64
      const g = stamp.getContext('2d')
      const falloff = g.createRadialGradient(32, 32, 0, 32, 32, 32)
      falloff.addColorStop(0, 'rgba(61,47,55,.58)')
      falloff.addColorStop(.42, 'rgba(55,50,57,.33)')
      falloff.addColorStop(1, 'rgba(55,50,57,0)')
      g.fillStyle = falloff
      g.fillRect(0, 0, 64, 64)
      this.contactStamp = new T.CanvasTexture(stamp)
      this.contactStamp.colorSpace = T.SRGBColorSpace
      this.textures.push(this.contactStamp)
    }
    const key = 'contact/' + strength
    if (!this.materials.has(key)) {
      const material = new T.MeshBasicMaterial({
        map: this.contactStamp, transparent: true, opacity: strength, depthWrite: false, toneMapped: false,
      })
      material.userData.contact = true
      this.materials.set(key, material)
    }
    const patch = this.object(parent, this.geom('contact-plane', () => new T.PlaneGeometry(1, 1)), this.materials.get(key), x, y + 0.003, z)
    patch.rotation.x = -Math.PI / 2
    patch.scale.set(width, depth, 1)
    patch.castShadow = patch.receiveShadow = false
    return patch
  }
  mat(color, metalness = 0.02, roughness = 0.62, more = {}) {
    const key = [
      'std',
      color,
      metalness,
      roughness,
      more.map?.uuid,
      more.opacity,
      more.emissive,
      more.emissiveIntensity,
      more.vertexColors,
      more.flatShading,
    ].join('/')
    if (!this.materials.has(key))
      this.materials.set(key, new T.MeshStandardMaterial({ color, metalness, roughness, ...more }))
    return this.materials.get(key)
  }
  glaze(color, more = {}) {
    const roughness = more.roughness ?? 0.26
    const metalness = more.metalness ?? 0.03
    const clearcoat = more.clearcoat ?? 0.68
    const key = [
      'phys',
      color,
      metalness,
      roughness,
      clearcoat,
      more.opacity,
      more.emissive,
      more.emissiveIntensity,
      more.map?.uuid,
    ].join('/')
    if (!this.materials.has(key))
      this.materials.set(
        key,
        new T.MeshPhysicalMaterial({
          color,
          metalness,
          roughness,
          clearcoat,
          clearcoatRoughness: more.clearcoatRoughness ?? 0.18,
          ...more,
        }),
      )
    return this.materials.get(key)
  }
  neon(color, intensity = 0.82) {
    return this.glaze(color, { emissive: color, emissiveIntensity: intensity, roughness: 0.2, clearcoat: 0.82 })
  }
  orb(p, r, mat, x = 0, y = 0, z = 0) {
    return this.object(
      p,
      this.geom('orb' + r, () => {
        // Petals, knobs and beads have a projected radius of only a few pixels,
        // even in the estate view. Large canopies keep their original silhouette.
        if (r <= 0.07) return new T.SphereGeometry(r, 12, 8)
        if (r <= 0.145) return new T.SphereGeometry(r, 16, 11)
        return new T.SphereGeometry(r, 18, 14)
      }),
      mat,
      x,
      y,
      z,
    )
  }
  rod(p, from, to, r, mat, taper = r, sides = 10) {
    const v1 = new T.Vector3(...from),
      v2 = new T.Vector3(...to),
      v = v2.clone().sub(v1)
    const obj = this.cylinder(
      p,
      taper,
      r,
      v.length(),
      mat,
      ...v1.clone().addScaledVector(v, 0.5).toArray(),
      sides,
    )
    obj.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize())
    return obj
  }
  prism(p, points, depth, material, x = 0, y = 0, z = 0, bevel = 0.018, segs = 3) {
    const key = ['prism', ...points.flat(), depth, bevel, segs].join('/')
    const geo = this.geom(key, () => {
      const shape = new T.Shape(points.map(([xx, yy]) => new T.Vector2(xx, yy)))
      const g = new T.ExtrudeGeometry(shape, {
        depth: Math.max(0.004, depth - 2 * bevel),
        bevelEnabled: bevel > 0,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: segs,
        steps: 1,
      })
      g.computeBoundingBox()
      const midZ = (g.boundingBox.min.z + g.boundingBox.max.z) * 0.5
      return g.translate(0, 0, -midZ)
    })
    return this.object(p, geo, material, x, y, z)
  }
  bevelBlock(p, w, d, height, radius, bevel, mat, x = 0, y = 0, z = 0, bevelSegs = 4) {
    const key = ['bblock', w, d, height, radius, bevel, bevelSegs].join(':')
    const geo = this.geom(key, () => {
      const innerW = Math.max(0.04, w - 2 * bevel)
      const innerD = Math.max(0.04, d - 2 * bevel)
      const shape = roundedRectShape(innerW, innerD, Math.max(0.01, radius - bevel))
      const g = new T.ExtrudeGeometry(shape, {
        depth: Math.max(0.008, height - 2 * bevel),
        bevelEnabled: true,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: bevelSegs,
        curveSegments: 10,
      })
      g.rotateX(-Math.PI / 2)
      g.computeBoundingBox()
      const midY = (g.boundingBox.min.y + g.boundingBox.max.y) * 0.5
      return g.translate(0, -midY, 0)
    })
    return this.object(p, geo, mat, x, y, z)
  }
  topPlateGeo(w, d, radius) {
    const key = ['tplate', w, d, radius].join(':')
    return this.geom(key, () => {
      const shape = roundedRectShape(w, d, radius)
      const g = new T.ShapeGeometry(shape, 10)
      g.rotateX(-Math.PI / 2)
      const pos = g.attributes.position
      const uv = new Float32Array(pos.count * 2)
      for (let i = 0; i < pos.count; i++) {
        uv[i * 2] = pos.getX(i) / w + 0.5
        uv[i * 2 + 1] = 1 - (pos.getZ(i) / d + 0.5)
      }
      g.setAttribute('uv', new T.BufferAttribute(uv, 2))
      g.computeVertexNormals()
      return g
    })
  }
  scallopedAwning(p, x, y, z, w, depth, bandMat, trimMat = this.ivory, stripes = 6, tilt = 0.24) {
    const g = new T.Group()
    g.position.set(x, y, z)
    g.rotation.x = tilt
    p.add(g)
    const sw = w / stripes
    for (let i = 0; i < stripes; i++) {
      const mat = i % 2 ? trimMat : bandMat
      const sx = (i - (stripes - 1) * 0.5) * sw
      this.box(g, sw * 0.96, 0.036, depth, mat, sx, 0, 0, 0.014, 3)
      const puff = this.orb(g, sw * 0.46, mat, sx, -0.022, depth * 0.48)
      puff.scale.set(1, 0.64, 0.42)
    }
    return g
  }
  archedWindow(p, x, y, z, w, h, glassMat = this.warmGlass, frameMat = this.ivory, rotY = 0) {
    const g = new T.Group()
    g.position.set(x, y, z)
    g.rotation.y = rotY
    p.add(g)
    const archR = w * 0.5
    const rectH = Math.max(0.02, h - archR)
    this.box(g, w + 0.038, rectH + 0.025, 0.036, frameMat, 0, -archR * 0.45, 0, 0.015, 3)
    const cap = this.cylinder(g, archR + 0.019, archR + 0.019, 0.036, frameMat, 0, rectH * 0.5 - archR * 0.45, 0, 18)
    cap.rotation.x = Math.PI / 2
    const sill = -archR * 0.45 - rectH / 2
    const geometry = this.geom('arched-pane/' + w + '/' + h, () => {
      const shape = new T.Shape()
      shape.moveTo(-archR,0)
      shape.lineTo(archR,0)
      shape.absarc(0,rectH,archR,0,Math.PI,false)
      shape.lineTo(-archR,0)
      const pane = new T.ShapeGeometry(shape, 12)
      const pos = pane.attributes.position, uv = pane.attributes.uv
      for(let i=0;i<pos.count;i++) uv.setXY(i,pos.getX(i)/w+.5,pos.getY(i)/h)
      return pane
    })
    this.object(g, geometry, glassMat === this.warmGlass ? this.surface('windows') : glassMat, 0, sill, 0.023)
    this.box(g,w+.055,.026,.075,frameMat,0,sill-.007,.019,.009)
    return g
  }
  balcony(p, x, y, z, w, d, railMat = this.ivory, baseMat = this.warmStone) {
    this.box(p, w, 0.028, d, baseMat, x, y, z, 0.01, 3)
    const posts = Math.max(3, Math.round(w / 0.12))
    for (let j = 0; j < posts; j++) {
      const px = x + (j / (posts - 1) - 0.5) * (w - 0.04)
      this.cylinder(p, 0.011, 0.012, 0.075, railMat, px, y + 0.046, z + d * 0.42, 8)
    }
    for (const s of [-1, 1]) {
      this.cylinder(p, 0.011, 0.012, 0.075, railMat, x + s * (w * 0.46), y + 0.046, z, 8)
      this.box(p, 0.018, 0.018, d * 0.84, railMat, x + s * (w * 0.46), y + 0.088, z, 0.006)
    }
    this.box(p, w * 0.95, 0.02, 0.022, railMat, x, y + 0.088, z + d * 0.42, 0.008)
  }
  puffyBush(p, x, y, z, r, mat, litMat = mat) {
    const g = new T.Group()
    g.position.set(x, y, z)
    p.add(g)
    this.contact(g, 0, 0, 0, r*2.25, r*1.82, .84)
    this.orb(g, r * 0.72, mat, 0, r * 0.55, 0)
    this.orb(g, r * 0.56, litMat, -r * 0.48, r * 0.42, r * 0.18)
    this.orb(g, r * 0.54, mat, r * 0.48, r * 0.4, -r * 0.12)
    this.orb(g, r * 0.48, litMat, 0.05 * r, r * 0.85, 0.06 * r)
    return g
  }
  plaque(p, text, w, h, front, back, opts = {}) {
    const key = 'plaque:' + text + '/' + front + '/' + back + '/' + w + '/' + h
    if (!this.materials.has(key)) {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = Math.round((canvas.width * h) / w)
      const c = canvas.getContext('2d')
      c.fillStyle = back
      c.beginPath()
      c.roundRect(0, 0, canvas.width, canvas.height, canvas.height * 0.25)
      c.fill()
      const pad = Math.max(6, canvas.height * 0.085)
      c.strokeStyle = opts.border || front
      c.lineWidth = Math.max(3, canvas.height * 0.04)
      c.beginPath()
      c.roundRect(pad, pad, canvas.width - 2 * pad, canvas.height - 2 * pad, canvas.height * 0.18)
      c.stroke()
      c.fillStyle = front
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.font =
        '900 ' +
        Math.round(canvas.height * 0.56) +
        'px "Arial Rounded MT Bold","Microsoft YaHei UI",sans-serif'
      c.fillText(text, canvas.width / 2, canvas.height * 0.54, canvas.width - 4 * pad)
      const texture = new T.CanvasTexture(canvas)
      texture.colorSpace = T.SRGBColorSpace
      texture.anisotropy = 8
      this.textures.push(texture)
      this.materials.set(key, new T.MeshBasicMaterial({ map: texture, toneMapped: false, transparent: true }))
    }
    return this.object(
      p,
      this.geom('label' + w + '/' + h, () => new T.PlaneGeometry(w, h)),
      this.materials.get(key),
    )
  }
  geom(key, make) {
    if (!this.geometries.has(key)) this.geometries.set(key, make())
    return this.geometries.get(key)
  }
  object(p, geo, mat, x = 0, y = 0, z = 0) {
    const obj = new T.Mesh(geo, mat)
    obj.position.set(x, y, z)
    obj.castShadow = obj.receiveShadow = !mat.userData.contact
    p.add(obj)
    return obj
  }
  box(p, w, h, d, mat, x = 0, y = 0, z = 0, r = 0, segs = 4) {
    const rad = r ? Math.min(r, w * 0.45, h * 0.45, d * 0.45) : 0
    // RoundedBoxGeometry splits the entire face into (2n + 1)² quads.
    // The radius of the bevel, not the width of the facade, sets its detail.
    const corners = Math.min(segs, rad <= 0.02 ? 1 : rad <= 0.045 ? 2 : segs)
    return this.object(
      p,
      this.geom([w, h, d, rad, corners].join(':'), () =>
        rad ? new RoundedBoxGeometry(w, h, d, corners, rad) : new T.BoxGeometry(w, h, d),
      ),
      mat,
      x,
      y,
      z,
    )
  }
  lathe(p, profile, mat, x = 0, y = 0, z = 0, n = 32) {
    return this.object(
      p,
      this.geom(
        profile.flat().join(':') + ':' + n,
        () =>
          new T.LatheGeometry(
            profile.map(([a, b]) => new T.Vector2(a, b)),
            n,
          ),
      ),
      mat,
      x,
      y,
      z,
    )
  }
  cylinder(p, r1, r2, h, mat, x = 0, y = 0, z = 0, n = 28) {
    return this.object(
      p,
      this.geom(['c', r1, r2, h, n].join(':'), () => new T.CylinderGeometry(r1, r2, h, n)),
      mat,
      x,
      y,
      z,
    )
  }
  gem(p, r, mat, x = 0, y = 0, z = 0) {
    return this.object(
      p,
      this.geom('gem' + r, () => new T.OctahedronGeometry(r)),
      mat,
      x,
      y,
      z,
    )
  }
  ring(p, r, t, mat, x = 0, y = 0, z = 0, flat = true) {
    const obj = this.object(
      p,
      this.geom(['r', r, t].join(':'), () => {
        const tubeSegments = t <= 0.019 ? 6 : t <= 0.036 ? 8 : 10
        const hoopSegments = r <= 0.12 ? 20 : r <= 0.27 ? 30 : 42
        return new T.TorusGeometry(r, t, tubeSegments, hoopSegments)
      }),
      mat,
      x,
      y,
      z,
    )
    if (flat) obj.rotation.x = -Math.PI / 2
    return obj
  }
  bake(group) {
    group.updateWorldMatrix(true, true)
    const inverse = group.matrixWorld.clone().invert(),
      relative = new T.Matrix4(),
      buckets = new Map()
    group.traverse((node) => {
      if (!node.isMesh) return
      const mat = node.material,
        geos = buckets.get(mat) || []
      const geo = node.geometry.clone()
      geo.applyMatrix4(relative.multiplyMatrices(inverse, node.matrixWorld))
      geos.push(geo)
      buckets.set(mat, geos)
    })
    group.clear()
    for (const [mat, list] of buckets) {
      if (list.length === 1) {
        this.object(group, list[0], mat)
        continue
      }
      // Preserve shared sphere/ring vertices when joining them to the same
      // material's unfolded bevels. Only mixed buckets need identity indices.
      if (list.some(g => g.index)) {
        for (const geo of list) {
          if (geo.index) continue
          const count = geo.attributes.position.count
          const indices = count > 65535 ? new Uint32Array(count) : new Uint16Array(count)
          for (let i = 0; i < count; i++) indices[i] = i
          geo.setIndex(new T.BufferAttribute(indices, 1))
        }
      }
      this.object(group, mergeGeometries(list), mat)
      list.forEach(g => g.dispose())
    }
  }
  clearBaked(group) {
    group.traverse((obj) => {
      if (obj.isMesh) obj.geometry.dispose()
    })
    group.clear()
  }
  dispose() {
    this.paint.dispose()
    for (const g of this.geometries.values()) g.dispose()
    for (const m of this.materials.values()) m.dispose()
    this.textures.forEach((t) => t.dispose())
  }
}
