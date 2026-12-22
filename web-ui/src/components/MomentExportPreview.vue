<template>
  <div class="preview">
    <div class="bar">
      <slot />
      <span>{{ dimensions || '原文预览' }}</span>
      <linshe-button variant="link" size="sm" :disabled="disabled" @click="$emit('locate')">定位原动态</linshe-button>
    </div>
    <div ref="viewport" class="viewport" @scroll.passive="onPreviewScroll" @wheel.passive="onPreviewWheel">
      <div v-if="error" class="problem">{{ error }}</div>
      <div v-else class="frame" :class="{ pending: !currentCanvas }">
        <div ref="stage" class="stage" />
        <div
          v-if="media && editing && currentCanvas && !disabled" class="surface" :style="position(media)"
          @pointerdown.prevent="start" @pointermove="move" @pointerup="finish" @pointercancel="drag = null"
        >
          <div v-for="(region, i) in item.regions" :key="i" class="region" :style="position(region)">
            <linshe-button
              variant="icon" size="sm" :hover-motion="false" :aria-label="'移除打码区域 ' + (i + 1)"
              @pointerdown.stop @click.stop="$emit('remove-region', i)"
            >
              ×
            </linshe-button>
          </div>
          <div v-if="drag" class="region draft" :style="position(bounds(drag))" />
        </div>
      </div>
    </div>
    <div class="bar" @wheel.passive="onPreviewWheel">
      <template v-if="item.url">
        <linshe-button variant="chip" size="sm" :active="editing" :disabled="disabled" @click="toggleEditing">
          {{ editing ? '完成框选' : '手动框选' }}
        </linshe-button>
        <linshe-button
          v-if="item.mask.style === 'sticker' && item.mask.transparency === 100 && item.regions.length"
          variant="link" tone="danger" size="sm" :disabled="disabled" title="将贴纸透明度恢复为 0%" @click="$emit('show-stickers')"
        >
          贴纸完全透明，点击显示
        </linshe-button>
        <span v-else-if="editing">在配图上拖动添加区域</span>
        <span v-else-if="item.scanError" class="problem">{{ item.scanError }}</span>
        <span v-else-if="item.scanned || item.regions.length">{{ item.regions.length }} 处打码 · 请复核</span>
        <linshe-button
          v-if="item.regions.length || item.removed.length" variant="link" size="sm" :disabled="disabled"
          @click="item.removed.length ? $emit('restore-region') : $emit('remove-region', -1)"
        >
          {{ item.removed.length ? '恢复' : '撤销' }}
        </linshe-button>
      </template>
      <linshe-button
        class="copy-current" size="sm" :loading="copying" :disabled="disabled || !currentCanvas || !!copyBlocked"
        :title="copyBlocked || '按预览标注的尺寸复制高清 PNG'" @click="copyCurrent"
      >
        <svg v-if="!copying" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
        复制当前图片
      </linshe-button>
    </div>
  </div>
</template>

<script setup>
import { inject, nextTick, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'
import { loadPhoto, renderCard } from '../utils/momentExport/render.js'
import { paintRegions } from '../utils/momentExport/masks.js'
import { copyErrorMessage, copyPng, withComments } from '../utils/momentExport/batch.js'

const props = defineProps({
  item: { type: Object, required: true },
  disabled: Boolean,
  copyBlocked: String,
})
const emit = defineEmits(['locate', 'add-region', 'remove-region', 'restore-region', 'start-selection', 'show-stickers', 'scroll-end'])
const toast = inject('toast')
const viewport = ref(null), stage = ref(null), media = ref(null), editing = ref(false)
const dimensions = ref(''), error = ref(''), drag = ref(null)
const currentCanvas = shallowRef(null), copying = ref(false)
let lastUrl, originalPhoto, renderedKey, version = 0
watch(() => props.item.key, () => { drag.value = null; editing.value = false })

watch(() => props.item, async item => {
  const ticket = ++version
  currentCanvas.value = null
  error.value = ''
  try {
    if (lastUrl !== item.url) {
      lastUrl = item.url
      originalPhoto = item.url ? loadPhoto(item.url) : null
    }
    const source = await originalPhoto
    if (ticket !== version) return
    const photo = paintRegions(source, item)
    const result = item.mode === 'photo' && photo
      ? { canvas: photo, media: { x: 0, y: 0, w: 1, h: 1 } }
      : await renderCard(withComments(item), photo)
    await nextTick()
    if (ticket !== version) return
    media.value = result.media
    const { canvas } = result
    dimensions.value = `${canvas.width} × ${canvas.height} px`
    stage.value?.replaceChildren(canvas)
    const key = item.key + '/' + item.mode
    if (renderedKey && renderedKey !== key) {
      viewport.value?.scrollTo(0, 0)
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        canvas.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' })
      }
    }
    renderedKey = key
    currentCanvas.value = canvas
  } catch (e) {
    if (ticket === version) {
      error.value = e.message
      dimensions.value = ''
      lastUrl = undefined
    }
  }
}, { immediate: true, deep: true })
onBeforeUnmount(() => { version++ })

