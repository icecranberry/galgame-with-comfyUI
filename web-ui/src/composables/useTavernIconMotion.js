import { onBeforeUnmount, onMounted, ref } from 'vue'

// 只测量固定的入口。每帧取最后一个位置，图标用 CSS 过渡到最新姿态。
export function useTavernIconMotion() {
  const lifeGroup = ref(null)
  const configGroup = ref(null)
  const controller = new AbortController()
  let point = null
  let icon = null
  let pressed = null
  let frame = 0

  function clearIcon() {
    if (!icon) return
    for (const key of ['--entry-x', '--entry-y', '--entry-open']) icon.style.removeProperty(key)
    icon = null
  }

  function reset() {
    cancelAnimationFrame(frame)
    frame = 0
    point = null
    clearIcon()
    release()
  }

  // 触屏上的 role="button" 不一定触发 :active。保留原生滚动，滑动时由 pointercancel 收回。
  function press(event) {
    if (!event.isPrimary || event.pointerType !== 'touch') return
    reset()
    pressed = event.target.closest('.relation-entry')
    pressed?.setAttribute('data-pressed', '')
  }

  function release() {
    pressed?.removeAttribute('data-pressed')
    pressed = null
  }

  function update() {
    frame = 0
    const { clientX, clientY } = point
    const entry = document.elementFromPoint(clientX, clientY)?.closest('.relation-entry')
    const next = entry && lifeGroup.value.contains(entry) ? entry.querySelector('.relation-entry-icon') : null
    if (icon !== next) clearIcon()
    if (!next) return

    const rect = entry.getBoundingClientRect()
    const axis = value => Math.max(-1, Math.min(1, value * 2 - 1)).toFixed(3)
    icon = next
    icon.style.setProperty('--entry-x', axis((clientX - rect.left) / rect.width))
    icon.style.setProperty('--entry-y', axis((clientY - rect.top) / rect.height))
    icon.style.setProperty('--entry-open', '1')
  }

  function schedule() {
    if (point && !frame) frame = requestAnimationFrame(update)
  }

  onMounted(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const listen = (target, type, handler, capture = false) =>
      target.addEventListener(type, handler, { capture, passive: true, signal: controller.signal })
    function track(event) {
      if (!media.matches || !event.isPrimary || event.pointerType === 'touch') return
      point = { clientX: event.clientX, clientY: event.clientY }
      schedule()
    }
    for (const group of [lifeGroup.value, configGroup.value]) {
      listen(group, 'pointerdown', press)
      listen(group, 'pointerup', release)
      listen(group, 'pointercancel', reset)
      listen(group, 'lostpointercapture', release)
      listen(group, 'pointerleave', reset)
    }
    listen(lifeGroup.value, 'pointerover', track)
    listen(lifeGroup.value, 'pointermove', track)
    listen(window, 'scroll', schedule, true)
    listen(window, 'resize', schedule)
    listen(window, 'blur', reset)
    listen(document, 'visibilitychange', reset)
    listen(media, 'change', reset)
  })

  onBeforeUnmount(() => {
    controller.abort()
    reset()
  })
  return { lifeGroup, configGroup }
}
