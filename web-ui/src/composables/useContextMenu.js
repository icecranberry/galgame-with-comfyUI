import { shallowRef } from 'vue'

/**
 * 右键 / 长按菜单。菜单是纯数据，由 LinsheContextMenu 统一渲染与执行。
 *
 * 条目字段（除 run 外，都可以写成值或 `ctx => 值`，在菜单打开那一刻求值）：
 *   label     文字
 *   when      条件，false 时不出现
 *   enabled   默认 true，false 时置灰
 *   checked   写了这个字段就是勾选项
 *   danger    危险操作配色
 *   children  子菜单条目
 *   confirm   { title, message, okText, danger }，执行前先弹确认框
 *   toast     执行成功后的提示文字
 *   run       (ctx, env) => void | Promise，env 提供 { router, toast, confirm }
 * 分隔线写 `{ divider: true }`，同样可以带 when。首尾和连续的分隔线会被收掉。
 *
 * 绑定：`v-context-menu="{ menu, context }"`，或直接给条目数组（此时 ctx 为 undefined）。
 * 绑定值为空时不拦截，保留浏览器原生菜单。菜单开着时再右键一次，也交给浏览器原生菜单。
 */
export const contextMenu = shallowRef(null)

export function defineMenu(items) {
  return items
}

const resolve = (value, ctx) => (typeof value === 'function' ? value(ctx) : value)

export function resolveMenu(items, ctx) {
  const out = []
  for (const item of resolve(items, ctx) || []) {
    if (!item || ('when' in item && !resolve(item.when, ctx))) continue
    if (item.divider) {
      if (out.length && !out[out.length - 1].divider) out.push({ divider: true })
      continue
    }
    const entry = {
      label: resolve(item.label, ctx),
      enabled: item.enabled === undefined ? true : !!resolve(item.enabled, ctx),
      danger: !!resolve(item.danger, ctx),
      source: item,
    }
    if ('checked' in item) entry.checked = !!resolve(item.checked, ctx)
    if (item.children) {
      entry.children = resolveMenu(item.children, ctx)
      if (!entry.children.length) continue
    }
    out.push(entry)
  }
  while (out.length && out[out.length - 1].divider) out.pop()
  return out
}

export async function runMenuItem(entry, ctx, env) {
  const { source } = entry
  const confirmOptions = resolve(source.confirm, ctx)
  if (confirmOptions && !(await env.confirm?.(confirmOptions))) return
  await source.run?.(ctx, env)
  const message = resolve(source.toast, ctx)
  if (message) env.toast?.(message, 'success')
}

function parseBinding(value) {
  if (!value) return null
  if (Array.isArray(value) || typeof value === 'function') return { menu: value, context: undefined }
  return value.menu ? value : null
}

export function openContextMenu({ x, y, menu, context, trigger = null }) {
  const items = resolveMenu(menu, context)
  if (!items.length) return false
  contextMenu.value = { x, y, items, context, trigger }
  return true
}

export function closeContextMenu() {
  contextMenu.value = null
}

const LONG_PRESS_MS = 500
const MOVE_TOLERANCE = 10
const claimedTouches = new WeakSet()
const yieldedEvents = new WeakSet()
let nativeMenuUntil = 0

export function yieldNextContextMenu() {
  nativeMenuUntil = Date.now() + 1000
}

function openFrom(el, x, y) {
  const state = el._contextMenu
  // Android 长按时 touch 计时器和原生 contextmenu 事件都会触发，只认先到的那次
  if (Date.now() - state.openedAt < 800) return true
  if (!openContextMenu({ x, y, ...state.binding, trigger: el })) return false
  state.openedAt = Date.now()
  return true
}

function hasTextSelectionIn(el) {
  const selection = window.getSelection?.()
  return !!selection && !selection.isCollapsed && el.contains(selection.anchorNode)
}

function onContextMenu(event) {
  if (yieldedEvents.has(event)) return
  if (Date.now() < nativeMenuUntil) {
    // 外层绑定会收到同一个冒泡事件，记下它，免得外层又把菜单打开
    nativeMenuUntil = 0
    yieldedEvents.add(event)
    return
  }
  const el = event.currentTarget
  // 选中文字时让出给浏览器菜单，复制等原生操作照常可用
  if (!el._contextMenu.binding || hasTextSelectionIn(el)) return
  let { clientX: x, clientY: y } = event
  if (!x && !y) {
    const rect = el.getBoundingClientRect()
    x = rect.left + Math.min(24, rect.width / 2)
    y = rect.bottom
  }
  // 没有可用条目时同样保留原生菜单，外层绑定也还能接手
  if (!openFrom(el, x, y)) return
  event.preventDefault()
  event.stopPropagation()
}

function onTouchStart(event) {
  const el = event.currentTarget
  const state = el._contextMenu
  clearTimeout(state.timer)
  state.fired = false
  if (!state.binding || event.touches.length !== 1 || claimedTouches.has(event)) return
  // 嵌套绑定时由最内层元素负责长按，外层不再另起计时器
  claimedTouches.add(event)
  const touch = event.touches[0]
  state.startX = touch.clientX
  state.startY = touch.clientY
  state.timer = setTimeout(() => {
    state.fired = openFrom(el, state.startX, state.startY)
  }, LONG_PRESS_MS)
}

function onTouchMove(event) {
  const state = event.currentTarget._contextMenu
  const touch = event.touches[0]
  if (!touch) return
  if (Math.hypot(touch.clientX - state.startX, touch.clientY - state.startY) > MOVE_TOLERANCE) {
    clearTimeout(state.timer)
  }
}

function onTouchEnd(event) {
  const state = event.currentTarget._contextMenu
  clearTimeout(state.timer)
  // 长按已经弹出菜单时，吞掉随后合成的 click，免得顺手打开了条目本身
  if (state.fired && event.cancelable) event.preventDefault()
  state.fired = false
}

export const vContextMenu = {
  mounted(el, binding) {
    el._contextMenu = { binding: parseBinding(binding.value), timer: 0, fired: false, openedAt: 0, startX: 0, startY: 0 }
    el.style.webkitTouchCallout = 'none'
    el.addEventListener('contextmenu', onContextMenu)
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: true })
    el.addEventListener('touchend', onTouchEnd)
    el.addEventListener('touchcancel', onTouchEnd)
  },
  updated(el, binding) {
    el._contextMenu.binding = parseBinding(binding.value)
  },
  beforeUnmount(el) {
    clearTimeout(el._contextMenu.timer)
    el.removeEventListener('contextmenu', onContextMenu)
    el.removeEventListener('touchstart', onTouchStart)
    el.removeEventListener('touchmove', onTouchMove)
    el.removeEventListener('touchend', onTouchEnd)
    el.removeEventListener('touchcancel', onTouchEnd)
    if (contextMenu.value?.trigger === el) closeContextMenu()
  },
}
