<template>
  <article class="card mod-card" :class="{ 'card-interactive': interactive && !disabled }">
    <div
      class="summary" :class="{ 'is-disabled': interactive && disabled }"
      :role="interactive ? 'button' : undefined" :tabindex="interactive && !disabled ? 0 : undefined"
      :aria-disabled="interactive && disabled || undefined" :aria-label="interactive ? '查看' + mod.name + '详情' : undefined"
      :aria-haspopup="interactive ? 'dialog' : undefined"
      @click="inspect" @keydown.enter.prevent="inspect" @keydown.space.prevent="inspect"
    >
      <mod-art :code="code" :counts="mod.counts" />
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
import ModArt from './ModArt.vue'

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
  .copy p { font-size: var(--fs-base); -webkit-line-clamp: 3; }
}
</style>
