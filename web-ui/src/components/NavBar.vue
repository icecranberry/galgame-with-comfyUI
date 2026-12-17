<template>
  <nav class="nav-bar" aria-label="主导航" @dragend="resetDrag">
    <div class="nav-top" ref="navTopEl">
      <div class="nav-indicator" :style="indicatorStyle" aria-hidden="true"></div>
      <router-link v-for="(item, index) in navbarItems" :key="item.key" :to="item.path" custom v-slot="{ href, navigate }">
        <a
          :href="href" :data-nav="item.key" class="nav-item"
          :class="{ active: activeKey === item.key, dock: index === dock,
            'drop-before': over === item.key && dragging > index, 'drop-after': over === item.key && dragging < index }"
          :title="hint(item)" :aria-current="activeKey === item.key ? 'page' : undefined"
          draggable="true" @dragstart="startDrag($event, index)" @dragover="enter($event, item.key)"
          @drop="drop($event, index)" @click="follow($event, item, navigate)"
        >
          <div class="nav-icon-wrap">
            <nav-icon :item="item" />
            <span v-if="counts[item.key] > 0" class="nav-dot" :aria-label="counts[item.key] + ' 条未读'">
              {{ counts[item.key] > 99 ? '99+' : counts[item.key] }}
            </span>
            <span v-if="item.key === 'schedule' && scheduleStore.resetTask?.backgrounded" class="nav-reset-dot" title="日程重置中">
              <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="nav-reset-spin"><polyline points="23,4 23,10 17,10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></svg>
            </span>
            <span v-if="item.key === 'settings' && updateInfo.hasUpdate" class="nav-dot" aria-hidden="true"></span>
          </div>
          <span class="nav-label">{{ item.title }}</span>
        </a>
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted, inject } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useMomentsStore } from '../stores/moments.js'
import { useEventsStore } from '../stores/events.js'
import { useProactiveStore } from '../stores/notifications.js'
import { useScheduleStore } from '../stores/schedule.js'
import { useMailboxStore } from '../stores/mailbox.js'
import { useNewspaperStore } from '../stores/newspaper.js'
import { useMediaStore } from '../stores/media.js'
import { useUpdateStore } from '../stores/updateInfo.js'
import { startUnifiedStream, stopUnifiedStream } from '../stores/unifiedStream.js'
import NavIcon from './NavIcon.vue'
import { codePages } from '../stores/modCode.js'
import { navbarItems, navPreference, saveLayout, moved, withOrder } from '../stores/modNavigation.js'
import { activeNavKey } from '../utils/modNavigation.js'

const router = useRouter()
const route = useRoute()
const moments = useMomentsStore()
const events = useEventsStore()
const proactive = useProactiveStore()
const scheduleStore = useScheduleStore()
const mailbox = useMailboxStore()
const newspaper = useNewspaperStore()
const media = useMediaStore()
const mediaUnreadCount = computed(() => media.newPostCount + Number(newspaper.unread))
const updateInfo = useUpdateStore()

function handleMomentsClick() {
  if (route.path === '/moments') {
    moments.resetFilters()
    router.replace({ path: '/moments', query: {} })
    moments.requestScrollToTop()
  } else {
    router.push('/moments')
  }
}

function handleEventsClick() {
  if (route.path === '/events') {
    events.requestScrollToTop()
  } else {
    router.push('/events')
  }
}

function handleMediaClick() {
  if (route.path === '/media') media.requestRefresh()
}

function handleScheduleClick() {
  // 如果已在日程页且后台有重置任务，重新打开进度弹窗
  if (route.path.startsWith('/schedule') && scheduleStore.resetTask?.backgrounded) {
    scheduleStore.showResetTask()
  } else {
    router.push('/schedule')
  }
}

const toast = inject('toast', null)
const counts = computed(() => ({
  chat: proactive.unreadCount, moments: moments.newPostCount, events: events.newEventCount,
  media: mediaUnreadCount.value, tavern: mailbox.unreadCount,
}))
const activeKey = computed(() => activeNavKey(route, codePages.value))
const dock = computed(() => {
  const items = navbarItems.value
  if (items.at(-1)?.key !== 'settings') return -1
  return items.at(-2)?.key === 'games' ? items.length - 2 : items.length - 1
})
function hint(item) {
  if (item.key === 'settings' && updateInfo.hasUpdate) return '设置 · 有新版本'
  if (item.key === 'media' && counts.value.media) return '媒体有 ' + counts.value.media + ' 条未读更新'
  return item.builtin ? item.hint : item.title + ' · ' + item.id
}

function follow(event, item, navigate) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return navigate(event)
  const action = { moments: handleMomentsClick, events: handleEventsClick, schedule: handleScheduleClick }[item.key]
  if (action) {
    event.preventDefault()
    action()
  } else {
    if (item.key === 'media') handleMediaClick()
    navigate(event)
  }
}

