// Speculative downloads retain compressed bytes only. Image decoding still goes
// through ImageBank, so neighbors do not each hold another full-size decoded image.
export class InspectionAssets {
  constructor(budget = 16 * 1024 * 1024, resourceBudget) {
    this.resourceBudget = resourceBudget
    this.budget = budget
    this.entries = new Map()
    this.bytes = 0
    this.running = false
  }
  retain(urls) {
    const wanted = new Set(urls.filter(Boolean))
    for (const [url, entry] of this.entries) if (!wanted.has(url)) {
      entry.controller.abort()
      this.bytes -= entry.blob?.size || 0
      this.resourceBudget?.delete(entry)
      this.entries.delete(url)
    }
    for (const url of wanted) if (!this.entries.has(url)) {
      this.entries.set(url, { controller: new AbortController(), started: false })
    }
    void this.drain()
  }
  async drain() {
    if (this.running) return
    this.running = true
    try {
      for (;;) {
        const next = [...this.entries].find(([, entry]) => !entry.started)
        if (!next) break
        const [url, entry] = next
        entry.started = true
        entry.promise = this.download(url, entry)
        const blob = await entry.promise
        if (this.entries.get(url) === entry && blob) {
          entry.blob = blob
          this.bytes += blob.size
          this.resourceBudget?.set(entry, blob.size, () => {
            if (this.entries.get(url) !== entry) return
            this.entries.delete(url)
            this.bytes -= blob.size
          }, 0)
        }
      }
    } finally { this.running = false }
  }
  async download(url, entry) {
    const limit = this.budget - this.bytes
    if (limit <= 0) return null
    try {
      // connect-src is intentionally 'none' in the official game sandbox.
      // The host validates local image paths and enforces a streamed byte cap.
      const load = globalThis.LinSheGameSDK?.catalogPrints?.artwork
      if (!load) return null
      const blob = await load(url, { signal: entry.controller.signal, maxBytes: limit })
      return !entry.controller.signal.aborted && blob instanceof Blob && blob.size <= limit ? blob : null
    } catch { return null }
  }
  take(url) {
    const entry = this.entries.get(url)
    if (!entry?.started) return null
    this.entries.delete(url)
    this.bytes -= entry.blob?.size || 0
    this.resourceBudget?.delete(entry)
    // A visible card now owns this request; pruning speculative neighbors must
    // not abort it. No decoded bitmap or object URL is retained by this cache.
    return entry.promise
  }
}

export class InspectionFrameBudget {
  constructor() { this.reset() }
  reset() {
    this.last = 0
    this.stableSince = 0
    this.blockedUntil = 0
    this.slow = []
  }
  sample(stamp, busy) {
    const interval = this.last ? stamp - this.last : 0
    this.last = stamp
    if (busy) { this.stableSince = 0; this.slow = []; return }
    this.slow.push(interval > 25)
    if (this.slow.length > 12) this.slow.shift()
    if (interval > 80 || this.slow.filter(Boolean).length >= 4) {
      this.blockedUntil = stamp + 1500
      this.stableSince = 0
      this.slow = []
    } else if (!this.stableSince) this.stableSince = stamp
  }
  status(now) {
    return {
      pressured: now < this.blockedUntil,
      ready: now - this.last < 100 && now >= this.blockedUntil &&
        this.stableSince > 0 && now - this.stableSince >= 600,
    }
  }
}
