<template>
  <Teleport to="body">
    <Transition
      appear name="compare-window" :duration="transitionMs"
      @enter="locateTask" @before-leave="locateTask" @after-leave="afterLeave"
    >
      <div
        v-if="visible" class="compare-veil" :style="{ zIndex: layer }"
        @pointerdown.capture="beginBackdrop" @pointercancel="backdropStarted = false" @click.capture="onBackdrop"
      >
        <section
          ref="panel" class="comparison" :class="{ standing }" role="dialog" aria-modal="true"
          :aria-label="title" tabindex="-1" @keydown="onKey" @click.stop
          @pointerup="release" @pointercancel="release" @lostpointercapture="release"
        >
          <div class="compare-frame">
            <header class="compare-caption">
              <div class="compare-name">
                <strong :title="title">{{ title }}</strong>
                <span v-if="ready" class="compare-version" :class="{ original: peeking }" aria-live="polite">
                  <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
                    <path v-if="peeking" d="M2 8a8 8 0 1 1 1.6 7M2 3v5h5m3-2v4l3 2" />
                    <path v-else fill="currentColor" stroke="none" d="M8.3 3.3Q9.4 10 15.5 11.1Q9.3 12.2 8.3 19Q7.1 12.2 1 11.1Q7.2 10 8.3 3.3ZM15 0Q15.7 3.8 19.4 4.5Q15.7 5 15 9Q14.5 5 10.7 4.5Q14.4 3.8 15 0Z" />
                  </svg>
                  {{ peeking ? '原图' : '新图' }}
                </span>
              </div>
              <span v-if="count > 1" class="compare-count" :title="count + ' 张待确认'" :aria-label="count + ' 张待确认'">
                <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
                  <rect x="6" y="2" width="12" height="12" rx="3" /><path d="M2 6v9q0 3 3 3h9" />
                </svg>
                {{ count }}<span>张待确认</span>
              </span>
              <span v-if="standing" class="compare-warning">采用新图将删除原立绘</span>
            </header>

            <div class="compare-zoom" role="group" aria-label="缩放" @click="focusAfterZoom">
              <linshe-button
                variant="link" tone="muted" aria-label="缩小" :hover-motion="false"
                :disabled="!enabled || scale <= 1" @click="zoomTo(scale / 1.5)"
              >
                <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10h11" /></svg>
              </linshe-button>
              <linshe-button
                variant="link" tone="muted" :hover-motion="false" :disabled="!enabled"
                title="恢复全图（0）" :aria-label="zoomLabel + '，恢复全图'" @click="zoomTo(1)"
              >
                <span :class="{ enlarged: zoomLabel !== '100%' }">{{ zoomLabel }}</span>
              </linshe-button>
              <linshe-button
                variant="link" tone="muted" aria-label="放大" :hover-motion="false"
                :disabled="!enabled || scale >= maxScale" @click="zoomTo(scale * 1.5)"
              >
                <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10h11M10 4.5v11" /></svg>
              </linshe-button>
            </div>

            <div
              ref="stage" class="compare-stage" :class="{ enabled, zoomed: scale > 1 }"
              role="group" :tabindex="enabled ? 0 : -1" aria-label="按住画面查看原图，放大后拖动平移"
              @wheel.prevent="wheel" @pointerdown="press" @pointermove="move" @contextmenu.prevent
            >
              <div :key="attempt" class="compare-images" :class="{ ready }" :style="{ transform }">
                <img
                  :src="originalUrl" alt="原图" draggable="false" :class="{ shown: peeking }"
                  @load="loaded('original', $event)" @error="failed = true"
                />
                <img
                  :src="task.previewUrl" alt="新图" draggable="false" :class="{ shown: !peeking }"
                  @load="loaded('candidate', $event)" @error="failed = true"
                />
              </div>
              <div v-if="!ready" class="compare-loading" role="status">
                <template v-if="failed">
                  图片加载失败
                  <linshe-button v-if="originalUrl && task.previewUrl" variant="ghost" touch-target :disabled="busy" @click="retry">重新加载</linshe-button>
                </template>
                <template v-else><span class="cel-spin" aria-hidden="true"></span>正在加载…</template>
              </div>
            </div>

            <div class="compare-view">
              <div
                v-if="ready" class="compare-hold" role="button" :tabindex="enabled ? 0 : -1" :aria-disabled="!enabled"
                aria-keyshortcuts="Space V" :aria-pressed="peeking" :aria-label="peeking ? '松开看新图' : '按住查看原图'"
                @pointerdown="press" @click="assistClick" @contextmenu.prevent
              >
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3.25" />
                </svg>
                <span v-if="peeking">松开看新图</span>
                <span v-else>{{ scale > 1 ? '按住此处' : '按住画面' }}<span class="compare-key">或空格键</span>查看原图</span>
              </div>
            </div>
          </div>

          <footer class="compare-tray" aria-label="处理生成结果">
            <div class="compare-actions">
              <linshe-button
                variant="link" tone="muted" size="lg" class="compare-rerun" :hover-motion="false"
                :disabled="!canDecide" :loading="submitting === 'rerun'" @click="submit('rerun')"
              >
                <svg v-if="submitting !== 'rerun'" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.1 9.7C5.2 5.4 9.6 2.9 14 4s7.1 5.4 6 9.9-5.5 7-9.9 6c-2.1-.5-3.9-1.9-5-3.7M4 4.8V10h5.1" />
                  <path d="M12.3 7.5c.6 3 1.6 4 4.5 4.6-2.9.6-3.9 1.6-4.5 4.5-.6-2.9-1.6-3.9-4.5-4.5 2.9-.6 3.9-1.6 4.5-4.6Z" fill="currentColor" stroke="none" />
                </svg>
                <span>重新生成</span>
              </linshe-button>
              <div class="compare-choices">
                <linshe-button block size="lg" variant="ghost" :disabled="!canDecide" :loading="submitting === 'keep'" @click="submit('keep')">
                  <svg v-if="submitting !== 'keep'" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 3.7h10a2.1 2.1 0 0 1 2.1 2.1v13.9a.6.6 0 0 1-.94.5L12 16.5l-6.16 3.7a.6.6 0 0 1-.94-.5V5.8A2.1 2.1 0 0 1 7 3.7ZM9.5 8.5h5" />
                  </svg>
                  <span>保留原图</span>
                </linshe-button>
                <linshe-button block size="lg" variant="primary" :disabled="!enabled" :loading="submitting === 'apply'" @click="submit('apply')">
                  <svg v-if="submitting !== 'apply'" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path stroke-width="2.5" d="m4.5 12 5.2 5.1 9.8-10.2" /></svg>
                  <span>采用新图</span>
                </linshe-button>
              </div>
            </div>
          </footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useImageCompareViewport } from '../composables/useImageCompareViewport.js'
