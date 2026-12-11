// Shared budget for retained, evictable resources. Live scene/GPU allocations
// are owned by their consumers and are deliberately not presented as cache bytes.
export class ResourceBudget {
  constructor(limit) {
    this.limit = limit
    this.entries = new Map()
    this.bytes = 0
    this.clock = 0
  }
  delete(key) {
    const entry = this.entries.get(key)
    if (!entry) return
    this.bytes -= entry.bytes
    this.entries.delete(key)
  }
  touch(key) {
    const used = ++this.clock
    const entry = this.entries.get(key)
    if (entry) entry.used = used
    return used
  }
  set(key, bytes, evict, priority = 1, used = ++this.clock) {
    this.delete(key)
    this.entries.set(key, { bytes, evict, priority, used })
    this.bytes += bytes
    this.trim()
    return this.entries.has(key)
  }
  trim() {
    while (this.bytes > this.limit && this.entries.size) {
      let oldest
      for (const pair of this.entries) {
        if (!oldest || pair[1].priority < oldest[1].priority ||
            pair[1].priority === oldest[1].priority && pair[1].used < oldest[1].used) oldest = pair
      }
      this.delete(oldest[0])
      oldest[1].evict()
    }
  }
  get stats() { return { bytes: this.bytes, limit: this.limit, entries: this.entries.size } }
}

export function canvasBytes(canvases) {
  let bytes = 0
  for (const canvas of new Set(canvases)) {
    if (canvas?.getContext) bytes += canvas.width * canvas.height * 4
  }
  return bytes
}

export function analysisCanvas(width = 1, height = 1) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return canvas
}

// Run small generator steps within a short time slice. Yielding after every row
// group incurs hundreds of nested timer delays before an inspection can turn.
// Check cancellation between steps and still return control regularly for input.
export async function runPrintSteps(steps, live = () => true) {
  try {
    while (live()) {
      const deadline = performance.now() + 6
      do {
        const step = steps.next()
        if (step.done) return step.value
      } while (live() && performance.now() < deadline)
      if (live()) await new Promise(resolve => setTimeout(resolve, 0))
    }
    return null
  } finally { steps.return() }
}
