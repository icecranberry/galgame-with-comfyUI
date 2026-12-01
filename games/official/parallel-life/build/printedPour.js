import { Quaternion, Vec3 } from 'cannon-es'
import { createSlipBody, createSlipWorld } from './slipPhysics.js'

// The illustration is an oblique view of the cloth. Keep gravity and contact in the
// same table space as the 3D slips; project the two ends onto the printed table.
const ASPECT = 898 / 820
const SCALE_X = .085, SCALE_Z = .070, SCALE_Y = .085
const FIRST = .91, INTERVAL = .082, SLIDE = .31
const STEP = 1 / 90, HALF = 1.09
const radians = Math.PI / 180
const clamp = x => Math.min(1, Math.max(0, x))
function ease(t) { t = clamp(t); return t * t * (3 - 2 * t) }
function pulse(t, a, b, c) { return ease((t - a) / (b - a)) * (1 - ease((t - b) / (c - b))) }

function cupPose(t) {
  const lift = ease((t - .19) / .42)
  const back = 1 - ease((t - 1.71) / .44)
  const angle = -9 * pulse(t, 0, .10, .22) + 11 * pulse(t, .14, .26, .38)
    + 76 * ease((t - .34) / .36) + 32 * ease((t - .74) / .92)
  return { angle: angle * back, lift: -.063 * lift * back }
}

function outlet(t, i) {
  const { angle, lift } = cupPose(t)
  const a = angle * radians
  // Mouth and pivot are landmarks on table-fortunes.webp.
  const dx = -.032 * Math.cos(a) + .246 / ASPECT * Math.sin(a)
  const dy = -.032 * ASPECT * Math.sin(a) - .246 * Math.cos(a)
  const height = 1.33 + .05 * (i % 3)
  const mouth = new Vec3(dx / SCALE_X, height,
    (dy + lift + height * SCALE_Y) / SCALE_Z + (i % 3 - 1) * .095)
  const down = -.27
  const axis = new Vec3(1, down, ((dy / dx) * SCALE_X + down * SCALE_Y) / SCALE_Z)
  axis.normalize()
  const q = new Quaternion()
  q.setFromEuler(-Math.acos(axis.y), Math.atan2(axis.x, axis.z) + Math.PI, 0, 'YXZ')
  return { mouth, axis, q }
}

export function printedSlot(i) {
  return { x: .335 + i % 5 * .111, y: .392 + Math.floor(i / 5) * .225, length: .19, turn: 0 }
}

function project(position, q, tip) {
  q.vmult(tip, tip)
  const dx = tip.x * SCALE_X, dy = tip.z * SCALE_Z - tip.y * SCALE_Y
  return {
    x: .2 + position.x * SCALE_X, y: .48 + position.z * SCALE_Z - position.y * SCALE_Y,
    length: 2 * Math.hypot(dx * ASPECT, dy),
    turn: Math.atan2(dx * ASPECT, -dy) / radians,
    air: Math.max(0, position.y - .05)
  }
}

function paint(s, pose) {
  const style = s.el.style
  style.setProperty('--pour-x', (100 * pose.x).toFixed(2) + '%')
  style.setProperty('--pour-y', (100 * pose.y).toFixed(2) + '%')
  style.setProperty('--pour-length', (100 * pose.length).toFixed(2) + '%')
  style.setProperty('--pour-turn', pose.turn.toFixed(2) + 'deg')
  style.setProperty('--pour-air', pose.air.toFixed(2))
}

export function playPrintedPour(cup, elements, onArrange, onClack, onDone) {
  const world = createSlipWorld()
  const slips = elements.map((el, i) => ({ el, i, release: FIRST + i * INTERVAL, slot: printedSlot(i) }))
  const finalRelease = slips[slips.length - 1].release
  const tip = new Vec3(), position = new Vec3()
  let last = performance.now(), time = 0, stepped = 0, frame, sortTime, still = 0
  function step() {
    for (const s of slips) {
      if (s.body || stepped < s.release) continue
      const { mouth, axis, q } = outlet(s.release, s.i)
      const velocity = axis.scale(2 * HALF / SLIDE)
      velocity.z += .55
      mouth.addScaledVector(HALF, axis, position)
      s.body = createSlipBody(world, position, q, velocity,
        new Vec3(.35 * Math.sin(s.i), .55 + .52 * Math.sin(2.2 * s.i), .36 * Math.cos(s.i)))
      s.body.addEventListener('collide', ({ body }) => {
        if (!s.hit && body.mass === 0) { s.hit = true; onClack() }
      })
    }
    world.step(STEP)
    if (stepped < finalRelease || !slips.every(s => s.body && s.body.position.y < .3 && s.body.velocity.lengthSquared() < .10
      && s.body.angularVelocity.lengthSquared() < 1.8)) still = 0
    else still += STEP
  }
  function tick(now) {
    time += Math.min(.09, (now - last) / 1000)
    last = now
    const cupPosition = cupPose(time)
    cup.style.transform = `translateY(${100 * cupPosition.lift}%) rotate(${cupPosition.angle}deg)`
    if (sortTime == null) {
      while (stepped + STEP <= time) { stepped += STEP; step() }
      for (const s of slips) {
        const slide = clamp(1 + (time - s.release) / SLIDE)
        if (!slide) continue
        s.el.style.setProperty('--pour-alpha', '1')
        tip.set(0, HALF, 0)
        if (s.body) s.pose = project(s.body.position, s.body.quaternion, tip)
        else {
          const { mouth, axis, q } = outlet(time, s.i)
          mouth.addScaledVector(HALF * (2 * slide - 1), axis, position)
          s.pose = project(position, q, tip)
        }
        paint(s, s.pose)
      }
      // A resting upper slip may only touch other bamboo. Give a rocking stack time to settle.
      if (still > .18 || time > finalRelease + 1.05) { sortTime = time; onArrange() }
    } else {
      for (const s of slips) {
        const u = ease((time - sortTime - (s.i % 5) * .018) / .53)
        const from = s.pose, to = s.slot
        const lift = Math.sin(u * Math.PI)
        paint(s, {
          x: from.x + (to.x - from.x) * u,
          y: from.y + (to.y - from.y) * u - .021 * lift,
          length: from.length + (to.length - from.length) * u,
          turn: from.turn * (1 - u), air: .26 * lift
        })
      }
      if (time - sortTime >= .61) { onDone(); return }
    }
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}
