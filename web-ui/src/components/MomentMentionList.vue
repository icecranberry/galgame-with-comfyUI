<template>
  <Transition name="mention-fade">
    <div
      v-if="open"
      :id="id"
      ref="list"
      class="moment-mention-list"
      :class="{ 'moment-mention-list--below': below }"
      role="listbox"
      aria-label="选择要点名的角色"
    >
      <div
        v-for="(option, i) in options"
        :id="`${id}-${option.key}`"
        :key="option.key"
        class="mention-option"
        :class="{ active: i === activeIndex }"
        role="option"
        :aria-selected="i === activeIndex"
        @mousedown.prevent
        @click="$emit('select', option)"
        @mousemove="$emit('update:activeIndex', i)"
      >
        <div class="mention-avatar" :style="option.avatar_path ? { backgroundImage: `url(${option.avatar_path})` } : null">
          <span v-if="!option.avatar_path">{{ option.display_name?.charAt(0) || '?' }}</span>
        </div>
        <span class="mention-name">{{ option.display_name }}</span>
      </div>
      <div v-if="!options.length" class="mention-empty">没有匹配的角色</div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
  open: Boolean,
  below: Boolean,
  options: { type: Array, required: true },
  activeIndex: { type: Number, required: true },
})

defineEmits(['select', 'update:activeIndex'])

const list = ref(null)

watch(() => [props.open, props.options, props.activeIndex], () => {
  const panel = list.value
  const option = panel?.children[props.activeIndex]
  if (!props.open || !option) return

  const top = option.offsetTop
  const bottom = top + option.offsetHeight
  if (top < panel.scrollTop) panel.scrollTop = top
  else if (bottom > panel.scrollTop + panel.clientHeight) panel.scrollTop = bottom - panel.clientHeight
}, { flush: 'post' })
</script>

<style scoped>
.moment-mention-list {
  position: absolute;
  bottom: calc(100% + 6px);
  inset-inline: 0;
  z-index: 50;
  max-height: min(220px, 34dvh);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--popover-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  padding: 4px;
}
.moment-mention-list--below {
  top: calc(100% + 6px);
  bottom: auto;
}
.mention-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  user-select: none;
}
.mention-option.active { background: rgba(var(--accent-rgb), 0.1); }
.mention-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--accent) center top / cover;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}
.mention-name {
  font-size: 13px;
  color: var(--text-primary);
  overflow-wrap: anywhere;
}
.mention-empty {
  padding: 10px;
  font-size: 12px;
  color: var(--text-secondary);
  text-align: center;
}
.mention-fade-enter-active,
.mention-fade-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard); }
.mention-fade-enter-from,
.mention-fade-leave-to { opacity: 0; }
.mention-fade-leave-active { pointer-events: none; }
</style>
