import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as api from '../api/index.js'
import { onEvent } from './unifiedStream.js'
import { playEncounterSound } from '../utils/sound.js'

export const useEventsStore = defineStore('events', () => {
  const HISTORY_PAGE_SIZE = 20

  const activeEvents = ref([])        // 活跃事件列表
  const history = ref([])             // 事件历史（全量）
  const loading = ref(false)
  const historyPage = ref(1)          // 往期奇遇当前渲染页数
  const filterCharacterId = ref(null) // null = 全部
  const filterEngaged = ref(false)      // 只看参与过的

  // ── 红点通知状态 ──
  const newEventCount = ref(0)
  const isViewingEvents = ref(false)

  // ── 筛选 ──
  function setFilter(charId) {
    filterCharacterId.value = charId
    filterEngaged.value = false
    historyPage.value = 1
  }
  function toggleFilterEngaged() {
    filterEngaged.value = !filterEngaged.value
    filterCharacterId.value = null
    historyPage.value = 1
  }

  // ── 滚动到顶部信号 ──
  const scrollToTopSignal = ref(0)
  function requestScrollToTop() {
    scrollToTopSignal.value++
  }

  // 按角色 + 参与状态筛选
  const filteredActive = computed(() => {
    let result = activeEvents.value
    if (filterCharacterId.value !== null) result = result.filter(e => e.character_id === filterCharacterId.value)
    if (filterEngaged.value) result = result.filter(e => e.engaged)
    return result
  })

  const filteredHistory = computed(() => {
    let result = history.value
    if (filterCharacterId.value !== null) result = result.filter(e => e.character_id === filterCharacterId.value)
    if (filterEngaged.value) result = result.filter(e => e.engaged)
    return result
  })

  // 前端切片：只渲染前 historyPage 页（对标朋友圈 moments store）
  const visibleHistory = computed(() =>
    filteredHistory.value.slice(0, historyPage.value * HISTORY_PAGE_SIZE)
  )
  const historyHasMore = computed(() =>
    filteredHistory.value.length > historyPage.value * HISTORY_PAGE_SIZE
  )

  // 有事件的角色列表
  const charactersWithEvents = computed(() => {
    const map = new Map()
    for (const e of activeEvents.value) {
      const id = e.character_id
      if (!id) continue
      const existing = map.get(id)
      const evtTime = new Date(e.created_at || 0).getTime()
      if (!existing || evtTime > existing._latestAt) {
        map.set(id, {
          character_id: id,
          display_name: e.display_name || '未知',
          avatar_path: e.avatar_path || '',
          _latestAt: evtTime,
        })
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b._latestAt - a._latestAt)
      .map(({ _latestAt, ...rest }) => rest)
  })

  // 加载全部事件（对标朋友圈 loadPosts：一次性全量，前端切片渲染）
  async function loadEvents() {
    if (loading.value) return
    loading.value = true
    try {
      const data = await api.listEvents()
      const now = Date.now()
      const expired = []

      // 保留本地 processing / queued 状态 —— 后端 DB 里没有排队状态，
      // 直接用后端数据覆盖会导致切换页面后 loading 消失
      const localMeta = new Map()
      for (const e of activeEvents.value) {
        if (e.processing || _chooseQueue.some(q => q.eventId === e.id)) {
          localMeta.set(e.id, { processing: true, _queued: _chooseQueue.some(q => q.eventId === e.id) })
        }
      }

      activeEvents.value = (data.active || []).filter(e => {
        if (!e.expires_at) return true
        if (new Date(e.expires_at).getTime() > now) return true
        // 过期但正在本地处理/排队中 → 保留（后端调度器可能还没结算）
        if (localMeta.has(e.id)) return true
        expired.push(e)
        return false
      }).map(e => {
        const local = localMeta.get(e.id)
        return local ? { ...e, processing: local.processing, _queued: local._queued } : e
      })
      // 过期事件在调度器处理前先并入前端 history，避免消失
      history.value = [
        ...expired.map(e => ({
          ...e,
          outcome: 'expired',
          ended_at: e.expires_at,
          summary: e.summary || '',
          image: undefined,
          final_image: e.image,
        })),
        ...(data.history || []),
      ]
      historyPage.value = 1
      await markSeen()
    } catch (err) {
      console.error('[events] loadEvents error:', err)
    } finally {
      loading.value = false
    }
  }

  // 加载更多历史（对标朋友圈 loadMore：纯前端切片，无网络请求）
  function loadMoreHistory() {
    if (!historyHasMore.value) return
    historyPage.value++
  }

  // ── 选择队列：最多 2 个 HTTP 请求并发，超出排队 ──
  // 用户点第 3 个分支时不会报错，而是暂存并在有空闲时自动处理。
  // UI 立刻显示"推进中"（processing=true），无需等待 HTTP 响应。
  const MAX_CONCURRENT_CHOOSES = 2
  const BRANCH_TIME_EXTENSION_MS = 5 * 60 * 1000
  const BRANCH_TIME_EXTENSION_WINDOW_MS = 15 * 60 * 1000
  let _choosingCount = 0
  const _chooseQueue = []  // { eventId, choice, customText }

  /** 实际执行 HTTP 请求 + 结果处理 */
  async function _executeChoice(eventId, choice, customText, local = false) {
    if (!local) _choosingCount++
    console.log(`[store] makeChoice EXEC event=${eventId} (concurrent: ${_choosingCount}/${MAX_CONCURRENT_CHOOSES})`)

    // 与后端一致：仅剩余 15 分钟以内且尚未过期时，乐观延长 5 分钟。
    const eventIdx = activeEvents.value.findIndex(e => e.id === eventId)
    if (!local && eventIdx !== -1 && activeEvents.value[eventIdx].expires_at) {
      const currentExpiresAt = new Date(activeEvents.value[eventIdx].expires_at)
      const remainingMs = currentExpiresAt.getTime() - Date.now()
      if (remainingMs > 0 && remainingMs <= BRANCH_TIME_EXTENSION_WINDOW_MS) {
        activeEvents.value[eventIdx] = {
          ...activeEvents.value[eventIdx],
          expires_at: new Date(currentExpiresAt.getTime() + BRANCH_TIME_EXTENSION_MS).toISOString(),
        }
      }
    }

    try {
      const result = await api.chooseEventOption(eventId, choice, customText)
      console.log(`[store] makeChoice API_OK event=${eventId} concluded=${result.concluded}`)
      if (result.concluded) {
        activeEvents.value = activeEvents.value.filter(e => e.id !== eventId)
        await loadEvents()
      } else if (result.event) {
        const idx = activeEvents.value.findIndex(e => e.id === eventId)
        if (idx !== -1) {
          activeEvents.value[idx] = result.event
        }
        // 不在此处 markSeen()：分支更新后 last_interaction_at 已刷新，
        // 如果立即 markSeen() 会导致 last_events_seen_at >= last_interaction_at，
        // 使该事件在 DB 层面也变成"已读"，后续 SSE event_update 和离开页面
        // 时都再也无法触发红点。红点由 loadEvents()（访问页面时）统一管理。
      }
      return result
    } catch (err) {
      console.error(`[store] makeChoice ERROR event=${eventId}:`, err?.message)
      const idx = activeEvents.value.findIndex(e => e.id === eventId)
      if (idx !== -1) {
        activeEvents.value[idx] = { ...activeEvents.value[idx], processing: false }
      }
      throw err
    } finally {
      if (!local) {
        _choosingCount--
        _drainQueue()
      }
    }
  }

  /** 从队列取出下一个待处理的选择 */
  function _drainQueue() {
    if (_chooseQueue.length === 0) return
    if (_choosingCount >= MAX_CONCURRENT_CHOOSES) return

    const next = _chooseQueue.shift()
    const idx = activeEvents.value.findIndex(e => e.id === next.eventId)

    // 事件已不在活跃列表中（被删除/过期/结束），跳过
    if (idx === -1) {
      console.log(`[store] makeChoice SKIP_QUEUED event=${next.eventId}: no longer active`)
      _drainQueue() // 尝试下一个
      return
    }

    console.log(`[store] makeChoice DEQUEUE event=${next.eventId} (${_chooseQueue.length} left in queue)`)
    // 清除 _queued 标记：HTTP 请求即将发出，不可再取消
    if (idx !== -1) {
      activeEvents.value[idx] = { ...activeEvents.value[idx], _queued: false }
    }
    // 不 await —— 让队列异步消化，不阻塞当前调用栈
    _executeChoice(next.eventId, next.choice, next.customText)
  }

  /** 取消排队中的选择，恢复可点击状态 */
  function cancelQueuedChoice(eventId) {
    // 从队列移除
    const qIdx = _chooseQueue.findIndex(q => q.eventId === eventId)
    if (qIdx !== -1) {
      _chooseQueue.splice(qIdx, 1)
      console.log(`[store] cancelQueuedChoice REMOVED event=${eventId} from queue`)
    }
    // 恢复本地状态
    const idx = activeEvents.value.findIndex(e => e.id === eventId)
    if (idx !== -1) {
      activeEvents.value[idx] = { ...activeEvents.value[idx], processing: false, _queued: false }
    }
  }

  /** 撤回上一次分支选择，回到上一步 */
  async function undoChoice(eventId) {
    const idx = activeEvents.value.findIndex(e => e.id === eventId)
    if (idx === -1) return

    // 标记 processing 防止重复操作
    activeEvents.value[idx] = { ...activeEvents.value[idx], processing: true }

    try {
      const result = await api.undoEventOption(eventId)
      if (result.event) {
        activeEvents.value[idx] = result.event
      }
      return result
    } catch (err) {
      console.error(`[store] undoChoice ERROR event=${eventId}:`, err?.message)
      if (idx !== -1) {
        activeEvents.value[idx] = { ...activeEvents.value[idx], processing: false }
      }
      throw err
    }
  }

  /** 选择事件选项（可排队） */
  async function makeChoice(eventId, choice, customText) {
    const idx = activeEvents.value.findIndex(e => e.id === eventId)

    // 守卫 1：同一事件已有请求在处理或排队中
    if (idx !== -1 && activeEvents.value[idx].processing) {
      console.warn(`[store] makeChoice IGNORED event=${eventId}: already processing`)
      return null
    }
    if (_chooseQueue.some(q => q.eventId === eventId)) {
      console.warn(`[store] makeChoice IGNORED event=${eventId}: already in queue`)
      return null
    }

    // 立即标记 processing，UI 显示"推进中"
    if (idx !== -1) {
      activeEvents.value[idx] = { ...activeEvents.value[idx], processing: true }
    }

    // 本地回信只更新约定，不占用也不等待叙事生成队列。
    if (String(eventId).startsWith('life:')) return _executeChoice(eventId, choice, '', true)

    // 有可用槽位 → 立即执行
    if (_choosingCount < MAX_CONCURRENT_CHOOSES) {
      return _executeChoice(eventId, choice, customText)
    }

    // 槽位满 → 入队等待
    console.log(`[store] makeChoice QUEUED event=${eventId} (queue depth: ${_chooseQueue.length + 1})`)
    _chooseQueue.push({ eventId, choice, customText })
    return null
  }

  // 取消事件
  async function dismissEvent(eventId) {
    try {
      await api.dismissEvent(eventId)
      activeEvents.value = activeEvents.value.filter(e => e.id !== eventId)
    } catch (err) {
      console.error('[events] dismissEvent error:', err)
    }
  }

  async function deleteEvent(eventId) {
    try {
      await api.deleteEvent(eventId)
      activeEvents.value = activeEvents.value.filter(e => e.id !== eventId)
      history.value = history.value.filter(e => e.id !== eventId)
    } catch (err) {
      console.error('[events] deleteEvent error:', err)
    }
  }

  // ── 未读计数 ──
  async function refreshUnreadCount() {
    try {
      const data = await api.getEventsUnread()
      if (data && typeof data.count === 'number') {
        newEventCount.value = data.count
      }
    } catch { /* silent */ }
  }

  async function markSeen() {
    newEventCount.value = 0
    try { await api.markEventsRead() } catch { /* silent */ }
  }

  // ── 统一 SSE 订阅（替代独立 SSE 长连接）──
  let _sseStarted = false
  let _unsubs = []  // onEvent 返回的取消订阅函数

  /** SSE 事件触发时，本地更新未读计数而不发起额外 API 请求。 */
  function _bumpUnreadLocal() {
    newEventCount.value = activeEvents.value.length
  }

  function connectSSE() {
    if (_sseStarted) return
    _sseStarted = true

    // 订阅统一 SSE 流的事件类型（单个 HTTP 连接承载所有事件）
    _unsubs = [
      onEvent('new_event', (data) => {
        const exists = activeEvents.value.find(e => e.id === data.id)
        if (!exists) {
          activeEvents.value.unshift(data)
          playEncounterSound()
        }
        _bumpUnreadLocal()
      }),
      onEvent('event_update', (data) => {
        const idx = activeEvents.value.findIndex(e => e.id === data.id)
        if (idx !== -1) {
          activeEvents.value[idx] = { ...activeEvents.value[idx], ...data }
        } else {
          // 事件不在本地列表中（如用户刷新后未重新加载），直接插入
          activeEvents.value.unshift(data)
        }
        _bumpUnreadLocal()
      }),
      onEvent('event_concluded', (data) => {
        // 镇民奇遇（town: 前缀）带 event_id，按 id 精确匹配；角色事件沿用 character_id+title 口径
        activeEvents.value = activeEvents.value.filter(e =>
          data.event_id ? String(e.id) !== String(data.event_id)
            : !(e.character_id === data.character_id && e.title === data.event_title)
        )
        _bumpUnreadLocal()
        if (isViewingEvents.value) loadEvents()
      }),
      onEvent('event_expired', (data) => {
        activeEvents.value = activeEvents.value.filter(e =>
          data.event_id ? String(e.id) !== String(data.event_id)
            : !(e.character_id === data.character_id && e.title === data.event_title)
        )
        _bumpUnreadLocal()
      }),
      onEvent('event_urgency', (data) => {
        // 半程强制联络：更新事件紧急标记 + 红点
        const idx = activeEvents.value.findIndex(e => e.id === data.event_id)
        if (idx !== -1) {
          activeEvents.value[idx] = { ...activeEvents.value[idx], _urgent: true }
        }
        _bumpUnreadLocal()
      }),
    ]

  }

  function disconnectSSE() {
    _sseStarted = false
    _unsubs.forEach(fn => fn())
    _unsubs = []

  }

  // 后台图片编辑任务确认覆盖后，刷新事件图片 URL
  function bumpImageUrls(base, newUrl) {
    const patchEvent = (e) => {
      if (!e) return
      if (e.image && e.image.replace(/\?.*$/, '') === base) e.image = newUrl
      if (Array.isArray(e.choice_history)) {
        for (const step of e.choice_history) {
          if (step.image && step.image.replace(/\?.*$/, '') === base) step.image = newUrl
        }
      }
    }
    for (const e of activeEvents.value) patchEvent(e)
    for (const e of history.value) patchEvent(e)
  }

  return {
    activeEvents, history, loading, historyPage, historyHasMore, visibleHistory,
    filterCharacterId, filterEngaged, newEventCount, isViewingEvents,
    scrollToTopSignal,
    filteredActive, filteredHistory, charactersWithEvents,
    loadEvents, loadMoreHistory, makeChoice, cancelQueuedChoice, undoChoice, dismissEvent, deleteEvent,
    setFilter, toggleFilterEngaged,
    refreshUnreadCount, markSeen,
    connectSSE, disconnectSSE, requestScrollToTop, bumpImageUrls,
  }
})
