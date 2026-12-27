import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as api from '../api/index.js'
import { onEvent } from './unifiedStream.js'
import { useChatStore } from './chat.js'
import { useEventsStore } from './events.js'
import { refreshImageUrls, recordOverwriteBust } from '../utils/imageUrlRefresh.js'
import { playTaskCompletionSound } from '../utils/sound.js'

function normalizeTask(data, existing = null) {
  return {
    id: data.id,
    revision: data.revision ?? 0,
    action: data.action || 'regenerate',
    url: data.url || '',
    status: data.status || 'running',
    previewUrl: data.previewUrl || null,
    token: data.token || '',
    progress: data.progress ?? null,
    error: data.error || '',
    createdAt: data.createdAt || Date.now(),
    characterId: data.characterId ?? data.meta?.characterId ?? existing?.characterId ?? null,
    // 被动型后台任务（如 diary）：meta 带角色/日期等上下文，result 带完成后的产物标识
    meta: data.meta ?? existing?.meta ?? null,
    result: data.result ?? existing?.result ?? null,
  }
}

export const useImageEditTasksStore = defineStore('imageEditTasks', () => {
  const tasks = ref([])
  const deferred = ref(new Set())
  const standingView = ref(null)
  let _unsubs = []
  let _connected = false
  const completedTaskIds = new Set()
  let refreshId = 0
  const removed = new Set()
  let lastCompletionSoundAt = -Infinity

  function notifyCompletion(task, silent = false) {
    if (!['ready', 'pending_confirm'].includes(task.status) || completedTaskIds.has(task.id)) return
    completedTaskIds.add(task.id)
    if (task.action === 'standing' && task.status === 'pending_confirm') {
      // 只在用户仍在看对应角色和场景时自动对比。重连、刷新和离开后的结果从任务列表打开。
      const view = standingView.value
      if (silent || document.hidden || view?.characterId !== task.characterId || view?.scene !== (task.meta?.scene || 'work')) {
        deferred.value.add(task.id)
      }
    }
    if (!silent && task.action === 'standing' && task.status === 'ready') {
      window.dispatchEvent(new CustomEvent('standing-overwritten', {
        detail: { characterId: task.characterId, scene: task.meta?.scene, url: task.result?.url, promptText: task.meta?.promptText },
      }))
    }
    if (silent || task.result?.cancelled) return
    // 同批任务集中完成时只响一次，避免提示音叠加。
    const now = Date.now()
    if (now - lastCompletionSoundAt < 800) return
    lastCompletionSoundAt = now
    playTaskCompletionSound()
  }

  function _upsert(data, fromList = false) {
    if (!data?.id || removed.has(data.id)) return
    const idx = tasks.value.findIndex(t => t.id === data.id)
    const prev = tasks.value[idx]
    // POST 的乐观占位可能比首个 SSE（甚至完成事件）更晚到达。
    if (prev && (!data.revision || data.revision <= prev.revision)) return
    const item = normalizeTask(data, prev)
    if (prev) tasks.value.splice(idx, 1, item)
    else tasks.value.push(item)
    notifyCompletion(item, fromList && prev?.status !== 'running')
  }

  function _remove(id) {
    removed.add(id)
    deferred.value.delete(id)
    completedTaskIds.delete(id)
    const idx = tasks.value.findIndex(t => t.id === id)
    if (idx >= 0) tasks.value.splice(idx, 1)
  }

  function refreshWhenVisible() {
    if (!document.hidden) void refresh()
  }

  function connect() {
    if (_connected) return
    _connected = true
    document.addEventListener('visibilitychange', refreshWhenVisible)
    _unsubs = [
      () => document.removeEventListener('visibilitychange', refreshWhenVisible),
      onEvent('connected', refresh),
      onEvent('image_edit_task_removed', ({ id }) => _remove(id)),
      onEvent('image_edit_task_start', _upsert),
      onEvent('image_edit_task_progress', _upsert),
      onEvent('image_edit_task_done', _upsert),
      onEvent('image_edit_task_error', _upsert),
    ]
    refresh()
  }

  function disconnect() {
    for (const un of _unsubs) un()
    _unsubs = []
    ++refreshId
    _connected = false
  }

  async function refresh() {
    const seq = ++refreshId
    const before = new Map(tasks.value.map(t => [t.id, t]))
    try {
      const { tasks: list } = await api.listImageEditTasks()
      if (seq !== refreshId || !Array.isArray(list)) return
      const seen = new Set(list.map(t => t.id))
      // 仅移除请求发起前已存在、期间未收到更新且服务端已不再返回的条目。
      tasks.value = tasks.value.filter(t => {
        if (seen.has(t.id) || before.get(t.id) !== t) return true
        deferred.value.delete(t.id)
        completedTaskIds.delete(t.id)
        return false
      })
      for (const data of list) _upsert(data, true)
      removed.clear()
    } catch (err) {
      console.warn('[imageEditTasks] refresh failed:', err.message)
    }
  }

  async function start(action, url, opts = {}) {
    let res
    if (action === 'standing') {
      const body = opts.prompt ? { prompt: opts.prompt } : { requirement: opts.requirement || '' }
      res = await api.generateStandingTask(opts.characterId, body)
      if (res?.task_id) {
        _upsert({
          id: res.task_id, action, url, status: 'running',
          createdAt: Date.now(), characterId: opts.characterId,
        })
      }
    } else {
      res = action === 'upscale' ? await api.upscaleImage(url) : await api.regenerateImage(url, opts)
      if (res?.task_id) {
        _upsert({ id: res.task_id, action, url, status: 'running', createdAt: Date.now() })
      }
    }
    refresh()
    return res
  }

  async function apply(task) {
    const res = await api.applyImageEditTask(task.id, task.token)
    _remove(task.id)
    if (task.action === 'standing') {
      window.dispatchEvent(new CustomEvent('standing-overwritten', {
        detail: { characterId: task.characterId, url: res.url, scene: task.meta?.scene, promptText: task.meta?.promptText },
      }))
      return res
    }
    const base = (task.url || '').replace(/\?.*$/, '')
    const url = res.url || (base + '?t=' + Date.now())
    // 先登记 cache-bust：详情卡/灯箱可能已关闭（实例销毁），登记表留到下次重开时取用
    recordOverwriteBust(base, Date.now())
    window.dispatchEvent(new CustomEvent('image-overwritten', {
      detail: { url, base, action: task.action },
    }))
    useChatStore().bumpImageUrls(base, url)
    useEventsStore().bumpImageUrls(base, url)
    refreshImageUrls(base)
    return res
  }

  async function rerun(task) {
    const res = await api.rerunImageEditTask(task.id, task.token)
    _remove(task.id)
    if (res?.task_id) {
      _upsert({
        id: res.task_id, action: task.action, url: task.url, status: 'running',
        createdAt: Date.now(), characterId: task.characterId,
      })
    }
    refresh()
    return res
  }

  async function discard(task) {
    await api.discardImageEditTask(task.id, task.token)
    _remove(task.id)
  }

  return { tasks, deferred, standingView, connect, disconnect, refresh, start, apply, rerun, discard }
})
