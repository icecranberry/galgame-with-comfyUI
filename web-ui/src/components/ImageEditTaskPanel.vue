<template>
  <Teleport to="body">
    <Transition name="task-pop">
      <div v-if="anchor" ref="bounds" class="task-bounds">
        <section
          ref="panel" class="task-panel" role="dialog" aria-label="后台任务" tabindex="-1"
          :inert="suspended" :class="{ 'to-left': toLeft }"
        >
          <header class="task-head">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />
            </svg>
            <h3>后台任务</h3>
            <span v-if="count > 1" class="task-count">{{ count }}</span>
            <linshe-button variant="icon" size="sm" tone="muted" aria-label="收起后台任务" @click="closeAndFocus">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="m4 4 8 8m0-8-8 8" />
              </svg>
            </linshe-button>
          </header>
          <div class="task-scroll"><slot /></div>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'

const props = defineProps({ anchor: HTMLElement, count: Number, suspended: Boolean })
const emit = defineEmits(['close'])
const bounds = ref(null)
const panel = ref(null)
const toLeft = ref(false)

function place() {
  if (!props.anchor || !panel.value) return
  const area = bounds.value.getBoundingClientRect()
  const rect = props.anchor.getBoundingClientRect()
  if (rect.bottom <= area.top || rect.top >= area.bottom) {
    emit('close')
    return
  }
  const leftSpace = rect.left - area.left
  const rightSpace = area.right - rect.right
  toLeft.value = leftSpace > rightSpace
  const style = panel.value.style
  const gap = 14
  const width = Math.min(336, Math.max(leftSpace, rightSpace) - gap)
  style.width = width + 'px'
  style.left = (toLeft.value ? leftSpace - width - gap : rect.right - area.left + gap) + 'px'
  const height = panel.value.offsetHeight
  const center = rect.top + rect.height / 2 - area.top
  const y = Math.max(0, Math.min(center - height / 2, area.height - height))
  style.top = y + 'px'
  style.setProperty('--tip', Math.max(20, Math.min(height - 20, center - y)) + 'px')
}

function closeAndFocus() {
  if (props.suspended) return
  props.anchor?.focus({ preventScroll: true })
  emit('close')
}
function outside(event) {
  if (props.suspended || panel.value?.contains(event.target) || props.anchor?.contains(event.target)) return
  emit('close')
}
function onKey(event) {
  if (event.key !== 'Escape' || event.isComposing || props.suspended) return
  event.preventDefault()
  event.stopPropagation()
  closeAndFocus()
}

watch(() => props.anchor, (anchor, _, onCleanup) => {
  if (!anchor) return
  place()
  panel.value.focus({ preventScroll: true })
  const observer = new ResizeObserver(place)
  observer.observe(panel.value)
  observer.observe(bounds.value)
  const nav = anchor.closest('.nav-top')
  nav?.addEventListener('scroll', place)
  anchor.addEventListener('transitionend', place)
  document.addEventListener('pointerdown', outside, true)
  document.addEventListener('focusin', outside, true)
  document.addEventListener('keydown', onKey, true)
  onCleanup(() => {
    observer.disconnect()
    nav?.removeEventListener('scroll', place)
    anchor.removeEventListener('transitionend', place)
    document.removeEventListener('pointerdown', outside, true)
    document.removeEventListener('focusin', outside, true)
    document.removeEventListener('keydown', onKey, true)
  })
}, { flush: 'post' })
</script>

<style scoped>
/* 只用来测量安全区。事件可以直接落到浮层外的页面上。 */
.task-bounds {
  position: fixed;
  inset: calc(10px + env(safe-area-inset-top, 0px)) calc(10px + env(safe-area-inset-right, 0px))
         calc(10px + env(safe-area-inset-bottom, 0px)) calc(10px + env(safe-area-inset-left, 0px));
  pointer-events: none;
  z-index: 12500;
}
.task-panel {
  --paper: color-mix(in srgb, var(--bg-secondary) 72%, var(--bg-sunken));
  --line: color-mix(in srgb, var(--accent) 18%, var(--border));
  --origin: left;
  position: absolute;
  display: flex;
  flex-direction: column;
  max-height: min(480px, 100%);
  color: var(--text-primary);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--ct-radius);
  box-shadow: var(--shadow-lg), var(--shadow-sm);
  outline: none;
  pointer-events: auto;
  transform-origin: var(--origin) var(--tip);
}
.task-panel::before {
  content: '';
  position: absolute;
  left: -6px;
  top: var(--tip);
  width: 10px;
  height: 10px;
  background: var(--paper);
  border-left: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  transform: translateY(-50%) rotate(45deg);
}
.task-panel.to-left { --origin: right; }
.task-panel.to-left::before { left: auto; right: -6px; transform: translateY(-50%) rotate(225deg); }
.task-head {
  display: flex;
  align-items: center;
  flex: none;
  gap: 8px;
  margin: 0 16px;
  padding: 11px 0;
  border-bottom: 1px dashed var(--border);
}
.task-head > svg { color: var(--accent); }
.task-head h3 { margin: 0; font-size: var(--fs-md); line-height: 1.4; font-weight: 700; }
.task-count { font-size: var(--fs-sm); color: var(--text-secondary); font-variant-numeric: tabular-nums; }
.task-head > :last-child { margin-left: auto; }
.task-head > :last-child::after { content: ''; position: absolute; inset: -10px; }
.task-scroll { overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 0 16px; }
.task-pop-enter-active, .task-pop-leave-active { transition: opacity var(--dur-interaction) ease; }
.task-pop-enter-active .task-panel, .task-pop-leave-active .task-panel { transition: transform var(--dur-interaction) var(--ease-standard); }
.task-pop-enter-from, .task-pop-leave-to { opacity: 0; }
.task-pop-enter-from .task-panel, .task-pop-leave-to .task-panel { transform: scale(.96); }
.task-pop-leave-active .task-panel { pointer-events: none; }
@media (prefers-reduced-motion: reduce) {
  .task-pop-enter-from .task-panel, .task-pop-leave-to .task-panel { transform: none; }
}
</style>
