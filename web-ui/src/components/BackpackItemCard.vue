<template>
  <div
    class="item-card"
    :class="{ 'item-card--workspace': workspace, 'is-selected': selected, 'is-disabled': disabled }"
    role="button" :tabindex="disabled ? -1 : 0" :aria-pressed="selected" :aria-disabled="disabled || undefined"
    @click="activate" @keydown.enter.self.prevent="activate" @keydown.space.self.prevent="activate"
  >
    <div class="item-image">
      <img v-if="item.image_url" :src="item.image_url" :loading="selected !== undefined ? 'lazy' : undefined" alt="" />
      <ItemFallbackIcon v-else />
      <span v-if="selected !== undefined" class="item-selection" aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="m5 12 4 4L19 6"/>
        </svg>
      </span>
    </div>
    <div class="item-name">{{ item.name }}</div>
    <p class="item-desc" :title="item.description">{{ item.description }}</p>
    <div v-if="$slots.default" class="item-actions"><slot /></div>
  </div>
</template>

<script setup>
import ItemFallbackIcon from './ItemFallbackIcon.vue'

const props = defineProps({
  item: { type: Object, required: true },
  workspace: Boolean,
  selected: { type: Boolean, default: undefined },
  disabled: Boolean,
})
const emit = defineEmits(['activate'])

function activate() {
  if (!props.disabled) emit('activate')
}
</script>

<style scoped>
.item-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 10px;
  border-radius: 14px;
  background: var(--backpack-item-bg, var(--bg-secondary));
  box-shadow: var(--glass-shadow);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  cursor: pointer;
  text-align: left;
}
.item-card--workspace {
  --backpack-item-bg: #fffdf9;
  --backpack-item-image-bg: #f5efe7;
  --backpack-item-hover-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}
:global([data-theme="dark"] .item-card--workspace) {
  --backpack-item-bg: var(--bg-secondary);
  --backpack-item-image-bg: var(--bg-tertiary);
  --backpack-item-hover-shadow: var(--shadow-md);
}
.item-card:not(.is-disabled):hover {
  transform: translateY(-2px);
  box-shadow: var(--backpack-item-hover-shadow, var(--shadow-md));
}
.item-card:focus-visible { outline: 2px solid var(--accent-light); outline-offset: 1px; }
.item-card.is-disabled { cursor: default; }
.item-card[aria-pressed]::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid var(--accent);
  border-radius: inherit;
  pointer-events: none;
}
.item-card[aria-pressed]::after, .item-selection {
  opacity: 0;
  transition: opacity var(--dur-interaction) var(--ease-standard);
}
.item-card.is-selected::after, .item-card.is-selected .item-selection { opacity: 1; }

.item-image {
  position: relative;
  aspect-ratio: 1;
  border-radius: 10px;
  background: var(--backpack-item-image-bg, var(--bg-tertiary));
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.item-image img { width: 100%; height: 100%; object-fit: cover; }
.item-selection {
  position: absolute;
  top: 6px;
  right: 6px;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: var(--radius-full);
  background: var(--accent);
  color: var(--bg-secondary);
}
.item-name { margin-top: 10px; font-weight: 700; font-size: 14px; color: var(--text-bright); }
.item-desc {
  margin: 5px 0 10px;
  font-size: 12px;
  line-height: 1.55;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.item-actions { display: flex; gap: 6px; margin-top: auto; }
.item-card:not(.item-card--workspace) .item-actions > :slotted(*) { flex: 1; }
</style>
