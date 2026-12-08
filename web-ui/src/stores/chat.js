import { defineStore } from 'pinia'
import { ref, computed, onScopeDispose, watch } from 'vue'
import * as api from '../api/index.js'
import { useMessageWindow } from '../composables/useMessageWindow.js'
import { useProactiveStore } from './notifications.js'
import { useSettingsStore } from './settings.js'
import { emitCharacterAvatarChanged, emitCharacterPinEnabled } from '../utils/characterReactionProducers.js'
import { chatSpeechAutoPlay } from '../utils/speechAutoPlay.js'
import { onEvent } from './unifiedStream.js'
import { readChatRecovery, writeChatRecovery } from '../utils/chatRecovery.js'

let _seq = Date.now()
function uid() { return ++_seq }
function recoveredMessages(recovery) {
  const parts = recovery.segments?.filter(part => part?.content) ?? []
  if (!parts.length && recovery.partial) parts.push({ content: recovery.partial })
  return parts.map(part => ({ id: uid(), role: 'assistant', type: 'text', ...part, interrupted: true, recoveryKey: recovery.clientMsgId }))
}
function isEmojiImageUrl(url) {
  return typeof url === 'string' && url.includes('/images/emoji/')
}

export const useChatStore = defineStore('chat', () => {
  let streamSeq = 0
  let selectionSeq = 0
  let historySeq = 0
  let activeStream = null  // { charId, id, detach } | null
  let restoreAfterStream = false
  let refreshCharactersOnReconnect = false
  let viewedChatId = null
  let viewingOwner = null
  let historyRevision = 0
  // 仅控制上屏顺序；后台生图与事件接收始终立即进行，按轮次隔离等待中的图片。
  const imageTurns = new Map()

  function clearImageTurns() {
    for (const turn of imageTurns.values()) {
      clearTimeout(turn.timer)
      for (const timer of turn.contentTimers) clearTimeout(timer)
    }
    imageTurns.clear()
  }
  onScopeDispose(detachActiveStream)

  function insertImageMessage(message) {
    // 重连/刷新可能已经从历史接口读回同一张图，不能在延迟上屏时再插入一次。
    if (messages.value.some(m => m.type === 'image_gen' && (m.genId === message.genId
      || (message.sourceMsgId && m.sourceMsgId === message.sourceMsgId)))) return
    const user = messages.value.findIndex(m => m.role === 'user' && (
      (message.userRawId && m.raw_id === message.userRawId)
      || (message.turnClientMsgId && (m.clientMsgId || m.client_msg_id) === message.turnClientMsgId)))
    const nextUser = user < 0 ? -1 : messages.value.findIndex((m, i) => i > user && m.role === 'user')
    const anchor = messages.value.findIndex(m => m.id === message.sourceMsgId)
    const at = nextUser >= 0 ? nextUser : user >= 0 || anchor < 0 ? messages.value.length : anchor + 1
    messages.value.splice(at, 0, message)
  }

  function revealTurnImages(turn) {
    if (!turn?.ended || turn.contentTimers.size || imageTurns.get(turn.clientMsgId) !== turn || turn.timer) return
    // 给最后一句文字的滚动留出一拍，再让图片以自己的 600ms 节奏入场。
    turn.timer = setTimeout(() => {
      if (imageTurns.get(turn.clientMsgId) !== turn) return
      imageTurns.delete(turn.clientMsgId)
      if (activeCharId.value !== turn.charId) return
      for (const image of turn.images.values()) insertImageMessage(image)
      if (turn.images.size) dialogueRevision.value++
    }, 300)
  }

  function finishTurnImages(turn) {
    if (!turn) return
    turn.ended = true
    revealTurnImages(turn)
  }

  function detachActiveStream() {
    clearImageTurns()
    if (!activeStream) return
    activeStream.detach()
    activeStream = null
    restoreAfterStream = false
    streaming.value = false
    streamingContent.value = ''
    showTypingDots.value = false
    memoryRecalling.value = false
  }

  function isCurrentStream(sessionId) {
    return !!activeStream && activeStream.id === sessionId
  }
  const characters = ref([])
  const activeCharId = ref(null)
  const messages = ref([])       // unified: { id, role, type, content, images, genId, genStatus, genStartTime, created_at }
  const queuedReplies = ref({}) // presentation only; authoritative delayed replies still use the original queue/SSE
  const streaming = ref(false)
  const streamingContent = ref('')
  const showTypingDots = ref(false)   // 打字动画：仅在发送后、首个 token 到达前显示一次
  const memoryRecalling = ref(false)  // Memory v3 阶段二：@memory 主动回想进行中（回想状态条）
  const guesses = ref(null)  // { a: string, b: string } | null — 回复候选词
  const guessSourceRawId = ref(null)
  const dialogueRevision = ref(0)
  const responseComplete = ref(false)
  const lastSendError = ref('')
  const failedTurn = ref(null)
  const replyVersions = ref({})

  async function retryFailedMessage() {
    const turn = failedTurn.value
    if (!turn || streaming.value) return
    return sendMessage(turn.content, turn.imageMode, { ...turn.options, retryClientMsgId: turn.clientMsgId })
  }
  const realtimeAffinity = ref(null)  // { affinity, affinityDelta, lastReason } — SSE affinity_update 推送
  const affinityKey = ref(0)          // 仅 SSE 推送时递增，驱动 roll 动画；初始加载/切角色时不递增
  const sidebarScrollSignal = ref(0)  // 主动消息到达时递增，驱动 Sidebar 滚动到顶部
  const activeChar = computed(() => characters.value.find(c => c.id === activeCharId.value))

  function isViewingChat(charId) {
    return Boolean(charId && charId === viewedChatId && charId === activeCharId.value
      && (typeof document === 'undefined' || !document.hidden))
  }

  function acknowledgeVisibleReply() {
    if (!isViewingChat(viewedChatId)) return
    const notifications = useProactiveStore()
    const unreadRawId = notifications.privateReplyRawId(viewedChatId)
    const visible = messages.value.findLast(m => m.raw_id != null)
    if (unreadRawId != null && visible && visible.raw_id >= unreadRawId) {
      notifications.markRead(viewedChatId, visible.raw_id)
    }
  }

  function setViewedChat(charId, owner) {
    if (charId == null && viewingOwner !== owner) return
    viewedChatId = charId
    viewingOwner = charId == null ? null : owner
    acknowledgeVisibleReply()
  }

  function receiveSavedReply(charId, rawId) {
    const notifications = useProactiveStore()
    if (isViewingChat(charId)) notifications.markPrivateRead(charId, rawId)
    else notifications.addPrivateReply(charId, rawId)
  }

  function setGuesses(data) {
    guesses.value = data ? { a: data.a, b: data.b } : null
    guessSourceRawId.value = data?.source_raw_id ?? null
  }

  function lastDialogue() {
    return messages.value.findLast(m => m.role === 'user' || (m.role === 'assistant' && m.type === 'text'))
  }

  function applyImageEvent(d) {
    if (Number(d.characterId) !== Number(activeCharId.value)) return
    historyRevision++
    let gm = findGenMsg(d.taskId, d.messageId)
    if (!gm) {
      gm = { id: uid(), role: 'assistant', type: 'image_gen', genId: d.taskId, independentTask: true,
        sourceMsgId: d.messageId, userRawId: d.userRawId, turnClientMsgId: d.clientMsgId, liveImage: true,
        raw_id: messages.value.find(m => m.id === d.messageId)?.raw_id,
        genStatus: 'pending', genStartTime: Date.now(), created_at: d.created_at || new Date().toISOString() }
      const user = messages.value.find(m => m.role === 'user' && d.userRawId && m.raw_id === d.userRawId)
      const turn = imageTurns.get(d.clientMsgId || user?.clientMsgId || user?.client_msg_id)
      if (turn) turn.images.set(gm.genId, gm)
      else insertImageMessage(gm)
      gm = findGenMsg(d.taskId, d.messageId)
    }
    if (d.event === 'generate_start' && gm.genStatus === 'error') { gm.genStatus = 'pending'; gm.genError = ''; gm.genProgress = 0 }
    if (d.event === 'generate_progress') { gm.genStatus = 'generating'; gm.genProgress = d.progress; gm.genTotalSteps = d.totalSteps }
    if (d.event === 'generate_retrying') { gm.genStatus = 'retrying'; gm.genProgress = 0 }
    if (d.event === 'generate_done') { gm.genStatus = 'done'; gm.images = d.images; dialogueRevision.value++ }
    if (d.event === 'generate_error') { gm.genStatus = 'error'; gm.genError = d.error }
  }
  onScopeDispose(onEvent('private_chat_image', applyImageEvent))
  onScopeDispose(onEvent('private_chat_aux', d => {
    if (Number(d.characterId) !== Number(activeCharId.value)) return
    const user = [...messages.value].reverse().find(m => m.role === 'user')
    const matchesTurn = d.clientMsgId && (user?.clientMsgId || user?.client_msg_id) === d.clientMsgId
    if (d.event === 'guesses') {
      const last = lastDialogue()
      if ((d.source_raw_id && last?.raw_id === d.source_raw_id)
          || (matchesTurn && (!d.source_raw_id || (activeStream && last?.raw_id == null)))) {
        setGuesses(d)
      } else if (d.source_raw_id && !activeStream && (!last || d.source_raw_id > (last.raw_id || 0))) {
        // 重连刚建立时辅助事件可能先于历史返回，按数据库的最新回合复核。
        void loadMessages(activeCharId.value)
      }
      return
    }
    if (!matchesTurn) return
    if (d.event === 'affinity_update') { realtimeAffinity.value = d; affinityKey.value++ }
  }))
  onScopeDispose(onEvent('disconnected', () => { refreshCharactersOnReconnect = true }))
  onScopeDispose(onEvent('connected', () => {
    if (refreshCharactersOnReconnect) {
      refreshCharactersOnReconnect = false
      loadCharacters()
    }
    if (streaming.value) restoreAfterStream = true
    else if (activeCharId.value) loadMessages(activeCharId.value)
  }))
  onScopeDispose(onEvent('private_chat_finished', ({ characterId, rawId }) => {
    if (rawId) receiveSavedReply(characterId, rawId)
    if (activeStream?.charId === characterId) return
    if (activeCharId.value === characterId) loadMessages(characterId)
    loadCharacters()
  }))
  if (typeof document !== 'undefined') {
    const restoreVisibleChat = () => {
      const id = activeCharId.value
      acknowledgeVisibleReply()
      if (!document.hidden && id && !activeStream && (failedTurn.value || readChatRecovery(id))) loadMessages(id)
    }
    document.addEventListener('visibilitychange', restoreVisibleChat)
    onScopeDispose(() => document.removeEventListener('visibilitychange', restoreVisibleChat))
  }
  // 未读列表启动时异步加载，直接打开某个聊天时会晚于进入聊天；新的主动消息也从这里进来
  watch(() => useProactiveStore().unreadIds, acknowledgeVisibleReply)

  // 先按开关选出可见消息，再分页和合并头像；原消息保留以支持即时切回。
  const settings = useSettingsStore()
  const displayMessages = computed(() => {
    if (settings.privateChatNarration) return messages.value
    const visible = messages.value.filter(m => m.speaker !== 'narrator')
    const last = messages.value.at(-1)
    if (streaming.value && !responseComplete.value && last?.speaker === 'narrator' && last.recoveryKey
      && visible.at(-1)?.role === 'user') {
      visible.push({ ...last, content: '', speaker: 'character', sticker_images: [], waitingForDialogue: true })
    }
    return visible
  })
  const { visibleMessages, hasMoreOlder, expandOlder, resetToLatest, anchorToLatest, keepTailPinned } =
    useMessageWindow(displayMessages)
  watch(() => settings.privateChatNarration, keepTailPinned, { flush: 'sync' })

  async function loadCharacters() {
    try { const d = await api.listCharacters(); characters.value = d.characters || [] } catch {}
    sortCharactersByPin()
  }

  async function togglePin(c) {
    const wasPinned = !!c.pinned
    c.pinned = c.pinned ? 0 : 1
    sortCharactersByPin()
    try {
      const res = await api.togglePin(c.id, c.pinned)
      emitCharacterPinEnabled({
        characterId: c.id,
        characterName: c.display_name || c.name || '',
        wasPinned,
        pinned: !!c.pinned,
        ok: res?.ok === true && res?.pinned === c.pinned,
      })
    } catch {
      c.pinned = wasPinned ? 1 : 0
      sortCharactersByPin()
    }
  }

  async function setCharacterFlag(c, field, value) {
    await api.updateCharacter(c.id, { [field]: value })
    c[field] = value
  }

  async function setScheduleEnabled(c, enabled) {
    await api.setCharacterScheduleEnabled(c.id, enabled)
    c.schedule_enabled = enabled ? 1 : 0
  }

  // 置顶优先 + 最近消息时间降序（置顶组内部仍按消息时间排）
  function sortCharactersByPin() {
    characters.value.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1
      if (!a.pinned && b.pinned) return 1
      if (!a.last_message_at && !b.last_message_at) return 0
      if (!a.last_message_at) return 1
      if (!b.last_message_at) return -1
      return new Date(b.last_message_at) - new Date(a.last_message_at)
    })
  }

  async function loadMessages(charId) {
    if (activeCharId.value !== charId) return false
    if (activeStream?.charId === charId) return true
    const request = ++historySeq
    const revision = historyRevision
    const previousGuesses = guesses.value
    try {
      const d = await api.getMessages(charId);
      if (request !== historySeq || activeCharId.value !== charId) return false;
      if (revision !== historyRevision) return loadMessages(charId)
      if (!Array.isArray(d.messages)) return false;
      const resume = d.activeChat;
      const raw = resume?.transcriptMessageId ? d.messages.filter(m => m.id !== resume.transcriptMessageId) : d.messages;
      const result = rawToMessages(raw);
      let recovery = readChatRecovery(charId)
      if (recovery && d.completedClientMsgIds?.includes(recovery.clientMsgId)) { writeChatRecovery(charId, null); recovery = null }
      failedTurn.value = resume ? null : recovery
      lastSendError.value = failedTurn.value?.error || ''
      if (recovery && !resume) {
        const user = result.find(m => m.role === 'user' && (m.client_msg_id === recovery.clientMsgId || m.id === recovery.userMessageId))
        if (!user) result.push({ id: uid(), role: 'user', type: 'text', content: recovery.content, clientMsgId: recovery.clientMsgId })
        else user.clientMsgId = recovery.clientMsgId
        result.push(...recoveredMessages(recovery))
      }
      // 断线续接等历史刷新可与送礼同时进行，保留尚未被服务端记录替代的气泡。
      for (const local of messages.value) {
        if (!local.localGift) continue
        if (local.sourceMsgId && result.some(m => m.sourceMsgId === local.sourceMsgId)) continue
        const position = result.findLastIndex(m => Date.parse(m.created_at) <= Date.parse(local.created_at))
        result.splice(position + 1, 0, local)
      }
      messages.value = result;
      void loadReplyVersions(charId)
      if (guesses.value === previousGuesses || guessSourceRawId.value !== lastDialogue()?.raw_id) setGuesses(d.guesses)
      if (d.unreadPrivateReplyRawId) receiveSavedReply(charId, d.unreadPrivateReplyRawId)
      acknowledgeVisibleReply()
      if (resume) void sendMessage(resume.content, resume.imageMode, { ...resume.options, retryClientMsgId: resume.clientMsgId, resume: true })
      for (const task of d.imageTasks || []) applyImageEvent({ characterId: charId, taskId: task.id,
        messageId: task.message_id, userRawId: task.user_raw_id, created_at: task.created_at,
        event: task.status === 'failed' ? 'generate_error' : 'generate_start', error: task.error_message })
      anchorToLatest();
      // 恢复好感度快照（切角色后 reatimeAffinity 被清空，从 DB 恢复）
      if (d.affinity && !realtimeAffinity.value) {
        realtimeAffinity.value = {
          affinity: d.affinity.value,
          affinityDelta: d.affinity.delta ?? 0,
          lastReason: d.affinity.reason || '',
        }
      }
      return true;
    } catch { return false }
  }

  function reconcileGiftMessages(turn, result) {
    historyRevision++
    for (const [local, id] of [[turn.notice, result.giftMsgId], [turn.line, result.userMsgId]]) {
      if (!local) continue
      const index = messages.value.findIndex(m => m.id === local.id)
      const alreadySaved = id != null && messages.value.some(m => m.id === id)
      const saved = { ...local, id: id ?? local.id, localGift: false }
      if (index >= 0) messages.value.splice(index, 1, ...(alreadySaved ? [] : [saved]))
      else if (!alreadySaved) messages.value.push(saved)
    }
  }

  // 将服务端原始消息转为前端统一格式
  function rawToMessages(raw) {
    const result = [];
    let genSeq = 0;
    for (const msg of raw) {
      const content = msg.content?.replace(/<br\s*\/?>/gi, '').trim();
      let allImages = [];
      try { allImages = JSON.parse(msg.images || '[]'); } catch {}
      const imageUrls = Array.isArray(allImages) ? allImages : [];
      const emojiImages = imageUrls.filter(isEmojiImageUrl);
      const genImages = imageUrls.filter(u => !isEmojiImageUrl(u));
      if (!content && emojiImages.length === 0 && genImages.length === 0) continue;

      if (msg.raw_id === null && msg.gift_type) {
        result.push({ ...msg, role: 'gift', type: 'gift_notice', giftType: msg.gift_type });
        continue;
      }

      if (msg.event_id != null && (msg.raw_id === null || content?.startsWith('{'))) {
        let eventData = null;
        try { eventData = JSON.parse(msg.content); } catch {}
        if (msg.raw_id === null || typeof eventData?.title === 'string') {
          result.push({ ...msg, type: 'event_card', eventId: msg.event_id, eventData });
          continue;
        }
      }

      // 空文本消息只是图片载体，不渲染文本气泡。
      const isImageCarrier = !content && emojiImages.length === 0 && genImages.length > 0;
      if (!isImageCarrier) {
        result.push({
          ...msg,
          content,
          type: msg.type || 'text',
          speech_message_id: msg.id,
          sticker_images: emojiImages.map(url => ({ url, base64: null })),
        });
      }
      if (msg.role === 'assistant' && genImages.length > 0) {
        result.push({
          id: uid(),
          role: 'assistant',
          type: 'image_gen',
          genId: `hist_${msg.id}_${genSeq++}`,
          sourceMsgId: msg.id,
          raw_id: msg.raw_id,
          genStatus: 'done',
          images: genImages.map(url => ({ url, base64: null })),
          created_at: msg.created_at,
        });
      }
      }
      return result;
  }

  // 向上展开渲染窗口（无需网络请求，数据已全量在内存中）
  function expandWindow() {
    expandOlder()
  }

  // 后台图片编辑任务确认覆盖后，刷新消息里的图片 URL（避免浏览器缓存旧图）
  function bumpImageUrls(base, newUrl) {
    for (const msg of messages.value) {
      if (msg.type !== 'image_gen' || !Array.isArray(msg.images)) continue
      for (const img of msg.images) {
        const imgUrl = typeof img === 'string' ? img : img?.url
        if (imgUrl && imgUrl.replace(/\?.*$/, '') === base) {
          if (typeof img === 'string') msg.images[msg.images.indexOf(img)] = newUrl
          else img.url = newUrl
        }
      }
    }
  }

  async function selectChar(charId) {
    if (activeCharId.value === charId && activeStream) return true
    const selection = ++selectionSeq
    detachActiveStream()
    messages.value = []
    replyVersions.value = {}
    activeCharId.value = charId
    resetToLatest()
    setGuesses(null)
    responseComplete.value = false
    lastSendError.value = ''
    failedTurn.value = null
    realtimeAffinity.value = null  // 切角色时清除实时好感度
    if (selection !== selectionSeq) return false
    affinityKey.value = 0         // 重置动画 key，避免切角色触发 roll
    const loaded = await loadMessages(charId)
    if (selection !== selectionSeq) return false
    await loadCharacters()
    return loaded && selection === selectionSeq
  }

  async function updateActiveCharacter(data) {
    const id = activeCharId.value
    if (!id) return
    await api.updateCharacter(id, data)
    await loadCharacters()
  }

  async function clearActiveMessages() {
    const id = activeCharId.value
    if (!id) return
    if (activeStream) throw new Error('角色正在回复，请稍后再清空聊天记录')
    await api.clearMessages(id)
    writeChatRecovery(id, null)
    void useProactiveStore().restoreUnread()
    if (id !== activeCharId.value) return
    detachActiveStream()
    historySeq++
    failedTurn.value = null
    messages.value = []
    setGuesses(null)
    dialogueRevision.value++
    resetToLatest()
  }

  // 撤回上一轮对话（用户最后一条消息 + 之后的所有 assistant 消息）
  async function cutConversation(request) {
    const id = activeCharId.value
    if (!id) return
    const result = await request(id)
    if (!result.ok || !result.deleted) return
    writeChatRecovery(id, null)
    void useProactiveStore().restoreUnread()
    void loadCharacters()
    if (id !== activeCharId.value) return
    failedTurn.value = null
    setGuesses(null)
    await loadMessages(id)
    keepTailPinned()
  }

  let replyVersionsSeq = 0
  async function loadReplyVersions(charId) {
    const seq = ++replyVersionsSeq
    try {
      const { turns } = await api.getReplyVersions(charId)
      if (seq === replyVersionsSeq && charId === activeCharId.value) replyVersions.value = turns || {}
    } catch (err) {
      console.warn('[chat] reply versions failed:', err.message)
    }
  }

  // 服务端存下当前回复并删掉后，用这条用户消息原来的 client_msg_id 走发送重试，由发送接口重新生成。
  async function regenerateReply(userRawId, imageMode = 'smart', options = {}) {
    const id = activeCharId.value
    if (!id || activeStream || streaming.value) return
    const turn = await api.regenerateReply(id, userRawId)
    writeChatRecovery(id, null)
    failedTurn.value = null
    setGuesses(null)
    await loadMessages(id)
    if (id !== activeCharId.value) return
    await sendMessage(turn.content, imageMode, { ...options, retryClientMsgId: turn.client_msg_id })
    await loadReplyVersions(id)
  }

  async function restoreReplyVersion(revisionId) {
    const id = activeCharId.value
    if (!id || activeStream || streaming.value) return
    const head = messages.value.reduce((max, m) => Math.max(max, Number(m.raw_id) || 0), 0)
    const result = await api.restoreReplyVersion(id, revisionId, head)
    writeChatRecovery(id, null)
    if (result.cut_later) void useProactiveStore().restoreUnread()
    void loadCharacters()
    if (id !== activeCharId.value) return
    failedTurn.value = null
    setGuesses(null)
    await loadMessages(id)
    dialogueRevision.value++
    keepTailPinned()
  }

  const undoLastRound = () => cutConversation(id => api.undoLastRound(id))
  const cutFrom = rawId => cutConversation(id => api.cutChatFrom(id, rawId))

  // 在设置页面调用：AI 生成角色并直接入库
  async function generateCharacter(description) {
    const result = await api.generateCharacter(description)
    await loadCharacters()
    return result
  }

  async function uploadAvatar(base64) {
    const id = activeCharId.value
    if (!id) return
    const before = characters.value.find(c => c.id === id)?.avatar_path || ''
    const r = await api.uploadAvatar(id, base64 || '')
    await loadCharacters()
    const after = characters.value.find(c => c.id === id)?.avatar_path || ''
    // P1：只有版本确实变化且保存成功才反馈；移除头像（after 为空）静默
    emitCharacterAvatarChanged({ characterId: id, previousVersion: before, nextVersion: after, ok: true })
    return r
  }

  async function getRecentChatImages() {
    const id = activeCharId.value
    if (!id) return { images: [] }
    return api.getRecentImages(id)
  }

  async function deleteActiveCharacter() {
    const id = activeCharId.value
    const char = characters.value.find(c => c.id === id)
    if (!id || char?.name === 'default') return
    if (activeStream) throw new Error('角色正在回复，请稍后再删除')
    await api.deleteCharacter(id)
    writeChatRecovery(id, null)
    if (id === activeCharId.value) {
      detachActiveStream()
      failedTurn.value = null
      messages.value = []
      resetToLatest()
      activeCharId.value = null
    }
    await loadCharacters()
  }

  function findGenMsg(genId, sourceMsgId) {
    const match = m => m.type === 'image_gen' && (m.genId === genId || (sourceMsgId && m.sourceMsgId === sourceMsgId))
    return messages.value.find(match) || [...imageTurns.values()].flatMap(turn => [...turn.images.values()]).find(match)
  }

  async function sendMessage(content, imageMode = 'smart', { townContext, galgameMode = false, retryClientMsgId, resume = false } = {}) {
    if (activeStream || streaming.value || !content.trim()) return
    const charId = activeCharId.value
    if (!charId) return

    historySeq++
    const sessionId = ++streamSeq
    let abort = () => {}
    let detach = () => {}
    activeStream = { charId, id: sessionId, detach: () => detach() }

    setGuesses(null)
    responseComplete.value = false
    lastSendError.value = ''
    const now = new Date().toISOString()
    // 幂等键：防止重试导致服务端写入重复用户消息
    const clientMsgId = retryClientMsgId || Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)
    const previousImageTurn = imageTurns.get(clientMsgId)
    clearTimeout(previousImageTurn?.timer)
    const imageTurn = { charId, clientMsgId, images: previousImageTurn?.images || new Map(), contentTimers: new Set(), ended: false, timer: null }
    imageTurns.set(clientMsgId, imageTurn)
    messages.value = messages.value.filter(m => !m.recoveryKey)
    if (!retryClientMsgId || !messages.value.some(m => m.role === 'user' && (m.clientMsgId || m.client_msg_id) === clientMsgId)) {
      messages.value.push({ id: uid(), role: 'user', type: 'text', content, created_at: now, clientMsgId })
    }
    failedTurn.value = null
    let dialogueSaved = false
    const storedRecovery = readChatRecovery(charId)
    const previousRecovery = storedRecovery?.clientMsgId === clientMsgId ? storedRecovery : null
    const recovery = { clientMsgId, content, imageMode, options: { townContext, galgameMode }, partial: previousRecovery?.partial || '', segments: previousRecovery?.segments || [], error: '上次回应中断，可以重试' }
    function clearRecovery() {
      if (readChatRecovery(charId)?.clientMsgId === clientMsgId) writeChatRecovery(charId, null)
    }
    function checkpoint() {
      if (dialogueSaved) return
      if (resume) {
        const stored = readChatRecovery(charId)
        if (stored && stored.clientMsgId !== clientMsgId) return
      }
      const user = messages.value.find(m => m.role === 'user' && (m.clientMsgId || m.client_msg_id) === clientMsgId)
      recovery.userMessageId = user?.id
      writeChatRecovery(charId, recovery)
    }
    checkpoint()

    streaming.value = true; streamingContent.value = ''; showTypingDots.value = true; memoryRecalling.value = false

    // ── 安全超时：自适应时长，防止 streaming 永久锁死发送键 ──
    // 首次回应允许 120s；收到正文后按 30s 无活动计时，生图阶段允许 600s。
    const FIRST_RESPONSE_MS = 120_000
    const TEXT_SAFETY_MS = 30_000
    const IMAGE_SAFETY_MS = 600_000
    let safetyFired = false
    let safetyTimer = null
    let safetyMs = FIRST_RESPONSE_MS

    function clearSafetyTimer() {
      if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null }
    }
    function resetSafetyTimer(newMs) {
      clearSafetyTimer()
      if (dialogueSaved) return
      if (newMs) safetyMs = newMs
      safetyTimer = setTimeout(onSafetyFire, safetyMs)
    }
    function onSafetyFire() {
      if (!isCurrentStream(sessionId)) return
      if (!streaming.value) return
      if (typeof document !== 'undefined' && document.hidden) {
        resetSafetyTimer()
        return
      }
      // 检查是否有正在进行的生图任务
      const hasActiveGen = messages.value.some(m => !m.independentTask && m.type === 'image_gen' && m.genStatus !== 'done' && m.genStatus !== 'error')
      if (hasActiveGen && safetyMs < IMAGE_SAFETY_MS) {
        // 生图还在跑，自动升级到生图级超时
        console.warn('[chat] safety timer: active image gen detected, extending to 600s')
        resetSafetyTimer(IMAGE_SAFETY_MS)
        return
      }
      console.warn('[chat] streaming safety timeout — force reset')
      safetyFired = true
      lastSendError.value = '回应中断，已保留收到的内容'
      recovery.error = lastSendError.value
      checkpoint()
      failedTurn.value = { ...recovery }
      abort()
      streaming.value = false
      streamingContent.value = ''
      // 清理当前重试窗口中的空泡
      for (let i = messages.value.length - 1; i >= 0; i--) {
        const m = messages.value[i]
        if (m.role === 'assistant' && m.type === 'text' && !m.content?.trim()) {
          messages.value.splice(i, 1)
        }
      }
      // 标记未完成的生图
      for (let i = messages.value.length - 1; i >= 0; i--) {
        const gm = messages.value[i]
        if (!gm.independentTask && gm.type === 'image_gen' && gm.genStatus !== 'done' && gm.genStatus !== 'error') {
          gm.genStatus = 'error'
        }
      }
    }
    resetSafetyTimer(FIRST_RESPONSE_MS)

    // 安全剥离 {"prompt":"..."} JSON 块
    function stripPromptBlock(s) {
      let t = s.replace(/\{"prompt"\s*:\s*"[^"]*"\}/gi, '')
      const idx = t.indexOf('{"prompt"')
      if (idx !== -1) t = t.slice(0, idx)
      t = t.replace(/<\/?context>/gi, '').replace(/<needImage>/gi, '').replace(/<br\s*\/?>/gi, '')
      return t.replace(/\n{3,}/g, '\n\n').trim()
    }

    // ── 流中断静默重试：最多 2 次额外尝试（共 3 次）──
    //    重试条件：没有收到任何完整气泡（bubble_break）或服务端已保存（msg_saved）
    //    这比 "收到任何 token" 更严格 —— 防止只收到几个残字就不重试的问题
    const MAX_STREAM_RETRIES = 2
    let fullResponse = ''
    let sawImageGen = false  // 本轮是否出现过生图任务（图即回复时禁止 "..." 兜底）
    let admissionError = null
    let checkHistory = false
    let terminalError = false
    function recordTerminalError(message) {
      terminalError = true
      lastSendError.value = message
    }

    for (let streamAttempt = 0; streamAttempt <= MAX_STREAM_RETRIES; streamAttempt++) {
      if (!isCurrentStream(sessionId)) break
      if (safetyFired) break
      let thisAttemptHadBubble = false      // 收到完整气泡（bubble_break）
      let thisAttemptHadMsgSaved = false    // 服务端已保存消息（msg_saved assistant）

      // 重试日志
      if (streamAttempt > 0) {
        console.warn(`[chat] stream retry ${streamAttempt}/${MAX_STREAM_RETRIES}...`)
      }

      // ── 每轮尝试的状态 ──
      let bubbleIds, bubbleText, msgSavedIdx, _bufTimer, pendingStickerTimers, pendingTextTimers
      function initAttemptState() {
        const firstBubbleId = uid()
        bubbleIds = [firstBubbleId]
        bubbleText = ''
        msgSavedIdx = 0
        _bufTimer = null
        pendingStickerTimers = new Map()
        pendingTextTimers = new Map()
        messages.value.push({ id: firstBubbleId, role: 'assistant', type: 'text', content: '', recoveryKey: clientMsgId, created_at: new Date().toISOString() })
      }
      if (streamAttempt > 0) fullResponse = ''
      initAttemptState()
      resetSafetyTimer(FIRST_RESPONSE_MS)

      const scheduleSticker = (target, urls, leadingSticker = false) => {
        if (!target || !Array.isArray(urls) || urls.length === 0) return
        const existing = pendingStickerTimers.get(target)
        if (existing) { clearTimeout(existing); imageTurn.contentTimers.delete(existing) }
        const delay = leadingSticker ? 0 : 450
        const timer = setTimeout(() => {
          pendingStickerTimers.delete(target)
          target.sticker_images = urls.map(url => ({ url, base64: null }))
          imageTurn.contentTimers.delete(timer)
          revealTurnImages(imageTurn)
        }, delay)
        pendingStickerTimers.set(target, timer)
        imageTurn.contentTimers.add(timer)
        clearTimeout(imageTurn.timer); imageTurn.timer = null
      }
      const scheduleLeadingText = (target, text, delay = 450) => {
        if (!target) return
        const existing = pendingTextTimers.get(target)
        if (existing) { clearTimeout(existing); imageTurn.contentTimers.delete(existing) }
        const timer = setTimeout(() => {
          pendingTextTimers.delete(target)
          target.content = stripPromptBlock(text)
          imageTurn.contentTimers.delete(timer)
          revealTurnImages(imageTurn)
        }, delay)
        pendingTextTimers.set(target, timer)
        imageTurn.contentTimers.add(timer)
        clearTimeout(imageTurn.timer); imageTurn.timer = null
      }
      const clearPendingEmojiTimers = () => {
        for (const timer of [...pendingStickerTimers.values(), ...pendingTextTimers.values()]) {
          clearTimeout(timer); imageTurn.contentTimers.delete(timer)
        }
        pendingStickerTimers.clear()
        pendingTextTimers.clear()
        revealTurnImages(imageTurn)
      }

      const { stream, abort: streamAbort, detach: streamDetach } = api.chatStream(charId, content, clientMsgId, { imageMode, townContext, galgameMode, resume })
      abort = streamAbort
      detach = streamDetach
      const reader = stream.getReader()

      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          if (!isCurrentStream(sessionId)) break
          if (value) {
            resetSafetyTimer()
            const lastEvent = value.event
            const d = value.data
            if (lastEvent === 'response_end') { responseComplete.value = true; finishTurnImages(imageTurn) }
            if (lastEvent === 'dialogue_saved' || lastEvent === 'done') {
              if (lastEvent === 'dialogue_saved' && isViewingChat(charId)) receiveSavedReply(charId, d.raw_id)
              dialogueSaved = true
              clearRecovery()
              failedTurn.value = null
              for (const m of messages.value) { if (m.recoveryKey === clientMsgId) delete m.recoveryKey }
              clearSafetyTimer()
              responseComplete.value = true
              finishTurnImages(imageTurn)
              lastSendError.value = ''
              dialogueRevision.value++
            }
            if (lastEvent === 'error') {
              recordTerminalError(d.message || '回应失败，请稍后重试')
            }
             //  token（只有 token 事件才写入回复气泡，避免 msg_saved 等带 content 的事件串入）
             if (lastEvent === 'token' && (d.content || (Array.isArray(d.images) && d.images.length))) {
               resetSafetyTimer(sawImageGen ? IMAGE_SAFETY_MS : TEXT_SAFETY_MS)
               if (showTypingDots.value) showTypingDots.value = false
               if (d.content) {
                 fullResponse += d.content
                 recovery.partial = stripPromptBlock(fullResponse)
                 bubbleText += d.content
                 recovery.segments.length = bubbleIds.length
                 recovery.segments[bubbleIds.length - 1] = { content: stripPromptBlock(bubbleText), speaker: d.speaker || 'character' }
                 checkpoint()
               }
               const curId = bubbleIds[bubbleIds.length - 1]
               let m = messages.value.find(x => x.id === curId)
               if (!m) {
                 messages.value.push({ id: curId, role: 'assistant', type: 'text', content: '', recoveryKey: clientMsgId, created_at: new Date().toISOString() })
                 m = messages.value.at(-1)
               }
                if (d.speaker) m.speaker = d.speaker
                const hasImages = Array.isArray(d.images) && d.images.length
                const leadingSticker = hasImages && !!d.leadingSticker
                if (d.content) {
                  if (leadingSticker) scheduleLeadingText(m, bubbleText)
                  else m.content = bubbleText
                }
                if (hasImages) {
                  scheduleSticker(m, d.images, leadingSticker)
                }

                if (d.content && !_bufTimer && !leadingSticker) {
                  _bufTimer = setTimeout(() => {
                    _bufTimer = null
                    const nowId = bubbleIds[bubbleIds.length - 1]
                    const dm = messages.value.find(x => x.id === nowId)
                    if (dm) dm.content = stripPromptBlock(bubbleText)
                  }, 300)
                }
             }
            // ── bubble_break ──
            if (lastEvent === 'bubble_break') {
              fullResponse += '\n\n'
              recovery.partial = stripPromptBlock(fullResponse)
              checkpoint()
              thisAttemptHadBubble = true
              const prevId = bubbleIds[bubbleIds.length - 1]
              const pm = messages.value.find(x => x.id === prevId)
              if (pm) pm.content = stripPromptBlock(bubbleText)
              bubbleText = ''
              const newId = uid()
              bubbleIds.push(newId)
            }
            // ── context_update ──
            if (lastEvent === 'context_update' && d.content !== undefined && d.content !== null) {
              fullResponse = d.content
              recovery.partial = stripPromptBlock(fullResponse)
               if (_bufTimer) { clearTimeout(_bufTimer); _bufTimer = null }
               clearPendingEmojiTimers()
               const parts = d.segments ?? d.content.split(/\n{2,}/).map(s => s.trim()).filter(Boolean).map(content => ({ content }))
              recovery.segments = parts
              checkpoint()
              for (let i = 0; i < parts.length; i++) {
                if (i < bubbleIds.length) {
                  let m = messages.value.find(x => x.id === bubbleIds[i])
                  if (!m) {
                    m = { id: bubbleIds[i], role: 'assistant', type: 'text', ...parts[i], created_at: new Date().toISOString() }
                    messages.value.push(m)
                  } else {
                    Object.assign(m, parts[i])
                  }
                } else {
                  const newId = uid()
                  bubbleIds.push(newId)
                  messages.value.push({ id: newId, role: 'assistant', type: 'text', ...parts[i], created_at: new Date().toISOString() })
                }
              }
              for (let i = bubbleIds.length - 1; i >= parts.length; i--) {
                messages.value = messages.value.filter(x => x.id !== bubbleIds[i])
              }
              bubbleIds.length = parts.length
            }
            // ── @memory 主动回想：状态条 ──
            if (lastEvent === 'memory_recall_start') {
              // Memory v3 阶段二：角色发起主动回想，显示状态条并刷新安全超时
              memoryRecalling.value = true
              resetSafetyTimer(FIRST_RESPONSE_MS)
            }
            if (lastEvent === 'memory_recall_end') {
              memoryRecalling.value = false
            }
            // ── 生图事件 ──
            if (lastEvent === 'image_unavailable') lastSendError.value = d.message
            if (lastEvent === 'generate_start') {
              // 生图开始，延长安全超时到 10 分钟（匹配 ComfyUI 后端超时）
              resetSafetyTimer(IMAGE_SAFETY_MS)
              sawImageGen = true
              const genId = d.taskId || uid()
              const image = {
                id: uid(), role: 'assistant', type: 'image_gen',
                genId, genStatus: 'pending', genStartTime: Date.now(), liveImage: true, turnClientMsgId: clientMsgId,
                created_at: new Date().toISOString(),
              }
              if (!findGenMsg(genId)) {
                if (imageTurns.get(clientMsgId) === imageTurn) imageTurn.images.set(genId, image)
                else insertImageMessage(image)
              }
            }
            if (lastEvent === 'generate_progress') {
              const gm = findGenMsg(d.taskId)
              if (gm) {
                gm.genStatus = 'generating'
                if (d.progress !== undefined) gm.genProgress = d.progress
                if (d.totalSteps !== undefined) gm.genTotalSteps = d.totalSteps
              }
            }
            if (lastEvent === 'generate_done') {
              const gm = findGenMsg(d.taskId)
              if (gm && d.images) { gm.images = d.images; gm.genStatus = 'done' }
              dialogueRevision.value++
            }
            if (lastEvent === 'generate_retrying') {
              const gm = findGenMsg(d.taskId)
              if (gm) { gm.genStatus = 'retrying'; gm.genProgress = 0 }
            }
            if (lastEvent === 'generate_error') {
              const gm = findGenMsg(d.taskId)
              if (gm) { gm.genStatus = 'error'; gm.genError = d.error || '' }
            }
            // ── guesses: 回复候选词 ──
            if (lastEvent === 'guesses' && d.a && d.b) {
              setGuesses(d)
            }
            // ── queued: 日程系统延迟回复 ──
            if (lastEvent === 'queued') {
              dialogueSaved = true
              clearRecovery()
              queuedReplies.value[charId] = { currentActivity: d.currentActivity || '', estimatedReplyAt: d.estimatedReplyAt || null }
              // 清理临时气泡（后端已保存用户消息）
              for (const bid of bubbleIds) {
                messages.value = messages.value.filter(x => x.id !== bid)
              }
              streaming.value = false
              showTypingDots.value = false
               if (_bufTimer) { clearTimeout(_bufTimer); _bufTimer = null }
               clearPendingEmojiTimers()
               const delayMins = d.delayMinutes || 0
              const activity = d.currentActivity || '某件事'
              if (delayMins === -1) {
                const est = d.estimatedReplyAt ? new Date(d.estimatedReplyAt) : null
                const timeStr = est ? `${est.getHours()}:${String(est.getMinutes()).padStart(2, '0')}` : '稍后'
                console.log(`[chat] ${activeChar.value?.display_name} is sleeping, reply queued until ~${timeStr}`)
              } else {
                console.log(`[chat] ${activeChar.value?.display_name} is busy (${activity}), reply expected in ${delayMins}min`)
              }
              thisAttemptHadMsgSaved = true  // 标记为成功，防止重试循环
              break  // 跳出 stream read 循环
            }
            // ── affinity_update: 实时好感度（递增 key 触发 roll 动画）──
            if (lastEvent === 'affinity_update' && d.affinity !== undefined) {
              realtimeAffinity.value = {
                affinity: d.affinity,
                affinityDelta: d.affinityDelta ?? 0,
                lastReason: d.lastReason || '',
              }
              affinityKey.value++
            }
             //  msg_saved: 临时 ID  真实 ID / 用户消息解析 
             if (lastEvent === 'msg_saved' && d.role === 'assistant' && d.id && msgSavedIdx < bubbleIds.length) {
               thisAttemptHadMsgSaved = true
               const tempId = bubbleIds[msgSavedIdx]
               const m = messages.value.find(x => x.id === tempId)
               if (m) {
                 // 消息落库会更换业务 ID，已显示的消息行和头像沿用原渲染键。
                 m.renderId ??= m.id
                 m.id = d.id
                 if (d.speaker) m.speaker = d.speaker
                 if (d.raw_id != null) m.raw_id = d.raw_id
                 m.speech_message_id = d.id
                 if (!resume) m.speech_auto_token = chatSpeechAutoPlay.mark(`chat:${charId}`, d.id)
                  if (d.content !== undefined) m.content = d.content
                  if (Array.isArray(d.images) && d.images.length && !m.sticker_images?.length && !pendingStickerTimers.has(m)) {
                    scheduleSticker(m, d.images, !!d.leadingSticker)
                  }
               }
               msgSavedIdx++
             }
              if (lastEvent === 'msg_saved' && d.role === 'user' && d.client_msg_id) {
                const m = messages.value.find(x => x.role === 'user' && (x.clientMsgId || x.client_msg_id) === d.client_msg_id)
                if (m) {
                  if (d.id) m.id = d.id
                  if (d.raw_id != null) m.raw_id = d.raw_id
                  checkpoint()
                  if (d.content !== undefined) m.content = d.content
                  if (Array.isArray(d.images) && d.images.length) {
                    scheduleSticker(m, d.images, !!d.leadingSticker)
                  }
               }
             }
          }
        } // end while(true)

        // stream 正常结束（done=true）
        // 有完整气泡或服务端已保存 → 成功
        if (!isCurrentStream(sessionId)) break
        if (dialogueSaved || thisAttemptHadMsgSaved || terminalError) break
        if (thisAttemptHadBubble) { lastSendError.value = '回应中断，已保留收到的内容'; break }
        // 无意义空流（连接后立即关闭，无数据）→ 可重试
        if (streamAttempt < MAX_STREAM_RETRIES) {
          for (const bid of bubbleIds) {
            messages.value = messages.value.filter(x => x.id !== bid)
          }
          const delay = streamAttempt === 0 ? 1000 : 500
          await new Promise(r => setTimeout(r, delay))
          continue
        }
        // 重试耗尽
        if (!sawImageGen) lastSendError.value ||= '没有收到完整回应，请稍后重试'
        for (const bid of bubbleIds) {
          let m = messages.value.find(x => x.id === bid)
          if (!m) continue  // 延迟创建未触发，无需填充
          if (!m.content && !sawImageGen) m.content = '...'
        }
        break
      } catch (err) {
        if (!isCurrentStream(sessionId)) break
        if (err.code?.startsWith('TOWN_CHAT_')) {
          admissionError = err
          // The town guard rejects before any chat write. Remove only this rejected optimistic turn.
          messages.value = messages.value.filter(m => m.clientMsgId !== clientMsgId && !bubbleIds.includes(m.id))
          bubbleIds.length = 0
          break
        }
        if (safetyFired) { break }
        if (err.name === 'AbortError') { break }
        if (err.accepted || err.status) {
          checkHistory = err.accepted && err.status === 404
          recordTerminalError(err.message)
          break
        }

        console.error(`[chat] stream error (attempt ${streamAttempt + 1}):`, err.message)

        // 有完整气泡或服务端已保存 → 不重试，接受已有内容
        if (thisAttemptHadBubble || thisAttemptHadMsgSaved) {
          lastSendError.value = '连接中断，已保留收到的内容'
          console.warn('[chat] stream interrupted but content already committed, keeping partial content')
          break
        }

        if (streamAttempt < MAX_STREAM_RETRIES) {
          // ── 静默重试：没有任何有价值内容，连接可能在握手/早期阶段断开 ──
          //    清理当前尝试的气泡（包括占位和未具现化），准备下次重试
          for (const bid of bubbleIds) {
            messages.value = messages.value.filter(x => x.id !== bid)
          }
          // 短暂等待让服务端重启完成（递减退避：1s → 0.5s）
          const delay = streamAttempt === 0 ? 1000 : 500
          await new Promise(r => setTimeout(r, delay))
          continue  // 进入下一轮 retry
        }

        // 重试已耗尽，显示错误
        lastSendError.value = err.message || '连接断开，请重试'
        for (const bid of bubbleIds) {
          let m = messages.value.find(x => x.id === bid)
          if (!m) {
            m = { id: bid, role: 'assistant', type: 'text', content: '(连接断开，请重试)', created_at: new Date().toISOString() }
            messages.value.push(m)
          } else if (!m.content) {
            m.content = '(连接断开，请重试)'
          }
        }
        break
      } finally {
        if (_bufTimer) { clearTimeout(_bufTimer) }
        reader.releaseLock()
        if (!isCurrentStream(sessionId)) {
          clearPendingEmojiTimers()
          clearSafetyTimer()
          // eslint-disable-next-line no-unsafe-finally -- 流已被新会话接管时静默退出是既定语义，不吞异常路径之外的逻辑
          return
        }
        memoryRecalling.value = false

        // 判断此次尝试是否将重试（气泡已在 retry 路径中被清理，避免 finally 再次清理/兜底）
        const isRetrying = !terminalError && !safetyFired && !thisAttemptHadBubble && !thisAttemptHadMsgSaved && streamAttempt < MAX_STREAM_RETRIES
        if (!isRetrying && !admissionError) {
          // 从后往前删 trailing 空泡
          for (let i = bubbleIds.length - 1; i >= 0; i--) {
            const m = messages.value.find(x => x.id === bubbleIds[i])
            if (!m) {
              if (i > 0 || bubbleIds.length === 1) bubbleIds.splice(i, 1)
            } else if (!m.content?.trim()) {
              if (i > 0 || bubbleIds.length === 1) {
                messages.value = messages.value.filter(x => x.id !== bubbleIds[i])
                bubbleIds.splice(i, 1)
              }
            } else {
              break
            }
          }
          // 从前删 leading 空泡
          for (let i = 0; i < bubbleIds.length - 1; i++) {
            const m = messages.value.find(x => x.id === bubbleIds[i])
            if (!m) {
              bubbleIds.splice(i, 1)
              i--
            } else if (!m.content?.trim()) {
              messages.value = messages.value.filter(x => x.id !== bubbleIds[i])
              bubbleIds.splice(i, 1)
              i--
            } else {
              break
            }
          }
          // 兜底：完全无回复（图即回复时正文为空是预期，不补 "..."）
          if (!fullResponse && !sawImageGen && bubbleIds.length === 1) {
            const m = messages.value.find(x => x.id === bubbleIds[0])
            if (m && !m.content) m.content = '...'
          }
        }
      }
    } // end retry loop

    clearSafetyTimer()
    if (isCurrentStream(sessionId)) {
      if (!dialogueSaved && !admissionError) {
        recovery.error = lastSendError.value || '回应中断，可以重试'
        if (!fullResponse.trim() && recovery.partial) messages.value.push(...recoveredMessages(recovery))
        checkpoint()
        failedTurn.value = { ...recovery }
      } else if (admissionError) clearRecovery()
      streaming.value = false; streamingContent.value = ''; showTypingDots.value = false
      finishTurnImages(imageTurn)
      activeStream = null
      const reload = restoreAfterStream || checkHistory || (retryClientMsgId && dialogueSaved)
      restoreAfterStream = false
      if (reload) await loadMessages(charId)
      if (!admissionError) await loadCharacters()
    }
    if (admissionError) throw admissionError
  }

  /**
   * 处理 SSE 推送的主动消息
   * - 更新角色列表中该角色的 last_message
   * - 如果是当前活跃角色，直接追加到消息列表
   */
  function handleProactiveMessage(data) {
    const charId = data.character_id

    // 更新角色列表中的预览 + 冒泡到最上面
    const char = characters.value.find(c => c.id === charId)
    if (char) {
      char.last_message = data.content
      char.last_dialogue = data.segments?.filter((_, i) => data.speakers?.[i] !== 'narrator').join(' ') ?? data.content
      char.last_message_at = data.created_at
      // 重排（置顶优先 + 时间降序），让主动发消息的角色冒泡到置顶组内最前
      sortCharactersByPin()
      // 通知 Sidebar 滚动到顶部，用户能直接看到是谁发来的
      sidebarScrollSignal.value++
    }

    if (activeCharId.value !== charId || !data.msg_id) return
    if (activeStream?.charId === charId) {
      // 紧急奇遇也可以主动联络。当前回复结束后从同一份历史按真实轮次恢复。
      restoreAfterStream = true
      return
    }
    const rawId = data.raw_id
    const previousRawId = lastDialogue()?.raw_id
    const segments = data.segments?.length ? data.segments : [data.content]
    const msgIds = data.msg_ids?.length ? data.msg_ids : [data.msg_id]
    const anchorId = msgIds.at(-1)
    const sameTurn = rawId ? messages.value.filter(m => m.raw_id === rawId && m.type === 'text') : []
    let changed = false
    for (const [i, content] of segments.entries()) {
      const id = msgIds[i]
      if (id ? messages.value.some(m => m.id === id) : sameTurn[i]) continue
      const bubble = {
        id: id ?? uid(), role: 'assistant', type: 'text', content, speaker: data.speakers?.[i],
        raw_id: rawId, created_at: data.created_at, speech_message_id: id,
        speech_auto_token: chatSpeechAutoPlay.mark(`chat:${charId}`, id),
        sticker_images: (data.segment_images?.[i] || []).map(url => ({ url, base64: null })),
      }
      // 历史快照可能只带回了这轮的部分气泡。按服务器分句顺序补齐，
      // 同一轮里的图片和奇遇卡始终排在它们各自的正文之后。
      const before = messages.value.findIndex(m =>
        (rawId && m.raw_id > rawId) || msgIds.indexOf(m.id) > i ||
        (m.type === 'image_gen' && m.sourceMsgId === anchorId) || m.id === data.card_msg_id)
      messages.value.splice(before < 0 ? messages.value.length : before, 0, bubble)
      changed = true
    }

    if (data.images?.length && !findGenMsg(null, anchorId)) {
      insertImageMessage({
        id: uid(), role: 'assistant', type: 'image_gen', raw_id: rawId, sourceMsgId: anchorId,
        genId: `proactive_${rawId || data.msg_id}`, genStatus: 'done',
        images: data.images.map(url => ({ url, base64: null })), created_at: data.created_at,
      })
      changed = true
    }
    if (data.image_task_id && !findGenMsg(data.image_task_id, anchorId)) {
      applyImageEvent({ event: 'generate_start', characterId: charId, taskId: data.image_task_id,
        messageId: anchorId, userRawId: null, created_at: data.created_at })
    }
    if (data.card_msg_id && !messages.value.some(m => m.id === data.card_msg_id)) {
      const after = messages.value.findIndex(m => m.id === anchorId)
      messages.value.splice(after < 0 ? messages.value.length : after + 1, 0, {
        id: data.card_msg_id, role: 'assistant', type: 'event_card', raw_id: rawId, eventId: data.event_id,
        eventData: {
          title: data.event_title, description: data.event_description, image: data.event_image,
          expires_at: data.event_expires_at, character_id: charId, display_name: data.display_name,
          avatar_path: data.avatar_path,
        },
        content: '', created_at: data.created_at,
      })
      changed = true
    }
    if (changed) {
      historyRevision++
      dialogueRevision.value++
      if ((!previousRawId || !rawId || rawId >= previousRawId) && (!rawId || guessSourceRawId.value !== rawId)) {
        setGuesses(null)
      }
    }
    acknowledgeVisibleReply()
  }

  function handleDelayedReply(data) {
    const charId = data.character_id
    delete queuedReplies.value[charId]
    if (data.raw_id) receiveSavedReply(charId, data.raw_id)
    else if (!isViewingChat(charId)) useProactiveStore().addProactive(data)

    // 更新角色列表中的预览 + 排序
    const char = characters.value.find(c => c.id === charId)
    if (char) {
      const firstMsg = data.messages?.[0]
      char.last_message = firstMsg?.content || '(延迟回复)'
      char.last_dialogue = data.messages?.find(m => m.speaker !== 'narrator')?.content || ''
      char.last_message_at = data.created_at
      sortCharactersByPin()
      sidebarScrollSignal.value++
    }

    // 如果是当前活跃角色，直接追加到消息列表
    if (activeCharId.value === charId && data.messages?.length) {
      for (const msg of data.messages) {
        messages.value.push({
          id: msg.id || uid(),
          role: 'assistant',
          type: 'text',
          content: msg.content,
          speaker: msg.speaker,
          raw_id: data.raw_id,
          created_at: data.created_at,
          is_delayed_reply: true,
          speech_message_id: msg.id,
          speech_auto_token: chatSpeechAutoPlay.mark(`chat:${charId}`, msg.id),
        })
      }
    }
  }

  async function retryImage(gm) {
    const charId = activeCharId.value
    if (!charId || gm.genStatus !== 'error') return
    const previousError = gm.genError
    gm.genStatus = 'pending'; gm.genError = ''; gm.genProgress = 0
    try {
      await api.retryChatImage(charId, gm.genId)
    } catch (err) {
      if (gm.genStatus === 'pending') { gm.genStatus = 'error'; gm.genError = err.message || previousError }
    }
  }

  return { characters, activeCharId, messages, queuedReplies, visibleMessages, streaming, streamingContent, showTypingDots, memoryRecalling, hasMoreOlder, guesses, guessSourceRawId, dialogueRevision, responseComplete, lastSendError, failedTurn, retryFailedMessage, replyVersions, regenerateReply, restoreReplyVersion, realtimeAffinity, affinityKey, activeChar, sidebarScrollSignal,
    loadCharacters, togglePin, setCharacterFlag, setScheduleEnabled, loadMessages, reconcileGiftMessages, expandWindow, selectChar, setViewedChat, updateActiveCharacter, clearActiveMessages, undoLastRound, cutFrom, generateCharacter, uploadAvatar, getRecentChatImages, deleteActiveCharacter, sendMessage, handleProactiveMessage, handleDelayedReply, bumpImageUrls, retryImage }
})
