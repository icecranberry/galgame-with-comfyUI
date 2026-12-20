<template>
  <linshe-modal
    :model-value="modelValue"
    :title="replacing ? '更换 LoRA' : 'LoRA 管理'"
    wide
    :transition-ms="300"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template #body-header>
      <div class="lp-header">
        <div class="lp-search-row">
          <linshe-input
            v-model="query"
            class="lp-search"
            type="search"
            autocomplete="off"
            placeholder="搜索名称、路径或触发词"
            aria-label="搜索 LoRA"
          />
          <linshe-button
            variant="icon"
            :loading="refreshing"
            :disabled="loading"
            title="刷新 LoRA 列表"
            aria-label="刷新 LoRA 列表"
            @click="refreshCatalog"
          >
            <svg v-if="!refreshing" aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 6.3" /><path d="M20 4v7h-7" /></svg>
          </linshe-button>
          <linshe-button
            variant="secondary"
            :loading="cacheBusy"
            :disabled="!missingCount || loading || refreshing"
            :title="missingCount ? '仅向 CivitAI 查询缺失资料的本地模型，保留手动设置' : '没有需要联网补全的本地模型'"
            @click="startCacheAll"
          >
            <svg v-if="!cacheBusy" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 19h16" /></svg>
            <span>{{ cacheBusy ? '补全中…' : 'CivitAI 补全缺失' }}</span>
          </linshe-button>
        </div>
        <div v-if="catalog.length" class="lp-filters">
          <div v-if="groups.length > 2" class="lp-filter-row">
            <span>目录</span>
            <div class="lp-filter-scroll">
              <linshe-tabs v-model="activeGroup" class="lp-tabs" variant="filter" size="sm" :options="groups" aria-label="LoRA 目录" />
            </div>
          </div>
          <div class="lp-filter-row">
            <span>底模</span>
            <div class="lp-filter-scroll">
              <linshe-tabs v-model="activeBase" class="lp-tabs" variant="filter" size="sm" :options="baseOptions" aria-label="LoRA 底模" />
            </div>
          </div>
        </div>
        <div v-if="cacheRunning" class="lp-progress-wrap">
          <div class="lp-progress" role="progressbar" :aria-valuenow="cacheDone" aria-valuemin="0" :aria-valuemax="cacheTotal">
            <span :style="{ width: `${progressPercent}%` }" />
          </div>
          <span class="lp-progress-text">正在补全 {{ cacheDone }} / {{ cacheTotal }}<template v-if="cacheDone"> · {{ cacheSummary(cacheState) }}</template></span>
        </div>
        <div v-if="catalog.length" class="lp-status" role="status">
          <span>LoRA <strong>{{ filteredItems.length }}</strong> / {{ catalog.length }}</span>
          <span v-if="missingCount">待补全 <strong>{{ missingCount }}</strong></span>
          <span v-if="cacheableCount < catalog.length">可在本机缓存 <strong>{{ cacheableCount }}</strong></span>
          <span v-if="cacheNotice" class="lp-cache-notice">{{ cacheNotice }}</span>
        </div>
        <div v-if="loadError" class="lp-error" role="alert">
          <span>{{ loadError }}</span>
          <linshe-button size="sm" variant="link" :disabled="loading || refreshing" @click="refreshCatalog">重试</linshe-button>
        </div>
      </div>
    </template>

    <Transition name="lp-content" mode="out-in">
      <div v-if="(loading || refreshing) && !catalog.length" class="lp-empty" role="status">正在读取 LoRA…</div>
      <div v-else-if="loadError && !catalog.length" />
      <div v-else-if="!filteredItems.length" class="lp-empty">
        {{ catalog.length ? '没有符合筛选条件的 LoRA。' : '未找到 LoRA，请检查 ComfyUI 连接和模型目录。' }}
      </div>
      <div v-else :key="JSON.stringify([activeGroup, activeBase])" class="lp-grid" role="group" aria-label="ComfyUI LoRA 列表">
        <div v-for="item in filteredItems" :key="item.id" class="lp-entry">
          <div
            role="button"
            :tabindex="isAdded(item) ? -1 : 0"
            class="lp-card"
            :class="{ 'is-disabled': isAdded(item) }"
            :aria-disabled="isAdded(item)"
            :aria-label="isAdded(item) ? displayName(item) + '，已添加' : (replacing ? '更换为 ' : '添加 ') + displayName(item)"
            @click="choose(item)"
            @keydown.enter.prevent="choose(item)"
            @keydown.space.prevent="choose(item)"
          >
            <div class="lp-thumb">
              <img
                v-if="showPreview(item)"
                :src="item.previewUrl"
                :alt="displayName(item)"
                loading="lazy"
                @error="markBroken(item.id)"
              />
              <div v-else class="lp-thumb-fallback" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m21 15-5-5-9 10" /></svg>
              </div>
              <div v-if="item.baseModel || loraSourceLabel(item.metadataSource)" class="lp-badges">
                <span v-if="item.baseModel" :title="item.baseModel">{{ item.baseModel }}</span>
                <span v-if="loraSourceLabel(item.metadataSource)">{{ loraSourceLabel(item.metadataSource) }}</span>
              </div>
              <span v-if="isAdded(item)" class="lp-added-badge">✓ 已添加</span>
            </div>
            <div class="lp-card-info">
              <div class="lp-name" :title="displayName(item)">{{ displayName(item) }}</div>
              <div class="lp-path" :title="item.path">{{ item.path }}</div>
            </div>
          </div>
          <div class="lp-edit">
            <linshe-button
              variant="icon" size="sm" title="编辑资料"
              :aria-label="'编辑 ' + displayName(item) + ' 的资料'"
              @click="openEditor(item)"
            >
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5 4 4M4 16 17 3a2.8 2.8 0 0 1 4 4L8 20l-5 1z" /></svg>
            </linshe-button>
          </div>
        </div>
      </div>
    </Transition>

    <template #footer>
      <linshe-button :variant="replacing ? 'ghost' : 'primary'" @click="emit('update:modelValue', false)">
        {{ replacing ? '取消' : '完成' }}
      </linshe-button>
    </template>
  </linshe-modal>

  <LoraProfileModal
    v-model="editorOpen"
    :item="editing"
    @saved="profileSaved"
    @after-leave="editing = null"
  />
