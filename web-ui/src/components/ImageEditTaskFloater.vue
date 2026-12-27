<template>
  <ImageEditTaskTrigger
    ref="trigger" :tasks="triggerTasks" :open="!!listAnchor" :floating="floating || !!gameId"
    :percent="singleProgress" @toggle="listAnchor = listAnchor ? null : $event" @drag-start="listAnchor = null"
  />
  <ImageEditTaskPanel
    :anchor="listAnchor" :count="visibleTasks.length" :suspended="!!modalTask" @close="listAnchor = null"
  >
    <ul class="iet-list">
      <li v-for="task in visibleTasks" :key="task.id" class="iet-card" :class="['is-' + task.status, { 'has-error': task.result?.finishErrors || task.result?.failed }]">
        <div class="iet-card-body">
          <span class="iet-thumbnail" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <g v-if="task.action === 'recruit'" stroke-linecap="round">
                <circle cx="9" cy="8" r="4" /><path d="M2 21v-2a7 7 0 0 1 14 0v2M19 8v6m-3-3h6" />
              </g>
              <path v-else-if="task.action === 'schedule_reset'" d="M5 5h14v16H5zM8 3v4m8-4v4M5 10h14m-10 5 2 2 4-4" />
              <path v-else-if="task.action === 'studio'" d="M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0" />
              <path v-else-if="task.action === 'emoji'" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 10v1m6-1v1m-7 3q4 5 8 0" />
              <path v-else-if="task.action === 'avatar'" d="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 8 0 0 1 16 0" />
              <path v-else-if="isDiary(task)" d="M5 5a2 2 0 0 1 2-2h12v18H7a2 2 0 0 1 0-4h12M5 5v14M9 3v14m4-9h3" />
              <path v-else-if="task.action === 'moment_backfill'" d="M4 5h16v12H9l-5 4zM8 9h8m-8 4h5" />
              <path v-else-if="task.action === 'scene_outfits'" d="m8 3-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4a4 4 0 0 1-8 0Z" />
              <g v-else>
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <circle cx="9" cy="9.5" r="1.5" />
                <path d="m5 19 5-5 3 3 4-5 4 4" />
              </g>
            </svg>
            <img v-if="thumbnail(task)" :key="thumbnail(task)" :src="thumbnail(task)" loading="lazy" alt="" @error="$event.target.hidden = true" />
          </span>
          <div class="iet-card-text">
            <div class="iet-card-title">
              <span>{{ cardTitleLabel(task) }}</span>
              <span class="iet-status">{{ cardStatusText(task) }}</span>
            </div>
            <template v-if="task.status === 'running'">
              <div class="iet-progress" :class="{ 'is-indeterminate': progressPct(task) == null }"
                role="progressbar" :aria-label="cardTitleLabel(task)" :aria-valuenow="progressPct(task)">
                <div v-if="progressPct(task) != null" class="iet-progress-fill" :style="{ transform: 'scaleX(' + progressPct(task) / 100 + ')' }"></div>
              </div>
              <div v-if="stageLabel(task)" class="iet-detail">{{ stageLabel(task) }}</div>
            </template>
            <div v-else-if="task.status === 'failed' && task.error" class="iet-detail">{{ task.error }}</div>
            <div v-else-if="task.status === 'ready' && isDiary(task)" class="iet-detail">{{ task.result?.date || task.meta?.date }}</div>
            <div v-else-if="resultDetail(task)" class="iet-detail">{{ resultDetail(task) }}</div>
          </div>
        </div>
        <div v-if="task.status !== 'running' || controlLabel(task)" class="iet-card-actions">
          <linshe-button v-if="['ready', 'failed'].includes(task.status)" variant="link" tone="muted" size="sm"
            :disabled="working.has(task.id)" @click="perform(task, 'remove')">移除</linshe-button>
          <linshe-button v-if="task.action === 'emoji' && task.status === 'running' && task.meta.total > 1 && task.progress?.phase !== 'stopping'"
            variant="link" tone="muted" size="sm" :disabled="working.has(task.id)" @click="perform(task, 'stop')">停止后续</linshe-button>
          <linshe-button v-if="controlLabel(task)" variant="link" size="sm"
            :disabled="working.has(task.id) || ['stopping', 'pausing'].includes(task.progress?.phase)"
            @click="perform(task, 'control')">{{ controlLabel(task) }}</linshe-button>
          <linshe-button v-if="resultLabel(task)" variant="link" size="sm"
            :disabled="working.has(task.id)" @click="perform(task, 'open')">{{ resultLabel(task) }}</linshe-button>
        </div>
      </li>
    </ul>
  </ImageEditTaskPanel>
  <BackgroundTaskResults v-if="!gameId" ref="results" />

  <ImageEditComparison
    v-if="modalTask" :key="modalTask.id" :visible="comparisonOpen"
    :task="modalTask" :title="comparisonTitle(modalTask)"
    :count="pendingComparisons.length" :busy="busy" :get-anchor-rect="() => trigger?.getIconRect()"
    @action="runComparisonAction" @defer="deferComparison" @after-leave="showNextComparison"
  />
