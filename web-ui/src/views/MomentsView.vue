<template>
  <div class="moments-view">
    <!-- 顶栏 -->
    <div class="moments-header" :class="{ 'header-hidden': isMobile && !headerVisible }">
      <span class="moments-title" @click="isMobile && toggleMobileSidebar()" :class="{ 'is-clickable': isMobile }">朋友圈</span>
      <div class="topbar-actions">
        <linshe-button
          variant="icon" tone="surface" size="sm" :title="resumeExport ? '返回投稿导出' : '投稿导出'"
          :aria-label="resumeExport ? '返回投稿导出' : '投稿导出'" :disabled="moments.loading" @click="openExport"
        >
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
          </svg>
        </linshe-button>
        <div class="lib-gear" role="button" tabindex="0" @keydown.enter.prevent="libraryOpen = true" @keydown.space.prevent="libraryOpen = true" @click="libraryOpen = true" title="话题库管理"><gear-icon :size="18" /></div>
        <div class="btn-post" role="button" tabindex="0" :class="{ 'is-disabled': backfillRunning || backfillSubmitting }" :aria-disabled="backfillRunning || backfillSubmitting" @click.stop="startBackfill" @keydown.enter.prevent.stop="startBackfill" @keydown.space.prevent.stop="startBackfill">{{ backfillRunning || backfillSubmitting ? '补发中' : '补发动态' }}</div>
        <div class="btn-post" role="button" tabindex="0" :class="{ 'is-disabled': genPending }" :aria-disabled="genPending" @click.stop="!genPending && (showPicker = !showPicker)" @keydown.enter.prevent.stop="!genPending && (showPicker = !showPicker)" @keydown.space.prevent.stop="!genPending && (showPicker = !showPicker)">
          {{ genPending ? '扰动中' : '🎬 扰动世界线' }}
        </div>
      </div>
    </div>

    <!-- 角色选择器 -->
    <Transition name="picker-fade">
      <div v-if="showPicker" ref="pickerRef" class="picker-dropdown" @click.stop>
        <div class="picker-title">选择发朋友圈的角色：</div>
        <linshe-switch v-model="participate" aria-label="我也参与" on-text="我也参与" off-text="我也参与" />
        <div v-if="!characters.length" class="picker-empty">
          还没有角色，先去酒馆招募吧。
        </div>
        <div
          v-for="c in characters"
          :key="c.id"
          class="picker-item"
          @click="triggerGenerate(c)"
        >
          <div
            class="picker-avatar"
            :style="c.avatar_path ? { backgroundImage: `url(${c.avatar_path})`, backgroundSize:'cover', backgroundPosition:'center' } : { background: 'var(--accent)' }"
          >
{{ c.avatar_path ? '' : c.display_name.charAt(0) }}
</div>
          <span>{{ c.display_name }}</span>
        </div>
      </div>
    </Transition>

    <!-- 话题库管理弹窗 -->
    <LibraryModal v-model="libraryOpen" type="topics" @published="moments.loadPosts()" />

    <!-- 内容区 -->
    <moment-timeline v-if="!isMobile" :rows="moments.filteredPosts" :active="pendingDay || activeDay" @jump="jump" />
    <div ref="scrollContainer" class="moments-feed" @scroll.passive="onScroll">
      <!-- 用户自己发朋友圈：文字 + 粘贴/上传图片 -->
      <div class="moments-composer-wrap">
        <UserMomentComposer />
        <mod-slot name="moments" />
      </div>

      <!-- 「赞过」可以与任意作者叠加，头像与名字共用点击区域。 -->
      <div class="moments-filter-bar" v-memo="[filterItems, failedAvatars.size]">
        <div ref="filterScroll" class="filter-scroll" role="group" aria-label="筛选朋友圈" @wheel="onFilterWheel">
          <div
            v-for="item in filterItems"
            :key="item.key"
            class="filter-item"
            :class="{ active: item.active, 'filter-liked': item.key === 'liked' }"
            role="button"
            tabindex="0"
            :aria-pressed="item.active"
            :title="item.name"
            @click="selectFilter(item.key)"
            @keydown.enter.prevent="selectFilter(item.key)"
            @keydown.space.prevent="selectFilter(item.key)"
          >
            <span class="filter-avatar" :class="{ 'filter-symbol': item.key === 'all' || item.key === 'liked' }" aria-hidden="true">
              <svg v-if="item.key === 'all'" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="3" width="7" height="7" rx="2" />
                <rect x="14" y="3" width="7" height="7" rx="2" />
                <rect x="3" y="14" width="7" height="7" rx="2" />
                <rect x="14" y="14" width="7" height="7" rx="2" />
              </svg>
              <svg v-else-if="item.key === 'liked'" viewBox="0 0 24 24" width="21" height="21" :fill="item.active ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <img
                v-else-if="item.avatar && !failedAvatars.has(item.avatar)"
                :src="item.avatar"
                class="filter-avatar-img"
                :class="{ 'is-npc-portrait': item.npc }"
                alt=""
                @error="failedAvatars.add(item.avatar)"
              />
              <span v-else>{{ item.name.charAt(0) }}</span>
            </span>
            <span class="filter-name">{{ item.name }}</span>
          </div>
        </div>
      </div>

      <!-- 滚动时保留同一列表和相邻卡片，只有日期跳转或切换筛选才做整体过渡。 -->
      <div ref="list" class="moments-list" :style="padding">
        <MomentCard
          v-for="post in visible"
          :key="post.id"
          :post="post"
          @preview="onPreview"
          @copy-card="onCopyCard"
          @share="onShare"
          @avatar="(character, event) => avatarMenu?.open(character, event)"
        />
      </div>
      <div v-if="moments.loading && !visible.length" class="load-more">加载中...</div>
      <div v-else-if="!moments.filteredPosts.length && moments.filterLiked" class="load-more">
        {{ moments.filterUser || moments.filterCharacterId !== null ? '没有符合筛选条件的动态' : '还没有赞过的动态' }}
      </div>
      <div v-else-if="!moments.filteredPosts.length && moments.filterUser" class="load-more">还没有发过朋友圈</div>
      <div v-else-if="!moments.filteredPosts.length && moments.filterCharacterId !== null" class="load-more">该角色还没有发过朋友圈</div>
      <div v-else-if="moments.filteredPosts.length" class="load-more">— 没有更多了 —</div>
    </div>
    <div v-if="moments.loadError || failed" class="feed-retry">
      <linshe-button size="sm" @click="moments.loadError ? moments.loadPosts() : retry()">重新加载动态</linshe-button>
    </div>

    <!-- 图片预览 -->
    <ImageLightbox
      :visible="!!previewImg"
      :imgs="previewImg?.imgs || []"
      :index="previewImg?.index || 0"
      @hide="previewImg = null"
    />

    <!-- 分享卡片 -->
    <ShareCard
      v-if="sharePost"
      :post="sharePost"
      :image="shareImage"
      :visible="true"
      @close="onShareClose"
    />
    <linshe-button v-if="resumeExport && !exportOpen" class="return-export" size="sm" @click="openExport">返回投稿导出</linshe-button>
    <MomentExportModal
      v-if="exportMounted" ref="exportDialog" :visible="exportOpen"
      @close="exportOpen = false" @locate="locatePost" @after-leave="afterExportLeave"
    />
    <CharacterAvatarMenu ref="avatarMenu" />
  </div>
