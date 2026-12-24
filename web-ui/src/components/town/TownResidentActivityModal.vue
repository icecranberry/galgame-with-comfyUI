<template>
  <!-- 与全镇动态面板共用页面弹窗层，保持相对小镇页面居中。 -->
  <LinsheModal :model-value="modelValue" :title="`${name || '居民'} · 动态`" anchor=".page-modal-host" @update:model-value="$emit('update:modelValue', $event)">
    <linshe-tabs v-if="tabs.length > 1" v-model="tab" class="tra-tabs" size="sm" :options="tabs" />
    <Transition name="tra-page" mode="out-in">
      <div :key="tab">
        <p v-if="loading && !rows.length" class="tra-muted" role="status">正在读取行动记录…</p>
        <p v-else-if="!rows.length" class="tra-muted">还没有留下行动记录，去镇上转转会有的。</p>
        <ul v-else class="tra-list">
          <li v-for="item in rows" :key="item.seq" :class="{ 'is-local': item.local }">
            <time>{{ formatActivityTime(item.occurredAt) }}</time>
            <span v-if="item.local" class="tra-footprint-chip">足迹</span>
            <span class="tra-text">{{ item.text }}
              <span v-if="item.outcome" class="tra-after">{{ formatActivityTime(item.outcomeAt) }} · {{ item.outcome }}</span>
              <span v-if="item.sharedWith" class="tra-after">后来告诉了{{ item.sharedWith }}</span>
            </span>
            <span v-if="item.reason || kinds[item.kind]" class="tra-reason-chip">{{ item.reason || kinds[item.kind] }}</span>
          </li>
        </ul>
        <p v-if="tab === 'recent' && activity.some(item => item.local)" class="tra-hint">足迹是本次游玩时看到的移动记录，刷新后不再保留。</p>
      </div>
    </Transition>
  </LinsheModal>
</template>

<script setup>
// 人生大事只读当前地图的持久记录，与一次游玩中的足迹分开展示。
// 从对话框头部按钮打开，不再挤占暖纸对话框的正文空间。
import { computed, ref, watch } from 'vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'

const props = defineProps({
  modelValue: Boolean,
  name: { type: String, default: '' },
  activity: { type: Array, default: () => [] },
  milestones: { type: Array, default: () => [] },
  memories: { type: Array, default: () => [] },
  loading: Boolean,
})
defineEmits(['update:modelValue'])

const tabs = computed(() => [
  { label: '最近动态', value: 'recent' },
  props.milestones.length && { label: '人生大事', value: 'milestones' },
  props.memories.length && { label: '和你有关', value: 'memories' },
].filter(Boolean))
const tab = ref('recent')
const kinds = { career: '职业', household: '同住', lifestyle: '日常花销', wish: '心愿', family: '家事',
  home_upgrade: '安家', shop: '生意', succession: '接班', invitation: '赴约', mentoring: '传艺' }
const rows = computed(() => tab.value === 'recent' ? props.activity : props[tab.value])
watch(tabs, choices => { if (!choices.some(t => t.value === tab.value)) tab.value = 'recent' })
watch(() => props.modelValue, visible => { if (visible) tab.value = 'recent' })

function formatActivityTime(occurredAt) {
  const date = new Date(occurredAt)
  if (!Number.isFinite(date.getTime())) return ''
  const now = new Date()
  if (date.getFullYear() !== now.getFullYear()) return date.toLocaleDateString('zh-CN')
  const sameDay = date.toDateString() === now.toDateString()
  const hhmm = date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  return sameDay ? hhmm : `${date.getMonth() + 1}月${date.getDate()}日 ${hhmm}`
}
</script>

<style scoped>
.tra-tabs { margin-bottom: 12px; }
.tra-page-enter-active, .tra-page-leave-active { transition: opacity .3s ease; }
.tra-page-enter-from, .tra-page-leave-to { opacity: 0; }
.tra-muted { color: var(--text-secondary); font-size: var(--fs-sm); padding: 18px 0; text-align: center; margin: 0; }
.tra-list {
  list-style: none; margin: 0; padding: 0; display: grid; gap: 6px;
  max-height: min(52vh, 420px); overflow-y: auto; overscroll-behavior: contain; overflow-wrap: anywhere;
}
.tra-list li {
  display: flex; gap: 8px; align-items: baseline; font-size: var(--fs-xs); color: var(--text-primary);
  padding: 6px 10px; border-radius: var(--radius-md); background: var(--bg-sunken); line-height: 1.6;
}
.tra-list li time { flex: none; max-width: 30%; color: var(--text-secondary); font-size: var(--fs-xs); font-variant-numeric: tabular-nums; }
.tra-text { min-width: 0; }
.tra-after { display: block; color: var(--text-secondary); margin-top: 3px; }
.tra-footprint-chip, .tra-reason-chip {
  flex: none; max-width: 28%; padding: 0 5px; border-radius: var(--radius-md); font-size: var(--fs-xs);
  color: var(--text-secondary); border: 1px solid currentColor;
}
.tra-footprint-chip { border-style: dashed; color: var(--success); }
.tra-reason-chip { margin-left: auto; }
.tra-hint { margin: 10px 0 0; font-size: var(--fs-xs); color: var(--text-secondary); }
@media (max-width: 520px) {
  .tra-list li { flex-wrap: wrap; gap: 4px; }
  .tra-list li time { max-width: none; }
  .tra-text { order: 1; width: 100%; }
  .tra-reason-chip { max-width: 50%; }
}
</style>
