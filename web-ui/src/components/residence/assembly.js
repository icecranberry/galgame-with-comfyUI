import * as T from 'three'
import { PITCH } from './buildingPieces.js'

const clamp = (x) => Math.min(1, Math.max(0, x))
const ramp = (t, start, end) => clamp((t - start) / (end - start))
const ease = (t) => t * t * (3 - 2 * t)
const fall = (t) => t * t

export const BASE = 0.37
export const floorY = (index) => BASE + (index + 1) * PITCH
export const DURATION = 1400

// All distances are world units. The roof clears a whole storey before a module
// enters. The two contacts kick the camera, never the load-bearing geometry.
export function assemblyPose(ms, adding) {
  const lift = ease(ramp(ms, 0, 310))
  const slide = ease(ramp(ms, 290, 755))
  const seat = fall(ramp(ms, 790, 997))
  const cap = fall(ramp(ms, 1035, 1190))
  const gap = 0.86
  const height = adding ? (PITCH + gap + 0.52) * lift - 0.52 * seat - gap * cap : gap * lift - (PITCH + gap) * seat
  return {
    roof: height, // displacement from the old roof seat
    x: adding ? 1 - slide : slide,
    y: adding ? gap * (1 - seat) : 0.32 * ease(ramp(ms, 85, 256)),
    impact: ms - 997,
    lock: adding ? ms - 1190 : -1,
    framing: ease(ramp(ms, adding ? 0 : 745, adding ? 360 : DURATION)),
    clearance: (adding ? 1.38 : 0.86) * lift * (1 - ease(ramp(ms, 985, DURATION))),
  }
}

export function recoil(elapsed) {
  if (elapsed < 0) return 0
  return 0.155 * Math.sin(elapsed * 0.059) * Math.exp(-elapsed / 64)
}

// A pair of nested jacks behind the facade. Each stage slides in a sleeve of
// constant length. Leaving the front clear lets the floor pass between the shoes.
export function liftingJacks() {
  const group = new T.Group()
  const stages = [new T.Group(), new T.Group(), new T.Group()]
  group.add(...stages)
  const steel = new T.MeshStandardMaterial({ color: 0x344457 })
  const brass = new T.MeshStandardMaterial({ color: 0xe59a37 })
  const piston = new T.MeshStandardMaterial({ color: 0xe9e8d9 })
  function part(stage, material, x, y, z, w, h, d) {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), material)
    mesh.position.set(x, y, z)
    stages[stage].add(mesh)
  }
  for (const x of [-2.37, 2.37]) {
    part(0, steel, x, -0.87, -2.15, 0.36, 1.94, 0.36)
    part(0, brass, x, -0.09, -2.15, 0.45, 0.29, 0.45)
    part(1, brass, x, -0.91, -2.15, 0.27, 1.94, 0.27)
    part(1, steel, x, -0.04, -2.15, 0.31, 0.16, 0.31)
    part(2, piston, x, -1.0, -2.15, 0.17, 1.96, 0.17)
    part(2, steel, x, -0.19, -1.95, 0.52, 0.22, 0.81)
    part(2, brass, x, -0.33, -2.15, 0.28, 0.12, 0.28)
  }
  function show(y, opening) {
    group.visible = opening > 0.01
    group.position.y = y
    stages[1].position.y = opening * 0.5
    stages[2].position.y = opening
  }
  return { group, show }
}

// A short warm contact line and ballistic flecks travel out from the joint.
export function contactEffect() {
  const group = new T.Group()
  const material = new T.MeshBasicMaterial({ color: 0xffdc86, transparent: true, depthWrite: false })
  const edge = new T.Mesh(new T.BoxGeometry(5.8, 0.074, 4.08), material)
  const dust = new T.InstancedMesh(new T.BoxGeometry(0.076, 0.082, 0.136), material, 42)
  dust.frustumCulled = false
  const point = new T.Object3D()
  group.add(edge, dust)
  group.visible = false
  function show(ms, y) {
    group.visible = ms >= 0 && ms < 270
    if (!group.visible) return
    group.position.y = y
    const t = ms / 1000
    material.opacity = 0.98 * (1 - ms / 270)
    edge.visible = ms < 82
    for (let i = 0; i < dust.count; i++) {
      const side = i % 2 ? 1 : -1
      const a = (i * 0.618) % 1
      const b = (i * 0.391) % 1
      point.position.set(
        side * (2.42 + a * 0.43 + (3 + b * 7) * t),
        (1.2 + 4.8 * a) * t - 21 * t * t,
        1.9 - b * 3.5 + t * 2,
      )
      point.rotation.set(i + t * 13, a * 3, b + t * 8)
      point.updateMatrix()
      dust.setMatrixAt(i, point.matrix)
    }
    dust.instanceMatrix.needsUpdate = true
  }
  return { group, show }
}
