import { reactive, readonly } from 'vue'
import * as api from '../api/index.js'
import { onEvent } from './unifiedStream.js'

const state = reactive({ available: true, connected: null, message: null, provider: null })
let started = false

function apply(status) {
  if (!status) return
  state.available = status.available !== false
  state.message = status.message || null
  state.provider = status.provider || null
  state.connected = status.providers?.[state.provider]?.connected ?? null
}

function refresh() {
  api.imageServiceStatus().then(apply).catch(() => {})
}

/** Live reachability of the configured image provider, pushed by the server. */
export function useImageServiceStatus() {
  if (!started) {
    started = true
    onEvent('image_service_status', apply)
    onEvent('connected', refresh)
    refresh()
  }
  return readonly(state)
}