</template>

<script setup>
import { computed, inject, ref, shallowRef, watch } from 'vue'
import { useImageEditTasksStore } from '../stores/imageEditTasks.js'
import { useDiaryStore } from '../stores/diary.js'
import ImageEditTaskTrigger from './ImageEditTaskTrigger.vue'
import ImageEditTaskPanel from './ImageEditTaskPanel.vue'
import ImageEditComparison from './ImageEditComparison.vue'
import LinsheButton from './ui/LinsheButton.vue'
import BackgroundTaskResults from './BackgroundTaskResults.vue'
import { recruitmentAction, stopBackfillMoments, cancelCompress, cancelRegenerateAll, regenerateAllSchedules, stopPhotoStudioBatch, controlEmojiTask } from '../api/index.js'

const store = useImageEditTasksStore()
const props = defineProps({ gameId: { type: String, default: '' }, floating: Boolean })
const diaryStore = useDiaryStore()
const toastFn = inject('toast', null)
const confirmFn = inject('confirm', null)
const trigger = ref(null)
const results = ref(null)
const working = ref(new Set())
const busy = ref(false)
const listAnchor = shallowRef(null)
const visibleTasks = computed(() => props.gameId
  ? store.tasks.filter(task => task.meta?.gameId === props.gameId)
  : [...store.tasks].sort((a, b) => b.createdAt - a.createdAt))
const singleProgress = computed(() => {
  const [task] = visibleTasks.value
  return visibleTasks.value.length === 1 && task.status === 'running' ? progressPct(task) : null
})

// 每次只展示一对。即使 SSE 先于提交响应移除了任务，也保留本张画面到退场结束。
const modalTask = shallowRef(null)
// 最后一项被移除时，先保留入口供窗口收回。退场结束后才让入口淡出。
const triggerTasks = computed(() => !visibleTasks.value.length && modalTask.value ? [modalTask.value] : visibleTasks.value)
const pendingComparisons = computed(() => results.value?.active ? [] : visibleTasks.value
  .filter(t => t.status === 'pending_confirm' && !store.deferred.has(t.id))
  .sort((a, b) => a.createdAt - b.createdAt))
const comparisonOpen = computed(() => pendingComparisons.value.some(t => t.id === modalTask.value?.id))
function showNextComparison() {
  modalTask.value = pendingComparisons.value[0] || null
}
watch(pendingComparisons, () => {
  if (!modalTask.value) showNextComparison()
}, { immediate: true })
watch([() => props.floating, () => visibleTasks.value.length > 0], () => {
  listAnchor.value = null
})

store.connect()

function deferComparison() {
  if (comparisonOpen.value && !busy.value) store.deferred.add(modalTask.value.id)
}

function runComparisonAction(action, task) {
  if (!comparisonOpen.value || busy.value || task.id !== modalTask.value.id) return
  if (action === 'apply') return onApply(task)
  if (action === 'keep') return onDiscard(task)
  if (action === 'rerun') return onRerun(task)
}

function comparisonTitle(task) {
  if (task.action === 'standing') return cardTitleLabel(task)
  return task.action === 'upscale' ? '细化完成' : '图片已生成'
}

