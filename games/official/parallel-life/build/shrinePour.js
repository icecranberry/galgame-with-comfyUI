import { MathUtils, Object3D, Quaternion, Vector3 } from 'three'
import { Body, Box, Material, Quaternion as CannonQuaternion, Vec3 } from 'cannon-es'
import { createSlipBody, createSlipWorld } from './slipPhysics.js'

const { clamp, lerp, smoothstep, smootherstep } = MathUtils
const START = new Vector3(-3.25, .08, -.6)
const POUR = new Vector3(-.55, 2.04, -4.03)
const PARK = new Vector3(-3.75, .08, -2.18)
const GRIP = 1.20
const TILT = 1.87
const HANDOFF = 3.50 // The last 0.28 units of each shaft still have to clear the cup wall.
const RELEASES = [1.22, 1.27, 1.30, 1.36, 1.48, 1.52, 1.57, 1.71, 1.76, 1.81]
export const PACK_ORDER = [9, 6, 3, 0, 7, 4, 1, 8, 5, 2]
const EMPTY = 2.18
export const POUR_END = EMPTY + .65
const FIXED_STEP = 1 / 90
const gripOffset = new Vector3()

function stroke(t, from, peak, end) {
  return smoothstep(t, from, peak) * (1 - smoothstep(t, peak, end))
}

export function placeShaker(shaker, time) {
  const t = Math.min(time, EMPTY)
  const first = stroke(t, 0, .105, .245)
  const second = stroke(t, .21, .355, .56)
  const lift = smoothstep(t, 0, .19)
  const carry = smootherstep(t, .41, 1.12)
  const tilt = TILT * smootherstep(t, .55, 1.13)
  const withdraw = smootherstep(time, EMPTY, POUR_END)
  const lower = smootherstep(time, EMPTY + .15, POUR_END)
  const pitch = tilt + .095 * first - .13 * second
  const yaw = carry * (-.40 + .68 * smoothstep(t, 1.12, 1.98))
  shaker.rotation.set(pitch * (1 - withdraw), yaw * (1 - withdraw),
    -.16 * first + .22 * second, 'YXZ')
  // The wrist pivots on the staves while shaking, then tips the mouth down over the mat.
  gripOffset.set(0, GRIP, 0).applyQuaternion(shaker.quaternion)
  shaker.position.set(
    lerp(START.x - gripOffset.x + .08 * (first - second), POUR.x, carry),
    lerp(START.y + GRIP - gripOffset.y + .18 * lift + .17 * first + .25 * second, POUR.y, carry),
    lerp(START.z - gripOffset.z, POUR.z, carry)
  )
  shaker.position.x = lerp(shaker.position.x, PARK.x, withdraw)
  shaker.position.z = lerp(shaker.position.z, PARK.z, withdraw)
  shaker.position.y = lerp(shaker.position.y, PARK.y, lower)
}

function makeCup(world) {
  const cup = new Body({ type: Body.KINEMATIC, material: new Material({ friction: .075, restitution: .12 }) })
  // Six inner staves guide the trailing ends through the open mouth.
  for (let i = 0; i < 6; i++) {
    const angle = i * Math.PI / 3 + Math.PI / 6
    const orientation = new CannonQuaternion()
    orientation.setFromEuler(0, Math.PI / 2 - angle, 0)
    cup.addShape(new Box(new Vec3(.35, 1.31, .043)), new Vec3(.60 * Math.cos(angle), 1.33, .60 * Math.sin(angle)), orientation)
  }
  world.addBody(cup)
  return cup
}

function throatHeight(i, packedY, t) {
  const duration = .39 + i % 3 * .014
  const u = clamp(1 + (t - RELEASES[i]) / duration, 0, 1)
  const lag = .028 + i % 3 * .012
  return lerp(packedY, HANDOFF, u * u * (2 - u))
    + .11 * stroke(t - lag, .09, .18, .29) + .16 * stroke(t - lag, .32, .44, .59)
}

export class ShrinePour {
  constructor(slips, onClack) {
    this.world = createSlipWorld()
    this.shaker = new Object3D()
    this.turn = new Quaternion()
    this.cup = makeCup(this.world)
    this.time = 0
    this.quietFor = 0
    placeShaker(this.shaker, 0)
    this.cup.position.copy(this.shaker.position)
    this.cup.quaternion.copy(this.shaker.quaternion)
    this.slips = slips.map(g => ({
      packed: g.position.clone(), facing: g.quaternion.clone(),
      position: new Vector3(), rotation: new Quaternion(), body: null
    }))
    this.onClack = onClack
    this.slips.forEach((s,i) => this.poseInCup(s, i, 0))
  }

  poseInCup(s, i, t) {
    s.position.copy(s.packed)
    s.position.y = throatHeight(i, s.packed.y, t)
    s.position.applyQuaternion(this.shaker.quaternion).add(this.shaker.position)
    s.rotation.copy(this.shaker.quaternion).multiply(s.facing)
  }

  advance(target) {
    while (this.time + FIXED_STEP <= target + 1e-8) {
      const next = this.time + FIXED_STEP, cup = this.cup
      placeShaker(this.shaker, next)
      cup.velocity.set((this.shaker.position.x - cup.position.x) / FIXED_STEP,
        (this.shaker.position.y - cup.position.y) / FIXED_STEP, (this.shaker.position.z - cup.position.z) / FIXED_STEP)
      this.turn.copy(cup.quaternion).invert().premultiply(this.shaker.quaternion)
      const sine = Math.hypot(this.turn.x, this.turn.y, this.turn.z)
      const scale = sine > 1e-8 ? 2 * Math.atan2(sine, this.turn.w) / (FIXED_STEP * sine) : 0
      cup.angularVelocity.set(this.turn.x * scale, this.turn.y * scale, this.turn.z * scale)
      this.slips.forEach((s,i) => {
        if (s.body) return
        if (next < RELEASES[i]) return this.poseInCup(s, i, next)
        // Inherit both the shaft's axial slide and the cup's velocity at this point.
        const previous = s.position.clone(), facing = s.rotation.clone()
        this.poseInCup(s, i, next)
        const velocity = s.position.clone().sub(previous).multiplyScalar(1 / FIXED_STEP)
        s.body = createSlipBody(this.world, previous, facing, velocity, cup.angularVelocity)
        s.body.addEventListener('collide', e => {
          if (e.body !== cup && Math.abs(e.contact.getImpactVelocityAlongNormal()) > 1.05) this.onClack?.()
        })
      })
      if (next >= RELEASES[0]) this.world.step(FIXED_STEP)
      cup.position.copy(this.shaker.position)
      cup.quaternion.copy(this.shaker.quaternion)
      cup.aabbNeedsUpdate = true
      this.time = next
      if (next >= POUR_END) {
        // A stick supported by its neighbours need never touch the mat or go to sleep.
        const quiet = this.slips.every(({ body }) => body.position.y < .65 &&
          body.velocity.lengthSquared() < .18 && body.angularVelocity.lengthSquared() < 1.7)
        this.quietFor = quiet ? this.quietFor + FIXED_STEP : 0
      }
    }
    this.slips.forEach(s => {
      if (s.body) {
        s.position.copy(s.body.position)
        s.rotation.copy(s.body.quaternion)
      }
    })
  }

  get settled() {
    return this.quietFor >= .16 || this.time >= POUR_END + 1.1
  }
}
