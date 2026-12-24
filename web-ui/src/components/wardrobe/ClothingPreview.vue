<template>
  <section class="clothing-preview" aria-label="上身效果" :aria-busy="!!pending">
    <div class="preview-heading">
      <h3>上身效果</h3>
      <linshe-button v-if="appearance.trim()" variant="link" size="sm" :disabled="!!pending" @click="generate">{{ error || imageError ? '重试预览' : image ? '再看一张' : '更新预览' }}</linshe-button>
    </div>
    <div class="preview-frame">
      <Transition name="preview-fade" mode="out-in">
        <div v-if="image" :key="image" class="preview-photo" role="button" tabindex="0" aria-label="放大上身效果" @click="lightboxOpen = true" @keydown.enter.prevent="lightboxOpen = true" @keydown.space.prevent="lightboxOpen = true">
          <img :src="image" :alt="`${displayName}的服装上身预览`" width="512" height="768" @error="imageError = true" @load="imageError = false">
        </div>
        <div v-else class="preview-placeholder" key="placeholder">
          <svg viewBox="0 0 120 160" aria-hidden="true"><circle cx="60" cy="27" r="15" /><path d="M39 49 23 88l11 5 14-27-5 48h34l-5-48 14 27 11-5-16-39-12-5H51Z" /><path d="m48 114-4 33h13l3-29 3 29h13l-4-33" /></svg>
          <p v-if="!appearance.trim()">生成提示词后自动试穿</p>
          <p v-else-if="!pending">{{ error ? '预览暂未完成，可以重试' : '提示词已就绪，点击更新预览' }}</p>
        </div>
      </Transition>
      <div v-if="pending" class="preview-status" role="status" aria-live="polite">
        <span class="preview-spinner" aria-hidden="true" />
        <span>{{ waiting ? '等待上一张完成…' : '正在生成上身效果…' }}{{ typeof progress === 'number' ? ` ${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%` : '' }}</span>
      </div>
    </div>
    <p v-if="error || imageError" class="preview-error" role="alert">{{ error || '预览图片加载失败，可以重试预览。' }}</p>
    <p class="preview-caption">{{ image ? '点击图片放大 · 低清试穿预览' : '固定站姿 · 快速试穿预览' }}</p>
    <Teleport v-if="image" to="body">
      <div style="--vel-z-index: 16000">
        <ImageLightbox :visible="lightboxOpen" :imgs="image || ''" :show-regenerate="false" :show-upscale="false" :show-delete="false" @hide="lightboxOpen = false" />
      </div>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue'
import * as api from '../../api/index.js'
import { useClothingPreview } from '../../composables/useClothingPreview.js'
import LinsheButton from '../ui/LinsheButton.vue'
import ImageLightbox from '../ImageLightbox.vue'

const props = defineProps({
  active: Boolean,
  characterId: { type: [Number, String], required: true },
  basePrompt: { type: String, default: '' },
  appearance: { type: String, default: '' },
  scene: { type: String, default: 'work' },
  displayName: { type: String, default: '' },
  nickname: String,
})
const emit = defineEmits(['lightbox-change'])
const { image, pending, waiting, progress, error, generate } = useClothingPreview(props, api)
const lightboxOpen = ref(false)
const imageError = ref(false)
watch(lightboxOpen, value => emit('lightbox-change', value), { flush: 'sync' })
watch([image, () => props.active], () => { lightboxOpen.value = false; imageError.value = false })
defineExpose({ generate })
</script>

<style scoped>
.clothing-preview { display: flex; flex-direction: column; gap: 12px; }
.preview-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 32px; }
.preview-heading h3 { margin: 0; font-size: var(--fs-lg); color: var(--text-primary); }
.preview-frame { position: relative; flex: 1; min-height: 210px; max-height: 768px; overflow: hidden; border: 1px solid var(--border); border-radius: var(--radius-md); background: var(--bg-secondary); }
.preview-photo, .preview-placeholder { width: 100%; height: 100%; }
.preview-photo { cursor: zoom-in; text-align: center; }
.preview-photo:focus-visible { outline: 2px solid var(--accent); outline-offset: -3px; }
.preview-photo img { display: block; width: 100%; height: 100%; object-fit: contain; }
.preview-placeholder { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 8px; text-align: center; color: var(--text-secondary); }
.preview-placeholder svg { width: 108px; height: 144px; fill: rgba(var(--accent-rgb), .08); stroke: var(--border); stroke-width: 2; stroke-linejoin: round; }
.preview-placeholder p, .preview-caption, .preview-error { margin: 0; font-size: var(--fs-base); line-height: 1.6; color: var(--text-secondary); }
.preview-caption { text-align: center; }
.preview-error { color: var(--danger); overflow-wrap: anywhere; }
.preview-status { position: absolute; inset: auto 0 0; display: flex; justify-content: center; align-items: center; gap: 8px; padding: 12px; background: var(--bg-secondary); color: var(--text-secondary); font-size: var(--fs-base); }
.preview-spinner { width: 14px; height: 14px; flex-shrink: 0; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: preview-spin 1s linear infinite; }
.preview-fade-enter-active, .preview-fade-leave-active { transition: opacity .3s var(--ease-standard); }
.preview-fade-enter-from, .preview-fade-leave-to { opacity: 0; }
@keyframes preview-spin { to { transform: rotate(360deg); } }
@media (max-width: 680px) {
  .preview-frame { flex: none; width: 100%; aspect-ratio: 2 / 3; max-height: 60vh; }
}
@media (prefers-reduced-motion: reduce) { .preview-fade-enter-active, .preview-fade-leave-active { transition: none; } .preview-spinner { animation: none; } }
</style>
