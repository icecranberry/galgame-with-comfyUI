import { validModId } from '../../../agent-core/src/shared/modHooks.js'

export const nativeNavigation = [
  ['chat', '聊天'], ['moments', '朋友圈'], ['events', '奇遇'], ['media', '媒体'],
  ['town', '世界(内测)', '世界'], ['schedule', '日程'], ['gallery', '相册'],
  ['tavern', '酒馆'], ['games', '游戏', '游戏中心'], ['settings', '设置'],
].map(([key, title, hint = title]) => ({ key, title, hint, path: '/' + key, builtin: true }))

export const navIcons = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16.5 7.5l-3 6-6 3 3-6z',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14M6 9l2 .5M6 13l2 .5',
  note: 'M5 3h14a2 2 0 0 1 2 2v10l-6 6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM15 21v-6h6M7 8h10M7 12h5',
  palette: 'M12 3a9 9 0 1 0 0 18c2 0 2.5-1.8 1.5-3.5C12 15 14 14 16 14h1c3 0 4-1.7 4-4 0-4-5-7-9-7ZM7 13h.2M9 9h.2M13 7h.2M17 10h.2',
  camera: 'M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11H2V8a1 1 0 0 1 1-1ZM16 13a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z',
  star: 'm12 2 3 6.5 7 .9-5.2 4.9 1.4 7L12 18l-6.2 3.3 1.4-7L2 9.4l7-.9Z',
  layers: 'm12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5',
  music: 'M9 18V5l12-2v13M9 8l12-2M9 18a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0ZM21 16a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Z',
  coffee: 'M3 9h14v4a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 10h2a3 3 0 0 1 0 6h-3M2 22h17M6 6c2-2-2-2 0-4M11 6c2-2-2-2 0-4',
  chart: 'M4 3v17h17M8 15v-4m5 4V6m5 9V9',
  box: 'm12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10M8 5l9 5',
}

const nativeKeys = new Set(nativeNavigation.map(item => item.key))
export const isPageSlug = slug => typeof slug === 'string' && /^[a-z][a-z0-9-]{0,39}$/.test(slug)
export function isPageKey(key) {
  if (typeof key !== 'string') return false
  const parts = key.split('/')
  return parts.length === 2 && validModId(parts[0]) && isPageSlug(parts[1])
}

export function navSpec(owner, options, parent = null) {
  const { id, title, icon = 'grid', before, after, allowSections = false, homeTitle = '概览' } = options
  const key = owner + '/' + id
  const label = s => typeof s === 'string' && s.trim() && s.length <= 40 && !/[\r\n\t]/.test(s)
  if (!isPageSlug(id) || !label(title) || !label(homeTitle) || typeof allowSections !== 'boolean') throw Error('请检查导航标识和标题')
  if (parent !== null && (!isPageKey(parent) || parent === key || allowSections)) throw Error('请指定有效的一级模块')
  if (before !== undefined && after !== undefined) throw Error('导航只能指定一个相对位置')
  const anchor = before !== undefined ? before : after
  if (anchor !== undefined && (anchor === key || (!isPageKey(anchor) && (parent || !nativeKeys.has(anchor))))) {
    throw Error('请检查导航定位目标')
  }
  // Accept path data, never inline markup, resource URLs or arbitrary SVG attributes.
  let glyph
  if (typeof icon === 'string' && Object.hasOwn(navIcons, icon)) glyph = navIcons[icon]
  else if (typeof icon?.path === 'string' && icon.path.length <= 2048 &&
    /^[Mm][MmLlHhVvCcSsQqTtAaZzEe0-9 .,+-]+$/.test(icon.path)) glyph = icon.path
  else throw Error('请使用内置图标名称或 24 × 24 图标路径')
  return { parent, allowSections, homeTitle: homeTitle.trim(), wide: options.wide === true, before, after, glyph }
}

export function visiblePages(pages) {
  const owners = new Map(pages.filter(p => p.nav && !p.nav.parent).map(p => [p.key, p]))
  return pages.filter(p => {
    if (!p.nav?.parent) return true
    const parent = owners.get(p.nav.parent)
    return parent && (parent.id === p.id || parent.nav.allowSections)
  })
}

// Only move matching positions. Inactive keys keep their places, so saving
// while a plugin is off won't silently reset its place when it comes back.
export function reorderKnown(original, order) {
  const present = new Set(original), next = order.filter(k => present.has(k))
  const moved = new Set(next)
  let i = 0
  return original.map(k => moved.has(k) ? next[i++] : k)
}

export function rememberOrder(prior, order) {
  const recorded = new Set(prior)
  return reorderKnown([...prior, ...order.filter(k => !recorded.has(k))], order)
}

// Resolve a forest of "before/after" anchors. Siblings follow host load order.
// Manual order wins over defaults for recorded items. Lost/cyclic anchors
// affect navigation only, never the execution order or availability of code.
export function arrangeNav(additions, preference = [], root = true) {
  const base = root ? nativeNavigation : []
  const all = new Map([...base, ...additions].map(item => [item.key, item]))
  const fixed = new Set(preference.filter(key => all.has(key)))
  for (const item of base) fixed.add(item.key)
  const before = new Map(), after = new Map(), tail = []
  for (const item of additions) {
    if (fixed.has(item.key)) continue
    const target = item.nav.before ?? item.nav.after
    const valid = all.has(target)
    if (!valid && !root) { tail.push(item.key); continue }
    const anchor = valid ? target : 'games'
    const list = valid && item.nav.after ? after : before
    if (!list.has(anchor)) list.set(anchor, [])
    list.get(anchor).push(item.key)
  }
  const seen = new Set(), result = []
  function visit(key) {
    if (seen.has(key)) return
    seen.add(key)
    before.get(key)?.forEach(visit)
    result.push(all.get(key))
    after.get(key)?.forEach(visit)
  }
  fixed.forEach(visit)
  tail.forEach(visit)
  // Any remaining key belongs to a floating group, including anchor cycles.
  for (const key of all.keys()) visit(key)
  return result
}

export function activeNavKey(route, pages) {
  if (route.params.extension) {
    const page = pages.find(p => p.id === route.params.extension && p.slug === route.params.page)
    return page?.nav ? page.nav.parent || page.key : 'settings'
  }
  const key = route.path.split('/')[1]
  return nativeKeys.has(key) ? key : 'chat'
}