function actionLabel(action) {
  if (action === 'moment_backfill') return '补发动态'
  if (action === 'standing') return '立绘'
  if (action === 'diary') return '日记'
  return action === 'upscale' ? 'HiresFix 细化' : '重新生成'
}

function isDiary(task) {
  return task?.action === 'diary'
}

function thumbnail(task) {
  if (!isDiary(task)) return task.result?.imageUrl || task.result?.url || task.url || task.meta?.characterAvatar
  return task.meta?.characterAvatar || (
    Number(task.meta?.characterId) === Number(diaryStore.characterId)
      ? diaryStore.characterAvatar
      : ''
  )
}

/** 日记任务用角色名做标题（meta 由后端 startBackgroundTask 带过来） */
function diaryTitle(task) {
  const name = task?.meta?.characterName || '角色'
  return `${name}的日记`
}

function cardTitleLabel(task) {
  if (task.action === 'scene_outfits') return `${task.meta?.characterName || '角色'}的服装与形象`
  const meta = task.meta || {}
  if (task.action === 'recruit') return '招募 · ' + (task.result?.characterName || meta.characterName)
  if (task.action === 'schedule_reset') return '日程全部重置'
  if (task.action === 'compress') return '图库压缩'
  if (task.action === 'studio') return meta.total > 1 ? '照相馆 · 连拍 ' + meta.total + ' 张' : '照相馆 · 单拍'
  if (task.action === 'emoji') {
    if (meta.groups.length > 1) return meta.groups.length + ' 位角色 · 表情包'
    return [meta.groups[0].characterName, '表情包', meta.groups[0].setName].filter(Boolean).join(' · ')
  }
  if (task.action === 'avatar') return meta.characterName + '的头像'
  if (task.action === 'chat_background') return meta.characterName + ' · 沉浸背景'
  if (task.action === 'standing') return [meta.characterName, meta.sceneLabel, '立绘'].filter(Boolean).join(' · ')
  if (task.action === 'regenerate') return '重新生成图片'
  if (isDiary(task)) return diaryTitle(task)
  return actionLabel(task.action)
}

function cardStatusText(task) {
  if (task.progress?.phase === 'queued' && ['emoji', 'recruit'].includes(task.action)) return '排队中'
  if (task.action === 'recruit' && task.status === 'ready' && !task.result?.cancelled) return '待确认'
  if (task.progress?.phase === 'paused') return '已暂停'
  if (task.status === 'ready' && task.action === 'avatar') return '待裁剪'
  if (task.status === 'ready' && task.action === 'chat_background') return '待取景'
  if (task.status === 'ready' && task.result?.finishErrors) return '装裱失败'
  if (task.status === 'ready' && task.result?.failed) return '部分失败'
  if (task.status === 'failed' && task.result?.completed && task.action !== 'schedule_reset') return '部分完成'
  if (task.status === 'ready' && task.result?.skipped && task.action === 'emoji' && !task.result.cancelled) return '有跳过项'
  if (task.status === 'ready') return task.result?.cancelled ? '已停止' : '已完成'
  if (task.status === 'failed') return '失败'
  if (task.status === 'pending_confirm') return '待确认'
  const pct = progressPct(task)
  return pct == null ? '进行中' : pct + '%'
}

function progressPct(task) {
  const p = task.progress?.progress
  if (!Number.isFinite(p)) return null
  return Math.round(Math.min(1, Math.max(0, p)) * 100)
}

function stageLabel(task) {
  const stage = task.progress?.stage
  if (isDiary(task)) return { text: '正在写日记', image: '正在绘制配图' }[stage]
  if (task.action === 'standing' && stage && !/[\u4e00-\u9fff]/.test(stage)) return '绘制立绘'
  if (['recruit', 'standing', 'moment_backfill', 'scene_outfits', 'studio', 'schedule_reset', 'compress', 'emoji', 'avatar', 'chat_background'].includes(task.action)) return stage
}

