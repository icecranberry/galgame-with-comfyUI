import { defineStore } from 'pinia'
import { ref, computed, shallowRef } from 'vue'
import * as api from '../api/index.js'
import { onEvent } from './unifiedStream.js'

export const useProactiveStore = defineStore('proactive', () => {
  // 主动消息和私聊回复共用每角色一个未读游标，0 兼容早期没有 raw_id 的推送。
  const unread = shallowRef(new Map())
  const acknowledged = new Map()
  const unreadIds = computed(() => new Set(unread.value.keys()))
  const unreadCount = computed(() => unread.value.size)
  const latestMessages = ref({})
  const onMessageCallback = ref(null)
  let unsubscribeProactive = null
  let unsubscribeReconnect = null
  let restoreSeq = 0

  const hasUnread = charId => unread.value.has(charId)
  const privateReplyRawId = charId => unread.value.get(charId)

  function addPrivateReply(charId, rawId) {
    const id = Number.isSafeInteger(rawId) ? rawId : 0
    if (id > 0 && id <= (acknowledged.get(charId) ?? 0)) return
    if (id <= (unread.value.get(charId) ?? -1)) return
    unread.value = new Map(unread.value).set(charId, id)
  }

  function addProactive(data) {
    const id = data.character_id
    addPrivateReply(id, data.raw_id)
    if ((latestMessages.value[id]?.raw_id || 0) <= (data.raw_id || 0)) {
      latestMessages.value = { ...latestMessages.value, [id]: data }
    }
  }

  async function markRead(charId, throughRawId = unread.value.get(charId)) {
    if (throughRawId == null) return
    const current = unread.value.get(charId)
    if (current != null && current <= throughRawId) {
      const next = new Map(unread.value)
      next.delete(charId)
      unread.value = next
    }
    if (throughRawId > 0 && throughRawId <= (acknowledged.get(charId) || 0)) return
    if (throughRawId > 0) acknowledged.set(charId, throughRawId)
    try {
      // 两个后端已读入口都会同步清除该游标以内的主动消息与私聊回复。
      if (throughRawId > 0) await api.markPrivateReplyRead(charId, throughRawId)
      else await api.markProactiveRead(charId)
    } catch {
      if (acknowledged.get(charId) === throughRawId) acknowledged.delete(charId)
    }
  }

  function setOnMessage(callback) {
    onMessageCallback.value = callback
  }

  async function restoreUnread() {
    const request = ++restoreSeq
    const previous = unread.value
    try {
      const data = await api.getProactiveUnread()
      if (request !== restoreSeq) return
      const next = new Map()
      const merge = (id, rawId = 0) => {
        if (rawId && rawId <= (acknowledged.get(id) || 0)) return
        next.set(id, Math.max(next.get(id) || 0, rawId || 0))
      }
      const latest = { ...latestMessages.value }
      for (const row of data.unread || []) {
        merge(row.character_id, row.raw_id)
        if ((latest[row.character_id]?.raw_id || 0) <= (row.raw_id || 0)) latest[row.character_id] = row
      }
      for (const row of data.privateUnread || []) merge(row.character_id, row.raw_id)
      // 查询期间实时到达的新消息可能尚未进入返回的快照。
      for (const [id, rawId] of unread.value) if (rawId !== previous.get(id)) merge(id, rawId)
      unread.value = next
      latestMessages.value = latest
    } catch { /* 连接恢复或再次进入聊天时可重新同步。 */ }
  }

  function connectSSE() {
    if (unsubscribeProactive) return
    unsubscribeProactive = onEvent('proactive_message', data => {
      addProactive(data)
      onMessageCallback.value?.(data)
    })
    unsubscribeReconnect = onEvent('connected', restoreUnread)
    restoreUnread()
  }

  function disconnectSSE() {
    restoreSeq++
    unsubscribeProactive?.()
    unsubscribeReconnect?.()
    unsubscribeProactive = unsubscribeReconnect = null
  }

  return {
    unreadIds, unreadCount, latestMessages, hasUnread, addProactive, markRead, addPrivateReply,
    markPrivateRead: markRead, privateReplyRawId, setOnMessage, connectSSE, disconnectSSE, restoreUnread,
  }
})