</template>

<script setup>
import { ref, computed, inject, watch, onBeforeUnmount } from 'vue'
import * as api from '../api/index.js'
import { normalizeLoraKey, loraFileTitle, loraSourceLabel } from '../composables/useLoraCatalog.js'
import LinsheTabs from './ui/LinsheTabs.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheModal from './ui/LinsheModal.vue'
import LoraProfileModal from './LoraProfileModal.vue'
import LinsheButton from './ui/LinsheButton.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  catalog: { type: Array, default: () => [] },
  addedPaths: { type: Array, default: () => [] },
  replacing: Boolean,
})

const emit = defineEmits(['update:modelValue', 'select', 'update:catalog'])

const ALL_GROUP = '__all__'
const ROOT_GROUP = '__root__'

const query = ref('')
const activeGroup = ref(ALL_GROUP)
const activeBase = ref('')
const loading = ref(false)
const refreshing = ref(false)
let catalogRequest
const loadError = ref('')
const cacheableCount = ref(0)
const cacheState = ref({ running: false, total: 0, done: 0, failed: 0 })
const cachePosting = ref(false)
const cacheNotice = ref('')
const brokenIds = ref(new Set())
let pollTimer = null
let cacheWasRunning = false

const addedSet = computed(() => new Set(props.addedPaths.map(normalizeLoraKey)))
const displayName = item => item.displayName || loraFileTitle(item.path)

function groupOf(item) {
  if (item.source == null) {
    const parts = String(item.name || item.path || '').replaceAll('\\', '/').split('/').filter(Boolean)
    return parts.length > 1 ? parts[0] : ROOT_GROUP
  }
  return item.source === 'custom' ? '外部目录' : String(item.source)
}