function resultDetail(task) {
  const result = task.result || {}
  if (task.action === 'recruit') return result.warning
  if (task.action === 'studio') return '原片 ' + result.completed + ' 张' + (result.finishErrors ? ' · ' + result.finishErrors + ' 张装裱失败' : '')
  if (task.action === 'compress') return '处理 ' + result.current + '/' + result.total + ' 张'
  if (task.action === 'schedule_reset') return task.meta.date + (result.cancelled ? ' · 原日程未变' : ' · ' + task.meta.total + ' 位角色')
  return result.summary
}

function controlLabel(task) {
  if (task.status === 'running') {
    if (task.progress?.phase === 'stopping') return '正在停止'
    if (task.action === 'studio' && task.meta.batchId && task.meta.total > 1) return '停止后续拍摄'
    if (task.action === 'recruit') return '停止招募'
    if (task.action === 'compress') return '取消压缩'
    if (task.action === 'schedule_reset') return '取消重置'
    if (task.action === 'moment_backfill') return '停止后续'
    if (task.action === 'emoji' && task.meta.total > 1) {
      return { paused: '继续', pausing: '暂停中' }[task.progress?.phase] || '暂停'
    }
  }
  if (task.status !== 'failed') return ''
  if (task.action === 'schedule_reset') return '继续安排'
  if (task.action === 'emoji') return task.result ? '只补失败项' : '继续未完成项'
  if (['diary', 'standing', 'regenerate', 'upscale'].includes(task.action)) return '重试'
}

function resultLabel(task) {
  if (task.status === 'pending_confirm') return '查看对比'
  if (task.status === 'running') return ''
  if (task.action === 'recruit') return task.status === 'failed' || task.result?.cancelled ? '重新招募' : '继续招募'
  if (task.action === 'emoji') return '查看表情包'
  if (task.action === 'studio' && task.result?.completed) return '查看照片'
  if (task.action === 'compress' && task.result) return '查看结果'
  if (task.status !== 'ready') return ''
  return { avatar: '去裁剪', chat_background: '去取景', standing: '查看立绘', diary: '翻开看看', schedule_reset: '查看日程' }[task.action]
}

async function perform(task, action) {
  if (working.value.has(task.id)) return
  working.value.add(task.id)
  try {
    if (action === 'remove') {
      if (task.action === 'recruit' && task.status === 'ready' && !task.result?.cancelled && confirmFn &&
        !await confirmFn({ title: '放弃这次招募？', message: '这份未确认的角色卡将被删除。', okText: '放弃招募', danger: true })) return
      return await store.discard(task)
    }
    if (action === 'open') {
      listAnchor.value = null
      if (task.status === 'pending_confirm') { store.deferred.delete(task.id); return }
      if (isDiary(task)) return await onViewDiary(task)
      return await results.value?.open(task)
    }
    if (task.action === 'schedule_reset') {
      if (task.status === 'failed') {
        await regenerateAllSchedules(undefined, true, task.meta.planId)
        await store.discard(task)
      } else await cancelRegenerateAll(task.meta.planId)
    } else if (task.action === 'recruit') await recruitmentAction(task, 'stop')
    else if (task.action === 'compress') await cancelCompress(task.id)
    else if (task.action === 'studio') await stopPhotoStudioBatch(task.meta.batchId)
    else if (task.action === 'emoji') {
      const command = action === 'stop' ? 'stop' : task.status === 'failed' ? 'retry' : task.progress?.phase === 'paused' ? 'resume' : 'pause'
      await controlEmojiTask(task, command)
    } else if (task.action === 'moment_backfill') await stopBackfillMoments(task.id)
    else if (isDiary(task)) return await onRetryDiary(task)
    else return await onRerun(task)
    await store.refresh()
  } catch (error) {
    toastFn?.(error.message || '任务操作失败', 'error')
    void store.refresh()
  } finally { working.value.delete(task.id) }
}

async function onApply(task) {
  if (busy.value) return
  busy.value = true
  try {
    await store.apply(task)
    toastFn?.(task.action === 'standing' ? '已更新立绘' : '已采用新图', 'success')
  } catch (err) {
    console.error('[ImageEditTaskFloater] apply failed:', err.message)
    toastFn?.(err.message || '采用新图失败', 'error')
    void store.refresh()
  } finally {
    busy.value = false
  }
}