</template>

<script setup>
import LinsheSwitch from '../components/ui/LinsheSwitch.vue'
const participate = ref(false)
import { ref, computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, inject, watch } from 'vue'
import { useMomentsStore } from '../stores/moments.js'
import { useChatStore } from '../stores/chat.js'
import { useRoute } from 'vue-router'
import { loadUserConfig, loadUserAvatar, userAvatar } from '../userConfig.js'
import MomentCard from '../components/MomentCard.vue'
import MomentTimeline from '../components/MomentTimeline.vue'
import LinsheButton from '../components/ui/LinsheButton.vue'
import { useMomentWindow } from '../composables/useMomentWindow.js'
import CharacterAvatarMenu from '../components/CharacterAvatarMenu.vue'
import UserMomentComposer from '../components/UserMomentComposer.vue'
import ShareCard from '../components/ShareCard.vue'
import ImageLightbox from '../components/ImageLightbox.vue'
import LibraryModal from '../components/LibraryModal.vue'
import GearIcon from '../components/GearIcon.vue'
import ModSlot from '../components/mods/ModSlot.vue'

import { useImageEditTasksStore } from '../stores/imageEditTasks.js'
import { backfillMoments } from '../api/index.js'
import { scrollHorizontalOnWheel } from '../utils/horizontalScroll.js'
import { copyCard, copyErrorMessage } from '../utils/momentExport/batch.js'

