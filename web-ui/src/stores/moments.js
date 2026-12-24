import { defineStore } from 'pinia'
import { ref, shallowRef, reactive, computed } from 'vue'
import * as api from '../api/index.js'
import { onEvent as onStreamEvent } from './unifiedStream.js'
import { emitMomentComment } from '../utils/characterReactionProducers.js'

const CACHE_LIMIT = 1000
const BATCH_SIZE = 192

// 与卡片时间使用同一套浏览器本地日期，不能对 UTC 时间字符串直接截取日期。
export function momentDay(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-')
}

function indexEntries(rows) {
  let start = Infinity, day
  return rows.map(([id, seconds, author, liked, imageCount]) => {
    // 目录已按时间倒排，只有跨过本地零点才需要构造 Date。
    if (seconds < start) {
      const date = new Date(seconds * 1000)
      day = momentDay(date)
      start = date.setHours(0, 0, 0, 0) / 1000
    }
    return { id, day, author, liked: !!liked, imageCount }
  })
}

export const useMomentsStore = defineStore('moments', () => {
  const directory = shallowRef([])
  const charactersWithPosts = shallowRef([])
  const loading = ref(false)
  const loadError = ref(false)
  const filterCharacterId = ref(null)
  const filterLiked = ref(false)
  const filterUser = ref(false)
  const newPostCount = ref(0)
  const isViewingMoments = ref(false)
  const scrollToTopSignal = ref(0)
  function requestScrollToTop() {
    scrollToTopSignal.value++
  }

  const filteredPosts = computed(() => {
    const author = filterCharacterId.value, mine = filterUser.value, liked = filterLiked.value
    if (author === null && !mine && !liked) return directory.value
    return directory.value.filter(row =>
      (author === null || row.author === author) && (!mine || row.author === null) && (!liked || row.liked))
  })

  // 缓存与 DOM 分离。离开窗口只卸载卡片，保留交互状态；读取时将命中的帖子移到队尾。
  const cache = new Map()
  const pending = new Map()
  const cardStates = new Map()
  let controller = new AbortController()
  let refresh = null

  function cardState(id) {
    if (!cardStates.has(id)) cardStates.set(id, reactive({}))
    return cardStates.get(id)
  }

  function remember(post) {
    const { comments, ...fields } = post
    cache.delete(post.id)
    cache.set(post.id, reactive({ ...fields, _comments: comments || [] }))
    if (cache.size > CACHE_LIMIT) cache.delete(cache.keys().next().value)
  }

  function cachedPosts(rows) {
    const posts = []
    for (const { id } of rows) {
      const post = cache.get(id)
      if (!post) return null
      cache.delete(id)
      cache.set(id, post)
      posts.push(post)
    }
    return posts
  }

  function fetchBatch(ids) {
    const { signal } = controller
    const task = api.getMomentBatch(ids, signal).then(({ posts }) => {
      if (signal.aborted) return
      for (const post of posts) remember(post)
      // 目录生成后动态可能已被删除，移除失效项，避免滚到此处反复请求。
      if (posts.length !== ids.length) {
        const missing = new Set(ids.filter(id => !cache.has(id)))
        directory.value = directory.value.filter(row => !missing.has(row.id))
      }
    }).finally(() => {
      for (const id of ids) if (pending.get(id) === task) pending.delete(id)
    })
    for (const id of ids) pending.set(id, task)
    return task
  }

  // 跳转、预读和正常滚动共用同一份在途请求。
  function ensurePosts(rows) {
    const tasks = new Set(), ids = []
    for (const { id } of rows) {
      if (cache.has(id)) continue
      if (pending.has(id)) tasks.add(pending.get(id))
      else ids.push(id)
    }
    for (let i = 0; i < ids.length; i += BATCH_SIZE) tasks.add(fetchBatch(ids.slice(i, i + BATCH_SIZE)))
    return Promise.all(tasks)
  }

  function cancelRequests() {
    controller.abort()
    controller = new AbortController()
    pending.clear()
    refresh?.abort()
    refresh = null
    loading.value = false
  }

  function leaveFeed() {
    cancelRequests()
    cardStates.clear()
    cache.clear()
    directory.value = []
    charactersWithPosts.value = []
  }

  async function loadPosts() {
    refresh?.abort()
    const request = refresh = new AbortController()
    loading.value = true
    loadError.value = false
    try {
      const data = await api.getMomentTimeline(request.signal)
      if (request.signal.aborted) return
      controller.abort()
      controller = new AbortController()
      pending.clear()
      cache.clear()
      for (const post of data.posts) remember(post)
      charactersWithPosts.value = data.authors.map(a => ({
        ...a, author_type: typeof a.author === 'string' ? 'npc' : 'character',
      }))
      directory.value = indexEntries(data.entries)
      if (isViewingMoments.value) void markSeen()
    } catch (err) {
      if (request.signal.aborted) return
      loadError.value = true
      console.error('[moments] loadPosts error:', err)
    } finally {
      if (refresh === request) {
        refresh = null
        loading.value = false
      }
    }
  }

  function setFilter(id) {
    filterCharacterId.value = id
    filterUser.value = false
  }

  function toggleFilterLiked() {
    filterLiked.value = !filterLiked.value
  }

  function toggleFilterUser() {
    filterUser.value = !filterUser.value
    filterCharacterId.value = null
  }

  function resetFilters() {
    setFilter(null)
    filterLiked.value = false
  }

  function insertPost(post) {
    const author = post.npc_id != null ? 'npc:' + post.npc_id : post.character_id ?? null
    remember({ comment_count: 0, like_count: 0, liked: false, ...post })
    directory.value = [
      { id: post.id, day: momentDay(new Date(post.created_at)), author, liked: false, imageCount: post.images?.length || 0 },
      ...directory.value.filter(row => row.id !== post.id),
    ]
    if (author !== null) {
      charactersWithPosts.value = [
        { author, display_name: post.display_name, avatar_path: post.avatar_path, author_type: post.author_type || 'character' },
        ...charactersWithPosts.value.filter(c => c.author !== author),
      ]
    }
    if (isViewingMoments.value) void markSeen()
  }

  // 发评论 → 返回 { comment, replies }
  // 注意：组件侧（MomentCard）已做乐观更新 + 数组操作，store 只负责 comment_count 统计
  async function addComment(postId, content, replyToCommentId = null) {
    const result = await api.commentMoment(postId, content, replyToCommentId)
    const post = cache.get(postId)
    if (post) {
      const added = (result.comment ? 1 : 0) + (result.replies?.length || (result.reply ? 1 : 0))
      post.comment_count = (post.comment_count || 0) + added
    }
    // §2.3：只记录评论事实，原评论回复优先，不做右下角复述
    emitMomentComment({ post, commentId: result?.comment?.id })
    return result
  }

  // 用户自己发朋友圈（文字 + 可选 base64 图片），角色随后通过 SSE 陆续来评论
  async function createUserPost(payload) {
    const post = await api.createUserMoment(payload)
    if (post?.id) insertPost(post)
    return post
  }

  // 切换点赞
  async function toggleLike(postId) {
    const { liked } = await api.likeMoment(postId)
    const post = cache.get(postId)
    if (post) {
      post.liked = liked
      post.like_count = Math.max(0, (post.like_count || 0) + (liked ? 1 : -1))
    }
    const row = directory.value.find(r => r.id === postId)
    if (row) {
      row.liked = liked
      if (filterLiked.value) directory.value = directory.value.slice()
    }
    return liked
  }

  // 按原本的提示词补生成配图（生图失败导致无图的帖子）
  async function regeneratePostImage(postId) {
    const { images } = await api.regenerateMomentImage(postId)
    const post = cache.get(postId)
    if (post) post.images = images || []
    const row = directory.value.find(r => r.id === postId)
    if (row) row.imageCount = images?.length || 0
    return images || []
  }

  // 手动触发某角色发帖
  async function generatePost(characterId, withUser = false) {
    const result = await api.generateMoment(characterId, null, withUser)
    if (result.id) insertPost(result)
    return result
  }

  // 编辑帖子文字
  async function updatePost(postId, content) {
    const { content: saved } = await api.updateMoment(postId, content)
    const post = cache.get(postId)
    if (post && saved) post.content = saved
  }

  // 删除帖子
  async function deletePost(postId) {
    await api.deleteMoment(postId)
    cache.delete(postId)
    cardStates.delete(postId)
    directory.value = directory.value.filter(row => row.id !== postId)
    const authors = new Set(directory.value.map(row => row.author))
    charactersWithPosts.value = charactersWithPosts.value.filter(c => authors.has(c.author))
  }

  // ── 未读计数：统一 SSE 订阅 + poll timer 兜底 ──
  let _sseStarted = false
  let _unsubNewPost = null
  let _unsubNewComment = null

  /** 从 DB 拉取最新未读计数（唯一数据源） */
  async function refreshUnreadCount() {
    try {
      const { count } = await api.getMomentsUnread()
      newPostCount.value = count || 0
    } catch { /* 非关键 */ }
  }

  /** 连接统一 SSE 推送流 + 启动 polling */
  async function connectSSE() {
    if (_sseStarted) return
    _sseStarted = true

    // 从 DB 加载初始未读计数
    await refreshUnreadCount()

    _unsubNewPost = onStreamEvent('new_post', (_post) => {
      newPostCount.value++
    })

    // 监听关系网互动产生的新评论，实时追加到帖子评论区
    _unsubNewComment = onStreamEvent('new_comment', (data) => {
      if (!data?.post_id || !data?.comment) return
      const post = cache.get(data.post_id)
      if (post) {
        if (!post._comments) post._comments = []
        // 防重复（按 id 去重）
        if (!post._comments.some(c => c.id === data.comment.id)) {
          post._comments.push(data.comment)
          post.comment_count = (post.comment_count || 0) + 1
        }
      }
    })

  }

  /** 断开 SSE 订阅 */
  function disconnectSSE() {
    _sseStarted = false
    if (_unsubNewPost) { _unsubNewPost(); _unsubNewPost = null }
    if (_unsubNewComment) { _unsubNewComment(); _unsubNewComment = null }

  }

  /** 标记已读：更新 last_moments_seen_at 为当前时间 */
  async function markSeen() {
    try { await api.markMomentsRead() } catch { /* 非关键 */ }
    newPostCount.value = 0
  }

  return { directory, filteredPosts, loading, loadError, filterCharacterId, filterLiked, filterUser, charactersWithPosts,
    newPostCount, isViewingMoments, scrollToTopSignal, requestScrollToTop,
    loadPosts, leaveFeed, cachedPosts, ensurePosts, cardState, setFilter, toggleFilterLiked, toggleFilterUser, resetFilters,
    addComment, toggleLike, regeneratePostImage, generatePost, createUserPost, updatePost, deletePost,
    connectSSE, disconnectSSE, markSeen, refreshUnreadCount }
})
