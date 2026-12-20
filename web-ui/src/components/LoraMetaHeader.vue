<template>
  <div class="lora-meta-header">
    <div v-if="previewSrc" class="lora-thumb">
      <img :src="previewSrc" :alt="meta?.displayName || path || 'LoRA 预览'" loading="lazy" @error="failed = true" />
    </div>
    <div class="lora-meta-text">
      <div class="lora-meta-title">{{ meta?.displayName || loraFileTitle(path) || untitledLabel }}</div>
      <div v-if="path" class="lora-meta-file" :title="path">{{ path }}</div>
      <div v-if="sourceLabel || meta?.triggerWords?.length" class="lora-meta-tags">
        <span v-if="sourceLabel" class="lora-tag">{{ sourceLabel }}</span>
        <span v-if="meta?.triggerWords?.length" class="lora-meta-words">触发词：{{ meta.triggerWords.join('、') }}</span>
      </div>
      <div v-if="modelLink" class="lora-meta-links">
        <a :href="modelLink" target="_blank" rel="noopener noreferrer">{{ linkLabel }}</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { loraFileTitle, loraSourceLabel } from '../composables/useLoraCatalog.js'

const props = defineProps({
  path: { type: String, default: '' },
  meta: { type: Object, default: null },
  untitledLabel: { type: String, default: '未选择 LoRA' },
  linkLabel: { type: String, default: '在 CivitAI 查看' },
})

const sourceLabel = computed(() => loraSourceLabel(props.meta?.metadataSource))
const failed = ref(false)
watch(() => props.meta?.previewUrl, () => { failed.value = false })
const previewSrc = computed(() => failed.value ? '' : (props.meta?.previewUrl || ''))
const modelLink = computed(() => {
  const links = Array.isArray(props.meta?.links) ? props.meta.links : []
  return links.find(link => /civitai\.(red|com)/i.test(link) && !/by-hash/i.test(link)) || links[0] || ''
})
</script>

<style scoped>
.lora-meta-header { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.lora-thumb {
  width: clamp(48px, 12vw, 84px); aspect-ratio: 1; flex: 0 0 auto; border-radius: 10px; overflow: hidden;
  background: color-mix(in srgb, var(--bg-primary) 80%, var(--border));
  display: flex; align-items: center; justify-content: center; color: var(--text-secondary);
  font-size: var(--fs-xs); border: 1px solid var(--border);
}
.lora-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lora-meta-text { min-width: 0; display: grid; gap: 4px; }
.lora-meta-title { font-size: var(--fs-base); font-weight: 600; color: var(--text-bright); overflow-wrap: anywhere; }
.lora-meta-file { font-size: var(--fs-xs); color: var(--text-secondary); overflow-wrap: anywhere; }
.lora-meta-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; font-size: var(--fs-xs); }
.lora-tag { padding: 1px 6px; border-radius: 999px; border: 1px solid var(--border); color: var(--text-secondary); background: var(--bg-primary); }
.lora-meta-words { color: var(--text-secondary); overflow-wrap: anywhere; }
.lora-meta-links a { color: var(--accent-hover); font-size: var(--fs-sm); text-underline-offset: 3px; }
</style>
