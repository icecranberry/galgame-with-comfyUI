import { computed, ref, watch } from 'vue'
import { fetchLoraCatalog } from '../api/index.js'

export function normalizeLoraKey(value) {
  return String(value || '').trim().replaceAll('\\', '/')
}

export function loraFileTitle(path) {
  return normalizeLoraKey(path).split('/').pop().replace(/\.safetensors$/i, '')
}

export function loraSourceLabel(source) {
  if (source === 'manual') return '手动'
  if (source === 'civitai' || source === 'weilin+civitai') return 'CivitAI'
  return ''
}

export function useLoraCatalog(visible) {
  const loraCatalog = ref([])
  const byPath = computed(() => new Map(loraCatalog.value.map(item => [normalizeLoraKey(item.path), item])))
  const loraMeta = path => byPath.value.get(normalizeLoraKey(path))

  watch(visible, async (open, _, onCleanup) => {
    if (!open) return
    const controller = new AbortController()
    onCleanup(() => controller.abort())
    try {
      const data = await fetchLoraCatalog({ signal: controller.signal })
      if (!controller.signal.aborted) loraCatalog.value = data.loras
    } catch {
      // 目录暂不可用时仍可按原路径编辑和保存。
      if (!controller.signal.aborted) loraCatalog.value = []
    }
  }, { immediate: true })

  return { loraCatalog, loraMeta }
}