const groups = computed(() => {
  const labels = new Set()
  let hasRoot = false
  for (const item of props.catalog) {
    const g = groupOf(item)
    if (g === ROOT_GROUP) hasRoot = true
    else labels.add(g)
  }
  return [
    { value: ALL_GROUP, label: '全部' },
    ...(hasRoot ? [{ value: ROOT_GROUP, label: '根目录' }] : []),
    ...[...labels].sort((a, b) => a.localeCompare(b, 'zh')).map(label => ({ value: label, label })),
  ]
})

// 仅筛选时合并大小写和架构后缀，卡片仍展示模型的实际标记。
function baseLabel(item) {
  const name = String(item.baseModel || '').trim().replace(/\/lora$/i, '')
  if (!name || /^(unknown|未知|未识别|n\/a)$/i.test(name)) return '未识别'
  if (/^anima$/i.test(name)) return 'Anima'
  if (/^(krea\/)?krea[- ]?2$/i.test(name)) return 'Krea2'
  if (/^(krea\/)?krea[- ]?2[- ]turbo$/i.test(name)) return 'Krea2 Turbo'
  if (/^(sdxl_base_v1-0|stable-diffusion-xl-v1-base|sdxl 1\.0)$/i.test(name)) return 'SDXL 1.0'
  return name
}

const scopedItems = computed(() => {
  const q = normalizeLoraKey(query.value).toLowerCase()
  return props.catalog.filter(item => {
    if (activeGroup.value !== ALL_GROUP && groupOf(item) !== activeGroup.value) return false
    if (!q) return true
    const haystack = [
      displayName(item),
      item.path,
      item.name,
      item.baseModel,
      item.loraWorks,
      ...(Array.isArray(item.triggerWords) ? item.triggerWords : []),
    ].map(v => normalizeLoraKey(v).toLowerCase())
    return haystack.some(text => text.includes(q))
  })
})

const baseOptions = computed(() => {
  const options = new Map()
  for (const item of props.catalog) {
    const label = baseLabel(item)
    const value = label.toLowerCase()
    if (!options.has(value)) options.set(value, { value, label, count: 0 })
  }
  for (const item of scopedItems.value) options.get(baseLabel(item).toLowerCase()).count++
  const unknown = options.get('未识别')
  options.delete('未识别')
  return [
    { value: '', label: '全部' },
    ...[...options.values()].sort((a, b) => a.label.localeCompare(b.label, 'zh', { numeric: true })),
    ...(unknown ? [unknown] : []),
  ]
})

const filteredItems = computed(() => activeBase.value
  ? scopedItems.value.filter(item => baseLabel(item).toLowerCase() === activeBase.value)
  : scopedItems.value)

const missingCount = computed(() => props.catalog.filter(item => item.needsFill).length)
const cacheBusy = computed(() => cachePosting.value || cacheState.value.running)
const cacheRunning = computed(() => !!cacheState.value.running)
const cacheDone = computed(() => Number(cacheState.value.done) || 0)
const cacheTotal = computed(() => Number(cacheState.value.total) || 0)
function cacheSummary({ matched, unmatched, failed, coverFailed, done }) {
  const count = matched ?? Math.max(0, done - (failed || 0))
  const parts = [`已匹配 ${count}` + (coverFailed ? `（其中封面失败 ${coverFailed}）` : '')]
  if (unmatched) parts.push(`未匹配 ${unmatched}`)
  if (failed) parts.push(`查询失败 ${failed}`)
  return parts.join(' · ')
}

const progressPercent = computed(() => {
  if (!cacheTotal.value) return 0
  return Math.min(100, Math.round((cacheDone.value / cacheTotal.value) * 100))
})

const toast = inject('toast', null)
const editorOpen = ref(false)
const editing = ref(null)

function openEditor(item) {
  editing.value = item
  editorOpen.value = true
}

function profileSaved(updated) {
  catalogRequest?.abort()
  brokenIds.value.delete(updated.id)
  emit('update:catalog', props.catalog.map(item => item.id === updated.id ? updated : item))
  toast?.('LoRA 资料已保存', 'success')
}

function isAdded(item) {
  return addedSet.value.has(normalizeLoraKey(item.path))
}

function showPreview(item) {
  return !!item.previewUrl && !brokenIds.value.has(item.id)
}

function markBroken(id) {
  brokenIds.value = new Set([...brokenIds.value, id])
}