const MomentExportModal = defineAsyncComponent(() => import('../components/MomentExportModal.vue'))

const taskStore = useImageEditTasksStore()
const toast = inject('toast', null)
const confirm = inject('confirm')
const backfillSubmitting = ref(false)
const backfillRunning = computed(() => taskStore.tasks.some(t => t.action === 'moment_backfill' && t.status === 'running'))
async function startBackfill() {
  if (backfillSubmitting.value || backfillRunning.value) return
  backfillSubmitting.value = true
  try {
    const accepted = await confirm({
      title: '补发动态',
      message: '是否补全今日所有角色未发的朋友圈？（如果已经挂机一整天了那就不需要）',
      okText: '是',
      cancelText: '否',
      danger: false,
    })
    if (!accepted || backfillRunning.value) return
    await backfillMoments()
    await taskStore.refresh()
  } catch (err) { toast?.(err.message || '补发启动失败', 'error') }
  finally { backfillSubmitting.value = false }
}

const moments = useMomentsStore()
const chat = useChatStore()
const route = useRoute()
const isMobile = inject('isMobile')
const toggleMobileSidebar = inject('toggleMobileSidebar')

const showPicker = ref(false)
const pickerRef = ref(null)
const genPending = ref(false)
const libraryOpen = ref(false)
// 灯箱状态：多图帖子可带整组图 + 起始下标，双图朋友圈能在灯箱里继续左右翻
const previewImg = ref(null)
const sharePost = ref(null)
// 分享用图：以朋友圈里摊在最前面的那张为准（分享图只出一张）
const shareImage = ref('')
const scrollContainer = ref(null)
const avatarMenu = ref(null)
const filterScroll = ref(null)
const failedAvatars = ref(new Set())
const list = ref(null)
const { visible, activeDay, pendingDay, padding, failed, jump, schedule, retry } = useMomentWindow(moments, scrollContainer, list)
const exportMounted = ref(false), exportOpen = ref(false), resumeExport = ref(false), exportDialog = ref(null)
let targetPost = null
function openExport() {
  resumeExport.value = false
  exportMounted.value = exportOpen.value = true
}
function locatePost(id, index) {
  targetPost = { id, index }
  resumeExport.value = true
  exportOpen.value = false
}
async function afterExportLeave() {
  if (!resumeExport.value) {
    exportMounted.value = false
    return
  }
  const { id, index } = targetPost
  if (!moments.filteredPosts.some(row => row.id === id)) {
    moments.resetFilters()
    await nextTick()
  }
  const position = moments.filteredPosts.findIndex(row => row.id === id)
  if (position < 0) return toast?.('找不到这条动态', 'warning')
  moments.cardState(id).deckIndex = index
  await jump(position)
  await nextTick()
  const card = list.value?.querySelector('[data-post-id="' + id + '"]')
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    card?.animate([{ outline: '3px solid var(--accent)' }, { outline: '3px solid transparent' }], { duration: 1400 })
  }
}
async function onCopyCard(post, url, index) {
  try {
    await copyCard(post, url, exportDialog.value?.copyOptions(post.id, url, index))
    toast?.('已复制动态图片', 'success')
  } catch (error) {
    toast?.(copyErrorMessage(error), 'error')
  }
}

// 角色用数字 id，居民用 npc:id，与固定入口的 key 互不冲突。
const filterItems = computed(() => [
  { key: 'all', name: '全部', active: !moments.filterLiked && !moments.filterUser && moments.filterCharacterId === null },
  { key: 'liked', name: '赞过', active: moments.filterLiked },
  { key: 'me', name: '我', avatar: userAvatar.value, active: moments.filterUser },
  ...moments.charactersWithPosts.map(ch => ({
    key: ch.author,
    name: ch.display_name,
    avatar: ch.avatar_path,
    npc: ch.author_type === 'npc',
    active: moments.filterCharacterId === ch.author,
  })),
])

