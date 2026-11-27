import { defineMainThreadModule } from 'troika-worker-utils/src/mainThreadFallback.js'

// The game iframe has worker-src 'none'. Use Troika's own documented fallback for both shaping and SDFs.
export function defineWorkerModule(options) {
  const module = defineMainThreadModule(options)
  module.onMainThread = module
  return module
}
export function terminateWorker() {} // This adapter never creates a worker.