function choose(item) {
  if (isAdded(item)) return
  emit('select', item)
}

function stopPoll() {
  if (pollTimer) {
    clearTimeout(pollTimer)
    pollTimer = null
  }
}

function shouldPoll() {
  return props.modelValue && (cacheState.value.running || cachePosting.value)
}

function schedulePoll(delay = 1500) {
  stopPoll()
  if (!shouldPoll()) return
  pollTimer = setTimeout(() => {
    pollTimer = null
    if (props.modelValue) loadCatalog({ silent: true })
  }, delay)
}

async function loadCatalog({ refresh = false, silent = false } = {}) {
  if (silent && catalogRequest) return
  catalogRequest?.abort()
  const controller = new AbortController()
  catalogRequest = controller
  loading.value = !silent && !refresh
  refreshing.value = !silent && refresh
  try {
    const data = await api.fetchLoraCatalog({ refresh, signal: controller.signal })
    if (controller.signal.aborted) return
    emit('update:catalog', data.loras)
    cacheableCount.value = data.cacheableCount ?? data.loras.length
    loadError.value = data.error || ''
    const nextCache = data.cacheAll || {}
    if (cacheWasRunning && !nextCache.running) {
      cacheNotice.value = nextCache.done ? cacheSummary(nextCache) : '补全任务已中断'
      cacheWasRunning = false
    } else if (nextCache.running) {
      cacheWasRunning = true
    }
    cacheState.value = nextCache
  } catch (error) {
    if (!controller.signal.aborted) loadError.value = `读取 LoRA 列表失败：${error.message}`
  } finally {
    if (catalogRequest === controller) {
      catalogRequest = null
      loading.value = false
      refreshing.value = false
      if (props.modelValue) schedulePoll()
    }
  }
}

function refreshCatalog() {
  if (loading.value || refreshing.value) return
  loadError.value = ''
  cacheNotice.value = ''
  brokenIds.value = new Set()
  loadCatalog({ refresh: true })
}

async function startCacheAll() {
  if (cacheBusy.value || !missingCount.value) return
  cachePosting.value = true
  cacheNotice.value = ''
  loadError.value = ''
  try {
    const state = await api.cacheAllLoraCatalog()
    if (!props.modelValue) return
    if (state.error) throw new Error(state.error)
    if (state.running) cacheWasRunning = true
    else if (!state.total) cacheNotice.value = '没有需要补全的资料'
    cacheState.value = state
    await loadCatalog({ refresh: true, silent: true })
  } catch (error) {
    loadError.value = `补全失败：${error.message}`
  } finally {
    cachePosting.value = false
    if (props.modelValue) schedulePoll(600)
  }
}

watch(() => props.catalog, list => {
  if (activeBase.value && !baseOptions.value.some(option => option.value === activeBase.value)) {
    activeBase.value = ''
  }
  if (activeGroup.value !== ALL_GROUP && !groups.value.some(g => g.value === activeGroup.value)) {
    activeGroup.value = ALL_GROUP
  }
  const valid = new Set(list.filter(item => item.previewUrl).map(item => item.id))
  const nextBroken = [...brokenIds.value].filter(id => valid.has(id))
  if (nextBroken.length !== brokenIds.value.size) brokenIds.value = new Set(nextBroken)
}, { deep: false })

watch(() => props.modelValue, open => {
  if (!open) {
    stopPoll()
    editorOpen.value = false
    catalogRequest?.abort()
    return
  }
  brokenIds.value = new Set()
  query.value = ''
  activeGroup.value = ALL_GROUP
  activeBase.value = ''
  cacheNotice.value = ''
  loadError.value = ''
  stopPoll()
  loadCatalog()
}, { immediate: true })

onBeforeUnmount(() => { stopPoll(); catalogRequest?.abort() })
</script>

