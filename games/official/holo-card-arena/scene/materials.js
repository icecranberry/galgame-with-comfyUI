import * as T from 'three'
import { makeCanvas, random } from './print.js'

const TITANIUM = 0xc5ccd5
export const vec = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
export const clamp = T.MathUtils.clamp
export const lerp = T.MathUtils.lerp
export const ease = (t) => t * t * (3 - 2 * t)
export const TAU = Math.PI * 2

export function roundedShape(w, h, r) {
  const s = new T.Shape(),
    x = -w / 2,
    y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}
export function brushedMetal() {
  const cv = makeCanvas(256, 256),
    c = cv.getContext('2d'),
    rng = random(1654)
  c.fillStyle = '#929292'
  c.fillRect(0, 0, 256, 256)
  for (let y = 0; y < 256; y++) {
    const value = Math.floor(95 + rng() * 90)
    c.fillStyle = 'rgb(' + [value, value, value].join(',') + ')'
    c.fillRect(0, y, 256, 1)
    for (let n = 0; n < 4; n++) {
      c.fillStyle = 'rgba(255,255,255,.13)'
      c.fillRect(rng() * 256, y, 4 + rng() * 28, 1)
    }
  }
  const tex = new T.CanvasTexture(cv)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.repeat.set(2, 2)
  return tex
}
export function tuneTextures(root, anisotropy) {
  root.traverse((node) => {
    for (const material of [].concat(node.material || [])) {
      for (const value of [
        ...Object.values(material),
        ...Object.values(material.uniforms || {}).map((u) => u.value),
      ]) {
        if (value?.userData?.sharedCardBack) continue // Filtering is set when the shared back plate is made.
        if (value?.isTexture && !value.isRenderTargetTexture && value.anisotropy !== anisotropy) {
          value.anisotropy = anisotropy
          value.needsUpdate = true
        }
      }
    }
  })
}
export function metal(color = TITANIUM, roughness = 0.28) {
  return new T.MeshStandardMaterial({ color, metalness: 0.78, roughness })
}
export function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const node = new T.Mesh(geometry, material)
  node.position.set(x, y, z)
  parent.add(node)
  return node
}
export function slab(parent, w, h, d, r, material, x = 0, y = 0, z = 0, bevel = 0.025, {
  curveSegments = 7,
  bevelSegments = 3,
} = {}) {
  const geometry = new T.ExtrudeGeometry(roundedShape(w, h, r), {
    depth: d,
    bevelEnabled: bevel > 0,
    bevelSegments,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments,
  })
  geometry.translate(0, 0, -d * 0.5)
  const n = mesh(parent, geometry, material, x, y, z)
  n.castShadow = true
  n.receiveShadow = true
  return n
}
export function lines(parent, paths, color, opacity = 1) {
  const coords = []
  for (const path of paths) for (let i = 1; i < path.length; i++) coords.push(...path[i - 1], ...path[i])
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  const mat = new T.LineBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: false })
  const node = new T.LineSegments(geometry, mat)
  parent.add(node)
  return node
}
export function loop(w, h, r, z, x = 0, y = 0) {
  return roundedShape(w, h, r)
    .getPoints(10)
    .map((p) => [p.x + x, p.y + y, z])
}
export function ellipse(x, y, rx, ry, z, start = 0, end = TAU, n = 96) {
  const out = []
  for (let i = 0; i <= n; i++) {
    const a = lerp(start, end, i / n)
    out.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry, z])
  }
  return out
}
export function clearGroup(group) {
  const geometries = new Set(),
    materials = new Set(),
    textures = new Set()
  group.traverse((node) => {
    if (node.geometry) geometries.add(node.geometry)
    if (node.material) for (const m of [].concat(node.material)) materials.add(m)
    node.userData.cancelPrint?.()
    node.userData.disposeTarget?.()
    if (node.isInstancedMesh) node.dispose()
  })
  for (const m of materials) {
    if (m.userData.sharedCardBack) continue
    for (const v of Object.values(m)) if (v?.isTexture) textures.add(v)
    for (const u of Object.values(m.uniforms || {})) if (u?.value?.isTexture) textures.add(u.value)
    m.dispose()
  }
  for (const g of geometries) g.dispose()
  for (const t of textures) if (!t.userData.sharedCardBack) t.dispose()
  group.clear()
}
export function studioEnvironment(renderer) {
  const set = new T.Scene()
  set.background = new T.Color(0x363a41)
  // Curved surroundings and cold strips and acid-edged softboxes are reflected in the foil and edge bevels.
  const boxes = [
    [-5, 2, 4, 5, 8, 1, 0xffffff, 3.8],
    [4, 2, 3, 1.4, 7, 1, 0xd6efff, 3.7],
    [2, -4, 4, 7, 0.7, 0.7, 0x66f4ff, 2.6],
    [-2, 6, -2, 6, 2, 3, 0xe5efff, 1.9],
    [0, 0, -5, 8, 8, 1, 0x464e58, 0.8],
  ]
  for (const [x, y, z, w, h, d, col, intensity] of boxes) {
    mesh(
      set,
      new T.BoxGeometry(w, h, d),
      new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(intensity) }),
      x,
      y,
      z,
    )
  }
  const pmrem = new T.PMREMGenerator(renderer)
  const rt = pmrem.fromScene(set, 0.025, 0.1, 35)
  pmrem.dispose()
  clearGroup(set)
  return rt
}
