import { createPrints } from './print.js'

// The same compositor is used by the server and by pack previews. Only the
// interactive stage needs to separate required sheets from speculative ones.
export function createStagePrints(options) {
  const shared = createPrints(options)

  function newScene() {
    const owner = { pending: new Set(), failed: false }
    owner.left = new Promise(resolve => { owner.release = resolve })
    return owner
  }
  let scene = newScene()
  function beginScene() {
    scene.release()
    scene = newScene()
  }

  function track(promise) {
    if (!promise) return
    const owner = scene
    const work = promise.then(results => {
      // A reused model can own several sheets, including earlier pending ones.
      if (results.flat(Infinity).includes(false)) owner.failed = true
    }, () => { owner.failed = true })
    owner.pending.add(work)
    work.then(() => owner.pending.delete(work))
  }

  function makeSheet(kind, data, width, onChange, stored, config) {
    // Opt out of the bank-wide wait list. Every sheet still uses the same
    // image/analysis caches. Its consumer decides whether to wait or retry.
    const sheet = shared.makeSheet(kind, data, width, onChange, stored, { ...config, speculative: true })
    if (sheet.ready) {
      // Missing layers can resolve with undefined. Normalize them before the
      // model nests sheet results with optional (also undefined) slots.
      const ready = sheet.ready().then(results => results.map(Boolean))
      sheet.ready = () => ready
    }
    return sheet
  }

  return {
    ...shared,
    beginScene, track, makeSheet,
    sheet(...args) {
      const sheet = makeSheet(...args)
      track(sheet.ready?.())
      return sheet
    },
    detached() {
      // Inherit the live texture sizes, anisotropy and shared card backs.
      const other = Object.create(this)
      other.sheet = makeSheet
      return other
    },
    get loading() { return scene.pending.size > 0 },
    async ready() {
      while (scene.pending.size) await Promise.race([scene.left, Promise.all(scene.pending)])
      if (scene.failed) throw new Error('卡面素材未能完整加载，请检查连接后重试。')
    },
    dispose() {
      beginScene()
      shared.dispose()
    },
  }
}
