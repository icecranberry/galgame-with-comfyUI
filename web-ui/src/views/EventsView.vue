<template>
  <div class="events-page" ref="pageEl">
    <!-- 标题栏 -->
    <div class="events-topbar" :class="{ 'header-hidden': isMobile && !headerVisible }" ref="topbarEl">
      <div class="topbar-title" @click="isMobile && toggleMobileSidebar?.()" :class="{ 'is-clickable': isMobile }">
        <span>奇遇</span>
      </div>
      <div class="topbar-actions">
        <div class="lib-gear" role="button" tabindex="0" @keydown.enter.prevent="libraryOpen = true" @keydown.space.prevent="libraryOpen = true" @click="libraryOpen = true" title="事件库管理"><gear-icon :size="18" /></div>
        <div class="btn-post" role="button" tabindex="0" :class="{ 'is-disabled': stirring }" :aria-disabled="stirring" @click.stop="!stirring && (showPicker = !showPicker)" @keydown.enter.prevent.stop="!stirring && (showPicker = !showPicker)" @keydown.space.prevent.stop="!stirring && (showPicker = !showPicker)">
          {{ stirring ? '扰动中' : '🎬 扰动世界线' }}
        </div>
      </div>
    </div>

    <!-- 角色选择器 -->
    <Transition name="picker-fade">
      <div v-if="showPicker" ref="pickerRef" class="picker-dropdown" @click.stop>
        <div class="picker-title">选择触发奇遇的角色：</div>
        <linshe-switch v-model="participate" aria-label="我也参与" on-text="我也参与" off-text="我也参与" />
        <div v-for="c in characters" :key="c.id" class="picker-item" @click="triggerGenerate(c)">
          <div class="picker-avatar" :style="c.avatar_path ? { backgroundImage: `url(${c.avatar_path})`, backgroundSize:'cover', backgroundPosition:'center' } : { background: 'var(--accent)' }">
            {{ c.avatar_path ? '' : c.display_name?.charAt(0) }}
          </div>
          <span>{{ c.display_name }}</span>
        </div>
      </div>
    </Transition>

    <!-- 自定义事件弹窗 -->
    <linshe-modal v-model="showCustomModal" :title="`为 ${selectedCharacter?.display_name || ''} 触发奇遇`">
      <linshe-input
        type="textarea"
        v-model="customEventText"
        class="custom-modal-input"
        placeholder="输入事件动机，让角色按你的想法展开故事…（留空直接点「随机奇遇」）"
        rows="4"
      />
      <div class="custom-modal-actions">
        <linshe-button variant="secondary" class="btn-random" @click="confirmGenerate(false)" :disabled="stirring">
          🎲 随机奇遇
        </linshe-button>
        <linshe-button variant="primary" class="btn-custom" @click="confirmGenerate(true)" :disabled="stirring || !customEventText.trim()">
          开始推演
        </linshe-button>
      </div>
    </linshe-modal>

    <!-- 事件库管理弹窗 -->
    <LibraryModal v-model="libraryOpen" type="event-types" @published="store.loadEvents()" />
    <EventCard v-if="linkedEvent" :key="`town-story:${linkedEvent.id}`" :event="linkedEvent" initial-open
      @updated="onEventUpdated" @closed="closeLinkedEvent" @meet="returnToTown" />

    <!-- 可滚动内容区 -->
    <div class="events-scroll" @scroll.passive="onScroll" @wheel.passive="onPageWheel" @touchmove.passive="onPageTouchMove" ref="scrollEl">

    <!-- 活跃事件瀑布流 -->
    <div class="events-content">
      <div v-if="store.loading" class="events-loading">
        <div class="loading-spinner-lg"></div>
        <span>加载中…</span>
      </div>

      <template v-else-if="store.filteredActive.length > 0">
        <div class="waterfall-row" :style="{ '--cols': colCount }">
          <div v-for="(col, ci) in activeColumns" :key="ci" class="waterfall-col stagger">
            <div v-for="evt in col" :key="evt.id">
              <EventCard :event="evt" @letter="openLinkedEvent" @meet="returnToTown" @updated="onEventUpdated" @avatar="(character, event) => avatarMenu?.open(character, event)" />
              <linshe-button v-if="evt.town_origin" variant="link" size="sm" @click="returnToTown()">来自{{ evt.town_origin.sourceName }}的线索 · 回到小镇</linshe-button>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="events-empty">
        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
        <span>暂无奇遇</span>
        <span class="empty-hint">等待角色们的故事展开…</span>
      </div>
    </div>

    <!-- 往期奇遇 -->
    <div v-if="store.history.length > 0" class="history-section">
      <div class="history-header" @click="showHistory = !showHistory">
        <span>📋 往期奇遇 ({{ store.filteredHistory.length }})</span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
          :class="{ rotated: showHistory }">
          <polyline points="6,9 12,15 18,9" />
        </svg>
      </div>
      <Transition name="slide-down">
        <div v-if="showHistory">
          <!-- 历史奇遇筛选条 -->
          <div class="history-filter-bar">
            <div class="filter-scroll" @wheel="scrollHorizontalOnWheel">
              <div class="filter-avatar filter-all" :class="{ active: store.filterCharacterId === null && !store.filterEngaged }" @click="store.setFilter(null)">全部</div>
              <div class="filter-avatar filter-heart" :class="{ active: store.filterEngaged }" @click="store.toggleFilterEngaged()" title="只看参与过的">
                <svg viewBox="0 0 24 24" width="18" height="18" :fill="store.filterEngaged ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <div
                v-for="ch in charactersWithEvents"
                :key="ch.character_id"
                class="filter-avatar"
                :class="{ active: store.filterCharacterId === ch.character_id && !store.filterEngaged }"
                @click="store.setFilter(ch.character_id)"
              >
                <img v-if="ch.avatar_path" :src="ch.avatar_path" class="filter-avatar-img" alt="" />
                <span v-else>{{ ch.display_name?.charAt(0) || '?' }}</span>
              </div>
            </div>
          </div>
          <div v-if="!store.filteredHistory.length" class="history-empty">{{ store.filterEngaged ? '— 还没有参与过的奇遇 —' : '— 没有符合筛选的奇遇 —' }}</div>
          <div class="waterfall-row" :style="{ '--cols': colCount }">
            <div v-for="(col, ci) in historyColumns" :key="'hc_' + ci" class="waterfall-col">
              <div v-for="eh in col" :key="'h_' + eh.id">
                <EventCard :event="eh" @meet="returnToTown" :conclusion="eh.conclusion" compact @avatar="(character, event) => avatarMenu?.open(character, event)" />
                <linshe-button v-if="eh.town_origin" variant="link" size="sm" @click="returnToTown()">来自{{ eh.town_origin.sourceName }}的线索 · 回到小镇</linshe-button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    </div><!-- /events-scroll -->
    <CharacterAvatarMenu ref="avatarMenu" />
  </div>
