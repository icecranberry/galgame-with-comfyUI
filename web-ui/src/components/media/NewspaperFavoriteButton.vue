<template>
  <component
    :is="preview ? MediaGameButton : LinsheButton"
    :variant="preview ? 'favorite' : 'chip'"
    size="sm"
    :aria-pressed="saved"
    :aria-label="`第 ${paper.edition} 期，${saved ? '取消收藏' : '收藏本期'}`"
    :title="saved ? '取消收藏' : '收藏本期'"
    :loading="pending"
    :disabled="disabled"
    @click.stop="toggle"
  >
    <svg
      v-if="!pending"
      class="favorite-star"
      :width="preview ? 20 : 16" :height="preview ? 20 : 16" viewBox="0 0 24 24"
      :fill="saved ? 'currentColor' : 'none'"
      stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"
    >
      <path d="m12 2 3.1 6.4 7.1 1-5.1 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5.1-5 7.1-1Z" />
    </svg>
    <template v-if="!preview">{{ saved ? '已收藏' : '收藏本期' }}</template>
  </component>
</template>

<script setup>
import { computed, inject } from 'vue'
import { useNewspaperStore } from '../../stores/newspaper.js'
import MediaGameButton from './MediaGameButton.vue'
import LinsheButton from '../ui/LinsheButton.vue'

const props = defineProps({
  paper: { type: Object, required: true },
  preview: Boolean,
  disabled: Boolean,
})
const store = useNewspaperStore()
const toast = inject('toast', null)
const saved = computed(() => !!props.paper.is_favorite)
const pending = computed(() => store.favoritePending.has(props.paper.id))

async function toggle() {
  try {
    await store.toggleFavorite(props.paper)
  } catch (err) {
    toast?.(err.message || '收藏操作失败，请重试', 'error')
  }
}
</script>

<style scoped>
.favorite-star {
  flex: none;
  pointer-events: none;
  transition: fill 0.3s ease;
}
</style>