function selectFilter(key) {
  if (key === 'all') moments.resetFilters()
  else if (key === 'liked') moments.toggleFilterLiked()
  else if (key === 'me') moments.toggleFilterUser()
  else moments.setFilter(key)
}

// 从角色菜单跳转或重置筛选时，让当前作者保持在横向可视范围内。
watch([() => moments.filterCharacterId, () => moments.charactersWithPosts.length], ([id], [previousId]) => {
  const strip = filterScroll.value
  if (!strip) return
  if (id === null) {
    if (previousId !== null) strip.scrollLeft = 0
    return
  }
  const author = strip.querySelector('.filter-item.active:not(.filter-liked)')
  if (!author) return
  const left = author.offsetLeft - strip.scrollLeft
  if (left < 6) strip.scrollLeft += left - 6
  else if (left + author.offsetWidth > strip.clientWidth - 6) strip.scrollLeft += left + author.offsetWidth - strip.clientWidth + 6
}, { flush: 'post' })

// 筛选条能横向滚动时，鼠标停在上面滚到两端也不带动页面
function onFilterWheel(e) {
  scrollHorizontalOnWheel(e)
  const el = e.currentTarget
  if (el.scrollWidth > el.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey) e.preventDefault()
}

const characters = computed(() => [...chat.characters]
  .sort((a, b) => (a.display_name || '').localeCompare(b.display_name || '', 'zh-CN')))

function onPreview({ images, index }) {
  previewImg.value = { imgs: images, index }
}

function onShare(post, imageUrl) {
  sharePost.value = post
  shareImage.value = imageUrl || ''
}

function onShareClose() {
  sharePost.value = null
  shareImage.value = ''
}

onMounted(() => {
  moments.isViewingMoments = true
  moments.resetFilters()
  const characterId = Number(route.query.character_id) || null
  if (characterId) moments.setFilter(characterId)
  void moments.loadPosts()
  void chat.loadCharacters()
  void loadUserConfig().then(() => loadUserAvatar())
  document.addEventListener('click', onDocumentClick)
})

onUnmounted(() => {
  moments.isViewingMoments = false
  moments.leaveFeed()
  moments.refreshUnreadCount()
  document.removeEventListener('click', onDocumentClick)
})

// 同路由重复点击时刷新目录，窗口在新内容就绪后回到顶端。
watch(() => moments.scrollToTopSignal, () => moments.loadPosts())

// 从角色头像进入时按角色筛选；手动进入朋友圈则恢复全部
watch(() => route.query.character_id, (val) => {
  const id = val ? Number(val) : null
  if (id) moments.setFilter(id)
  else moments.resetFilters()
})

function onDocumentClick(e) {
  const picker = pickerRef.value
  if (!picker || !showPicker.value) return
  // 点击在弹窗内部由 @click.stop 阻止冒泡，走到这里的一定是外部点击
  showPicker.value = false
}

// ── 滚动方向感知：下滑隐藏顶栏，上滑显示（仅移动端）──
const headerVisible = ref(true)
let lastScrollTop = 0

// 无限滚动
function onScroll() {
  const el = scrollContainer.value
  if (!el) return

  if (isMobile?.value) {
    const delta = el.scrollTop - lastScrollTop
    if (el.scrollTop > 60 && delta > 8) {
      headerVisible.value = false
    } else if (delta < -4) {
      headerVisible.value = true
    }
    lastScrollTop = el.scrollTop
  }

  schedule()
}

async function triggerGenerate(c) {
  showPicker.value = false
  genPending.value = true
  try {
    await moments.generatePost(c.id, participate.value)
    participate.value = false
  } catch (err) {
    console.error('[MomentsView] generate error:', err)
  } finally {
    genPending.value = false
  }
}
</script>

