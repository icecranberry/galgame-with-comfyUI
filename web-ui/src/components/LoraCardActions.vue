<template>
  <div class="lora-card-actions">
    <linshe-switch v-model="enabled" size="sm" on-text="已启用" off-text="已停用" :aria-label="'启用 ' + path" />
    <span class="action-divider" aria-hidden="true"></span>
    <linshe-button v-if="replaceable" variant="link" size="sm" touch-target :aria-label="'更换 ' + path" @click="emit('replace')">更换</linshe-button>
    <linshe-button variant="link" tone="muted" size="sm" touch-target :aria-label="'移除 ' + path" @click="emit('remove')">移除</linshe-button>
  </div>
</template>

<script setup>
import LinsheButton from './ui/LinsheButton.vue'
import LinsheSwitch from './ui/LinsheSwitch.vue'

const enabled = defineModel({ type: Boolean, required: true })
defineProps({ path: { type: String, required: true }, replaceable: Boolean })
const emit = defineEmits(['replace', 'remove'])
</script>

<style scoped>
.lora-card-actions {
  display: flex;
  align-items: center;
  flex: none;
  margin-block: -8px;
  margin-inline-end: -6px;
}
.action-divider {
  height: 14px;
  margin-inline: 12px 4px;
  border-inline-start: 1px solid var(--border);
}
</style>
