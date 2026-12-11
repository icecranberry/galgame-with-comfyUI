import { ArenaMat3D } from './table.js'
import { clearGroup, tuneTextures } from './materials.js'

// Only the three lobby layouts are retained, never a live battle. Preparation
// yields between GPU uploads; visited layouts keep their existing GPU resources.
export function createArenaPreviews(renderer, scene, camera, prints, budget, renderTarget) {
  const warmPrints = Object.create(prints)
  warmPrints.sheet = (...args) => {
    args[5] = { ...args[5], speculative: true }
    return prints.sheet(...args)
  }
  const jobs = new Map()
  let running = false, requested = null
  const yieldTask = () => new Promise(resolve => setTimeout(resolve, 0))
  const key = (fighters, options) => JSON.stringify([
    prints.tableWidth, prints.detailWidth, options.mode, !!options.homePreview,
    !!options.portraitPreview, !!options.compact, fighters,
  ])
  function textures(root) {
    const result = new Set()
    root.traverse(node => {
      for (const material of [].concat(node.material || [])) {
        for (const value of [...Object.values(material), ...Object.values(material.uniforms || {}).map(u => u.value)])
          if (value?.isTexture && !value.isRenderTargetTexture && !value.userData.sharedCardBack) result.add(value)
      }
    })
    return result
  }
  function bytes(root) {
    let total = 0
    const images = new Set(), geometries = new Set()
    root.traverse(node => { if (node.geometry) geometries.add(node.geometry) })
    for (const texture of textures(root)) {
      const image = texture.image
      // Retained source pixels plus the GPU texture and its mip chain.
      const pixels = (image?.width || 0) * (image?.height || 0) * 4
      total += Math.ceil(pixels * 4 / 3)
      if (!images.has(image)) { images.add(image); total += pixels }
    }
    for (const geometry of geometries) {
      for (const attribute of Object.values(geometry.attributes)) total += attribute.array.byteLength * 2
      total += (geometry.index?.array.byteLength || 0) * 2
    }
    return total
  }
  function release(job) {
    if (!job.arena || job.compiling) return
    job.arena.root.removeFromParent()
    clearGroup(job.arena.root)
    job.arena = null
  }
  function discard(job) {
    if (jobs.get(job.key) === job) jobs.delete(job.key)
    budget?.delete(job)
    job.cancelled = true
    job.resolve?.(false)
    release(job)
  }
  function account(job) {
    if (!job.complete || requested === job.key) return
    budget?.set(job, bytes(job.arena.root), () => discard(job), job.visited ? 3 : 0)
  }
  function limit() {
    while (jobs.size > 3) {
      const oldest = [...jobs.values()].find(job => job.key !== requested)
      if (!oldest) break
      discard(oldest)
    }
  }
  async function drain() {
    if (running) return
    running = true
    try {
      for (;;) {
        const queued = [...jobs.values()].filter(job => !job.started)
        const job = queued.find(job => job.key === requested) || queued[0]
        if (!job) break
        job.started = true
        try {
          await yieldTask()
          if (job.cancelled) continue
          job.arena = ArenaMat3D(warmPrints, job.fighters, job.options)
          const ready = [...job.arena.entries.values()].map(entry => entry.card.userData.printReady)
          const loaded = await Promise.all(ready)
          if (loaded.flat(Infinity).includes(false)) throw new Error('Preview artwork unavailable')
          if (job.cancelled) continue
          tuneTextures(job.arena.root, prints.anisotropy)
          await yieldTask()
          if (job.cancelled) continue
          const previous = renderer.getRenderTarget()
          let compiled
          job.compiling = true
          try {
            renderer.setRenderTarget(renderTarget())
            compiled = renderer.compileAsync(job.arena.root, camera, scene)
          } finally { renderer.setRenderTarget(previous) }
          try { await compiled } finally { job.compiling = false }
          if (job.cancelled) continue
          for (const texture of textures(job.arena.root)) {
            await yieldTask()
            if (job.cancelled) break
            renderer.initTexture(texture)
          }
          if (job.cancelled) continue
          job.complete = true
          account(job)
          job.resolve(!job.cancelled)
        } catch {
          discard(job)
        } finally {
          if (job.cancelled) release(job)
        }
      }
    } finally { running = false }
  }
  return {
    key,
    prepare(fighters, options, required = false) {
      const id = key(fighters, options)
      if (required) {
        requested = id
        budget?.delete(jobs.get(id))
        for (const job of jobs.values()) account(job)
      }
      let job = jobs.get(id)
      if (!job) {
        let resolve
        const promise = new Promise(done => { resolve = done })
        job = { key: id, fighters, options, promise, resolve, started: false, complete: false }
        jobs.set(id, job)
      }
      if (required) budget?.delete(job)
      limit()
      void drain()
      return job.promise
    },
    take(id) {
      const job = jobs.get(id)
      if (!job?.complete) return null
      jobs.delete(id)
      budget?.delete(job)
      if (requested === id) requested = null
      return job.arena
    },
    retain(id, arena) {
      const previous = jobs.get(id)
      if (previous) discard(previous)
      const job = { key: id, arena, visited: true, started: true, complete: true, promise: Promise.resolve(true) }
      jobs.set(id, job)
      account(job)
      limit()
    },
    cancelRequest() {
      requested = null
      for (const job of jobs.values()) account(job)
    },
    clear() {
      requested = null
      for (const job of jobs.values()) discard(job)
    },
  }
}
