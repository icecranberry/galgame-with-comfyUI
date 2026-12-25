<template>
  <linshe-modal v-model="open" title="轨迹设置" :transition-ms="300" :close-disabled="saving">
    <div class="preferences">
      <div class="master">
        <svg class="book" viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <g transform="rotate(-9 28 28)">
            <rect x="9" y="8" width="33" height="41" rx="5" fill="var(--bg-secondary)" />
            <path d="M14 8h28v33H14a5 4 0 0 0-5 4V13q0-5 5-5Z" fill="currentColor" fill-opacity=".15" />
            <path d="M16 9v31m-2 5h22m-9-5v12l4-3 4 3V40" />
            <path d="M24 23c-4-6 3-10 6-5 4-5 10 0 6 5l-6 6Z" fill="currentColor" stroke="none" />
          </g>
          <path d="M47 5v10m-5-5h10m-4 12h5m-2.5-2.5v5" />
        </svg>
        <div class="master-copy">
          <h4>记录大家的生活</h4>
          <p>{{ running ? '越久没记录，越容易被抽中。每人每天最多一条。' : '暂停期间，仍能翻看以前的经历和照片。' }}</p>
        </div>
        <linshe-switch v-model="running" aria-label="记录大家的生活" :disabled="saving" />
      </div>
      <Transition name="detail" mode="out-in">
        <section v-if="running" key="active" class="limit">
          <div class="limit-heading">
            <h4>每日记录上限</h4>
            <span>今天已安排 <strong>{{ budget.used }}</strong> 条</span>
          </div>
          <linshe-tabs v-model="limit" size="sm" :options="limits" :disabled="saving" aria-label="全员每日记录上限" />
          <Transition name="detail">
            <p v-if="limit < budget.used" class="notice">只撤回还没开始的安排，已有记录会保留。</p>
          </Transition>
        </section>
        <p v-else-if="original" key="pausing" class="warning">暂停会撤下大家还没开始的尝试。恢复后，角色会在下次生成日程时再做打算。</p>
      </Transition>
    </div>
    <template #footer>
      <linshe-button :variant="!running && original ? 'danger' : 'primary'" :loading="saving" :disabled="unchanged"
        @click="emit('save', nextLimit)">{{ !running && original ? '暂停记录' : running && !original ? '恢复记录' : '保存' }}</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheModal from './ui/LinsheModal.vue'
import LinsheSwitch from './ui/LinsheSwitch.vue'
import LinsheTabs from './ui/LinsheTabs.vue'

const props = defineProps({ budget: { type: Object, required: true }, saving: Boolean })
const emit = defineEmits(['save'])
const open = defineModel({ type: Boolean })
const running = ref(true)
const limit = ref(4)
const original = ref(0)
const limits = computed(() => props.budget.limits.map(value => ({ label: value + ' 条', value })))
const nextLimit = computed(() => running.value ? limit.value : 0)
const unchanged = computed(() => nextLimit.value === original.value)

watch(open, visible => {
  if (!visible) return
  original.value = props.budget.limit
  running.value = original.value > 0
  limit.value = props.budget.dailyLimit ?? (original.value || 4)
}, { immediate: true })
</script>

<style scoped>
.preferences { color: var(--text-primary); }
.master { display: flex; align-items: center; gap: 14px; }
.book { width: 48px; color: var(--accent); flex: none; }
.master-copy { flex: 1; }
.preferences h4 { font-size: var(--fs-lg); font-weight: 700; line-height: 1.5; margin: 0; }
.preferences p { color: var(--text-secondary); font-size: var(--fs-md); line-height: 1.7; margin: 0; }
.master-copy p { margin-top: 3px; }
.limit, .preferences .warning { margin-top: 20px; padding-top: 17px; border-top: 1px solid var(--border); }
.limit-heading { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px; margin-bottom: 12px; }
.limit-heading span { color: var(--text-secondary); font-size: var(--fs-base); }
.limit-heading strong { color: var(--text-primary); font-variant-numeric: tabular-nums; }
.preferences .notice { margin-top: 10px; font-size: var(--fs-base); }
.detail-enter-active, .detail-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard); }
.detail-enter-from, .detail-leave-to { opacity: 0; }
@media (max-width: 480px) {
  .master { gap: 10px; }
  .book { width: 36px; }
  .preferences p { font-size: var(--fs-base); }
}
</style>
