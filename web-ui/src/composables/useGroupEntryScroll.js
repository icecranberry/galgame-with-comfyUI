import { nextTick, ref } from 'vue'

// 进入时只执行一次；每帧重新测量分界线，兼容字体和历史图片改变高度。
export function useGroupEntryScroll({ container, reveal, onStart, onFinish }) {
  const active = ref(false)
  let frame = null
  let revision = 0

  function cancel() {
    revision++
    if (frame !== null) cancelAnimationFrame(frame)
    frame = null
    active.value = false
  }

  async function start(dividerId) {
    cancel()
    if (!dividerId) return false
    const current = revision
    active.value = true
    onStart()
    if (!reveal()) { cancel(); return false }
    await nextTick()
    if (current !== revision) return false
    const el = container()
    const divider = el?.querySelector('.last-seen-divider')
    if (!el || !divider) { cancel(); return false }
    const startedAt = performance.now()
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    function step(now) {
      if (current !== revision) return
      const progress = reduceMotion ? 1 : Math.max(0, Math.min(1, (now - startedAt) / 300))
      const dividerRect = divider.getBoundingClientRect()
      // 从分界线上方短距离滑入，不经过未读区。只剩几条时也留出最后一段供用户滑到底。
      const target = Math.max(0, Math.min(el.scrollHeight - el.clientHeight - 40,
        el.scrollTop + dividerRect.top + dividerRect.height / 2
          - el.getBoundingClientRect().top - el.clientTop - el.clientHeight / 2))
      el.scrollTop = Math.max(0, target - 48 * (1 - progress) ** 3)
      if (progress < 1) frame = requestAnimationFrame(step)
      else {
        frame = null
        active.value = false
        onFinish()
      }
    }
    step(startedAt)
    return true
  }

  return { active, start, cancel }
}