</template>

<script setup>
import LinsheSwitch from '../components/ui/LinsheSwitch.vue'
const participate = ref(false)
import { ref, computed, onMounted, onUnmounted, watch, inject } from 'vue'
import { scrollHorizontalOnWheel } from '../utils/horizontalScroll.js'
import { useRouter, useRoute } from 'vue-router'
import { useEventsStore } from '../stores/events.js'
import { useChatStore } from '../stores/chat.js'
import * as api from '../api/index.js'
import EventCard from '../components/EventCard.vue'
import CharacterAvatarMenu from '../components/CharacterAvatarMenu.vue'
import LinsheModal from '../components/ui/LinsheModal.vue'
import LibraryModal from '../components/LibraryModal.vue'
import LinsheButton from '../components/ui/LinsheButton.vue'
import LinsheInput from '../components/ui/LinsheInput.vue'
import GearIcon from '../components/GearIcon.vue'

const store = useEventsStore()
const router = useRouter(), route = useRoute()
// 回信后活跃记录会先被移除，历史记录稍后才返回。保留原卡直到淡出完成，避免重新弹开。
const linkedEvent = computed(previous => {
  const id = route.query.event
  if (!id) return
  const event = store.activeEvents.find(e => String(e.id) === id) || store.history.find(e => String(e.id) === id)
  if (!event && previous?.id === id && previous.narrative?.invitation && (previous.processing || store.loading)) return previous
  return event
})
function openLinkedEvent(id) {
  router.replace({ query: { ...route.query, event: id } })
}
function closeLinkedEvent() { const query = { ...route.query }; delete query.event; router.replace({ query }) }
function returnToTown(eventId) {
  router.push({ path: '/town', query: eventId ? { outing: String(eventId) } : {} })
}
const chat = useChatStore()
const showHistory = ref(false)
const showPicker = ref(false)
const libraryOpen = ref(false)
const pickerRef = ref(null)
const stirring = ref(false)
const pageEl = ref(null)
const scrollEl = ref(null)
const topbarEl = ref(null)
const avatarMenu = ref(null)

