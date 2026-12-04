import * as T from 'three'
import { parkTop } from './atelier.js'
import { waterfallPath } from './islandShape.js'
import { COURTYARD_FOUNTAIN } from './toyLandscape.js'

// Small highlights travel along the sculpted water. All drops and all
// ripples share two draw calls and don't write shadows over the landscape.
export class WaterMotion {
  constructor(scene) {
    this.group = new T.Group()
    scene.add(this.group)
    const curve = new T.CatmullRomCurve3(waterfallPath.map((point) => new T.Vector3(...point)))
    this.fall = curve.getSpacedPoints(96)
    this.dummy = new T.Object3D()
    const pearl = new T.MeshPhysicalMaterial({
      color: '#e7ffff',
      roughness: 0.21,
      clearcoat: 0.65,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    })
    this.beads = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), pearl, 22)
    this.rings = new T.InstancedMesh(
      new T.RingGeometry(0.84, 1, 24),
      new T.MeshBasicMaterial({
        color: '#efffff',
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
      }),
      6,
    )
    this.group.add(this.beads, this.rings)
    for (const mesh of [this.beads, this.rings]) {
      mesh.frustumCulled = false
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    }
    this.update(0)
  }
  update(time) {
    const sprite = this.dummy
    sprite.rotation.set(0, 0, 0)
    const [x, z] = COURTYARD_FOUNTAIN
    for (let i = 0; i < 8; i++) {
      const phase = (i * 0.373 + time * 0.00068) % 1
      const angle = ((i % 4) * Math.PI) / 2 + 0.34
      const w = 1 - phase
      const r = 2 * w * phase * 0.16 + phase * phase * 0.23
      const h = w * w * 0.408 + 2 * w * phase * 0.52 + phase * phase * 0.132
      sprite.position.set(x + Math.cos(angle) * r, parkTop + h, z + Math.sin(angle) * r)
      sprite.scale.set(0.016, 0.024, 0.016)
      sprite.updateMatrix()
      this.beads.setMatrixAt(i, sprite.matrix)
    }
    for (let i = 0; i < 14; i++) {
      const at = ((time * 0.00022 + i / 14) % 1) * (this.fall.length - 1)
      const j = Math.floor(at)
      sprite.position.lerpVectors(this.fall[j], this.fall[j + 1], at - j)
      const across = (((i * 0.618) % 1) - 0.5) * 0.15
      sprite.position.x += across
      sprite.position.y += 0.024
      sprite.position.z += 0.024
      sprite.scale.set(0.012, 0.045, 0.015)
      sprite.updateMatrix()
      this.beads.setMatrixAt(8 + i, sprite.matrix)
    }
    sprite.rotation.x = -Math.PI / 2
    for (let i = 0; i < 6; i++) {
      const phase = (time * 0.00044 + i * 0.379) % 1
      const angle = (i * Math.PI) / 2 + 0.34
      const r = 0.021 + 0.073 * phase
      sprite.position.set(
        x + Math.cos(angle) * 0.21,
        parkTop + 0.134 + i * 0.0005,
        z + Math.sin(angle) * 0.21,
      )
      sprite.scale.set(r, r, 1)
      sprite.updateMatrix()
      this.rings.setMatrixAt(i, sprite.matrix)
    }
    this.beads.instanceMatrix.needsUpdate = this.rings.instanceMatrix.needsUpdate = true
  }
  dispose() {
    this.group.removeFromParent()
    for (const mesh of [this.beads, this.rings]) {
      mesh.geometry.dispose()
      mesh.material.dispose()
      mesh.dispose()
    }
    this.group.clear()
  }
}
