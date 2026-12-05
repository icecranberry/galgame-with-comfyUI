import { MathUtils } from 'three'

const { clamp, lerp, smoothstep } = MathUtils
const ease = (t) => smoothstep(t, 0, 1)

export const packCut = 0.894
export const packWidth = 2.18
export const packTearTeeth = 34

// Coordinates follow the displayed seal, including the tilt of the pack.
export function sealFrame(left, right, top, bottom) {
  const width = Math.hypot(right[0] - left[0], right[1] - left[1])
  const ux = (right[0] - left[0]) / width, uy = (right[1] - left[1]) / width
  const height = (top[0] - left[0]) * uy - (top[1] - left[1]) * ux
  const bodyDepth = (bottom[1] - left[1]) * ux - (bottom[0] - left[0]) * uy
  return { left, width, height, bodyDepth, ux, uy }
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
  return { width, ux, uy, left, grip: clamp(along / width, 0, 1) }
}

export function heldTear(pose, origin, x, y) {
  const { left, width, ux, uy, grip } = origin
  const along = (x - left[0]) * ux + (y - left[1]) * uy
  const travel = along - grip * width
  const direction = pose?.direction || (Math.abs(travel) < 2 ? 0 : Math.sign(travel))
  if (!direction) return { start: grip, end: grip, exit: 0, direction }

  // Free the edge behind the first swipe and keep one tear front even if the pointer doubles back.
  const position = clamp(along / width, 0, 1)
  if (direction > 0) return { start: 0, end: Math.max(pose?.end ?? grip, position), exit: 0, direction }
  return { start: Math.min(pose?.start ?? grip, position), end: 1, exit: 0, direction }
}

export function releasedTear(held, progress) {
  const direction = held.direction || 1
  const left = held.start, right = 1 - held.end
  const remaining = left + right, unzipTime = 0.62 * remaining
  let start = 0, end = 1
  if (progress < unzipTime) {
    const pulled = remaining * ease(progress / unzipTime)
    start = clamp(left - (direction < 0 ? pulled : Math.max(0, pulled - right)), 0, 1)
    end = clamp(held.end + (direction > 0 ? pulled : Math.max(0, pulled - left)), 0, 1)
  }
  return {
    start,
    end,
    exit: ease(clamp((progress - unzipTime) / (1 - unzipTime), 0, 1)),
    direction,
  }
}

export function zipLift(u, { start, end }) {
  const span = end - start
  if (u < start || u > end || span <= 0) return 0
  const fold = Math.min(0.18, span * 0.52)
  const fromStart = start === 0 ? 1 : (u - start) / fold
  const fromEnd = end === 1 ? 1 : (end - u) / fold
  return Math.min(1, span * 9) * ease(Math.min(1, fromStart, fromEnd))
}

export function sealCurl(lift, depth) {
  return lift * lerp(0.48, 1.34, depth)
}

export function tornTeeth({ start, end }) {
  const first = Math.ceil(start * packTearTeeth - 0.5)
  const last = Math.floor(end * packTearTeeth - 0.5)
  return end > start ? last - first + 1 : 0
}