const characters = computed(() => chat.characters.filter(c => !c.events_disabled).sort((a, b) => (a.display_name || '').localeCompare(b.display_name || '', 'zh-CN')))

// 筛选条：有事件的角色头像（活跃+历史合并去重）
const charactersWithEvents = computed(() => {
  const map = new Map()
  for (const e of [...store.activeEvents, ...store.history]) {
    if (!e.character_id || map.has(e.character_id)) continue
    map.set(e.character_id, {
      character_id: e.character_id,
      display_name: e.display_name,
      avatar_path: e.avatar_path,
    })
  }
  return Array.from(map.values())
})

const historyColumns = computed(() => splitColumns(store.visibleHistory, colCount.value))

const winWidth = ref(window.innerWidth)

function onResize() { winWidth.value = window.innerWidth }
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => window.removeEventListener('resize', onResize))
onUnmounted(api.leaveTownPage)

const colCount = computed(() => {
  if (winWidth.value >= 1400) return 4
  if (winWidth.value >= 1000) return 3
  if (winWidth.value >= 640) return 2
  return 1
})

function splitColumns(items, n) {
  const cols = Array.from({ length: n }, () => [])
  items.forEach((item, i) => cols[i % n].push(item))
  return cols
}

const activeColumns = computed(() => splitColumns(store.filteredActive, colCount.value))

const setTopbarVisible = inject?.('setTopbarVisible', null)
const isMobile = inject('isMobile')
const toggleMobileSidebar = inject('toggleMobileSidebar')
const toastFn = inject('toast')

onMounted(async () => {
  store.isViewingEvents = true
  store.filterCharacterId = null
  await store.loadEvents()
  store.connectSSE()
})

onUnmounted(() => {
  store.isViewingEvents = false
  // 离开奇遇页面时从 DB 同步红点计数，弥补离开前被跳过的 SSE event_update
  store.refreshUnreadCount()
  // 注意：不在此处断开 SSE，NavBar 的 onMounted 已经建立了连接。
  // 如果在卸载时断开，用户离开奇遇页面后红点将永远不再更新。
  // 朋友圈 (MomentsView) 也是同样的设计。
})

watch(() => store.scrollToTopSignal, async () => {
  await store.loadEvents()
  if (scrollEl.value) scrollEl.value.scrollTop = 0
})

function onEventUpdated({ concluded }) {
  if (concluded) store.loadEvents()
}

function onClickOutside(e) {
  if (pickerRef.value && !pickerRef.value.contains(e.target)) {
    showPicker.value = false
  }
}
onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))

const showCustomModal = ref(false)
const selectedCharacter = ref(null)
const customEventText = ref('')

function triggerGenerate(c) {
  showPicker.value = false
  selectedCharacter.value = c
  customEventText.value = ''
  showCustomModal.value = true
}

async function confirmGenerate(useCustom) {
  if (stirring.value) return
  const c = selectedCharacter.value
  if (!c) return

  stirring.value = true
  showCustomModal.value = false
  try {
    const customPrompt = useCustom ? customEventText.value.trim() : null
    const result = await api.generateEvent(c.id, null, customPrompt, participate.value)
    participate.value = false
    if (result.error) { toastFn(result.message || result.error, 'error'); return }
    store.loadEvents()
  } catch (err) {
    console.error('[EventsView] generate error:', err)
  } finally {
    stirring.value = false
  }
}

const headerVisible = ref(true)
let lastScrollTop = 0

