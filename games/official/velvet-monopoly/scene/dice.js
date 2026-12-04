import * as T from 'three'
import { Body, Box, Vec3, World } from 'cannon-es'
import { parkTop } from './atelier.js'

const HALF = 0.337
const TRAY_FLOOR = parkTop + 0.012
const axes = [
  [1, 0, 1, 0],
  [6, 0, -1, 0],
  [2, 1, 0, 0],
  [5, -1, 0, 0],
  [3, 0, 0, 1],
  [4, 0, 0, -1],
].map(([value, x, y, z]) => ({ value, axis: new T.Vector3(x, y, z) }))
const dots = {
  1: [[0, 0]],
  2: [
    [-1, 1],
    [1, -1],
  ],
  3: [
    [-1, 1],
    [0, 0],
    [1, -1],
  ],
  4: [
    [-1, 1],
    [1, 1],
    [-1, -1],
    [1, -1],
  ],
  5: [
    [-1, 1],
    [1, 1],
    [0, 0],
    [-1, -1],
    [1, -1],
  ],
  6: [
    [-1, 1],
    [1, 1],
    [-1, 0],
    [1, 0],
    [-1, -1],
    [1, -1],
  ],
}

export function sculptDie(enamel) {
  const positions = [],
    colors = [],
    indices = []
  const vertex = new T.Vector3(),
    inner = new T.Vector3(),
    rounded = new T.Vector3()
  const colorful = enamel === 1 || enamel === '#fd765f' || enamel === '#72223f'
  const pipColors = ['#dd4a43', '#4685ae', '#389887', '#b575a3', '#487ba6', '#d15258']
  const shell = new T.Color(colorful ? '#fff9df' : '#fffaf0'),
    bevel = new T.Color('#984848'),
    tint = new T.Color()
  const cuts = 44,
    radius = 0.071,
    flat = HALF - radius
  for (const { value, axis } of axes) {
    const ink = new T.Color(colorful ? pipColors[value - 1] : '#d94a49')
    const right = new T.Vector3(Math.abs(axis.y) ? 1 : axis.z, 0, Math.abs(axis.y) ? 0 : -axis.x)
    const up = new T.Vector3().crossVectors(axis, right)
    const first = positions.length / 3
    for (let y = 0; y <= cuts; y++) {
      for (let x = 0; x <= cuts; x++) {
        const u = ((x / cuts) * 2 - 1) * HALF,
          v = ((y / cuts) * 2 - 1) * HALF
        vertex.copy(axis).multiplyScalar(HALF).addScaledVector(right, u).addScaledVector(up, v)
        inner.copy(vertex).clampScalar(-flat, flat)
        rounded.copy(vertex).sub(inner).normalize().multiplyScalar(radius).add(inner)
        let nearest = 1
        for (const [a, b] of dots[value])
          nearest = Math.min(nearest, Math.hypot(u - a * 0.162, v - b * 0.162))
        const hollow = Math.max(0, 1 - (nearest / 0.07) ** 2)
        rounded.addScaledVector(axis, -0.026 * hollow)
        tint.copy(shell)
        if (nearest < 0.073) tint.copy(bevel).lerp(ink, Math.min(1, hollow * 3))
        positions.push(rounded.x, rounded.y, rounded.z)
        colors.push(tint.r, tint.g, tint.b)
        if (x < cuts && y < cuts) {
          const a = first + y * (cuts + 1) + x
          indices.push(a, a + 1, a + cuts + 2, a, a + cuts + 2, a + cuts + 1)
        }
      }
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return new T.Mesh(
    geometry,
    new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.035, roughness: 0.29 }),
  )
}
const upward = new T.Vector3()
function top(rotation) {
  let result = null,
    height = -Infinity
  for (const face of axes) {
    const y = upward.copy(face.axis).applyQuaternion(rotation).y
    if (y > height) {
      height = y
      result = face
    }
  }
  return result
}

function staticBox(world, position, half, yaw = 0) {
  const wall = new Body({ mass: 0, shape: new Box(new Vec3(...half)) })
  wall.position.set(...position)
  wall.quaternion.setFromEuler(0, yaw, 0)
  world.addBody(wall)
}

// Simulate exact fixed timesteps before replay. Even under heavy GPU load dice and
// collisions agree with the recorded face, and the next turn cannot outrun a throw.
export function throwDice(charge, controlled) {
  const world = new World({ gravity: new Vec3(0, -19.2, 0), allowSleep: true })
  world.solver.iterations = 16
  world.defaultContactMaterial.friction = 0.42
  world.defaultContactMaterial.restitution = 0.27
  staticBox(world, [0, TRAY_FLOOR - 0.12, 0], [2.05, 0.12, 2.05])
  const kerbRadius = 1.975,
    kerbSegments = 28
  for (let j = 0; j < kerbSegments; j++) {
    const phi = ((j + 0.5) * 2 * Math.PI) / kerbSegments
    staticBox(
      world,
      [Math.sin(phi) * kerbRadius, TRAY_FLOOR + 0.08, Math.cos(phi) * kerbRadius],
      [kerbRadius * Math.tan(Math.PI / kerbSegments), 0.135, 0.047],
      phi,
    )
  }
  let impact = 0
  const bodies = [0, 1].map((i) => {
    const b = new Body({
      mass: 0.11,
      shape: new Box(new Vec3(HALF, HALF, HALF)),
      linearDamping: 0.24,
      angularDamping: 0.22,
      sleepSpeedLimit: 0.15,
      sleepTimeLimit: 0.18,
    })
    b.position.set(-1.2 + 0.22 * i, 1.06 + i * 0.39, -0.64 + i * 0.91)
    b.velocity.set(
      1.28 + charge * 1.35 + Math.random() * 0.45,
      0.82 + charge * 1.34,
      (i ? -0.65 : 0.82) + Math.random() * 0.42,
    )
    b.angularVelocity.set(
      6 + Math.random() * 11,
      (i ? 1 : -1) * (3 + Math.random() * 9),
      7 + Math.random() * 9,
    )
    const q = new T.Quaternion().random()
    b.quaternion.set(q.x, q.y, q.z, q.w)
    b.addEventListener('collide', (event) => {
      impact = Math.max(impact, Math.abs(event.contact.getImpactVelocityAlongNormal()))
    })
    world.addBody(b)
    return b
  })
  const frames = []
  for (let step = 0; step < 480; step++) {
    world.step(1 / 120)
    if (step % 2 === 0) {
      frames.push({
        dice: bodies.map((b) => ({
          p: new T.Vector3(b.position.x, b.position.y, b.position.z),
          q: new T.Quaternion(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w),
        })),
        impact,
      })
      impact = 0
    }
    if (step > 85 && bodies.every((b) => b.sleepState === Body.SLEEPING)) break
  }
  const last = frames.at(-1).dice
  const finalFaces = last.map((die) => top(die.q))
  const result = finalFaces.map((face) => face.value)
  if (Number.isInteger(controlled) && controlled >= 2 && controlled <= 12) {
    const low = Math.max(1, controlled - 6),
      high = Math.min(6, controlled - 1)
    result[0] = low + Math.floor(Math.random() * (high - low + 1))
    result[1] = controlled - result[0]
    for (let i = 0; i < 2; i++) {
      const original = axes.find((face) => face.value === result[i])
      const correction = new T.Quaternion().setFromUnitVectors(original.axis, finalFaces[i].axis)
      // For opposite axes setFromUnitVectors chooses a perpendicular Cartesian axis.
      for (const frame of frames) frame.dice[i].q.multiply(correction)
    }
  }
  for (const body of [...world.bodies]) world.removeBody(body)
  return { frames, result }
}
