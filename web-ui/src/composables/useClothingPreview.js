import { ref, computed, watch, onBeforeUnmount } from 'vue'

// Only the current draft may receive a result. An older server job can finish safely
// while the latest requested draft waits for that character's image slot.
export function useClothingPreview(props, api, { pollMs = 1800 } = {}) {
  const preview = ref(null)
  const pending = ref(null)
  const job = ref(null)
  const error = ref('')
  let epoch = 0, timer, checking = false
  const appearance = computed(() => props.appearance.trim())
  const image = computed(() => preview.value?.appearance === appearance.value ? preview.value.image_url : '')
  const waiting = computed(() => !!pending.value && !!job.value && job.value.id !== pending.value.id)
  const progress = computed(() => waiting.value ? null : job.value?.progress)

  function invalidate() {
    epoch++
    clearTimeout(timer)
    pending.value = null
    job.value = null
    error.value = ''
  }
  watch(() => [props.active, props.characterId, props.scene, props.basePrompt, props.nickname], () => {
    invalidate()
    preview.value = null
  }, { flush: 'sync' })
  watch(appearance, invalidate, { flush: 'sync' })
  onBeforeUnmount(invalidate)

  async function poll() {
    if (checking || !props.active || !pending.value) return
    checking = true
    const request = pending.value
    const version = epoch
    const current = () => props.active && version === epoch && pending.value?.id === request.id
    try {
      const { candidates } = await api.getWardrobeCandidates(request.characterId)
      if (!current()) return
      let candidate = candidates.find(item => item.id === request.id)
      if (!candidate) {
        const running = candidates.find(item => item.status === 'running')
        if (running) { job.value = running; return }
        try {
          const { characterId, ...body } = request
          candidate = (await api.createWardrobeCandidate(characterId, body)).candidate
        } catch (err) {
          // Another tab may have claimed the slot after our GET. Provider errors
          // also use 409, so only wait when an actual running job exists.
          if (err.status === 409) {
            const latest = await api.getWardrobeCandidates(request.characterId)
            if (!current()) return
            const running = latest.candidates.find(item => item.status === 'running')
            if (running) { job.value = running; return }
          }
          throw err
        }
      }
      if (!current()) return
      job.value = candidate
      if (candidate.status === 'done') {
        preview.value = candidate
        pending.value = null
      } else if (candidate.status === 'failed') {
        error.value = candidate.error || '上身预览失败，请重试'
        pending.value = null
      }
    } catch (err) {
      if (current()) { error.value = err.message || '暂时无法获取预览，请重试'; pending.value = null }
    } finally {
      checking = false
      if (props.active && pending.value) timer = setTimeout(poll, pollMs)
    }
  }
  function generate() {
    if (!props.active || !appearance.value || pending.value?.appearance === appearance.value) return
    invalidate()
    pending.value = { id: crypto.randomUUID(), characterId: props.characterId,
      ...(props.characterId === 'user' && { nickname: props.nickname }),
      scene: props.scene, basePrompt: props.basePrompt, appearance: appearance.value }
    void poll()
  }
  return { image, pending, waiting, progress, error, generate }
}