// 滚动到底部后继续滚轮 → 自动展开往期奇遇（PC）
function onPageWheel(e) {
  if (showHistory.value || !scrollEl.value || e.deltaY <= 0) return
  const el = scrollEl.value
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 5) {
    showHistory.value = true
  }
}

// 滑动到底部后继续上划 → 自动展开往期奇遇（移动端）
function onPageTouchMove(e) {
  if (showHistory.value || !scrollEl.value) return
  const el = scrollEl.value
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 5) {
    showHistory.value = true
  }
}

function onScroll() {
  const el = scrollEl.value
  if (!el) return

  if (isMobile) {
    const delta = el.scrollTop - lastScrollTop
    if (el.scrollTop > 60 && delta > 8) {
      headerVisible.value = false
    } else if (delta < -4) {
      headerVisible.value = true
    }
    lastScrollTop = el.scrollTop
  }

  // 滚动加载更多历史（API 分页）
  if (showHistory.value && store.historyHasMore && scrollEl.value) {
    const el2 = scrollEl.value
    if (el2.scrollTop + el2.clientHeight >= el2.scrollHeight - 300) {
      store.loadMoreHistory()
    }
  }
}

</script>

<style scoped>
.events-page {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh; height: 100dvh;
  overflow: hidden;
  background: transparent;
  position: relative;
}

/* ── 标题栏 ── */
.events-topbar {
  padding: 14px 24px;
  border-bottom: 1px solid var(--glass-border);
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  display: flex; align-items: center; justify-content: space-between;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}
.header-hidden { transform: translateY(-100%); }
.topbar-title { display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 700; color: var(--text-bright); }
.topbar-title.is-clickable { cursor: pointer; }

/* ── 可滚动内容区 ── */
.events-scroll {
  flex: 1; overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 40px;
}
.topbar-badge { font-size: 12px; background: var(--danger); color: var(--on-accent); min-width: 20px; height: 20px; border-radius: 10px; display: flex; align-items: center; justify-content: center; padding: 0 6px; }

/* 顶栏右侧按钮组（齿轮 + 扰动世界线） */
.topbar-actions { display: flex; align-items: center; gap: 10px; }
.lib-gear {
  width: 34px; height: 34px; border-radius: 50%;
  border: 2px solid transparent;
  background: rgba(var(--accent-rgb), 0.08);
  color: var(--accent);
  font-size: 18px; line-height: 1;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex; align-items: center; justify-content: center;
  user-select: none;
}
.lib-gear:hover {
  border-color: rgba(var(--accent-rgb), 0.55);
  box-shadow: 0 3px 20px rgba(var(--accent-rgb), 0.10);
  transform: rotate(30deg);
}

/* 扰动世界线按钮 — 和朋友圈一致 */
.btn-post {
  padding: 8px 22px;
  border-radius: 14px;
  border: 2px solid transparent;
  background: var(--grad-soft);
  background-size: 200% 200%;
  color: var(--accent);
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  user-select: none;
}
.btn-post:hover:not(.is-disabled) {
  border: 2px solid rgba(var(--accent-rgb), 0.55);
  box-shadow: 0 3px 20px rgba(var(--accent-rgb), 0.10);
  color: #a85545;
  animation: waterflow 1s ease-in-out infinite;
}
@keyframes waterflow {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}
.btn-post.is-disabled { opacity: 0.4; cursor: not-allowed; }

/* 角色选择器 — 和朋友圈一致 */
.picker-dropdown {
  position: absolute;
  top: 54px; right: 24px;
  z-index: 100;
  background: var(--popover-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 14px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
  padding: 12px;
  min-width: 200px;
  max-height: 400px;
  overflow-y: auto;
}
.picker-title { font-size: 12px; color: var(--text-secondary); padding: 4px 8px 8px; }
.picker-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: 10px;
  cursor: pointer; font-size: 14px; color: var(--text-primary);
  transition: background 0.15s;
}
.picker-item:hover { background: rgba(var(--accent-rgb),0.08); }
.picker-avatar {
  width: 32px; height: 32px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: var(--on-accent); font-size: 14px; font-weight: 700; flex-shrink: 0;
}
.picker-fade-enter-active { transition: all 0.2s cubic-bezier(0.4,0,0.2,1); }
.picker-fade-leave-active { transition: all 0.15s cubic-bezier(0.4,0,0.2,1); }
.picker-fade-enter-from, .picker-fade-leave-to { opacity: 0; transform: translateY(-8px); }