async function copyCurrent() {
  // CSS scales the preview. The canvas itself holds the full export pixels.
  const canvas = currentCanvas.value
  if (!canvas || props.disabled || props.copyBlocked || copying.value) return
  copying.value = true
  try {
    await copyPng(() => canvas)
    toast('已复制高清图片', 'success')
  } catch (error) {
    toast(copyErrorMessage(error), 'error')
  } finally {
    copying.value = false
  }
}

function toggleEditing() {
  editing.value = !editing.value
  if (editing.value) emit('start-selection')
}

function atEnd(el) {
  return el.scrollHeight - el.clientHeight - el.scrollTop <= 1
}
let lastTop = 0
function onPreviewScroll({ currentTarget: el }) {
  if (el.scrollTop > lastTop && atEnd(el)) emit('scroll-end')
  lastTop = el.scrollTop
}
function onPreviewWheel(event) {
  // Short images never fire a scroll event. A downward wheel still reaches the comments.
  if (event.deltaY > 0 && !event.ctrlKey && atEnd(viewport.value)) emit('scroll-end')
}

function position(b) {
  return { left: b.x * 100 + '%', top: b.y * 100 + '%', width: b.w * 100 + '%', height: b.h * 100 + '%' }
}
function point(e) {
  const r = e.currentTarget.getBoundingClientRect()
  const clamp = n => Math.min(1, Math.max(0, n))
  return { x: clamp((e.clientX - r.left) / r.width), y: clamp((e.clientY - r.top) / r.height) }
}
function start(e) {
  if (!e.isPrimary || e.button !== 0) return
  e.currentTarget.setPointerCapture(e.pointerId)
  drag.value = { from: point(e), to: point(e) }
}
function move(e) {
  if (drag.value && e.isPrimary) drag.value.to = point(e)
}
function bounds({ from, to }) {
  return { x: Math.min(from.x, to.x), y: Math.min(from.y, to.y), w: Math.abs(from.x - to.x), h: Math.abs(from.y - to.y) }
}
function finish(e) {
  if (!drag.value || !e.isPrimary) return
  move(e)
  const box = bounds(drag.value)
  drag.value = null
  if (box.w > 0.003 && box.h > 0.003) emit('add-region', { ...box, manual: true })
}
</script>

<style scoped>
.preview { display:flex; flex-direction:column; gap:10px; min-height:0; min-width:0; }
.bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; font-size:var(--fs-sm); color:var(--text-secondary); font-variant-numeric:tabular-nums; }
.copy-current { margin-left:auto; }
.viewport { min-height:0; flex:1; overflow:auto; border-radius:var(--radius-md); background:var(--bg-sunken); display:flex; flex-direction:column; padding:8px; }
.frame { position:relative; width:100%; margin:auto; transition:opacity var(--dur-interaction); }
.stage :deep(canvas) { display:block; width:100%; height:auto; border-radius:var(--radius-sm); }
.pending { opacity:0.45; }
.surface { position:absolute; cursor:crosshair; touch-action:none; user-select:none; }
.region { position:absolute; outline:2px solid var(--accent); pointer-events:none; }
.region > * { position:absolute; top:-6px; right:-6px; pointer-events:auto; }
.draft { background:rgba(var(--accent-rgb),0.35); }
.problem { font-size:var(--fs-sm); color:var(--danger); margin:auto; }
@media (max-width: 840px) { .viewport { flex:auto; max-height:60dvh; } }
</style>
