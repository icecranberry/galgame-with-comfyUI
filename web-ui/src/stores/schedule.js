/**
 * 日程 Store
 *
 * 管理所有角色的日程概览 + 单个角色的详细日程。
 * 支持瞄一眼快照（异步生图 → SSE 推送）。
 * 管理「重置世界线」任务状态（含后台静默运行 + 页面刷新恢复）。
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as api from '../api/index.js'
import { onEvent } from './unifiedStream.js'
import { emitSchedulePeeked } from '../utils/characterReactionProducers.js'

export const useScheduleStore = defineStore('schedule', () => {
  // ── 状态 ──
  const characters = ref([])           // 所有角色概览
  const currentSchedule = ref(null)    // 当前展开角色的详细日程
  const loading = ref(false)
  const peekGenerating = ref(false)    // 瞄一眼生图中
  const peekImage = ref(null)          // 快照 base64 结果
  const peekError = ref(null)
  // ── 重置世界线状态（store 级，跨页面持久）──
  const resetTask = ref(null) // { phase, current, total, currentName, errors, processing, backgrounded }

  // ── 计算属性 ──
  const sleepingCharacters = computed(() =>
    characters.value.filter(c => c.is_sleeping)
  )

  const delayedCharacters = computed(() =>
    characters.value.filter(c => c.reply_delay > 0 && !c.is_sleeping)
  )

  // ── 重置世界线方法 ──
  let resetRevision = 0
  const stageName = phase => phase === 'cohabitation' ? '正在安排共同生活' : phase === 'sleep' ? '正在整理同睡时段' : '正在生成日程'

  // 只用比最近一次进度事件更新的快照，避免重连时用旧响应盖掉刚完成的新一轮。
  async function syncResetStatus() {
    const revision = ++resetRevision
    try {
      const status = await api.getResetStatus()
      if (revision !== resetRevision) return
      if (status.kind !== 'automatic' && (status.active || ['failed', 'running'].includes(status.status))) {
        if (!resetTask.value || resetTask.value.planId !== status.planId) startResetTask(status.total, status.planId)
        Object.assign(resetTask.value, {
          current: status.lastCompleted ?? status.current, total: status.total, currentName: status.currentName || '',
          stageLabel: stageName(status.phase), phase: status.active ? 'running' : 'cancelled', processing: !!status.active,
          errors: status.active ? [] : [{ name: '本轮日程', error: status.error || '生成已中断，可继续已保存的进度' }],
        })
      } else if (resetTask.value?.processing && resetTask.value.planId) {
        if (resetTask.value.planId === status.planId) {
          resetTask.value.phase = status.status === 'done' ? 'complete' : 'cancelled'
          resetTask.value.current = status.current ?? resetTask.value.current
          resetTask.value.processing = false
        } else finishResetTask()
        void fetchOverview(true)
      }
    } catch { /* 网络恢复后再同步，不影响浏览 */ }
  }
  onEvent('connected', () => { if (resetTask.value?.processing) void syncResetStatus() })

  /** 启动重置任务（调用 API 后调用） */
  function startResetTask(total, planId) {
    ++resetRevision
    resetTask.value = {
      planId,
      phase: 'running',
      current: 0,
      total,
      currentName: '',
      errors: [],
      processing: true,
      backgrounded: true,
    }
  }

  /** 切换到后台静默运行（关闭弹窗但不取消任务） */
  function backgroundResetTask() {
    if (resetTask.value) {
      resetTask.value.backgrounded = true
    }
  }

  /** 从后台恢复显示（重新打开弹窗） */
  function showResetTask() {
    if (resetTask.value) {
      resetTask.value.backgrounded = false
    }
  }

  /** 完成/关闭重置任务 */
  function finishResetTask() {
    ++resetRevision
    resetTask.value = null
  }

  // ── 持久 SSE 监听（store 初始化时注册，不受页面切换影响）──

  // 叫醒状态变更 → 刷新概览
  onEvent('schedule_state_change', () => {
    fetchOverview(true)
  })

  onEvent('schedule_reset_progress', (data) => {
    ++resetRevision
    if (data.kind === 'manual' && data.processing &&
        (!resetTask.value?.processing || (resetTask.value.planId && resetTask.value.planId !== data.planId))) {
      startResetTask(data.total, data.planId)
    }
    if (resetTask.value?.planId && data.planId !== resetTask.value.planId) {
      if (data.phase === 'complete') fetchOverview(true)
      return
    }
    if (!resetTask.value) {
      if (data.phase === 'complete') fetchOverview(true)
      return
    }

    // 已是终态，忽略后续进度更新（取消请求后后端可能还有 in-flight 事件）
    if (resetTask.value.phase === 'cancelled' || resetTask.value.phase === 'complete') return

    if (['running', 'cohabitation', 'sleep', 'schedules'].includes(data.phase)) {
      resetTask.value.stageLabel = stageName(data.phase)
      resetTask.value.phase = 'running'
      resetTask.value.planId = data.planId
      resetTask.value.current = data.lastCompleted ?? data.current ?? 0
      resetTask.value.total = data.total || resetTask.value.total
      resetTask.value.currentName = data.character_name || ''
      resetTask.value.processing = true
      if (data.status === 'error' && data.character_name) {
        resetTask.value.errors.push({ name: data.character_name, error: data.error || '未知错误' })
      }
    } else if (data.phase === 'complete' || data.phase === 'cancelled') {
      resetTask.value.phase = data.phase
      resetTask.value.current = data.current || resetTask.value.current
      resetTask.value.processing = false
      // 静默刷新概览（不触发 loading，避免 card-grid 闪烁）
      fetchOverview(true)
    } else if (data.phase === 'error') {
      resetTask.value.errors.push({ name: data.character_name || '本轮日程', error: data.error || '生成失败，原日程保持不变' })
      resetTask.value.phase = 'cancelled'
      resetTask.value.processing = false
    }
  })

  // ── 方法 ──

  let overviewSequence = 0
  async function fetchOverview(silent = false) {
    const sequence = ++overviewSequence
    if (!silent) loading.value = true
    try {
      const data = await api.getScheduleOverview()
      if (sequence === overviewSequence) characters.value = data.characters || []
    } catch (err) {
      console.error('[schedule] fetchOverview failed:', err.message)
    } finally {
      if (!silent) loading.value = false
    }
  }

  let characterScheduleSequence = 0
  async function fetchCharacterSchedule(characterId) {
    const sequence = ++characterScheduleSequence
    const data = await api.getCharacterSchedule(characterId)
    if (sequence === characterScheduleSequence) currentSchedule.value = data
    return data
  }

  async function peekSnapshot(characterId, activityContext = null) {
    peekGenerating.value = true
    peekImage.value = null
    peekError.value = null

    try {
      // 立即返回活动信息，图片异步通过 SSE 推送
      await api.peekSnapshot(characterId, true, activityContext)
      // §2.2：成功发起「瞄一眼」后记录一次角色反应（不描述快照内容）
      emitSchedulePeeked({ characterId, activityName: activityContext?.activity || '' })
      // 图片结果将通过 unifiedStream 的 schedule_peek_ready 事件回调处理
    } catch (err) {
      peekError.value = err.message
      console.error('[schedule] peekSnapshot failed:', err.message)
    } finally {
      peekGenerating.value = false
    }
  }

  function setPeekImage(base64) {
    peekImage.value = base64
  }

  function clearPeek() {
    peekImage.value = null
    peekError.value = null
  }

  async function regenerateSchedule(characterId, direction) {
    try {
      const result = await api.regenerateSchedule(characterId, direction)
      // 静默刷新概览（不显示 loading，避免 card-grid 闪烁）
      await Promise.all([
        fetchOverview(true),
        characterId === currentSchedule.value?.character_id
          ? fetchCharacterSchedule(characterId)
          : Promise.resolve(),
      ])
      return result
    } catch (err) {
      console.error('[schedule] regenerateSchedule failed:', err.message)
      throw err
    }
  }

  return {
    characters, currentSchedule, loading,
    peekGenerating, peekImage, peekError,
    sleepingCharacters, delayedCharacters,
    resetTask,
    syncResetStatus, startResetTask, backgroundResetTask, showResetTask, finishResetTask,
    fetchOverview, fetchCharacterSchedule,
    peekSnapshot, setPeekImage, clearPeek,
    regenerateSchedule,
  }
})
