import { computed, onBeforeUnmount, onMounted, ref, shallowReactive, watch } from 'vue'

const MAX_SCALE = 6

// 用图内的相对位置记录视野。细化前后分辨率可以不同，重新生成也可能改变画幅。
export function useImageCompareViewport(stage, imageSize, enabled) {
  const scale = ref(1)
  const width = ref(0), height = ref(0)
  const offsetX = ref(0), offsetY = ref(0)
  const pointers = new Map()
  const holds = shallowReactive(new Set())
  const peeking = computed(() => holds.size > 0)
  const dragging = ref(false)
  let observer, assistTimer

  const fitted = computed(() => {
    const image = imageSize.value
    if (!image || !width.value || !height.value) return { w: 0, h: 0 }
    const fit = Math.min(width.value / image.w, height.value / image.h) * scale.value
    return { w: image.w * fit, h: image.h * fit }
  })
  function limit(offset, span, viewport) {
    const max = Math.max(0, (span - viewport) / 2)
    return Math.max(-max, Math.min(max, offset))
  }
  // 对每个版本单独限制边缘，临时查看原图不会改写新图的取景位置。
  const position = computed(() => ({
    x: limit(offsetX.value * fitted.value.w, fitted.value.w, width.value),
    y: limit(offsetY.value * fitted.value.h, fitted.value.h, height.value),
  }))
  const transform = computed(() =>
    `translate3d(${position.value.x}px, ${position.value.y}px, 0) scale(${scale.value})`)

  function moveTo(x, y) {
    const { w, h } = fitted.value
    offsetX.value = w ? limit(x, w, width.value) / w : 0
    offsetY.value = h ? limit(y, h, height.value) / h : 0
  }
  function zoomTo(target, start, end = start) {
    if (!enabled.value) return
    const next = Math.max(1, Math.min(MAX_SCALE, target))
    const factor = next / scale.value
    let { x, y } = position.value
    if (start) {
      // 滚轮锚定鼠标，双指锚定起始中点并跟随新中点平移。
      const rect = stage.value.getBoundingClientRect()
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2
      x = end.x - cx + (x + cx - start.x) * factor
      y = end.y - cy + (y + cy - start.y) * factor
    } else {
      x *= factor
      y *= factor
    }
    scale.value = next
    moveTo(x, y)
  }
  function wheel(event) {
    if (pointers.size) return
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height.value : 1
    zoomTo(scale.value * Math.exp(-event.deltaY * unit * .0018), event)
  }

  function midpoint() {
    const [a, b = a] = pointers.values()
    return {
      x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
      distance: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)),
    }
  }
  function press(event) {
    if (!enabled.value || event.button !== 0) return
    event.preventDefault()
    const id = event.pointerId
    event.currentTarget.setPointerCapture(id)
    if (event.currentTarget !== stage.value) {
      holds.add(id)
      return
    }
    pointers.set(id, { x: event.clientX, y: event.clientY })
    dragging.value = true
    // 放大后按图直接拖动，避免在开始平移时闪过一帧原图。
    if (pointers.size === 1 && scale.value === 1) holds.add(id)
    else for (const pointer of pointers.keys()) holds.delete(pointer)
  }
  function move(event) {
    if (!pointers.has(event.pointerId)) return
    const start = midpoint()
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (pointers.size === 1 && scale.value === 1) return
    const end = midpoint()
    zoomTo(scale.value * end.distance / start.distance, start, end)
  }
  function release(event) {
    holds.delete(event.pointerId)
    pointers.delete(event.pointerId)
    dragging.value = pointers.size > 0
  }
  function resetInput() {
    clearTimeout(assistTimer)
    holds.clear()
    pointers.clear()
    dragging.value = false
  }
  function assistClick(event) {
    // 仅派发 click 的读屏操作没有松手事件，短暂展示后自动恢复。
    if (!enabled.value || event.detail || event.pointerType || peeking.value) return
    holds.add('assist')
    assistTimer = setTimeout(() => holds.delete('assist'), 1400)
  }
  function keydown(event, onHold, onAction) {
    if (!enabled.value || event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return
    const code = event.code
    if (code === 'KeyV' || (code === 'Space' && !onAction) || (onHold && ['Enter', 'NumpadEnter'].includes(code))) {
      event.preventDefault()
      if (!event.repeat) holds.add(code)
    } else if (['Equal', 'NumpadAdd', 'Minus', 'NumpadSubtract', 'Digit0', 'Numpad0'].includes(code)) {
      event.preventDefault()
      zoomTo(code.endsWith('0') ? 1 : scale.value * (['Equal', 'NumpadAdd'].includes(code) ? 1.5 : 1 / 1.5))
    } else if (code.startsWith('Arrow')) {
      event.preventDefault()
      const { x, y } = position.value
      moveTo(x + (code === 'ArrowLeft' ? 38 : code === 'ArrowRight' ? -38 : 0),
        y + (code === 'ArrowUp' ? 38 : code === 'ArrowDown' ? -38 : 0))
    }
  }
  function keyup(event) {
    if (holds.delete(event.code)) {
      event.preventDefault()
      event.stopPropagation()
    }
  }
  watch(enabled, active => { if (!active) resetInput() })
  onMounted(() => {
    observer = new ResizeObserver(([entry]) => {
      width.value = entry.contentRect.width
      height.value = entry.contentRect.height
    })
    observer.observe(stage.value)
    window.addEventListener('keyup', keyup, true)
    window.addEventListener('blur', resetInput)
    document.addEventListener('visibilitychange', resetInput)
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    window.removeEventListener('keyup', keyup, true)
    window.removeEventListener('blur', resetInput)
    document.removeEventListener('visibilitychange', resetInput)
    resetInput()
  })
  return {
    scale, maxScale: MAX_SCALE, transform, peeking, dragging,
    zoomTo, wheel, press, move, release, keydown, resetInput, assistClick,
  }
}
