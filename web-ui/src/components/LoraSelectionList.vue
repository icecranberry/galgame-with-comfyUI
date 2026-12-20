<template>
  <div class="lora-selection">
    <linshe-button block :aria-expanded="pickerOpen && !replacement" @click="openPicker()">
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>
      添加 LoRA
    </linshe-button>
    <div v-if="!items.length" class="lora-empty"><slot name="empty" /></div>
    <TransitionGroup name="lora-card">
      <div v-for="(item, index) in items" :key="item.path" class="lora-item-card">
        <div class="lora-path-header">
          <LoraMetaHeader :path="item.path" :meta="loraMeta(item.path)" />
          <LoraCardActions
            v-model="item.enabled"
            :path="item.path"
            replaceable
            @replace="openPicker(item)"
            @remove="items.splice(index, 1)"
          />
        </div>
        <div class="lora-parameters">
          <label>
            模型权重
            <linshe-input v-model.number="item.weight" type="number" size="sm" step="0.05" min="0" max="5" />
          </label>
          <label>
            触发词
            <linshe-input
              v-model="item.triggerWord"
              :type="multiline ? 'textarea' : 'text'"
              :rows="3"
              size="sm"
              autocomplete="off"
              placeholder="可选，无触发词留空"
            />
          </label>
        </div>
      </div>
    </TransitionGroup>
  </div>

  <LoraPickerModal
    v-model="pickerOpen"
    v-model:catalog="loraCatalog"
    :added-paths="items.map(item => item.path)"
    :replacing="!!replacement"
    @select="selectLora"
  />
</template>

<script setup>
import { inject, ref } from 'vue'
import { normalizeLoraKey, useLoraCatalog } from '../composables/useLoraCatalog.js'
import LoraPickerModal from './LoraPickerModal.vue'
import LoraMetaHeader from './LoraMetaHeader.vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LoraCardActions from './LoraCardActions.vue'

const items = defineModel({ type: Array, required: true })
const props = defineProps({
  defaultWeight: { type: Number, required: true },
  multiline: Boolean,
})

const toast = inject('toast', null)
const pickerOpen = ref(false)
const replacement = ref(null)
const { loraCatalog, loraMeta } = useLoraCatalog(() => !pickerOpen.value)

function openPicker(item = null) {
  replacement.value = item
  pickerOpen.value = true
}

function selectLora(model) {
  const key = normalizeLoraKey(model.path)
  if (!key || items.value.some(item => normalizeLoraKey(item.path) === key)) return
  const triggerWord = model.triggerWords.join(', ')
  const target = replacement.value
  if (target) {
    if (!items.value.includes(target)) return
    // 更换时只替换旧模型自动带入的触发词，保留用户在当前配置里写的内容。
    const previous = loraMeta(target.path)?.triggerWords.join(', ')
    if (!target.triggerWord?.trim() || target.triggerWord === previous) target.triggerWord = triggerWord
    target.path = model.path
    pickerOpen.value = false
    return
  }
  items.value.push({ path: model.path, weight: props.defaultWeight, triggerWord, enabled: true })
  toast?.('已添加 LoRA「' + model.displayName + '」', 'success')
}
</script>

<style scoped>
.lora-selection { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); container-type: inline-size; }
.lora-empty { color: var(--text-secondary); font-size: var(--fs-sm); line-height: 1.5; text-align: center; padding: 8px 0; }
.lora-item-card { background: var(--bg-primary); border: 1px solid var(--glass-border); border-radius: 12px; padding: 12px; }
.lora-path-header { display: flex; gap: 8px; align-items: flex-start; justify-content: space-between; }
.lora-parameters { display: grid; grid-template-columns: 80px minmax(0, 1fr); gap: 12px; margin-top: 10px; }
.lora-parameters label { display: grid; gap: 5px; align-content: start; min-width: 0; font-size: var(--fs-sm); color: var(--text-primary); }
.lora-card-enter-active, .lora-card-leave-active { transition: opacity 300ms var(--ease-standard); }
.lora-card-enter-from, .lora-card-leave-to { opacity: 0; }
@container (max-width: 480px) {
  .lora-path-header { flex-direction: column; }
  .lora-card-actions { align-self: flex-end; }
  .lora-parameters { grid-template-columns: 68px minmax(0, 1fr); gap: 8px; }
}
</style>
