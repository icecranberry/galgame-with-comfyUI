<template>
  <linshe-modal
    :model-value="modelValue"
    title="LoRA 管理"
    wide
    :transition-ms="300"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template #body-header>
      <div class="lp-header">
        <div class="lp-search-row">
          <label class="lp-search">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input
              v-model="query"
              type="search"
              autocomplete="off"
              placeholder="搜索 LoRA 名称、路径、触发词…"
              aria-label="搜索 LoRA"
            />
            <button v-if="query" type="button" class="lp-clear" aria-label="清空搜索" @click="query = ''">×</button>
          </label>
          <button
            type="button"
            class="lp-icon-btn"
            :class="{ 'is-spinning': refreshing }"
            :disabled="loading || refreshing"
            title="刷新 LoRA 列表"
            aria-label="刷新 LoRA 列表"
            @click="refreshCatalog"
          >
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 6.3" /><path d="M20 4v7h-7" /></svg>
          </button>
          <button
            type="button"
            class="lp-cache-btn"
            :disabled="cacheBusy || loading || refreshing"
            :title="cacheBusy ? '正在从 CivitAI 拉取全部 LoRA 信息' : '一键从 CivitAI 拉取全部 LoRA 的缩略图和信息'"
            @click="startCacheAll"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 19h16" /></svg>
            <span>{{ cacheBusy ? '缓存中…' : '缓存全部信息' }}</span>
          </button>
        </div>
        <div v-if="groups.length > 1" class="lp-tabs" role="tablist" aria-label="LoRA 目录">
          <button
            v-for="group in groups"
            :key="group.key"
            type="button"
            role="tab"
            class="lp-tab"
            :class="{ 'is-active': activeGroup === group.key }"
            :aria-selected="activeGroup === group.key"
            @click="activeGroup = group.key"
          >{{ group.label }}</button>
        </div>
        <div v-if="cacheRunning" class="lp-progress-wrap">
          <div class="lp-progress" role="progressbar" :aria-valuenow="cacheDone" aria-valuemin="0" :aria-valuemax="cacheTotal">
            <span :style="{ width: `${progressPercent}%` }" />
          </div>
          <span class="lp-progress-text">正在从 CivitAI 拉取信息 {{ cacheDone }} / {{ cacheTotal }}<template v-if="cacheFailed"> · 失败 {{ cacheFailed }}</template></span>
        </div>
        <div class="lp-status">
          <span>
            {{ activeGroup === ALL_GROUP ? '' : `${activeGroupLabel}：` }}{{ filteredItems.length }} / {{ catalog.length }} 个 LoRA
            <template v-if="loadedCount"> · 已缓存 {{ loadedCount }}</template>
            <template v-if="pendingCount"> · 后台补全中 {{ pendingCount }}</template>
          </span>
          <span v-if="cacheNotice" class="lp-cache-notice">{{ cacheNotice }}</span>
        </div>
        <div v-if="loadError" class="lp-error" role="alert">
          <span>{{ loadError }}</span>
          <button type="button" class="lp-error-retry" @click="refreshCatalog">重试</button>
        </div>
      </div>
    </template>

    <div v-if="loading && !catalog.length" class="lp-empty" role="status">正在读取 ComfyUI 的 LoRA 文件夹…</div>
    <div v-else-if="!filteredItems.length" class="lp-empty">
      <template v-if="query.trim()">没有找到匹配「{{ query.trim() }}」的 LoRA。</template>
      <template v-else-if="activeGroup !== ALL_GROUP">这个目录下还没有 LoRA。</template>
      <template v-else>没有找到 LoRA 文件，请检查 ComfyUI 的 models/loras 目录配置。</template>
    </div>
    <div v-else class="lp-grid" role="list" aria-label="ComfyUI LoRA 列表">
      <button
        v-for="item in filteredItems"
        :key="item.id"
        type="button"
        role="listitem"
        class="lp-card"
        :class="{ 'is-added': isAdded(item) }"
        :disabled="isAdded(item)"
        :aria-label="isAdded(item) ? `${displayName(item)}，已添加` : `添加 ${displayName(item)}`"
        @click="choose(item)"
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
          <span v-if="sourceLabel(item.metadataSource)" class="lp-source">{{ sourceLabel(item.metadataSource) }}</span>
          <span v-if="isAdded(item)" class="lp-added-badge">✓ 已添加</span>
        </div>
        <div class="lp-card-info">
          <div class="lp-name" :title="displayName(item)">{{ displayName(item) }}</div>
          <div class="lp-path" :title="item.path">{{ item.path }}</div>
        </div>
      </button>
    </div>

    <template #footer>
      <span class="lp-footer-info">点击卡片即可加入当前预设，可连续选择多个</span>
      <linshe-button variant="primary" size="md" @click="emit('update:modelValue', false)">完成</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import * as api from '../api/index.js'
