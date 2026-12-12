import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Merge static details into a single mesh per furnishing set or sliding panel.
export function model(build, unlit = false) {
  const shapes = []
  function add(source, color, x, y, z, rz = 0, rx = 0, ry = 0) {
    const geo = source.index ? source.toNonIndexed() : source
    geo.deleteAttribute('uv')
    geo.rotateX(rx).rotateZ(rz).rotateY(ry).translate(x, y, z)
    const tint = new T.Color(color)
    const colors = new Float32Array(geo.attributes.position.count * 3)
    for (let i = 0; i < colors.length; i += 3) tint.toArray(colors, i)
    geo.setAttribute('color', new T.BufferAttribute(colors, 3))
    shapes.push(geo)
  }
  function box(c, x, y, z, w, h, d, r = 0, ...rotation) {
    add(r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), c, x, y, z, ...rotation)
  }
  function round(c, x, y, z, w, h, d, ...rotation) {
    add(new T.SphereGeometry(1, 14, 10).scale(w, h, d), c, x, y, z, ...rotation)
  }
  function tube(c, x, y, z, r, h, top = r, ...rotation) {
    add(new T.CylinderGeometry(top, r, h, 18), c, x, y, z, ...rotation)
  }
  build(box, round, tube)
  const material = unlit
    ? new T.MeshBasicMaterial({ vertexColors: true })
    : new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.84 })
  const mesh = new T.Mesh(mergeGeometries(shapes), material)
  mesh.castShadow = mesh.receiveShadow = !unlit
  return mesh
}