<style scoped>
.lp-header {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 10px;
  padding: 10px 20px 12px;
  background: var(--bg-secondary);
  box-shadow: inset 0 -1px var(--border);
}
.lp-search-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.lp-search { flex: 1 1 200px; min-width: 0; }
.lp-filters { display: grid; gap: 4px; min-width: 0; max-height: 24vh; overflow-y: auto; }
.lp-filter-row { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 12px; }
.lp-filter-row > span { color: var(--text-secondary); font-size: var(--fs-sm); line-height: 34px; }
.lp-filter-scroll { min-width: 0; overflow-x: auto; scrollbar-width: thin; }
.lp-content-enter-active, .lp-content-leave-active { transition: opacity 150ms var(--ease-standard); /* out-in 两段合计 300ms */ }
.lp-content-enter-from, .lp-content-leave-to { opacity: 0; }
.lp-progress-wrap { display: flex; flex-direction: column; gap: 4px; }
.lp-progress {
  height: 4px;
  overflow: hidden;
  background: var(--bg-tertiary);
  border-radius: 999px;
}
.lp-progress span {
  display: block;
  height: 100%;
  background: var(--accent);
  border-radius: inherit;
  transition: width 300ms ease;
}
.lp-progress-text { color: var(--text-secondary); font-size: var(--fs-sm); line-height: 1.4; }
.lp-status {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
  color: var(--text-secondary);
  font-size: var(--fs-sm);
  line-height: 1.4;
}
.lp-cache-notice { color: var(--accent); }
.lp-error {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 10px;
  color: var(--danger);
  font-size: var(--fs-sm);
  line-height: 1.5;
  background: color-mix(in srgb, var(--danger) 8%, var(--bg-primary));
  border: 1px solid color-mix(in srgb, var(--danger) 30%, var(--border));
  border-radius: 8px;
}
.lp-status strong { color: var(--text-bright); font-variant-numeric: tabular-nums; }
.lp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(142px, 1fr));
  gap: 12px;
  align-content: start;
}
.lp-entry { position: relative; display: grid; min-width: 0; }
.lp-edit { position: absolute; top: 6px; right: 6px; }
.lp-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0;
  overflow: hidden;
  color: var(--text-bright);
  text-align: left;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
  transition: transform var(--dur-interaction, .15s) ease, border-color var(--dur-interaction, .15s) ease, box-shadow var(--dur-interaction, .15s) ease;
}
.lp-card:hover:not(.is-disabled) {
  border-color: var(--accent);
  box-shadow: var(--shadow-sm);
  transform: translateY(-1px);
}
.lp-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.lp-card.is-disabled {
  cursor: default;
  opacity: .62;
}
.lp-thumb {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: var(--bg-secondary);
}
.lp-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.lp-thumb-fallback { color: var(--text-secondary); opacity: .55; }
.lp-badges {
  position: absolute;
  top: 6px;
  left: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  max-width: calc(100% - 48px);
}
.lp-badges span {
  max-width: 100%;
  padding: 2px 6px;
  overflow: hidden;
  font-size: 10px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
  background: color-mix(in srgb, var(--text-bright) 85%, transparent);
  color: var(--bg-secondary);
  border-radius: 999px;
  backdrop-filter: blur(2px);
}
.lp-added-badge {
  position: absolute;
  right: 6px;
  bottom: 6px;
  padding: 2px 7px;
  color: var(--on-accent);
  font-size: 10px;
  font-weight: 600;
  line-height: 1.5;
  background: var(--accent);
  border-radius: 999px;
}
.lp-card-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  padding: 8px;
}
.lp-name {
  display: -webkit-box;
  overflow: hidden;
  color: var(--text-bright);
  font-size: var(--fs-base);
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.lp-path {
  overflow: hidden;
  color: var(--text-secondary);
  font-size: var(--fs-xs);
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lp-empty {
  padding: 48px 16px;
  color: var(--text-secondary);
  font-size: var(--fs-base);
  line-height: 1.6;
  text-align: center;
}
@media (max-width: 767px) {
  .lp-filter-row > span { line-height: 40px; }
  .lp-tabs { width: max-content; }
}
@media (max-width: 560px) {
  .lp-header { padding: 8px 12px 10px; }
  .lp-grid { grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 9px; }
  .lp-search { flex-basis: 100%; }
  .lp-search-row { justify-content: flex-end; }
}
@media (prefers-reduced-motion: reduce) {
  .lp-card, .lp-progress span { transition: none; }
}
</style>