import LinsheModal from './ui/LinsheModal.vue'
import LinsheButton from './ui/LinsheButton.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  catalog: { type: Array, default: () => [] },
  addedPaths: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue', 'select', 'update:catalog'])

const ALL_GROUP = '__all__'
const ROOT_GROUP = '__root__'

const query = ref('')
const activeGroup = ref(ALL_GROUP)
const loading = ref(false)
const refreshing = ref(false)
const requestBusy = ref(false)
const loadError = ref('')
const pendingCount = ref(0)
const cacheState = ref({ running: false, total: 0, done: 0, failed: 0 })
const cachePosting = ref(false)
const cacheNotice = ref('')
const brokenIds = ref(new Set())
let pollTimer = null
let cacheWasRunning = false
let closedBefore = true

function normalizePath(value) {
  return String(value || '').trim().replaceAll('\\', '/')
}

const addedSet = computed(() => new Set((props.addedPaths || []).map(normalizePath)))

function displayName(item) {
  if (item.displayName) return item.displayName
  const name = String(item.name || item.path || '').replaceAll('\\', '/').split('/').pop() || ''
  return name.replace(/\.safetensors$/i, '')
}

function groupOf(item) {
  if (item.source == null) {
    const parts = String(item.name || item.path || '').replaceAll('\\', '/').split('/').filter(Boolean)
    return parts.length > 1 ? parts[0] : ROOT_GROUP
  }
  return item.source === 'custom' ? '外部目录' : String(item.source)
}

const groupLabel = key => key === ROOT_GROUP ? '根目录' : key

const groups = computed(() => {
  const labels = new Set()
  let hasRoot = false
  for (const item of props.catalog) {
    const g = groupOf(item)
    if (g === ROOT_GROUP) hasRoot = true
    else labels.add(g)
  }
  return [
    { key: ALL_GROUP, label: '全部' },
    ...(hasRoot ? [{ key: ROOT_GROUP, label: '根目录' }] : []),
    ...[...labels].sort((a, b) => a.localeCompare(b, 'zh')).map(label => ({ key: label, label })),
  ]
})

const activeGroupLabel = computed(() => groupLabel(activeGroup.value))

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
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
    ].map(v => String(v || '').toLowerCase())
    return haystack.some(text => text.includes(q))
  })
})

const loadedCount = computed(() => props.catalog.filter(item => item.metadataLoaded).length)
const cacheBusy = computed(() => cachePosting.value || cacheState.value.running)
const cacheRunning = computed(() => !!cacheState.value.running)
const cacheDone = computed(() => Number(cacheState.value.done) || 0)
const cacheTotal = computed(() => Number(cacheState.value.total) || 0)
const cacheFailed = computed(() => Number(cacheState.value.failed) || 0)
const progressPercent = computed(() => {
  if (!cacheTotal.value) return 0
  return Math.min(100, Math.round((cacheDone.value / cacheTotal.value) * 100))
})