.custom-modal-input {
  width: 100%; box-sizing: border-box;
  padding: 14px;
  min-height: 80px;
}
.custom-modal-actions {
  display: flex; gap: 12px; margin-top: 18px;
}
.btn-random, .btn-custom {
  flex: 1; padding: 12px 0;
}

.modal-fade-enter-active { transition: all 0.2s cubic-bezier(0.4,0,0.2,1); }
.modal-fade-leave-active { transition: all 0.15s cubic-bezier(0.4,0,0.2,1); }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }

/* ── 筛选条（朋友圈同款）── */
.filter-scroll {
  display: flex; gap: 12px; align-items: center;
  overflow-x: auto; -webkit-overflow-scrolling: touch;
  padding: 8px 6px; margin: -8px -6px 0;
  scrollbar-width: none;
}
.filter-scroll::-webkit-scrollbar { display: none; }
.filter-avatar {
  flex-shrink: 0;
  width: 54px; height: 54px;
  box-sizing: border-box;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  opacity: 0.55;
  border: 2px solid var(--glass-border);
  font-size: 20px; font-weight: 700;
  color: var(--on-accent);
  transition: opacity 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  user-select: none;
  background: var(--accent);
}
.filter-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
  display: block;
}
.filter-avatar.active {
  opacity: 1;
  border-color: var(--accent);
  transform: scale(1.08);
  box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.25);
}
.filter-avatar:hover:not(.active) {
  opacity: 0.85;
  border-color: var(--text-secondary);
}
.filter-all {
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-size: 12px;
  width: 54px; height: 54px;
  font-weight: 600;
  opacity: 0.7;
}
.filter-all.active {
  background: var(--accent);
  color: var(--on-accent);
  border-color: var(--accent);
  opacity: 1;
}
.filter-heart {
  background: var(--bg-secondary);
  color: var(--text-secondary);
  opacity: 0.7;
}
.filter-heart.active {
  background: rgba(255, 77, 79, 0.12);
  color: #ff4d6d;
  border-color: #ff4d6d;
  opacity: 1;
}

/* ── 瀑布流 ── */
.events-content { padding: 12px; }

.waterfall-row {
  display: flex; gap: 14px; align-items: flex-start;
}
.waterfall-col {
  flex: 1; min-width: 0;
  display: flex; flex-direction: column; gap: 14px;
}

.events-loading {
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  padding: 80px 20px; color: var(--text-secondary);
}
.loading-spinner-lg { width: 32px; height: 32px; border: 3px solid rgba(var(--accent-rgb),0.15); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.events-empty {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  padding: 80px 20px; color: var(--text-secondary); font-size: 15px;
}
.empty-hint { font-size: 13px; opacity: 0.5; }

/* ── 往期奇遇 ── */
.history-section { padding: 0 12px 24px; }
.history-empty { padding: 24px 0; text-align: center; font-size: 13px; color: var(--text-secondary); }
.history-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 4px; font-size: 14px; color: var(--text-secondary); cursor: pointer;
  border-top: 1px solid var(--tint-subtle);
}
.history-header svg { transition: transform 0.3s; }
.history-header svg.rotated { transform: rotate(180deg); }

/* 历史奇遇筛选条 */
.history-filter-bar { padding: 10px 0; }

.slide-down-enter-active, .slide-down-leave-active { transition: all 0.25s ease; overflow: hidden; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; max-height: 0; }
.slide-down-enter-to, .slide-down-leave-from { opacity: 1; max-height: 800px; }

@media (max-width: 767px) {
  .events-topbar {
    padding: 12px 16px;
    position: absolute; top: 0; left: 0; right: 0; z-index: 20;
  }
  .events-scroll { padding: 80px 10px 8px; }
  .events-content { padding: 0; }
  .waterfall-row { gap: 6px; }
  .waterfall-col { gap: 6px; }
  .history-section { padding: 0 8px 20px; }
}
</style>
