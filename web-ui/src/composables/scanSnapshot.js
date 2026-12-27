import '../styles/scanSnapshot.css'

// 一个文档只能持有一次视图过渡。同屏的进度、文案和扫光各自实时渲染，
// 其余内容由浏览器合成一次，避免每个气泡分别截取整页。
const layers = new Set()
let session

// 视图过渡会脱离原来的裁切祖先。只提升实际可见、未被其他窗口挡住的部分。
function visibleClip(el) {
  const bounds = el.getBoundingClientRect()
  let left = Math.max(0, bounds.left)
  let top = Math.max(0, bounds.top)
  let right = Math.min(innerWidth, bounds.right)
  let bottom = Math.min(innerHeight, bounds.bottom)
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const style = getComputedStyle(p)
    if (style.overflowX === 'visible' && style.overflowY === 'visible') continue
    const rect = p.getBoundingClientRect()
    if (style.overflowX !== 'visible') {
      left = Math.max(left, rect.left)
      right = Math.min(right, rect.right)
    }
    if (style.overflowY !== 'visible') {
      top = Math.max(top, rect.top)
      bottom = Math.min(bottom, rect.bottom)
    }
  }
  if (left >= right || top >= bottom) return null
  const hit = document.elementFromPoint((left + right) / 2, (top + bottom) / 2)
  if (!el.parentElement.contains(hit)) return null
  const edges = [top - bounds.top, bounds.right - right, bounds.bottom - bottom, left - bounds.left]
  return edges.some(v => v > 0) ? `inset(${edges.join('px ')}px)` : 'none'
}

function startSession() {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const listeners = new AbortController()
  let current
  let timer

  function release() {
    clearTimeout(timer)
    if (!current) return
    current.finish()
    current.transition.skipTransition()
    current = null
  }

  function isForeground(target) {
    for (const el of layers) if (el.contains(target)) return true
    return false
  }

  function capture() {
    if (document.hidden || motion.matches || document.activeViewTransition || !layers.size) return
    if (!document.getSelection()?.isCollapsed || document.querySelector(':active')) return
    const visible = []
    for (const el of layers) {
      const clip = visibleClip(el)
      if (clip) visible.push([el, clip])
    }
    if (!visible.length) return
    const editor = document.activeElement
    const chatInput = editor?.matches('textarea.chat-input:focus')
    if (chatInput && visibleClip(editor) !== 'none') return
    if (!chatInput && editor?.matches('input:read-write, textarea:read-write, [contenteditable=true]')) return

    // 等窗口开合与悬停效果结束。不能监听所有 transitionend，浏览器切换
    // 快照时的 scrollbar-color 过渡也会触发该事件，造成反复取景。
    const settling = document.getAnimations().some(({ effect, playState }) =>
      playState === 'running' && effect?.target && !isForeground(effect.target)
      && effect.getComputedTiming().endTime <= 1000)
    if (settling) {
      timer = setTimeout(capture, 100)
      return
    }

    // 私聊和群聊会自动聚焦。被提升的元素无法命中鼠标，所以从背景中
    // 挖掉输入框的实色内区，让原输入框直接显示光标、接收点击和选词。
    if (chatInput) {
      const rect = editor.getBoundingClientRect()
      // 两种聊天输入框的圆角均为 14px，内缩半个半径以避开圆角与描边。
      const inset = parseFloat(getComputedStyle(editor).borderTopLeftRadius) / 2
      const left = rect.left + inset, top = rect.top + inset
      const right = rect.right - inset, bottom = rect.bottom - inset
      document.documentElement.style.setProperty('--scan-editor-clip',
        `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 ${top}px,
         ${left}px ${top}px, ${left}px ${bottom}px, ${right}px ${bottom}px,
         ${right}px ${top}px, 0 ${top}px)`)
      changes.takeRecords() // 忽略刚写入的根节点样式
    }
    for (const [el, clip] of visible) {
      el.toggleAttribute('data-scan-live', true)
      if (clip !== 'none') el.style.setProperty('--scan-clip', clip)
    }
    const transition = document.startViewTransition({
      types: ['scan-capture'],
      update() {
        if (current?.transition === transition) transition.types.add('scan-frozen')
      },
    })
    const { promise, resolve } = Promise.withResolvers()
    function finish() {
      resolve()
      if (chatInput) document.documentElement.style.removeProperty('--scan-editor-clip')
      for (const [el, clip] of visible) {
        el.removeAttribute('data-scan-live')
        if (clip !== 'none') el.style.removeProperty('--scan-clip')
      }
    }
    current = { transition, finish }
    transition.waitUntil(promise)
    function cleanup() {
      if (current?.transition === transition) {
        finish()
        current = null
      }
    }
    transition.ready.catch(cleanup)
    transition.finished.then(cleanup, cleanup)
  }

  function refresh(event) {
    if (event?.target instanceof Node && isForeground(event.target)) return
    release()
    timer = setTimeout(capture, 150)
  }
  const changes = new MutationObserver(records => {
    // 忽略进度和轮播文案，包括 Vue 退场后移除的节点。
    if (records.some(({ target }) => target.isConnected && !isForeground(target))) refresh()
  })
  changes.observe(document.documentElement, { attributeFilter: ['data-theme', 'class', 'style'] })
  changes.observe(document.body, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['class', 'style', 'src', 'hidden', 'data-theme'],
  })
  const sizes = new ResizeObserver(() => refresh())
  const options = { capture: true, passive: true, signal: listeners.signal }
  for (const name of ['scroll', 'resize', 'load', 'focusin', 'focusout', 'input', 'keydown', 'keyup',
    'pointerdown', 'pointerup', 'pointercancel', 'visibilitychange', 'selectionchange']) {
    window.addEventListener(name, refresh, options)
  }
  // 提升前景会改变指针命中的节点，即使鼠标静止也会产生 pointerover。
  // 只在实际移动到另一处时更新悬停画面，避免快照自行失效。
  let hoverTarget
  window.addEventListener('pointermove', event => {
    if (event.target === hoverTarget || (!event.movementX && !event.movementY)) return
    hoverTarget = event.target
    refresh(event)
  }, options)
  motion.addEventListener('change', refresh, options)
  document.fonts.addEventListener('loadingdone', refresh, options)
  return {
    sizes,
    refresh,
    dispose() {
      listeners.abort()
      changes.disconnect()
      sizes.disconnect()
      release()
    },
  }
}

function register(el) {
  if (!document.startViewTransition || !window.ViewTransition?.prototype.waitUntil
    || !CSS.supports('view-transition-name: match-element')
    || !CSS.supports('view-transition-class: scan-foreground')
    || !CSS.supports('selector(:active-view-transition-type(scan-frozen))')) return
  layers.add(el)
  session ??= startSession()
  session.sizes.observe(el)
  session.refresh()
}

function unregister(el) {
  if (!layers.delete(el)) return
  session.sizes.unobserve(el)
  if (layers.size) session.refresh()
  else {
    session.dispose()
    session = null
  }
}

// 仅用于没有交互控件的前景。按钮、输入框等留在原 DOM 中命中。
export const vScanForeground = {
  mounted(el, { value }) { if (value !== false) register(el) },
  updated(el, { value, oldValue }) {
    if (value === oldValue) return
    if (value === false) unregister(el)
    else register(el)
  },
  beforeUnmount: unregister,
}
