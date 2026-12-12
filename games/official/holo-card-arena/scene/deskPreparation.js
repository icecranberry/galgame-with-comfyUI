import * as T from 'three'
import { createDeskCard } from './table.js'
import { clearGroup, tuneTextures } from './materials.js'

// Keep only the next spread. Its print resolution, geometry and shaders are
// identical to visible cards; preparation changes when the work runs.
export function createDeskPreparation(renderer, scene, camera, prints, renderTarget) {
  const warmPrints = prints.detached()
  let pending = null
  const yieldFrame = () => new Promise(resolve => setTimeout(resolve, 16))
  function release(job) {
    job.root.removeFromParent()
    clearGroup(job.root)
    job.cards = []
  }
  function clear() {
    const job = pending
    pending = null
    if (!job) return
    job.cancelled = true
    clearTimeout(job.timer)
    job.resolve(false)
    // compileAsync still polls these materials. Release after that poll ends.
    if (!job.compiling) release(job)
  }
  async function build(job, cards) {
    try {
      for (const data of cards) {
        await yieldFrame()
        if (job.cancelled) return
        const card = createDeskCard(warmPrints, data)
        job.root.add(card)
        job.cards.push(card)
        const loaded = await card.userData.printReady
        if (loaded?.flat(Infinity).includes(false)) throw new Error('预备卡面素材未就绪')
        if (job.cancelled) return
        tuneTextures(card, prints.anisotropy)
        await yieldFrame()
        if (job.cancelled) return
        // Match the composer's linear render target as well as scene lights.
        // Restore renderer state immediately; the async polling needs no target.
        const previous = renderer.getRenderTarget()
        let compiled
        job.compiling = true
        try {
          renderer.setRenderTarget(renderTarget())
          compiled = renderer.compileAsync(card, camera, scene)
        } finally {
          renderer.setRenderTarget(previous)
        }
        try { await compiled } finally { job.compiling = false }
        if (job.cancelled) return
        const textures = new Set()
        card.traverse(node => {
          for (const material of [].concat(node.material || [])) {
            for (const value of [...Object.values(material),
              ...Object.values(material.uniforms || {}).map(uniform => uniform.value)]) {
              if (value?.isTexture && !value.isRenderTargetTexture) textures.add(value)
            }
          }
        })
        for (const texture of textures) {
          await yieldFrame()
          if (job.cancelled) return
          renderer.initTexture(texture)
        }
      }
      job.complete = true
      job.resolve(true)
    } catch (error) {
      if (job.requested && !job.cancelled) console.warn('[闪卡对决] 摊牌预备未完成', error)
      if (pending === job) pending = null
      job.cancelled = true
      job.resolve(false)
    } finally {
      if (job.cancelled) release(job)
    }
  }
  return {
    clear,
    ready: key => Boolean(pending?.key === key && pending.complete),
    prepare(cards, key, immediate) {
      if (pending?.key !== key) {
        clear()
        let resolve
        const ready = new Promise(done => { resolve = done })
        const job = pending = { key, root: new T.Group(), cards: [], ready, resolve,
          complete: false, cancelled: false, compiling: false, started: false, timer: 0 }
        job.start = () => {
          if (job.started || job.cancelled) return
          clearTimeout(job.timer)
          job.started = true
          void build(job, cards)
        }
        // Let the current spread finish arriving before doing background work.
        job.timer = setTimeout(job.start, 850)
      }
      if (immediate) {
        pending.requested = true
        pending.start()
      }
      return pending.ready
    },
    take(key) {
      if (!this.ready(key)) { clear(); return [] }
      const job = pending
      pending = null
      job.root.clear()
      return job.cards
    },
  }
}
