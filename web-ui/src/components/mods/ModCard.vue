<template>
  <article class="card mod-card" :class="{ 'card-interactive': interactive && !disabled }">
    <div
      class="summary" :class="{ 'is-disabled': interactive && disabled }"
      :role="interactive ? 'button' : undefined" :tabindex="interactive && !disabled ? 0 : undefined"
      :aria-disabled="interactive && disabled || undefined" :aria-label="interactive ? '查看' + mod.name + '详情' : undefined"
      :aria-haspopup="interactive ? 'dialog' : undefined"
      @click="inspect" @keydown.enter.prevent="inspect" @keydown.space.prevent="inspect"
    >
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
      <div class="copy">
        <div class="name">
          <h3>{{ mod.name }}</h3>
          <svg v-if="interactive" class="chevron" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="m9 5 7 7-7 7" /></svg>
          <slot name="status" />
        </div>
        <p>{{ mod.description || fallback }}</p>
      </div>
    </div>
    <div v-if="$slots.toggle" class="toggle"><slot name="toggle" /></div>
    <div v-if="$slots.default" class="actions"><slot /></div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  mod: { type: Object, required: true },
  interactive: Boolean,
  disabled: Boolean,
  code: Boolean,
  fallback: { type: String, default: '' },
})
const emit = defineEmits(['inspect'])
function inspect() {
  if (props.interactive && !props.disabled) emit('inspect')
}
const art = computed(() => {
  if (props.code) return 'code'
  const { counts } = props.mod
  if (counts?.['lorebook.entries']) return 'book'
  if (counts?.['clothing.entries']) return 'outfit'
  if (counts?.['studio.backgrounds']) return 'scene'
  if (counts?.['chat.prompts']) return 'chat'
  return ''
})
</script>

<style scoped>
.mod-card {
  position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto;
  align-items: start; gap: 14px; padding: 20px; min-width: 0;
  border: 1px solid var(--border); box-shadow: var(--shadow-xs);
}
.summary { display: flex; align-items: flex-start; gap: 16px; min-width: 0; text-align: left; }
.summary[role="button"] { cursor: pointer; }
.summary[role="button"]::after { content: ''; position: absolute; inset: 0; border-radius: var(--radius-lg); }
.summary.is-disabled { cursor: default; }
.summary:focus-visible::after { box-shadow: var(--focus-ring); }
.summary[role="button"]:hover .chevron { color: var(--accent); transform: translateX(2px); }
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
.copy { min-width: 0; overflow-wrap: anywhere; }
.name, .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 5px 8px; font-size: var(--fs-sm); color: var(--text-secondary); }
.name h3 { color: var(--text-bright); font-size: var(--fs-lg); margin: 0; line-height: 1.5; }
.chevron { margin-left: -5px; transition: transform var(--dur-interaction) var(--ease-out); }
.copy p { margin: 5px 0 0; font-size: var(--fs-md); line-height: 1.6; color: color-mix(in srgb, var(--text-secondary) 72%, var(--text-primary));
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.toggle { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; min-height: 44px; }
.actions { grid-column: 1 / -1; align-self: end; justify-content: flex-end; gap: 8px 12px; font-size: var(--fs-base); overflow-wrap: anywhere; }
@media (max-width: 600px) {
  .mod-card { padding: 15px 14px; gap: 10px; }
  .summary { gap: 12px; }
  .art { width: 42px; border-radius: var(--radius-md); }
  .copy p { font-size: var(--fs-base); -webkit-line-clamp: 3; }
}
</style>