function sourceLabel(source) {
  if (source === 'civitai') return 'CivitAI'
  if (source === 'weilin') return 'WeiLin'
  if (source === 'weilin+civitai') return 'WeiLin · CivitAI'
  return ''
}

function isAdded(item) {
  return addedSet.value.has(normalizePath(item.path))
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
  return props.modelValue && (cacheState.value.running || pendingCount.value > 0 || cachePosting.value)
}

function schedulePoll(delay = 1500) {
  stopPoll()
  if (!shouldPoll()) return
  pollTimer = setTimeout(() => {
    pollTimer = null
    if (props.modelValue) loadCatalog({ refresh: true, silent: true })
  }, delay)
}

async function loadCatalog({ refresh = false, silent = false } = {}) {
  if (requestBusy.value) return
  requestBusy.value = true
  if (!silent) {
    if (refresh) refreshing.value = true
    else loading.value = true
  }
  try {
    const data = await api.fetchLoraCatalog({ refresh })
    if (!props.modelValue && silent) return
    emit('update:catalog', Array.isArray(data.loras) ? data.loras : [])
    pendingCount.value = Number(data.pending) || 0
    loadError.value = data.error || ''
    const nextCache = data.cacheAll || {}
    if (cacheWasRunning && !nextCache.running) {
      const ok = Math.max(0, (Number(nextCache.done) || 0) - (Number(nextCache.failed) || 0))
      const failed = Number(nextCache.failed) || 0
      cacheNotice.value = failed ? `缓存完成：成功 ${ok} 个，失败 ${failed} 个` : `缓存完成：已更新 ${ok} 个 LoRA 信息`
      cacheWasRunning = false
    } else if (nextCache.running) {
      cacheWasRunning = true
    }
    cacheState.value = nextCache
  } catch (error) {
    if (!silent) loadError.value = `读取 LoRA 列表失败：${error.message}`
  } finally {
    requestBusy.value = false
    loading.value = false
    refreshing.value = false
    if (props.modelValue) schedulePoll()
  }
}

function refreshCatalog() {
  if (loading.value || refreshing.value) return
  loadError.value = ''
  cacheNotice.value = ''
  loadCatalog({ refresh: true })
}

async function startCacheAll() {
  if (cacheBusy.value) return
  cachePosting.value = true
  cacheNotice.value = ''
  loadError.value = ''
  try {
    const state = await api.cacheAllLoraCatalog()
    if (state.error) loadError.value = state.error
    if (state.running) cacheWasRunning = true
    cacheState.value = state
    await loadCatalog({ refresh: true, silent: true })
  } catch (error) {
    loadError.value = `开始缓存失败：${error.message}`
  } finally {
    cachePosting.value = false
    if (props.modelValue) schedulePoll(600)
  }
}

watch(() => props.catalog, list => {
  if (activeGroup.value !== ALL_GROUP && !groups.value.some(g => g.key === activeGroup.value)) {
    activeGroup.value = ALL_GROUP
  }
  const valid = new Set(list.filter(item => item.previewUrl).map(item => item.id))
  const nextBroken = [...brokenIds.value].filter(id => valid.has(id))
  if (nextBroken.length !== brokenIds.value.size) brokenIds.value = new Set(nextBroken)
}, { deep: false })

watch(() => props.modelValue, open => {
  if (!open) {
    stopPoll()
    closedBefore = true
    return
  }
  closedBefore = false
  query.value = ''
  activeGroup.value = ALL_GROUP
  cacheNotice.value = ''
  loadError.value = ''
  stopPoll()
  loadCatalog({ refresh: true, silent: false })
}, { immediate: true })

