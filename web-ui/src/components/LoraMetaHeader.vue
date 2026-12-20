<template>
  <div class="lora-meta-header">
    <div class="lora-thumb" :class="{ 'lora-thumb-empty': !previewSrc }">
      <img v-if="previewSrc" :src="previewSrc" :alt="meta?.displayName || path || 'LoRA 预览'" loading="lazy" @error="failed = true" />
      <span v-else aria-hidden="true">LoRA</span>
    </div>
    <div class="lora-meta-text">
      <div class="lora-meta-title">{{ meta?.displayName || untitledLabel }}</div>
      <div v-if="path" class="lora-meta-file" :title="path">{{ path }}</div>
      <div class="lora-meta-tags">
        <span v-if="meta?.baseModel" class="lora-tag">{{ meta.baseModel }}</span>
        <span v-if="meta?.metadataSource === 'civitai'" class="lora-tag">CivitAI</span>
        <span v-else-if="meta?.metadataSource === 'weilin'" class="lora-tag">WeiLin</span>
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

const props = defineProps({
  path: { type: String, default: '' },
  meta: { type: Object, default: null },
  untitledLabel: { type: String, default: '未选择 LoRA' },
  linkLabel: { type: String, default: '在 CivitAI 查看' },
})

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
  width: 84px; height: 84px; flex: 0 0 auto; border-radius: 10px; overflow: hidden;
  background: color-mix(in srgb, var(--bg-primary) 80%, var(--border));
  display: flex; align-items: center; justify-content: center; color: var(--text-secondary);
  font-size: 11px; border: 1px solid var(--border);
}
.lora-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lora-meta-text { min-width: 0; display: grid; gap: 4px; }
.lora-meta-title { font-size: var(--fs-base); font-weight: 600; color: var(--text-bright); overflow-wrap: anywhere; }
.lora-meta-file { font-size: 11px; color: var(--text-secondary); overflow-wrap: anywhere; }
.lora-meta-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; font-size: 11px; }
.lora-tag { padding: 1px 6px; border-radius: 999px; border: 1px solid var(--border); color: var(--text-secondary); background: var(--bg-primary); }
.lora-meta-words { color: var(--text-secondary); overflow-wrap: anywhere; }
.lora-meta-links a { color: var(--accent-hover); font-size: 12px; text-underline-offset: 3px; }
</style>
