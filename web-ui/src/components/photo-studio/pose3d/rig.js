import { Vector3, MathUtils } from 'three'
import { HINGES } from '../../../../../agent-core/src/shared/photoStudioRig.js'

const { clamp, radToDeg, degToRad } = MathUtils
const UP = new Vector3(0, 1, 0)
const FRONT = new Vector3(0, 0, 1)

export function presetRig(preset) {
  return {
    pelvis: [...preset.root], torso: [0, 0, 0],
    swivel: Object.fromEntries(HINGES.map(key => [key, 0])),
  }
}

// The shoulder-to-wrist (or hip-to-ankle) axis is the centre of the hinge circle.
// Rotate the preset pole in that plane, never scale a bone to reach the pointer.
function poleFor(limb, axis) {
  const pole = limb.poleWorld.clone().projectOnPlane(axis)
  if (pole.lengthSq() < 1e-6) pole.copy(Math.abs(axis.y) < 0.9 ? UP : FRONT).projectOnPlane(axis)
  return pole.normalize()
}

export function reachLimits(limb) {
  const [upper, lower] = limb.lengths
  return [limb.arm ? 0.164 : 0.242, upper + lower - 0.003]
}

export function flexion(limb, reach) {
  const [a, b] = limb.lengths
  return radToDeg(Math.acos(clamp((reach * reach - a * a - b * b) / (2 * a * b), -1, 1)))
}

export function solveLimb(limb, start, target, swivel) {
  const [a, b] = limb.lengths
  const axis = target.clone().sub(start)
  const reach = clamp(axis.length(), ...reachLimits(limb))
  if (axis.lengthSq() < 1e-14) axis.set(limb.side * 0.1, -1, 0)
  // In a deep crouch the minimum two-bone reach may otherwise push an
  // ankle through the floor. Keep the length and move the endpoint forward.
  aboveFloor(axis.setLength(reach), reach, limb.floor - start.y, FRONT).normalize()
  const pole = poleFor(limb, axis).applyAxisAngle(axis, degToRad(swivel))
  const along = (a * a - b * b + reach * reach) / (2 * reach)
  const radius = Math.sqrt(Math.max(0, a * a - along * along))
  const center = start.clone().addScaledVector(axis, along)
  const end = start.clone().addScaledVector(axis, reach)
  const hinge = center.clone().addScaledVector(pole, radius)
  return { start: start.clone(), axis, center, radius, pole, end, hinge, reach, swivel }
}

function aboveFloor(vector, length, minY, fallback) {
  if (vector.y >= minY) return vector
  const y = Math.min(minY, length)
  vector.y = 0
  if (vector.lengthSq() < 1e-10) vector.set(fallback.x, 0, fallback.z)
  if (vector.lengthSq() < 1e-10) vector.set(0, 0, 1)
  vector.setLength(Math.sqrt(Math.max(0, length * length - y * y)))
  vector.y = y
  return vector
}

export function endpointForFlexion(limb, angle) {
  const { axis, start } = limb.solved
  const [a, b] = limb.lengths
  const reach = clamp(Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(degToRad(angle))), ...reachLimits(limb))
  const delta = axis.clone().multiplyScalar(reach)
  return aboveFloor(delta, reach, limb.floor - start.y, FRONT).add(start)
}

// A pinned joint has one degree of freedom. Minimise the distance to its projected
// circle, including at side views where the projection collapses into a line.
export function pinnedSwivel(initial, target, normal) {
  const { center, radius, axis, pole, swivel } = initial
  const x = pole.clone().multiplyScalar(radius).projectOnPlane(normal)
  const y = axis.clone().cross(pole).multiplyScalar(radius).projectOnPlane(normal)
  const point = target.clone().sub(center).projectOnPlane(normal)
  const delta = new Vector3()
  let bestError = Infinity, bestAngle = 0
  for (let i = -180; i < 180; i++) {
    const theta = degToRad(i)
    delta.copy(x).multiplyScalar(Math.cos(theta)).addScaledVector(y, Math.sin(theta))
    const error = delta.distanceToSquared(point) + radius * radius * 0.0001 * theta * theta
    if (error < bestError) { bestError = error; bestAngle = i }
  }
  return MathUtils.euclideanModulo(swivel + bestAngle + 180, 360) - 180
}

// Free drag: intersect the camera ray with the upper bone's sphere. Choose
// the same depth branch as the start of the gesture, then let the end follow.
export function dragHinge(limb, initial, target, normal) {
  const { start, hinge, end, pole, axis } = initial
  const [upper, lower] = limb.lengths
  const offset = target.clone().sub(start).projectOnPlane(normal)
  const depth = hinge.clone().sub(start).dot(normal)
  const sign = Math.sign(Math.abs(depth) > 1e-5 ? depth : pole.dot(normal)) || 1
  if (offset.lengthSq() >= upper * upper) offset.setLength(upper)
  else offset.addScaledVector(normal, sign * Math.sqrt(upper * upper - offset.lengthSq()))
  aboveFloor(offset, upper, (limb.arm ? 0.04 : 0.055) - start.y, pole)
  const newHinge = start.clone().add(offset)
  const shin = end.clone().sub(newHinge)
  if (shin.lengthSq() < 1e-10) shin.copy(axis)
  shin.setLength(lower)
  aboveFloor(shin, lower, limb.floor - newHinge.y, axis)
  const newEnd = newHinge.clone().add(shin)
  const newAxis = newEnd.clone().sub(start).normalize()
  const base = poleFor(limb, newAxis)
  const newPole = offset.projectOnPlane(newAxis)
  const angle = newPole.lengthSq() < 1e-10 ? initial.swivel
    : radToDeg(Math.atan2(newAxis.dot(base.clone().cross(newPole)), base.dot(newPole)))
  newEnd.y = Math.max(limb.floor, newEnd.y)
  return { end: newEnd, swivel: angle }
}
