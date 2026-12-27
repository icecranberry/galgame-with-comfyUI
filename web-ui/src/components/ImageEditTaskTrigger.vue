<template>
  <Teleport to="body" :disabled="!floating">
    <Transition name="task-entry">
      <div v-if="tasks.length" :class="{ 'task-area': floating }">
        <div
          class="task-trigger" :class="{ 'is-dragging': dragging }" :style="floating ? position : undefined"
          role="button" tabindex="0" aria-haspopup="dialog" :aria-expanded="open"
          :aria-label="description" :title="description"
          @pointerdown="startDrag" @pointermove="moveDrag" @pointerup="finishDrag"
          @pointercancel="finishDrag" @lostpointercapture="finishDrag"
          @click="activate" @keydown.enter.prevent="activate" @keydown.space.prevent="activate"
        >
          <span ref="ring" class="task-ring" :class="'is-' + state" aria-hidden="true">
            <svg viewBox="0 0 40 40" :class="{ spinning: running && percent == null }">
              <circle class="track" cx="20" cy="20" r="18" />
              <circle class="fill" cx="20" cy="20" r="18" pathLength="100"
                :stroke-dasharray="running && percent == null ? '28 72' : '100 100'"
                :stroke-dashoffset="percent == null ? 0 : 100 - percent" />
            </svg>
            <template v-if="tasks.length > 1">
              {{ tasks.length > 99 ? '99+' : tasks.length }}
              <span v-if="mark" class="task-mark">{{ mark }}</span>
            </template>
            <span v-else-if="mark" class="task-symbol">{{ mark }}</span>
            <span v-else-if="percent != null" class="task-percent">{{ percent }}%</span>
            <svg v-else class="task-layers" viewBox="0 0 24 24">
              <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />
            </svg>
          </span>
          <span v-if="!floating" class="task-label">任务</span>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  tasks: { type: Array, required: true },
  percent: { type: Number, default: null },
  floating: Boolean,
  open: Boolean,
})
const emit = defineEmits(['toggle', 'drag-start'])
// 导航入口还包含下方的文字，动效只对准圆环。悬浮球的圆心与圆环重合。
const ring = ref(null)
defineExpose({ getIconRect: () => ring.value?.getBoundingClientRect() })

const running = computed(() => props.tasks.some(t => t.status === 'running' && t.progress?.phase !== 'paused'))
function taskState(task) {
  if (task.progress?.phase === 'paused') return 'paused'
  if (task.status === 'ready' && !task.result?.cancelled && ['avatar', 'chat_background', 'recruit'].includes(task.action)) return 'pending_confirm'
  if (task.status === 'ready' && (task.result?.finishErrors || task.result?.failed)) return 'failed'
  return task.status
}
const state = computed(() => {
  if (props.tasks.some(t => taskState(t) === 'failed')) return 'failed'
  if (props.tasks.some(t => ['pending_confirm', 'paused'].includes(taskState(t)))) return 'pending'
  if (props.tasks.some(t => t.status === 'ready')) return 'ready'
  return 'running'
})
const mark = computed(() => ({ failed: '!', pending: '…', ready: '✓' })[state.value])
const description = computed(() => {
  const labels = { running: '进行中', paused: '已暂停', pending_confirm: '待确认', failed: '失败', ready: '已完成' }
  const summary = Object.entries(labels).map(([key, label]) => {
    const count = props.tasks.filter(t => taskState(t) === key).length
    return count ? count + ' 项' + label : ''
  }).filter(Boolean).join('，')
  return '后台任务，' + summary + (props.percent == null ? '' : ' ' + props.percent + '%')
})

// 位置按安全区内可移动距离的比例保存，横竖屏切换后仍吸附在同一侧。
const storageKey = 'linshe.taskBall.position'
const clamp = value => Math.min(1, Math.max(0, value))
function savedPosition() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (Number.isFinite(saved?.y)) return { x: saved.x === 0 ? 0 : 1, y: clamp(saved.y) }
  } catch { /* 存储不可用时仍可拖动 */ }
  return { x: 1, y: 0.78 }
}
const point = ref(savedPosition())
const position = computed(() => ({ '--x': point.value.x, '--y': point.value.y }))
const dragging = ref(false)
let drag = null
let dragged = false