const dragging = ref(-1), over = ref('')
function resetDrag() { dragging.value = -1; over.value = '' }
function startDrag(event, index) {
  dragging.value = index
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.setData('text/plain', navbarItems.value[index].key)
}
function enter(event, key) {
  if (dragging.value < 0) return
  event.preventDefault()
  event.dataTransfer.dropEffect = 'move'
  over.value = key
}
function drop(event, index) {
  if (dragging.value < 0) return
  event.preventDefault()
  const order = moved(navbarItems.value, dragging.value, index)
  resetDrag()
  if (!order) return
  try { saveLayout(withOrder(navPreference.value, 'main', order)) }
  catch (error) { toast?.(error.message) }
}

const navTopEl = ref(null)
const indicatorStyle = ref({ opacity: 0 })
function updateIndicator() {
  const wrap = navTopEl.value
  if (!wrap) return
  const item = [...wrap.querySelectorAll('[data-nav]')].find(el => el.dataset.nav === activeKey.value)
  if (!item) { indicatorStyle.value = { opacity: 0 }; return }
  const top = item.offsetTop, height = item.offsetHeight
  indicatorStyle.value = { opacity: 1, transform: 'translateY(' + top + 'px)', height: height + 'px' }
  if (top < wrap.scrollTop) wrap.scrollTop = top
  else if (top + height > wrap.scrollTop + wrap.clientHeight) wrap.scrollTop = top + height - wrap.clientHeight
}

watch([activeKey, () => navbarItems.value.map(item => item.key).join('|')], () => {
  resetDrag()
  nextTick(updateIndicator)
})
let observer

onMounted(() => {
  nextTick(updateIndicator)
  observer = new ResizeObserver(updateIndicator)
  observer.observe(navTopEl.value)
  window.addEventListener('resize', updateIndicator)
  window.addEventListener('linshe:route-reselected', handleRouteReselected)
  media.connectSSE()
  startUnifiedStream()
  moments.connectSSE()
  events.connectSSE()
  mailbox.startPolling()
  newspaper.startPolling()
})

function handleRouteReselected(event) {
  if (event.detail?.route === '/moments') handleMomentsClick()
  if (event.detail?.route === '/media') handleMediaClick()
}

onUnmounted(() => {
  observer?.disconnect()
  window.removeEventListener('resize', updateIndicator)
  window.removeEventListener('linshe:route-reselected', handleRouteReselected)
  stopUnifiedStream()
  moments.disconnectSSE()
  media.disconnectSSE()
  events.disconnectSSE()
  mailbox.stopPolling()
  newspaper.stopPolling()
})
</script>

<style scoped>
.nav-bar {
  width: 75px;
  min-width: 75px;
  height: 100%;
  min-height: 0;
  background: var(--glass-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-right: 1px solid var(--glass-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  z-index: 10;
  user-select: none;
}

.nav-top {
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
}
.nav-top::-webkit-scrollbar { display: none; }
.nav-item.dock { margin-top: auto; }
.nav-item.drop-before::before, .nav-item.drop-after::after {
  position: absolute;
  content: '';
  left: 5px;
  right: 5px;
  height: 3px;
  background: var(--accent);
  border-radius: var(--radius-full);
}
.nav-item.drop-before::before { top: -5px; }
.nav-item.drop-after::after { bottom: -5px; }

/* ── 游戏菜单式滑动指示器 ── */
.nav-indicator {
  position: absolute;
  left: 5px;
  right: 5px;
  top: 0;
  border-radius: 14px;
  border: 1.5px solid transparent;
  background: color-mix(in srgb, var(--accent) 13%, transparent);
  border-color: color-mix(in srgb, var(--accent) 22%, transparent);
  pointer-events: none;
  transition:
    transform 0.38s var(--ease-spring),
    height 0.38s var(--ease-spring),
    background-color var(--dur-base) ease,
    border-color var(--dur-base) ease,
    opacity var(--dur-base) ease;
}

.nav-item {
  display: flex;
  align-items: center;
  position: relative;
  flex: none;
  flex-direction: column;
  gap: 4px;
  width: 65px;
  padding: 10px 6px;
  border-radius: 12px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color .3s ease, background-color .3s ease;
  cursor: pointer;
}

.nav-item:hover {
  background: rgba(var(--accent-rgb), 0.08);
  color: var(--text-bright);
}

.nav-item.active {
  color: var(--accent);
  font-weight: 600;
}
.nav-item.active .nav-label {
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
}

.nav-label {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
}

.nav-icon-wrap {
  position: relative;
  display: flex;
}

.nav-dot {
  position: absolute;
  top: -5px;
  right: -8px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 10px;
  background: var(--danger);
  border: 1.5px solid rgba(255, 255, 255, 0.8);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  line-height: 13px;
  text-align: center;
  white-space: nowrap;
  animation: cel-jelly 0.45s var(--ease-spring) both;
}



/* 日程重置后台指示器 */
.nav-reset-dot {
  position: absolute;
  top: -4px;
  right: -7px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(var(--accent-rgb), 0.15);
  border: 1.5px solid var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  animation: cel-jelly 0.45s var(--ease-spring) both;
}
.nav-reset-spin {
  animation: nav-reset-rotate 1.2s linear infinite;
}
@keyframes nav-reset-rotate { to { transform: rotate(360deg); } }

/* 移动端隐藏 NavBar */
@media (max-width: 767px) {
  .nav-bar {
    display: none;
  }
}
</style>
