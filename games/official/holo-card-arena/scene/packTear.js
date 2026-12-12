import { clamp, smoothstep } from 'three/src/math/MathUtils.js'

export const packCut = 0.894
export const packWidth = 2.18
export const packHeight = 3.31
export const packMouthY = (packCut - 0.5) * packHeight
export const packTearTeeth = 34

// Leave a visible strip of each seal, including the outer pair on narrow screens.
export const packFanWidth = count => count > 3 ? 5.75 : 4.75
export function rearPackPose(index) {
  const side = index % 2 ? 1 : -1, layer = Math.floor(index / 2)
  return {
    x: side * (0.69 + layer * 0.49), y: -layer * 0.1,
    yaw: -side * 0.23, roll: -side * (0.21 + layer * 0.12),
  }
}

export const packExitSeconds = 0.5

// 100bcards: pack-out .5s cubic-bezier(.5,0,.9,.4), with a 35% lift.
// Solve the curve's x axis so both renderers follow CSS timing, not Bezier parameter time.
function exitEase(t) {
  let lo = 0, hi = 1
  for (let i = 0; i < 16; i++) {
    const u = (lo + hi) / 2
    const x = 1.5 * (1 - u) ** 2 * u + 2.7 * (1 - u) * u * u + u ** 3
    if (x < t) lo = u
    else hi = u
  }
  const u = (lo + hi) / 2
  return t <= 0 ? 0 : t >= 1 ? 1 : 1.2 * (1 - u) * u * u + u ** 3
}

export function packExitFrame(progress = 0, reduced = false) {
  const t = clamp(progress, 0, 1)
  const fall = exitEase((t - 0.35) / 0.65), lift = exitEase(t / 0.35)
  return {
    // CSS reference offsets (-8px, 110px) normalized to its 400px pack wrapper.
    y: reduced ? 0 : t < 0.35 ? -0.02 * lift : -0.02 + 0.295 * fall,
    scale: reduced ? 1 : t < 0.35 ? 1 + 0.04 * lift : 1.04 - 0.22 * fall,
    opacity: 1 - exitEase(t),
    strip: reduced ? 0 : Math.min(1, (t * packExitSeconds / 0.43) ** 1.4),
    pileOpacity: 1 - Math.min(1, t * 2),
  }
}

// Coordinates follow the displayed seal, including the tilt of the pack.
export function sealFrame(left, right, top, bottom, depthRatio = 1) {
  const width = Math.hypot(right[0] - left[0], right[1] - left[1])
  const ux = (right[0] - left[0]) / width, uy = (right[1] - left[1]) / width
  const height = (top[0] - left[0]) * uy - (top[1] - left[1]) * ux
  const bodyDepth = (bottom[1] - left[1]) * ux - (bottom[0] - left[0]) * uy
  return { left, width, height, bodyDepth, ux, uy, depthRatio }
}

export function screenSealFraction(u, { depthRatio }) {
  return u * depthRatio / (1 - u + u * depthRatio)
}

export function bodyContact(seal, x, y) {
  if (!seal?.width) return false
  const { left, width, bodyDepth, ux, uy } = seal
  const dx = x - left[0], dy = y - left[1]
  const along = dx * ux + dy * uy, depth = dy * ux - dx * uy
  return along >= 0 && along <= width && depth > 0 && depth <= bodyDepth
}

export function sealContact(seal, x, y, previousX = x, previousY = y) {
  if (!seal?.width) return null
  const { left, width, height, ux, uy } = seal
  const dx = previousX - left[0], dy = previousY - left[1]
  const stepX = x - previousX, stepY = y - previousY
  const padding = 5
  let enter = 0, exit = 1
  // Check the whole pointer segment so a fast swipe cannot skip a narrow seal.
  for (const [start, step, min, max] of [
    [dx * ux + dy * uy, stepX * ux + stepY * uy, -padding, width + padding],
    [dx * uy - dy * ux, stepX * uy - stepY * ux, -padding, height + padding],
  ]) {
    if (!step) {
      if (start < min || start > max) return null
      continue
    }
    const a = (min - start) / step, b = (max - start) / step
    enter = Math.max(enter, Math.min(a, b))
    exit = Math.min(exit, Math.max(a, b))
    if (enter > exit) return null
  }
  const along = (dx + stepX * enter) * ux + (dy + stepY * enter) * uy
  return { width, ux, uy, left, along, seal }
}

export function heldTear(pose, origin, x, y, seal) {
  const { left, width, ux, uy, along } = origin
  const dx = x - left[0] - along * ux, dy = y - left[1] - along * uy
  const travel = dx * ux + dy * uy
  const direction = pose.direction || (Math.abs(travel) >= 5 && Math.abs(travel) >= Math.abs(dy * ux - dx * uy) * 0.6
    ? Math.sign(travel) : 0)
  if (!direction) return pose
  const xOnSeal = clamp((x - seal.left[0]) / (seal.width * seal.ux), 0, 1)
  // Invert the perspective projection so mesh UVs and the pointer meet on the same tooth.
  const u = xOnSeal / (xOnSeal + (1 - xOnSeal) * seal.depthRatio)
  const progress = direction > 0 ? u : 1 - u
  return { progress, direction, strength: smoothstep(direction * travel, 2, width * 0.15), exit: 0 }
}

// Bend along the length of the strip. The attached strip meets the arc tangentially
// at the moving tear front; beyond the arc, the free tail follows its last tangent.
export function sealBend(u, { progress, direction, strength }) {
  const distance = progress - (direction > 0 ? u : 1 - u)
  if (distance <= 0 || !strength) return { offset: 0, rise: 0, depth: 0, sin: 0, cos: 1 }
  const radius = 0.2 / strength
  const angle = Math.min(distance / radius, 3)
  const sin = Math.sin(angle), cos = Math.cos(angle)
  const tail = distance - angle * radius
  return {
    offset: direction * (distance - radius * sin - tail * cos),
    rise: radius * (1 - cos) + tail * sin,
    depth: distance * strength * 0.13,
    sin: direction * sin,
    cos,
  }
}