import { bustUrlIfOverwritten } from '../utils/imageUrlRefresh.js'
import { nextModalLayer, registerModal } from './ui/modalStack.js'
import LinsheButton from './ui/LinsheButton.vue'

const props = defineProps({
  task: { type: Object, required: true },
  title: { type: String, required: true },
  getAnchorRect: { type: Function, required: true },
  count: Number,
  visible: Boolean,
  busy: Boolean,
})
const emit = defineEmits(['action', 'defer', 'after-leave'])
const panel = ref(null), stage = ref(null)
const layer = ref(17000)
// 遮罩和窗口分开过渡，等内层窗口收回后才卸载。
const transitionMs = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300
const standing = props.task.action === 'standing'
const originalUrl = bustUrlIfOverwritten(props.task.url)
const sizes = ref({})
const attempt = ref(0)
const failed = ref(!originalUrl || !props.task.previewUrl)
const ready = computed(() => Boolean(!failed.value && sizes.value.original && sizes.value.candidate))
const lastAction = ref('')
const submitting = computed(() => props.busy ? lastAction.value : '')
const enabled = computed(() => props.visible && !props.busy && ready.value)
const imageSize = computed(() => peeking.value ? sizes.value.original : sizes.value.candidate)
const {
  scale, maxScale, transform, peeking, dragging,
  zoomTo, wheel, press, move, release, keydown, resetInput, assistClick,
} = useImageCompareViewport(stage, imageSize, enabled)
const zoomLabel = computed(() => Math.round(scale.value * 100) + '%')
const canDecide = computed(() => props.visible && !props.busy && (ready.value || failed.value))
let previousFocus, unregister, backdropStarted = false

