import { clamp, ease, lerp } from './materials.js'

export const carouselFrame = { width: 1.65, height: 2.34 }

export function createCardCarousel() {
  let position = 0, from = 0, index = 0, elapsed = 0.3, dragging = false
  return {
    open(next, direction) {
      position = next - direction * 1.45
      this.select(next)
    },
    select(next) {
      from = position
      index = next
      elapsed = 0
      dragging = false
    },
    drag(offset) {
      dragging = true
      position = index - offset
    },
    update(dt, reduced) {
      if (reduced) position = index
      else if (!dragging) {
        elapsed = Math.min(0.3, elapsed + dt)
        position = lerp(from, index, ease(elapsed / 0.3))
      }
    },
    slot(cardIndex) {
      const delta = cardIndex - position
      const distance = Math.min(2, Math.abs(delta))
      return {
        x: delta * 0.67,
        y: -distance * 0.032,
        z: -distance * 0.44,
        yaw: -clamp(delta, -1, 1) * 0.15,
        roll: -clamp(delta, -1, 1) * 0.105,
        scale: 1 - distance * 0.125,
      }
    },
  }
}
