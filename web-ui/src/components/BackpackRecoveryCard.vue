<template>
  <div
    v-if="card" v-bind="$attrs" class="recovery-card" :class="{ 'is-disabled': !card.charges }"
    role="button" :tabindex="card.charges ? 0 : -1" :aria-disabled="!card.charges"
    aria-haspopup="dialog" :aria-expanded="pickerOpen"
    :aria-label="`恢复卡，剩余 ${card.charges} 张${countdown ? `，下张还需 ${countdown}` : ''}`"
    @click="openPicker" @keydown.enter.prevent="openPicker" @keydown.space.prevent="openPicker"
  >
    <span class="recovery-icon" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>
        <path d="M9 12a4 4 0 1 0 2-3.5L9 10m0-4v4h4m3-7 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>
      </svg>
    </span>
    <span class="recovery-info">
      <span class="recovery-name">恢复卡</span>
      <span v-if="countdown" class="recovery-countdown">下张 · {{ countdown }}</span>
    </span>
    <span class="recovery-count">×{{ card.charges }}</span>
    <svg v-if="card.charges" class="recovery-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m9 6 6 6-6 6"/>
    </svg>
  </div>

  <linshe-modal v-model="pickerOpen" title="恢复道具" wide :close-disabled="saving">
    <Transition name="recovery-content" mode="out-in">
      <p v-if="loading" class="recovery-message" role="status">正在读取已用道具…</p>
      <div v-else-if="loadError" class="recovery-error">
        <p class="recovery-message" role="alert">{{ loadError }}</p>
        <linshe-button size="sm" @click="loadItems">重试</linshe-button>
      </div>
      <p v-else-if="!usedItems.length" class="recovery-message">还没有可以恢复的已用道具。</p>
      <div v-else>
        <div class="recovery-grid" :class="{ 'recovery-grid--workspace': workspace }" role="group" aria-label="已用道具">
          <BackpackItemCard
            v-for="item in usedItems" :key="item.id" :item="item" :workspace="workspace"
            :selected="selectedId === item.id" :disabled="saving" @activate="selectItem(item.id)"
          />
        </div>
        <p v-if="saveError" class="recovery-message recovery-save-error" role="alert">{{ saveError }}</p>
      </div>
    </Transition>
    <template #footer>
      <linshe-button variant="ghost" :disabled="saving" @click="pickerOpen = false">取消</linshe-button>
      <linshe-button
        variant="primary" :disabled="!selectedItem || !card?.charges || loading || !!loadError"
        :loading="saving" @click="restoreSelected"
      >恢复到背包</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, ref } from 'vue'
import { listRecoverableItems } from '../api/index.js'
import { formatBackpackCountdown } from '../composables/useBackpackActions.js'
import { useBackpackStore } from '../stores/backpack.js'
import BackpackItemCard from './BackpackItemCard.vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheModal from './ui/LinsheModal.vue'

defineOptions({ inheritAttrs: false })
defineProps({ workspace: Boolean })

const store = useBackpackStore()
const toast = inject('toast')
const card = computed(() => store.recovery)
const countdown = computed(() => {
  const state = card.value
  return state && state.charges < state.maxCharges ? formatBackpackCountdown(state.remainingSeconds) : ''
})
const pickerOpen = ref(false)
const loading = ref(false)
const saving = ref(false)
const loadError = ref('')
const saveError = ref('')
const usedItems = ref([])
const selectedId = ref(null)

const selectedItem = computed(() => usedItems.value.find(item => item.id === selectedId.value))

async function loadItems() {
  if (loading.value) return
  loading.value = true
  loadError.value = ''
  try {
    const result = await listRecoverableItems()
    usedItems.value = result.items
    if (!selectedItem.value) selectedId.value = null
  } catch (err) {
    loadError.value = err.message || '已用道具读取失败'
  } finally {
    loading.value = false
  }
}

function openPicker() {
  if (!card.value?.charges || pickerOpen.value) return
  pickerOpen.value = true
  selectedId.value = null
  saveError.value = ''
  loadItems()
}

function selectItem(id) {
  selectedId.value = id
  saveError.value = ''
}

async function restoreSelected() {
  if (saving.value || !selectedItem.value || !card.value?.charges) return
  saving.value = true
  saveError.value = ''
  try {
    const { item } = await store.recoverUsedItem(selectedId.value)
    pickerOpen.value = false
    toast?.(`「${item.name}」已恢复到背包`, 'success')
  } catch (err) {
    saveError.value = err.message || '恢复失败'
    if (err.status === 409) {
      store.fetchItems()
      await loadItems()
      if (!selectedItem.value) toast?.(saveError.value, 'error')
    }
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.recovery-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  color: var(--text-primary);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  text-align: left;
  transition: border-color var(--dur-interaction) var(--ease-standard);
}
.recovery-card:not(.is-disabled):hover { border-color: var(--border-strong); }
.recovery-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.recovery-card.is-disabled { cursor: default; }
.recovery-card.is-disabled .recovery-count { color: var(--text-secondary); }
.recovery-icon {
  display: grid;
  place-items: center;
  flex: 0 0 36px;
  height: 36px;
  color: var(--accent);
  background: rgba(var(--accent-rgb), 0.12);
  border-radius: var(--radius-md);
}
.recovery-info { display: grid; flex: 1; min-width: 0; }
.recovery-name {
  font-size: var(--fs-md);
  font-weight: 700;
  line-height: 1.4;
}
.recovery-countdown {
  color: var(--text-secondary);
  font-size: var(--fs-sm);
  line-height: 1.4;
}
.recovery-count {
  font-size: var(--fs-lg);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.recovery-arrow { flex-shrink: 0; color: var(--text-secondary); }
.recovery-message {
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--fs-base);
  line-height: 1.5;
}
.recovery-error { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
.recovery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(132px, 100%), 1fr));
  gap: 12px;
}
@media (min-width: 761px) {
  .recovery-grid--workspace {
    grid-template-columns: repeat(auto-fill, minmax(176px, 1fr));
    gap: 14px;
  }
}
.recovery-save-error { margin-top: 12px; color: var(--danger); }
.recovery-content-enter-active, .recovery-content-leave-active {
  transition: opacity var(--dur-interaction) var(--ease-standard);
}
.recovery-content-enter-from, .recovery-content-leave-to { opacity: 0; }
</style>