async function locateTask(veil) {
  // 首次挂载时，手机端可能在同一轮更新里把入口从导航移到 body。
  await nextTick()
  // 窗口可能还在缩放。用不参与变换的遮罩中心作基准，退场时重新读取入口位置。
  const icon = props.getAnchorRect()
  const bounds = veil.getBoundingClientRect()
  if (!icon?.width || !icon.height || icon.right <= bounds.left || icon.left >= bounds.right ||
      icon.bottom <= bounds.top || icon.top >= bounds.bottom) {
    veil.style.removeProperty('--compare-anchor')
    return
  }
  const x = icon.left + icon.width / 2 - (bounds.left + bounds.width / 2)
  const y = icon.top + icon.height / 2 - (bounds.top + bounds.height / 2)
  veil.style.setProperty('--compare-anchor', `translate3d(${x}px, ${y}px, 0) scale(.09)`)
}

function loaded(version, event) {
  const { naturalWidth: w, naturalHeight: h } = event.target
  sizes.value[version] = { w, h }
}
function retry() {
  if (!props.visible || props.busy || !originalUrl || !props.task.previewUrl) return
  panel.value.focus({ preventScroll: true })
  sizes.value = {}
  failed.value = false
  attempt.value++
}
function submit(action) {
  if (!canDecide.value || peeking.value || dragging.value || (action === 'apply' && !ready.value)) return
  lastAction.value = action
  panel.value.focus({ preventScroll: true })
  emit('action', action, props.task)
}
function escape() {
  if (props.busy || !props.visible) return
  if (peeking.value || dragging.value) resetInput()
  else emit('defer')
}
function beginBackdrop(event) {
  // 触屏可能把窄边距上的点按吸附到相框甚至按钮，按实际落点判断遮罩。
  const target = event.pointerType === 'touch' ? document.elementFromPoint(event.clientX, event.clientY) : event.target
  backdropStarted = target === event.currentTarget
  if (backdropStarted) event.stopPropagation()
}
function onBackdrop(event) {
  if (!backdropStarted) return
  backdropStarted = false
  event.stopPropagation()
  escape()
}
function focusAfterZoom(event) {
  // 鼠标点击后让空格回到图片对比，键盘用户则可以继续按 Enter 逐档缩放。
  if (event.detail || scale.value === 1 || scale.value === maxScale) panel.value.focus({ preventScroll: true })
}
function onKey(event) {
  if (event.isComposing || event.key === 'Escape') return
  if (event.key === 'Tab') {
    resetInput()
    return
  }
  event.stopPropagation()
  if (!props.visible || (event.repeat && ['Enter', 'Space', 'NumpadEnter'].includes(event.code))) {
    event.preventDefault()
    return
  }
  keydown(event, !!event.target.closest('.compare-hold'), !!event.target.closest('.compare-tray'))
}
onMounted(() => {
  previousFocus = document.activeElement
  layer.value = nextModalLayer(document, layer.value)
  unregister = registerModal({ panel: panel.value, layer: () => layer.value, suspended: () => false, escape })
  panel.value.focus({ preventScroll: true })
})
function afterLeave() {
  unregister?.()
  unregister = null
  if (previousFocus?.isConnected && document.activeElement === document.body && !previousFocus.closest('[inert]')) {
    previousFocus.focus({ preventScroll: true })
  }
  emit('after-leave')
}
onBeforeUnmount(() => unregister?.())
</script>

<style scoped>
.compare-veil {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: clip;
  overscroll-behavior: contain;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.compare-veil::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: color-mix(in srgb, var(--text-bright) 34%, transparent);
  -webkit-backdrop-filter: blur(6px) saturate(.54);
  backdrop-filter: blur(6px) saturate(.54);
}
.compare-window-enter-active::before, .compare-window-leave-active::before {
  transition: opacity var(--dur-interaction) var(--ease-standard);
}
.compare-window-enter-from::before, .compare-window-leave-to::before,
.compare-window-enter-from .comparison, .compare-window-leave-to .comparison { opacity: 0; }
.compare-window-leave-active .comparison { pointer-events: none; }
@media (prefers-reduced-motion: no-preference) {
  .compare-window-enter-from .comparison, .compare-window-leave-to .comparison {
    transform: var(--compare-anchor, none);
  }
  /* 入口测量完再开始过渡，避免首帧从屏幕中心反向滑向入口。 */
  .compare-window-enter-to .comparison {
    transition: transform var(--dur-interaction) var(--ease-task-expand),
                opacity calc(var(--dur-interaction) * .4) ease-out;
  }
  .compare-window-leave-active .comparison {
    transition: transform var(--dur-interaction) var(--ease-task-return),
                opacity calc(var(--dur-interaction) * .4) ease-in calc(var(--dur-interaction) * .6);
  }
}

