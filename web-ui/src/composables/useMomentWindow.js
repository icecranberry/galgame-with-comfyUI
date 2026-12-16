import { ref, shallowRef, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'

// 只给尚未见过的卡片估高；测量后按 id 复用。间距与 .moments-list 一致。
const GAP = 16
const ESTIMATE = 540
const BUFFER = 8
const TRAIL = 64
const AHEAD = 144
const BEHIND = 48

// offsets[i] 是第 i 张卡片相对列表起点的偏移。滚动过程中只需二分，不遍历目录。
function atOffset(offsets, y) {
  let lo = 0, hi = offsets.length - 1
  while (lo + 1 < hi) {
    const mid = (lo + hi) >>> 1
    if (offsets[mid] <= y) lo = mid
    else hi = mid
  }
  return lo
}

export function useMomentWindow(store, feed, list) {
  const visible = shallowRef([])
  const padding = shallowRef({})
  const activeDay = ref('')
  const pendingDay = ref('')
  const failed = ref(false)
  const heights = new Map()
  const observed = new Set()
  let rows = [], offsets = new Float64Array(1)
  let start = 0, end = 0, width = 0, lastWarm = -1
  let frame = 0, sequence = 0, moving = false, disposed = false
  let observer, retry, transition
  let trimTimer

  function rebuild(reset = true) {
    // 常规测高只读当前窗口的卡片；窗口以后的偏移统一平移，无需重建整个高度表。
    if (reset) offsets = new Float64Array(rows.length + 1)
    const limit = reset ? rows.length : end
    const oldEnd = offsets[limit]
    for (let i = reset ? 0 : start; i < limit; i++) {
      offsets[i + 1] = offsets[i] + (heights.get(rows[i].id) ?? ESTIMATE) + GAP
    }
    const shift = offsets[limit] - oldEnd
    if (shift) {
      for (let i = limit + 1; i < offsets.length; i++) offsets[i] += shift
    }
  }

  function updatePadding() {
    padding.value = {
      paddingTop: offsets[start] + 'px',
      paddingBottom: offsets[rows.length] - offsets[end] + 'px',
    }
  }

  function origin() {
    return list.value.getBoundingClientRect().top - feed.value.getBoundingClientRect().top + feed.value.scrollTop
  }

  // 浏览器原生滚动锚定在窗口替换时可能选择即将移除的元素，改为固定首张在读卡的屏内位置。
  function measure(records) {
    const el = feed.value
    if (!el || !rows.length) return
    const top = origin()
    const anchor = atOffset(offsets, el.scrollTop - top + 1)
    const oldY = offsets[anchor]
    const nextWidth = list.value.clientWidth
    const resized = nextWidth !== width
    let changed = resized
    if (resized) {
      width = nextWidth
      heights.clear()
    }
    for (const { target, borderBoxSize } of records) {
      if (!target.dataset.postId) continue
      const id = Number(target.dataset.postId)
      const height = borderBoxSize?.[0]?.blockSize ?? target.offsetHeight
      if (height > 0 && heights.get(id) !== height) {
        heights.set(id, height)
        changed = true
      }
    }
    if (changed) {
      rebuild(resized)
      // 窗口内卡片已由浏览器按实高排版，只有跨宽度时窗口外的留白才会改变。
      if (resized) updatePadding()
      const delta = offsets[anchor] - oldY
      if (delta) nextTick(() => { if (el === feed.value) el.scrollTop += delta })
    }
    if (changed) schedule()
  }

  function observe() {
    for (const card of observed) {
      if (card.parentNode === list.value) continue
      observer.unobserve(card)
      // 仅处理已卸载的节点，及时解除大图引用，避免长距离滚动后浏览器集中回收。
      for (const img of card.querySelectorAll('.moment-img, .deck-img')) img.removeAttribute('src')
      observed.delete(card)
    }
    for (const card of list.value.children) {
      if (observed.has(card)) continue
      observed.add(card)
      observer.observe(card, { box: 'border-box' })
    }
  }

  function warm(index) {
    // 两个方向均留余量，常规下滚在还有约百条完整动态时就开始下一批预读。
    if (lastWarm >= 0 && index > lastWarm - 24 && index < lastWarm + 64) return
    const previous = lastWarm
    lastWarm = index
    const reverse = previous >= 0 && index < previous
    const from = Math.max(0, index - (reverse ? AHEAD : BEHIND))
    const to = index + (reverse ? BEHIND : AHEAD)
    store.ensurePosts(rows.slice(from, to)).catch(() => {
      // 后台预读失败不打断已缓存的连续阅读；进入对应范围时会再按需读取。
      if (lastWarm === index) lastWarm = -1
    })
  }

  function render(from, to, posts) {
    start = from
    end = to
    visible.value = posts
    updatePadding()
    nextTick(() => { if (!disposed) observe() })
  }

  // 连续滚动期间保留一小段刚刚经过的卡片，折返不用重新加载原图。
  // 停下后分批缩回常规窗口，不在滚轮事件中集中销毁图片和组件。
  function trim() {
    if (disposed || moving || !rows.length) return
    const y = feed.value.scrollTop - origin()
    const from = Math.max(start, Math.min(start + 6, atOffset(offsets, y) - BUFFER))
    const to = Math.min(end, Math.max(end - 6, atOffset(offsets, y + feed.value.clientHeight) + BUFFER + 1))
    if (from >= to || (from === start && to === end)) return
    render(from, to, visible.value.slice(from - start, to - start))
    trimTimer = setTimeout(trim, 90)
  }

  function report(err, action) {
    if (err.name === 'AbortError') return
    console.error('[moments] feed window:', err)
    failed.value = true
    retry = action
  }

  function track() {
    frame = 0
    const el = feed.value
    if (!el || moving || !rows.length) return
    const y = el.scrollTop - origin()
    const first = atOffset(offsets, y)
    const last = atOffset(offsets, y + el.clientHeight)
    clearTimeout(trimTimer)
    trimTimer = setTimeout(trim, 450)
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2
    activeDay.value = rows[atBottom ? rows.length - 1 : atOffset(offsets, y + 24)].day
    if ((start === 0 || first - start >= 6) && (end === rows.length || end - last >= 6)) {
      warm(first)
      return
    }
    let from = Math.max(0, first - BUFFER)
    let to = Math.min(rows.length, last + BUFFER + 1)
    if (first >= start && last < end) {
      from = Math.max(Math.min(start, from), first - TRAIL)
      to = Math.min(Math.max(end, to), last + TRAIL + 1)
    }
    const wanted = rows.slice(from, to)
    const posts = store.cachedPosts(wanted)
    if (posts) {
      failed.value = false
      render(from, to, posts)
      warm(first)
      return
    }
    // 拖动滚动条可跨过整个预读区，按最新位置重新计算窗口，旧请求只填缓存。
    const ticket = ++sequence
    store.ensurePosts(wanted).then(() => {
      if (ticket === sequence) schedule()
    }).catch(err => {
      if (ticket === sequence) report(err, schedule)
    })
  }

  function schedule() {
    if (!frame && !disposed) frame = requestAnimationFrame(track)
  }

  // 先准备目标，再一起替换正文和上下留白；快速连点时只提交最后一次选择。
  async function locate(next, index, { top = false, animate = true, within = 0 } = {}) {
    clearTimeout(trimTimer)
    const ticket = ++sequence
    moving = true
    failed.value = false
    pendingDay.value = next[index]?.day || ''
    const from = Math.max(0, index - BUFFER)
    const to = Math.min(next.length, index + BUFFER + 5)
    const wanted = next.slice(from, to)
    try {
      let posts = store.cachedPosts(wanted)
      if (!posts) {
        await store.ensurePosts(wanted)
        if (ticket !== sequence || disposed) return
        posts = store.cachedPosts(wanted)
        if (!posts) return
      }
      if (rows !== next) {
        rows = next
        rebuild()
      }
      lastWarm = -1
      render(from, to, posts)
      activeDay.value = rows[index]?.day || ''
      await nextTick()
      if (ticket !== sequence || disposed) return
      const el = feed.value
      el.scrollTop = top || !rows.length ? 0 : origin() + offsets[index] + within
      if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        transition?.cancel()
        transition = list.value.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' })
      }
      if (rows.length) warm(index)
    } catch (err) {
      if (ticket === sequence) report(err, () => locate(next, index, { top, animate, within }))
    } finally {
      if (ticket === sequence) {
        moving = false
        pendingDay.value = ''
        schedule()
      }
    }
  }

  function jump(index, top = false) {
    const next = store.filteredPosts
    if (!next[index]) return
    const el = feed.value
    if (!moving && rows === next && index >= start && index < end) {
      const y = top ? 0 : origin() + offsets[index]
      if (Math.abs(el.scrollTop - y) < el.clientHeight * 2) {
        el.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
        return
      }
    }
    return locate(next, index, { top })
  }

  watch(() => store.filteredPosts, next => {
    if (!feed.value || disposed) return
    // 取消赞或删除后维持附近的阅读位置，切换筛选和重新进入则从顶部开始。
    if (next.length && next.length === rows.length - 1 && (next[0] === rows[0] || next[0] === rows[1])) {
      const y = feed.value.scrollTop - origin()
      const i = atOffset(offsets, y)
      const same = next.indexOf(rows[i])
      const target = same >= 0 ? same : Math.min(i, next.length - 1)
      locate(next, target, { within: same >= 0 ? y - offsets[i] : 0, top: y <= 0, animate: false })
      return
    }
    locate(next, 0, { top: true, animate: visible.value.length > 0 })
  }, { flush: 'post' })

  onMounted(() => {
    observer = new ResizeObserver(measure)
    observer.observe(feed.value)
    if (store.filteredPosts.length) locate(store.filteredPosts, 0, { top: true, animate: false })
  })
  onBeforeUnmount(() => {
    disposed = true
    sequence++
    observer?.disconnect()
    clearTimeout(trimTimer)
    cancelAnimationFrame(frame)
    transition?.cancel()
  })
  return { visible, activeDay, pendingDay, padding, failed, jump, schedule, retry: () => retry?.() }
}