<style scoped>
.moments-view {
  container: moments / inline-size;
  --moment-accent-ink: color-mix(in srgb, var(--accent-hover) 68%, var(--text-primary));
  --moment-muted: color-mix(in srgb, var(--text-secondary) 64%, var(--text-primary));
  --moment-popover: color-mix(in srgb, var(--bg-secondary) 80%, var(--popover-bg));
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: transparent;
  position: relative;
}

[data-theme="dark"] .moments-view {
  --moment-accent-ink: var(--accent-light);
}

/* 顶栏 */
.moments-header {
  padding: 14px 24px;
  border-bottom: 1px solid var(--glass-border);
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: transform var(--dur-interaction) var(--ease-standard);
  will-change: transform;
}
.header-hidden { transform: translateY(-100%); }
.return-export { position:absolute; bottom:24px; right:24px; z-index:5; }
.moments-title {
  flex-shrink: 0;
  white-space: nowrap;
  font-size: 18px; font-weight: 700; color: var(--text-bright);
}
.is-clickable { cursor: pointer; }

/* 顶栏右侧按钮组（齿轮 + 扰动世界线） */
.topbar-actions { display: flex; align-items: center; justify-content: flex-end; flex-wrap: nowrap; gap: 10px; }
.lib-gear {
  width: 34px; height: 34px; border-radius: 50%;
  border: 2px solid transparent;
  background: rgba(var(--accent-rgb), 0.08);
  color: var(--accent-hover);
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

.btn-post {
  padding: 8px 22px;
  border-radius: 14px;
  border: 2px solid transparent;
  background: var(--grad-soft);
  background-size: 220% 100%;
  color: var(--accent-hover);
  font-size: 13px; font-weight: 600;
  cursor: pointer;
  letter-spacing: 1px;
  font-family: inherit;
  text-align: center;
  user-select: none;
  transition:
    border-color 0.35s ease,
    box-shadow 0.35s ease,
    color 0.3s ease;
}

.btn-post:hover:not(.is-disabled) {
  border: 2px solid rgba(var(--accent-rgb), 0.55);
  box-shadow: 0 3px 20px rgba(var(--accent-rgb), 0.10);
  color: var(--moment-accent-ink);
  animation: waterflow 1s ease-in-out infinite;
}

@keyframes waterflow {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}

.btn-post.is-disabled {
  opacity: 0.4; cursor: not-allowed;
}

/* 角色选择器下拉 */
.picker-dropdown {
  position: absolute;
  top: 60px;
  right: 24px;
  z-index: 100;
  background: var(--moment-popover);
  border: 1px solid var(--glass-border);
  border-radius: 14px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  padding: 12px;
  min-width: 200px;
  max-height: 448px;
  overflow-y: auto;
}
.picker-title {
  font-size: 12px; color: var(--text-secondary);
  padding: 4px 8px 8px;
}
.picker-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: 10px;
  cursor: pointer;
  font-size: 14px; color: var(--text-primary);
  transition: background 0.15s;
}
.picker-item:hover { background: rgba(var(--accent-rgb), 0.08); }
.picker-empty {
  padding: 12px 10px 8px;
  font-size: 12px; line-height: 1.6;
  color: var(--text-secondary);
}
.picker-avatar {
  width: 32px; height: 32px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: var(--on-accent); font-size: 14px; font-weight: 700; flex-shrink: 0;
}

.picker-fade-enter-active, .picker-fade-leave-active {
  transition: opacity var(--dur-interaction) var(--ease-standard), transform var(--dur-interaction) var(--ease-standard);
}
.picker-fade-enter-from, .picker-fade-leave-to { opacity: 0; transform: translateY(-8px); }

/* 内容区 */
.moments-feed {
  flex: 1;
  overflow-y: auto;
  overflow-anchor: none;
  padding: 20px 24px;
}

.moments-composer-wrap,
.moments-filter-bar,
.moments-list {
  max-width: 660px;
  margin: 0 auto;
}
.moments-composer-wrap { margin-bottom: 14px; }