async function onRerun(task) {
  if (busy.value) return
  busy.value = true
  try {
    await store.rerun(task)
    toastFn?.('已重新开始任务', 'info')
  } catch (err) {
    console.error('[ImageEditTaskFloater] rerun failed:', err.message)
    toastFn?.(err.message || '重新生成失败', 'error')
    void store.refresh()
  } finally {
    busy.value = false
  }
}

async function onDiscard(task) {
  if (busy.value) return
  busy.value = true
  try {
    await store.discard(task)
  } catch (err) {
    console.error('[ImageEditTaskFloater] discard failed:', err.message)
    toastFn?.(err.message || '保留原图失败', 'error')
    void store.refresh()
  } finally {
    busy.value = false
  }
}

// ── 日记任务：没有「确认覆盖」这一步，写好了直接翻开日记本看 ──
async function onViewDiary(task) {
  const meta = task.meta || {}
  if (!meta.characterId) return
  listAnchor.value = null
  await diaryStore.openBook({
    characterId: meta.characterId,
    characterName: meta.characterName || '',
    characterAvatar: thumbnail(task),
    date: meta.date,
  })
  store.discard(task).catch(() => {})
}

async function onRetryDiary(task) {
  if (busy.value) return
  busy.value = true
  try {
    const meta = task.meta || {}
    await diaryStore.generateFor(meta.characterId, meta.date)
    toastFn?.('重新开始写日记', 'info')
    await store.discard(task)
  } catch (err) {
    console.error('[ImageEditTaskFloater] diary retry failed:', err.message)
    toastFn?.(err.message || '日记重试失败', 'error')
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.iet-list { margin: 0; padding: 0; list-style: none; }
.iet-card { padding: 15px 0; --state: var(--accent); }
.iet-card:has(.iet-card-actions) { padding: 12px 0 6px; }
.iet-card.is-ready { --state: var(--accent-3); }
.iet-card.is-failed, .iet-card.has-error { --state: var(--danger); }
.iet-card + .iet-card { border-top: 1px solid var(--border); }
.iet-card-body { display: flex; align-items: center; gap: 12px; }
.iet-thumbnail {
  position: relative;
  width: 44px; height: 44px; flex: none;
  display: grid; place-items: center;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--state) 12%, var(--bg-secondary));
  color: color-mix(in srgb, var(--state) 80%, var(--text-primary));
}
.iet-thumbnail svg { width: 23px; height: 23px; }
.iet-thumbnail img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.iet-card-text { min-width: 0; flex: 1; overflow-wrap: anywhere; }
.iet-card-title {
  display: flex; justify-content: space-between; align-items: baseline; gap: 8px;
  font-size: var(--fs-base); font-weight: 700; color: var(--text-primary);
}
.iet-status {
  flex: none;
  font-variant-numeric: tabular-nums;
  color: color-mix(in srgb, var(--state) 72%, var(--text-primary));
}
.iet-detail { margin-top: 5px; font-size: var(--fs-sm); color: color-mix(in srgb, var(--text-secondary) 80%, var(--text-primary)); line-height: 1.5; }
.iet-progress {
  position: relative; overflow: hidden;
  margin-top: 9px; height: 6px; border-radius: var(--radius-full); background: color-mix(in srgb, var(--border) 65%, transparent);
}
.iet-progress-fill, .iet-progress.is-indeterminate::after {
  height: 100%; background: var(--grad-brand); border-radius: inherit;
  transform-origin: left; transition: transform var(--dur-interaction) var(--ease-standard);
}
.iet-progress.is-indeterminate::after {
  content: ''; position: absolute; inset: 0; width: 40%;
  animation: iet-slide 1.5s ease-in-out infinite;
}
.iet-card-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 14px; margin-top: 4px; }
@media (pointer: coarse) {
  .iet-card-actions { margin-top: 0; }
  .iet-card-actions > * { min-width: 44px; min-height: 44px; }
}
@keyframes iet-slide { from { transform: translateX(-110%); } to { transform: translateX(260%); } }
@media (prefers-reduced-motion: reduce) {
  .iet-progress.is-indeterminate::after { animation: none; }
  .iet-progress-fill { transition: none; }
}
</style>