onBeforeUnmount(stopPoll)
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
.lp-search {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1 1 240px;
  min-width: 0;
  height: 38px;
  padding: 0 10px;
  gap: 6px;
  color: var(--text-secondary);
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 10px;
  transition: border-color var(--dur-interaction, .15s) ease, box-shadow var(--dur-interaction, .15s) ease;
}
.lp-search:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(var(--accent-rgb), .14);
}
.lp-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  color: var(--text-bright);
  font-size: var(--fs-base, 14px);
  background: transparent;
  border: 0;
  outline: 0;
}
.lp-search input::-webkit-search-cancel-button { display: none; }
.lp-clear {
  flex: none;
  width: 22px;
  height: 22px;
  padding: 0;
  color: var(--text-secondary);
  font-size: 18px;
  line-height: 1;
  background: transparent;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
}
.lp-clear:hover { color: var(--text-bright); background: var(--bg-tertiary); }
.lp-icon-btn,
.lp-cache-btn {
  flex: none;
  height: 38px;
  color: var(--text-primary);
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
  transition: border-color var(--dur-interaction, .15s) ease, color var(--dur-interaction, .15s) ease;
}
.lp-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  padding: 0;
}
.lp-cache-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}
.lp-icon-btn:hover:not(:disabled),
.lp-cache-btn:hover:not(:disabled) {
  color: var(--accent);
  border-color: var(--accent);
}
.lp-icon-btn:disabled,
.lp-cache-btn:disabled { opacity: .55; cursor: default; }
.lp-icon-btn.is-spinning svg { animation: lp-spin .8s linear infinite; }
@keyframes lp-spin { to { transform: rotate(360deg); } }
.lp-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.lp-tab {
  padding: 5px 12px;
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.4;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  transition: background var(--dur-interaction, .15s) ease, color var(--dur-interaction, .15s) ease, border-color var(--dur-interaction, .15s) ease;
}
.lp-tab:hover { color: var(--text-bright); border-color: var(--accent); }
.lp-tab.is-active {
  color: #fff;
  background: var(--accent);
  border-color: var(--accent);
}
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
  transition: width .2s ease;
}
.lp-progress-text { color: var(--text-secondary); font-size: 12px; line-height: 1.4; }
.lp-status {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  color: var(--text-secondary);
  font-size: 12px;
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
  font-size: 12px;
  line-height: 1.5;
  background: color-mix(in srgb, var(--danger) 8%, var(--bg-primary));
  border: 1px solid color-mix(in srgb, var(--danger) 30%, var(--border));
  border-radius: 8px;
}
.lp-error-retry {
  color: var(--accent);
  font-size: 12px;
  text-decoration: underline;
  background: transparent;
  border: 0;
  cursor: pointer;
}
.lp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(142px, 1fr));
  gap: 12px;
  align-content: start;
}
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
.lp-card:hover:not(:disabled) {
  border-color: var(--accent);
  box-shadow: 0 4px 14px rgba(0, 0, 0, .12);
  transform: translateY(-1px);
}
.lp-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.lp-card.is-added {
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
.lp-source {
  position: absolute;
  top: 6px;
  left: 6px;
  max-width: calc(100% - 12px);
  padding: 2px 6px;
  overflow: hidden;
  color: #fff;
  font-size: 10px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
  background: rgba(0, 0, 0, .58);
  border-radius: 999px;
  backdrop-filter: blur(2px);
}
.lp-added-badge {
  position: absolute;
  right: 6px;
  bottom: 6px;
  padding: 2px 7px;
  color: #fff;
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
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.lp-path {
  overflow: hidden;
  color: var(--text-secondary);
  font-size: 11px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lp-empty {
  padding: 48px 16px;
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.6;
  text-align: center;
}
.lp-footer-info {
  margin-inline-end: auto;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.5;
}
@media (max-width: 560px) {
  .lp-header { padding: 8px 12px 10px; }
  .lp-grid { grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 9px; }
  .lp-cache-btn { padding: 0 9px; }
  .lp-footer-info { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .lp-card, .lp-progress span, .lp-tab { transition: none; }
  .lp-icon-btn.is-spinning svg { animation: none; }
}
</style>