/* 窗体和操作横栏的外框只随可用视口变化，换图、缩放、确认不改变布局。 */
.comparison {
  --ease-task-expand: cubic-bezier(.17, .78, .2, 1);
  --ease-task-return: cubic-bezier(.5, .01, .42, 1);
  --edge: 12px;
  --tray: 70px;
  --seam: 8px;
  --bar: 50px;
  --view: 44px;
  --inset: 14px;
  --side: max(12px, env(safe-area-inset-left), env(safe-area-inset-right));
  --ends: max(14px, env(safe-area-inset-top), env(safe-area-inset-bottom));
  --width: max(76vw, min(92vw, 800px));
  --height: 90dvh;
  --paper: var(--side-panel-surface);
  --shine: linear-gradient(146deg, var(--glass-bg), transparent 42%);
  --line: color-mix(in srgb, var(--text-primary) 9%, transparent);
  --rim: inset 0 0 0 1px var(--glass-bg-hover), 0 0 0 1px var(--line);
  --muted: color-mix(in srgb, var(--text-secondary) 70%, var(--text-primary));
  --hot: color-mix(in srgb, var(--accent-hover) 75%, var(--text-bright));
  --peach: color-mix(in srgb, var(--accent) 15%, var(--paper));
  position: relative;
  width: min(var(--width), 100vw - 2 * var(--side));
  height: min(var(--height), 100dvh - 2 * var(--ends));
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) var(--tray);
  gap: var(--seam);
  container-type: inline-size;
  color: var(--text-primary);
  outline: none;
}
.comparison svg {
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  pointer-events: none;
}
.compare-frame, .compare-tray {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 0;
  background: var(--shine), var(--paper);
}
.compare-frame {
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: var(--bar) minmax(0, 1fr) var(--view);
  padding-inline: var(--edge);
  border-radius: var(--radius-xl) var(--radius-xl) var(--radius-md) var(--radius-md);
  box-shadow: var(--rim), var(--shadow-lg), var(--shadow-sm);
}
.compare-tray {
  padding: 11px var(--inset) 13px;
  grid-template-rows: minmax(0, 1fr);
  border-radius: var(--radius-md) var(--radius-md) var(--radius-xl) var(--radius-xl);
  box-shadow: var(--rim), var(--shadow-hard-sm), var(--shadow-md), var(--shadow-sm);
}
[data-theme="dark"] .compare-veil::before {
  background: color-mix(in srgb, var(--cel-outline) 53%, transparent);
}
[data-theme="dark"] .comparison {
  --paper: color-mix(in srgb, var(--bg-tertiary) 90%, transparent);
  --shine: linear-gradient(152deg, var(--side-panel-surface), transparent 35%);
  --rim: inset 0 0 0 1px var(--glass-border), 0 0 0 1px var(--line);
  --hot: var(--accent-light);
}