/* 筛选条内边距给选中环和键盘焦点留出空间。 */
.moments-filter-bar {
  --avatar-size: 48px;
}
.filter-scroll {
  position: relative;
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding: 6px 6px 18px;
  margin: 0 -6px;
  scroll-padding-inline: 6px;
  scrollbar-width: none;
}
.filter-scroll::-webkit-scrollbar { display: none; }
.filter-item {
  flex: 0 0 var(--avatar-size);
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  text-align: center;
  color: var(--moment-muted);
  font-size: var(--fs-sm);
  line-height: 16px;
  font-weight: 500;
  transition: color var(--dur-interaction) var(--ease-standard);
}
.filter-name {
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.filter-avatar {
  width: var(--avatar-size);
  height: var(--avatar-size);
  border-radius: 50%;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--bg-secondary);
  color: var(--moment-accent-ink);
  font-size: var(--fs-xl);
  font-weight: 700;
  box-shadow: 0 0 0 2px var(--glass-bg), var(--shadow-xs);
  transition: transform var(--dur-interaction) var(--ease-spring),
    box-shadow var(--dur-interaction) var(--ease-standard),
    background-color var(--dur-interaction) var(--ease-standard),
    color var(--dur-interaction) var(--ease-standard);
}
.filter-avatar-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.filter-avatar-img.is-npc-portrait {
  object-position: top;
  transform: scale(2.5);
  transform-origin: 50% 0;
}
.filter-symbol {
  background: color-mix(in srgb, var(--bg-secondary) 70%, var(--glass-bg));
  color: inherit;
  box-shadow: var(--shadow-xs);
}
.filter-liked { position: relative; margin-right: 10px; }
.filter-liked::after {
  content: '';
  position: absolute;
  right: -13px;
  top: 9px;
  height: calc(var(--avatar-size) - 18px);
  width: 1px;
  background: color-mix(in srgb, var(--text-secondary) 40%, transparent);
}
.filter-item.active { color: var(--moment-accent-ink); font-weight: 700; }
.filter-item.active .filter-avatar {
  box-shadow: 0 0 0 2px var(--bg-secondary), 0 0 0 4px var(--accent);
}
.filter-item.active .filter-symbol { background: var(--accent); color: var(--on-accent); }
.filter-item:focus-visible { outline-offset: 3px; border-radius: var(--radius-md); }
@media (hover: hover) and (pointer: fine) {
  .filter-item:hover:not(.active) .filter-avatar { transform: scale(1.08); }
  .filter-item:hover { color: var(--moment-accent-ink); }
}

.moments-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feed-retry {
  position: absolute;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
}

/* 空态 */
.moments-empty {
  text-align: center;
  padding: 80px 16px;
  color: var(--text-secondary);
}
.empty-icon { font-size: 56px; margin-bottom: 16px; }
.moments-empty p { font-size: 15px; margin-bottom: 6px; }
.empty-hint { font-size: 13px; opacity: 0.7; }

.load-more {
  text-align: center;
  padding: 20px;
  font-size: 13px;
  color: var(--text-secondary);
}

/* 移动端 */
@media (max-width: 767px) {
  .moments-view { position: relative; }
  .moments-header {
    padding: 12px 10px;
    gap: 8px;
    position: absolute; top: 0; left: 0; right: 0; z-index: 20;
  }
  .moments-title { font-size: 16px; }
  .topbar-actions { gap: 4px; flex-shrink: 0; }
  .topbar-actions .btn-post {
    padding: 8px 8px;
    font-size: 12px;
    letter-spacing: 0;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .topbar-actions .lib-gear { width: 30px; height: 34px; flex-shrink: 0; }
  .moments-feed { padding: 80px 10px 8px; }
  .moments-composer-wrap,
  .moments-filter-bar,
  .moments-list { max-width: 100%; }
  .moments-filter-bar { --avatar-size: 42px; }
  .filter-scroll { gap: 12px; padding-bottom: 14px; }
  .filter-item { flex-basis: 44px; gap: 6px; }
  .filter-liked::after { right: -12px; }
  .picker-dropdown { right: 12px; }
}
@container moments (max-width: 375px) {
  .moments-header { gap: 3px; padding-inline: 5px; }
  .topbar-actions { gap: 2px; }
  .topbar-actions .btn-post { padding-inline: 4px; }
}
</style>