function startDrag(event) {
  if (!props.floating || !event.isPrimary || event.button !== 0) return
  const el = event.currentTarget
  const area = el.parentElement.getBoundingClientRect()
  const ball = el.getBoundingClientRect()
  dragged = false
  drag = {
    id: event.pointerId, x: event.clientX, y: event.clientY,
    left: ball.left - area.left, top: ball.top - area.top,
    width: Math.max(1, area.width - ball.width), height: Math.max(1, area.height - ball.height),
  }
  el.setPointerCapture(event.pointerId)
}
function moveDrag(event) {
  if (event.pointerId !== drag?.id) return
  const dx = event.clientX - drag.x, dy = event.clientY - drag.y
  if (!dragging.value) {
    if (Math.hypot(dx, dy) < 6) return
    if (props.open) emit('drag-start')
    dragged = dragging.value = true
  }
  point.value = { x: clamp((drag.left + dx) / drag.width), y: clamp((drag.top + dy) / drag.height) }
}
function finishDrag(event) {
  if (!drag || (event && event.pointerId !== drag.id)) return
  drag = null
  if (!dragging.value) return
  dragging.value = false
  point.value.x = point.value.x < 0.5 ? 0 : 1
  try { localStorage.setItem(storageKey, JSON.stringify(point.value)) } catch { /* 只保留本次位置 */ }
}
watch(() => props.floating && props.tasks.length > 0, () => finishDrag())
function activate(event) {
  if (event.repeat || (props.floating && dragged && event.detail)) return
  emit('toggle', event.currentTarget)
}
</script>

<style scoped>
.task-trigger {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 65px;
  gap: 4px;
  padding: 7px 0;
  border-radius: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color .3s ease, color .3s ease;
}
.task-trigger:hover, .task-trigger[aria-expanded="true"] {
  background: rgba(var(--accent-rgb), .08);
  color: var(--text-bright);
}
.task-trigger:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
.task-label { font-size: 10px; line-height: 1; font-weight: 500; }
.task-ring {
  --ring: var(--accent);
  position: relative;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  font-size: var(--fs-sm);
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--text-primary);
}
.is-failed { --ring: var(--danger); }
.is-ready { --ring: var(--accent-3); }
.is-pending { --ring: var(--warning); }
.task-ring svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke-width: 3; stroke-linecap: round; transform: rotate(-90deg); }
.task-ring .task-layers { inset: 24%; width: 52%; height: 52%; transform: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; }
.track { stroke: var(--border); }
.fill { stroke: var(--ring); transition: stroke-dashoffset .3s ease, stroke .3s ease; }
.spinning { animation: task-spin 1.6s linear infinite; }
.task-symbol { color: color-mix(in srgb, var(--ring) 65%, var(--text-primary)); font-size: 16px; }
.task-percent { font-size: 10px; letter-spacing: -.4px; }
.task-mark {
  position: absolute;
  right: -5px;
  top: -4px;
  display: grid;
  place-items: center;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--ring);
  color: white;
  font-size: var(--fs-xs);
}
.task-area {
  position: fixed;
  inset: calc(8px + env(safe-area-inset-top, 0px)) env(safe-area-inset-right, 0px)
         calc(8px + env(safe-area-inset-bottom, 0px)) env(safe-area-inset-left, 0px);
  pointer-events: none;
  z-index: 12000;
}
.task-area .task-trigger {
  --size: 44px;
  position: absolute;
  left: calc((100% - var(--size)) * var(--x));
  top: calc((100% - var(--size)) * var(--y));
  width: var(--size);
  height: var(--size);
  padding: 0;
  border-radius: 50%;
  background: var(--bg-secondary);
  box-shadow: var(--shadow-sm);
  opacity: .85;
  pointer-events: auto;
  touch-action: none;
  -webkit-touch-callout: none;
  cursor: grab;
  transition: left .3s var(--ease-standard), opacity .3s ease;
}
.task-area .task-ring { width: 38px; height: 38px; font-size: var(--fs-base); }
.task-area .task-mark { right: -2px; top: -2px; }
.task-area .task-percent { font-size: var(--fs-xs); }
.task-area .task-trigger.is-dragging { transition: none; opacity: 1; cursor: grabbing; }
.task-entry-enter-active, .task-entry-leave-active { transition: opacity .3s ease; }
.task-entry-enter-from, .task-entry-leave-to { opacity: 0; }
.task-entry-leave-active .task-trigger { pointer-events: none; }
@keyframes task-spin { to { transform: rotate(270deg); } }
@media (prefers-reduced-motion: reduce) {
  .spinning { animation: none; }
  .task-area .task-trigger, .fill { transition: none; }
}
</style>