.compare-caption, .compare-name {
  display: flex;
  align-items: center;
  gap: 3px 9px;
  min-width: 0;
}
.compare-caption { align-self: center; margin-inline: 4px 10px; }
.compare-name { flex: 0 1 auto; }
.compare-name strong {
  font-size: var(--fs-lg);
  letter-spacing: .035em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.compare-version, .compare-count {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
  font-size: var(--fs-sm);
  line-height: 1.25;
}
.compare-version {
  padding: 3px 8px 3px 6px;
  border-radius: var(--radius-sm);
  font-weight: 650;
  color: var(--hot);
  background: var(--peach);
}
.compare-version.original { color: var(--text-primary); background: var(--border); }
.compare-count { color: var(--muted); font-variant-numeric: tabular-nums; }
.standing .compare-caption { display: grid; grid-template-columns: minmax(0, auto) auto; justify-content: start; }
.compare-warning {
  grid-column: 1 / -1;
  color: var(--hot);
  font-size: var(--fs-xs);
  line-height: 1.3;
}
.compare-zoom {
  position: relative;
  display: flex;
  place-self: center end;
  font-variant-numeric: tabular-nums;
}
.compare-zoom::before {
  content: '';
  position: absolute;
  inset: 7px 0;
  background: color-mix(in srgb, var(--bg-sunken) 70%, var(--bg-primary));
  border-radius: 11px;
  box-shadow: inset 0 1px 2px var(--line), 0 1px var(--glass-bg);
}
.compare-zoom > * { width: 38px; height: 44px; outline-offset: -3px; }
.compare-zoom > :nth-child(2) { width: 46px; }
.compare-zoom span { font-size: var(--fs-sm); font-weight: 650; color: var(--text-primary); }
.compare-zoom .enlarged { color: var(--hot); }

.compare-stage {
  position: relative;
  grid-area: 2 / 1 / 3 / -1;
  min-width: 0;
  min-height: 0;
  isolation: isolate;
  overflow: hidden;
  touch-action: none;
  border-radius: 10px;
  background: color-mix(in srgb, var(--text-primary) 6%, var(--paper));
}
[data-theme="dark"] .compare-stage { background: var(--bg-primary); }
.compare-stage::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px var(--line);
}
.compare-stage.enabled { cursor: pointer; }
.compare-stage.enabled.zoomed { cursor: grab; }
.compare-stage.enabled.zoomed:active { cursor: grabbing; }
.compare-images, .compare-images img, .compare-loading {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.compare-images {
  pointer-events: none;
  opacity: 0;
  transform-origin: center;
  transition: opacity var(--dur-interaction) var(--ease-out);
}
.compare-images.ready { opacity: 1; }
/* 两层都保留在原位。按住直接切换可见性，透明立绘不会透出另一版。 */
.compare-images img { object-fit: contain; visibility: hidden; }
.compare-images .shown { visibility: visible; }
.compare-loading {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 10px;
  font-size: var(--fs-base);
  color: var(--muted);
}
.compare-loading .cel-spin {
  width: 24px;
  height: 24px;
  border: 2px solid var(--border);
  border-top-color: var(--accent);
  border-radius: var(--radius-full);
}
.compare-view {
  grid-area: 3 / 1 / 4 / -1;
  display: grid;
  place-items: center;
  color: var(--muted);
  font-size: var(--fs-base);
  line-height: 1;
}
.compare-hold {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: 100%;
  padding-inline: 12px;
  outline-offset: -3px;
  text-align: center;
  cursor: pointer;
  touch-action: none;
  white-space: nowrap;
}
.compare-hold[aria-pressed="true"] { color: var(--hot); }
.compare-hold[aria-pressed="true"] circle { fill: currentColor; }
@media (hover: hover) and (pointer: fine) {
  .compare-hold:hover { color: var(--hot); }
  .compare-rerun:enabled:hover svg { transform: rotate(-35deg); }
}
@media (pointer: coarse), (max-width: 570px), (max-height: 460px) {
  .compare-key { display: none; }
}

.compare-actions {
  --choice-width: clamp(142px, 16cqw, 182px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: minmax(0, 1fr);
  gap: 14px;
}
.compare-rerun { justify-self: start; padding-inline: 6px 13px; gap: 10px; }
.compare-rerun svg {
  width: 34px;
  height: 34px;
  padding: 6.5px;
  border-radius: var(--radius-full);
  color: var(--hot);
  background: var(--peach);
  transition: transform var(--dur-interaction) var(--ease-out);
}
.compare-rerun span { font-weight: 600; color: var(--text-primary); }
.compare-choices {
  display: grid;
  grid-template-columns: repeat(2, var(--choice-width));
  grid-template-rows: minmax(0, 1fr);
  gap: 12px;
}
.compare-choices > * { min-width: 0; padding-inline: 4px; gap: 9px; }

/* 宽屏的查看提示与缩放同排，窄屏移到图下，保留独立的触摸区。 */
@container (min-width: 660px) {
  .compare-frame {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    grid-template-rows: 54px minmax(0, 1fr);
    padding-bottom: var(--edge);
  }
  .compare-view { grid-area: 1 / 2; align-self: center; height: 46px; }
  .compare-zoom { grid-area: 1 / 3; }
}
@container (max-width: 815px) {
  .compare-count span { display: none; }
}
@container (max-width: 640px) {
  .compare-actions { --choice-width: clamp(114px, 23cqw, 143px); gap: 10px; }
  .compare-choices { gap: 9px; }
  .compare-choices > * { gap: 6px; }
  .compare-rerun { padding-inline: 3px; gap: 7px; }
  .compare-rerun svg { width: 31px; height: 31px; padding: 6px; }
}
@container (max-width: 478px) {
  .compare-actions { grid-template-columns: minmax(0, 1fr) minmax(0, 2.4fr); gap: 9px; }
  .compare-rerun { justify-self: stretch; padding: 0; gap: 5px; }
  .compare-rerun svg { width: 19px; height: 19px; padding: 0; background: transparent; }
  .compare-choices { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
  .compare-choices > * { gap: 4px; }
  .compare-choices svg { width: 18px; height: 18px; }
  .compare-caption, .compare-name { column-gap: 6px; }
  .compare-caption { margin-inline: 4px 7px; }
  .compare-name strong { font-size: var(--fs-md); letter-spacing: .015em; }
  .compare-version { font-size: var(--fs-xs); padding-inline: 5px; }
  .compare-zoom > * { width: 34px; }
  .compare-zoom > :nth-child(2) { width: 43px; }
}
@container (max-width: 375px) {
  .compare-rerun span, .compare-choices span { font-size: var(--fs-base); letter-spacing: 0; }
}
@container (max-width: 333px) {
  .compare-actions { grid-template-columns: minmax(0, 1fr) minmax(0, 3fr); }
  .compare-rerun span { font-size: var(--fs-sm); }
  .compare-rerun { flex-direction: column; gap: 3px; }
  .compare-choices { gap: 6px; }
  .compare-choices > * { gap: 3px; }
  .compare-choices svg { width: 16px; height: 16px; }
  .compare-zoom > * { width: 30px; }
  .compare-zoom > :nth-child(2) { width: 39px; }
}
@container (max-width: 298px) {
  .compare-version svg, .compare-choices svg { display: none; }
}
@media (pointer: coarse), (max-width: 650px) {
  .comparison { --edge: 9px; --seam: 7px; --bar: 48px; --inset: 10px; --tray: 68px; }
  .compare-frame { border-radius: 17px 17px 9px 9px; }
  .compare-tray { padding-block: 10px 12px; border-radius: 9px 9px 17px 17px; }
}
@media (max-width: 650px) {
  .comparison { --width: 94vw; --height: 92dvh; }
  .comparison.standing { --bar: 56px; }
}
@media (max-height: 600px) {
  .comparison { --height: 92dvh; --edge: 8px; --bar: 44px; --inset: 9px; --seam: 6px; --tray: 62px; }
  .comparison.standing { --bar: 52px; }
  .compare-tray { padding-block: 8px 10px; }
}
/* 手机横放时只将查看工具移至图旁，下方横栏保持不变。 */
@media (max-height: 460px) and (min-width: 480px) {
  .comparison {
    --width: 92vw;
    --ends: max(11px, env(safe-area-inset-top), env(safe-area-inset-bottom));
  }
  .compare-frame {
    padding-block: var(--edge);
    grid-template-columns: minmax(0, 1fr) clamp(143px, 22vw, 174px);
    grid-template-rows: minmax(0, 1fr) 44px 44px;
  }
  .compare-stage { grid-area: 1 / 1 / 4 / 2; }
  .compare-caption, .compare-view, .compare-zoom { grid-column: 2; justify-self: center; margin: 0 0 0 5px; max-width: calc(100% - 5px); }
  .compare-caption, .standing .compare-caption { grid-row: 1; display: flex; flex-direction: column; gap: 4px; }
  .compare-name { gap: 6px; max-width: 100%; }
  .compare-name strong { font-size: var(--fs-md); }
  .compare-view { grid-row: 2; height: 44px; width: 100%; }
  .compare-hold { padding: 0; }
  .compare-zoom { grid-row: 3; }
}
</style>
