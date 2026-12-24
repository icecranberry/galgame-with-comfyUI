<template>
  <span class="art" :class="art" aria-hidden="true">
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <path v-if="code" d="m22 20-13 12 13 12m20-24 13 12-13 12M37 12 27 52" />
      <path v-else-if="art === 'book'" d="M31 17q-12-8-25-4v36q13-4 25 4 12-8 26-4V13q-13-4-26 4v36M14 24l9 2m-9 7 9 2M40 7h10v25l-5-5-5 5z" />
      <path v-else-if="art === 'outfit'" d="M24 10a8 8 0 0 0 16 0l16 9 3 13-11 4-2-6v24H18V30l-2 6-11-4 3-13Z" />
      <g v-else-if="art === 'scene'"><rect x="7" y="11" width="50" height="42" rx="6"/><circle cx="21" cy="24" r="5"/><path d="m9 49 13-12 8 7 13-16 14 14"/></g>
      <path v-else-if="art === 'chat'" d="M19 46H14a7 7 0 0 1-7-7V18a7 7 0 0 1 7-7h36a7 7 0 0 1 7 7v21a7 7 0 0 1-7 7H31L19 56Zm1-22h24M20 34h14" />
      <path v-else d="M24 18v-4a7 7 0 1 1 14 0v4h13v12h4a6 6 0 1 1 0 12h-4v13H37v-4a6 6 0 1 0-12 0v4H11V41h4a6 6 0 1 0 0-12h-4V18Z" />
    </svg>
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ code: Boolean, counts: Object })
const art = computed(() => {
  if (props.code) return 'code'
  const { counts } = props
  if (counts?.['lorebook.entries']) return 'book'
  if (counts?.['clothing.entries']) return 'outfit'
  if (counts?.['studio.backgrounds']) return 'scene'
  if (counts?.['chat.prompts']) return 'chat'
  return ''
})
</script>

<style scoped>
.art {
  --ink: var(--accent-hover);
  flex: none; display: grid; place-items: center; width: 56px; aspect-ratio: 1; border-radius: var(--radius-lg);
  color: var(--ink); border: 1.5px solid color-mix(in srgb, currentColor 22%, transparent);
  background: radial-gradient(circle, color-mix(in srgb, currentColor 13%, transparent) 1px, transparent 1.5px) 0 0 / 8px 8px,
    color-mix(in srgb, currentColor 11%, var(--bg-secondary));
}
.art svg { width: 65%; transform: rotate(-6deg); }
.art.scene { --ink: var(--fun-purple); }
.art.outfit { --ink: var(--fun-pink); }
.art.code { --ink: var(--fun-blue); }
.art.book, .art.chat { --ink: color-mix(in srgb, var(--fun-teal) 76%, var(--text-primary)); }
@media (max-width: 600px) {
  .art { width: 42px; border-radius: var(--radius-md); }
}
</style>
