import { computed, shallowRef } from 'vue'
import { codePages } from './modCode.js'
import { arrangeNav, isPageKey, nativeNavigation, rememberOrder, reorderKnown } from '../utils/modNavigation.js'

const storageKey = 'linshe.navbar.v1'
const format = 'linshe-navbar/1'
const isNative = key => nativeNavigation.some(item => item.key === key)
export const layoutLimit = 256 * 1024

// Only IDs and relative ordering travel in a layout. Never import HTML,
// routes, icon data, enabled flags, program hashes or local permissions.
export function parseLayout(text) {
  if (text.length > layoutLimit) throw Error('布局文件过大')
  const data = JSON.parse(text)
  if (data?.format !== format || !data.groups || typeof data.groups !== 'object' || Array.isArray(data.groups)) {
    throw Error('请选择导航排序导出的 JSON')
  }
  for (const [group, keys] of Object.entries(data.groups)) {
    if ((group !== 'main' && !isPageKey(group)) || !Array.isArray(keys)
        || keys.length !== new Set(keys).size || keys.some(key => !isPageKey(key) && (group !== 'main' || !isNative(key)))) {
      throw Error('布局中有无效或重复的入口')
    }
  }
  return data.groups
}
function readLayout() {
  try {
    const text = localStorage.getItem(storageKey)
    if (text) return parseLayout(text)
  } catch { /* The normal application also works with storage disabled. */ }
  return {}
}
export const navPreference = shallowRef(readLayout())
if (typeof window !== 'undefined') {
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) navPreference.value = readLayout()
  })
}

export function saveLayout(groups) {
  const text = JSON.stringify({ format, groups })
  parseLayout(text)
  try {
    if (Object.keys(groups).length) localStorage.setItem(storageKey, text)
    else localStorage.removeItem(storageKey)
  } catch { throw Error('浏览器没有保存布局，请检查本地存储权限和可用空间') }
  navPreference.value = groups
}

export const navRoots = computed(() => codePages.value.filter(page => page.nav && !page.nav.parent))
export function navigationGroups(preference) {
  const sections = new Map()
  for (const page of codePages.value) {
    const parent = page.nav?.parent
    if (!parent) continue
    if (!sections.has(parent)) sections.set(parent, [])
    sections.get(parent).push(page)
  }
  const groups = { main: arrangeNav(navRoots.value, preference.main) }
  for (const [key, children] of sections) groups[key] = arrangeNav(children, preference[key], false)
  return groups
}
export const navGroups = computed(() => navigationGroups(navPreference.value))
export const navbarItems = computed(() => navGroups.value.main)
export const mobileItems = computed(() => {
  const items = navbarItems.value.filter(item => !['chat', 'media', 'moments'].includes(item.key))
  // Preserve the original phone grid until there is a module or custom order.
  if (!navRoots.value.length && !navPreference.value.main) {
    const order = ['events', 'games', 'tavern', 'town', 'schedule', 'gallery', 'settings']
    items.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key))
  }
  const names = { town: '世界（内测）', games: '游戏中心', settings: '系统设置' }
  const result = items.map(item => item.builtin ? { ...item, title: names[item.key] || item.title } : item)
  result.splice(result.findIndex(item => item.key === 'settings'), 0,
    { key: 'backpack', title: '背包', path: '/backpack', builtin: true },
    { key: 'mailbox', title: '信箱', path: '/mailbox', builtin: true })
  return result
})

export const keysOf = items => items.map(item => item.key)
export function withOrder(preference, group, order) {
  return { ...preference, [group]: rememberOrder(preference[group] ?? [], order) }
}
export function layoutFile(groups) {
  return { format, groups: Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, keysOf(v)])) }
}
export function importLayout(current, source) {
  let next = current, matches = 0
  for (const [group, items] of Object.entries(navigationGroups(current))) {
    if (!source[group]) continue
    const keys = keysOf(items), matched = source[group].filter(key => keys.includes(key))
    if (matched.length < 2) continue
    next = withOrder(next, group, reorderKnown(keys, matched))
    matches += matched.length
  }
  if (!matches) throw Error('没有足够的同名入口可供排列，请先启用对应的扩展')
  return { next, matches }
}

// Both the live rail and its accessible editor use insertion, not a swap.
export function moved(items, from, to) {
  const keys = keysOf(items)
  if (from < 0 || to < 0 || from >= keys.length || to >= keys.length || from === to) return null
  keys.splice(to, 0, ...keys.splice(from, 1))
  return keys
}
