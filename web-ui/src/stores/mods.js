import { ref } from 'vue'
import { active, refreshLocal } from '../api/mods.js'
import { onEvent } from './unifiedStream.js'
import { syncCode } from './modCode.js'
import { setModPalette } from '../theme.js'

// Wait for the host to confirm that this browser can manage local packages.
export const canManageMods = ref(null)
export const changeCounter = ref(0)

let latest = 0, router, firstLoad = true
export async function refreshMods() {
  const seq = ++latest
  try {
    let result = await active()
    if (seq !== latest) return
    // A browser reload from an extension page must also pick up local edits.
    // Stream notifications only sync the runtime, never re-trigger a reload.
    if (firstLoad && result.canManage) {
      firstLoad = false
      if (result.hasLocal) {
        const state = await refreshLocal().catch(() => null)
        if (state?.changed) result = await active()
        if (seq !== latest) return
      }
    }
    canManageMods.value = result.canManage
    setModPalette(result.theme)
    changeCounter.value++
    await syncCode(result.canManage ? result.code : null, router)
  } catch { /* Keep the last good palette during server restarts. */ }
}

export function observeMods(currentRouter) {
  router = currentRouter
  const stopChanges = onEvent('mods_changed', refreshMods)
  const stopReconnect = onEvent('connected', refreshMods)
  refreshMods()
  return () => { latest++; stopChanges(); stopReconnect(); syncCode(null, router) }
}
