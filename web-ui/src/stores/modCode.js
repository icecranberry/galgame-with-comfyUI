import * as vue from 'vue'
import { request } from '../api/index.js'
import { onEvent } from './unifiedStream.js'
import { createModInterfaces } from './modInterfaces.js'
import { clientSlots, clientFilters } from '../../../agent-core/src/shared/modHooks.js'
import { isPageSlug, navSpec, visiblePages } from '../utils/modNavigation.js'
import Button from '../components/ui/LinsheButton.vue'
import Input from '../components/ui/LinsheInput.vue'
import Select from '../components/ui/LinsheSelect.vue'
import Switch from '../components/ui/LinsheSwitch.vue'
import Tabs from '../components/ui/LinsheTabs.vue'
import Modal from '../components/ui/LinsheModal.vue'

const empty = () => ({ entries: [], order: [], refused: [] })
export const codeState = vue.shallowRef(empty())
export const codeClients = vue.shallowRef([])
export const codeReady = vue.ref(false)
export const codeSyncing = vue.ref(false)
export const dialogRegistry = Symbol('modHostDialogs')
export const codeErrors = vue.shallowRef({})
export const codePages = vue.computed(() => visiblePages(codeClients.value.flatMap(client => client.pages)))
export const hasDraftFilter = vue.computed(() => codeClients.value.some(client => client.filters.has('chat.restoreDraft')))

const filterNames = new Set(clientFilters)
const filtering = new Set()
function filtered(name, original, context, valid) {
  if (filtering.has(name)) return original
  filtering.add(name)
  try { return runFilters(name, original, context, valid) }
  finally { filtering.delete(name) }
}
function runFilters(name, original, context, valid) {
  let current = original
  for (const client of codeClients.value) {
    const fn = client.filters.get(name)
    if (!fn || client.signal.aborted) continue
    try {
      const value = fn(structuredClone(current), structuredClone(context))
      if (value === undefined) continue
      if (value?.then) {
        Promise.resolve(value).catch(() => {})
        throw Error('前端过滤器应同步返回')
      }
      const copy = structuredClone(value)
      if (!valid(copy)) throw Error('扩展返回值无效')
      current = copy
    } catch (error) {
      console.warn('[mods]', client.id, name, error)
    }
  }
  return current
}

// Only the caller can actually update the current conversation. A filter can
// propose replacement text or return null to leave the new draft untouched.
export function restoreChatDraft(original, { current, characterId, mode }) {
  return filtered('chat.restoreDraft', original, { current, characterId, mode },
    value => value === null || (typeof value === 'string' && value.length <= Math.max(original.length, 16000)))
}

// Apply the same offset to both ends of a relative time comparison. Storage,
// ordering and grouping continue to use the original timestamps.
export function chatDisplayTime(input, surface) {
  const timestamp = new Date(input).getTime()
  const now = Date.now()
  const offset = Number.isFinite(timestamp) ? filtered('chat.timeOffset', 0, { surface, timestamp, now },
    ms => Number.isSafeInteger(ms) && Math.abs(ms) <= 1e13 && Math.abs(timestamp + ms) <= 8.64e15) : 0
  return { d: new Date(timestamp + offset), now: new Date(now + offset) }
}

export function filterStudioFrame(initial, saved, valid) {
  // Never pass the session's prompt, character, or clothing drafts.
  const { width, height, aspectRatio, frameVersion } = saved ?? {}
  const frame = filtered('studio.frame', initial, { width, height, aspectRatio, frameVersion }, valid)
  return { width: frame.width, height: frame.height, aspectRatio: frame.aspectRatio }
}
let generation = 0
const clients = new Map()
const ui = Object.freeze({ Button, Input, Select, Switch, Tabs, Modal })

function makeClient(entry, router) {
  const id = entry.id
  const base = '/api/mods/code/' + encodeURIComponent(id) + '/' + encodeURIComponent(entry.token) + '/'
  const controller = new AbortController()
  const signal = controller.signal
  const scope = vue.effectScope(true)
  const cleanup = []
  const views = new Map(), filters = new Map(), pages = []
  let registering = true
  function check() {
    signal.throwIfAborted()
    if (!registering) throw Error('请在 activate 中注册扩展接口')
  }
  const interfaces = createModInterfaces({ id, signal, clients: codeClients, filters, apply: filtered, check })
  function dispose(fn) {
    if (typeof fn !== 'function') throw Error('扩展清理项应为函数')
    if (signal.aborted) fn()
    else cleanup.push(fn)
  }
  function register(name, component) {
    signal.throwIfAborted()
    if (!component || !['function', 'object'].includes(typeof component) || views.has(name)) throw Error('扩展组件缺失或重复')
    views.set(name, component)
  }
  function addPage(slug, title, component, shortcuts = [], nav = null) {
    if (!isPageSlug(slug) || typeof title !== 'string' || !title.trim()) throw Error('请检查扩展页面名称')
    if (!Array.isArray(shortcuts) || shortcuts.some(slot =>
      !['character', 'chat.private', 'chat.group', 'studio', 'moments', 'settings', 'sidebar'].includes(slot))) throw Error('未知快捷入口位置')
    if (nav && pages.filter(p => p.nav).length >= 16) throw Error('每个扩展最多注册 16 个导航页面')
    register('page.' + slug, component)
    const key = id + '/' + slug
    pages.push({ id, key, title, slug, nav, path: '/extensions/' + key, shortcuts: [...new Set(shortcuts)] })
    return key
  }
  function addNavigation(options, parent) {
    check()
    const nav = navSpec(id, options, parent)
    return addPage(options.id, options.title.trim(), options.component, options.shortcuts, nav)
  }
  const api = {
    ...interfaces.api,
    id, apiVersion: 1, router, vue, ui, signal, dispose, request,
    // A dialog must be resolved from inside its owner's setup(), so it keeps
    // the app's providers. The offline kit deliberately has no business UI.
    useDialog(name) {
      signal.throwIfAborted()
      const registry = vue.inject(dialogRegistry, null)
      return registry && Object.hasOwn(registry, name) ? registry[name] : null
    },
    filter(name, fn) {
      signal.throwIfAborted()
      if (!filterNames.has(name) || filters.has(name) || typeof fn !== 'function') throw Error('请检查前端过滤器 ' + name)
      filters.set(name, fn)
    },
    mount(name, component) {
      if (!clientSlots.includes(name)) throw Error('未知扩展位置 ' + name)
      register(name, component)
    },
    page(slug, title, component, shortcuts = []) {
      if (Array.isArray(shortcuts) && shortcuts.includes('navbar')) {
        addNavigation({ id: slug, title, component, shortcuts: shortcuts.filter(key => key !== 'navbar') })
      } else addPage(slug, title, component, shortcuts)
    },
    navbar: Object.freeze({
      add: options => addNavigation(options),
      addSection(parent, options) {
        if (!parent) throw Error('子页必须指定一级模块')
        return addNavigation(options, parent)
      },
    }),
    onEvent(name, fn) { dispose(onEvent(name, fn)) },
    async rpc(method, params) {
      signal.throwIfAborted()
      const response = await request(base.slice(4) + 'rpc', {
        body: { method, params }, method: 'POST', headers: { 'X-Linshe-Mod': '1' }, signal,
      })
      signal.throwIfAborted()
      return response.data
    },
  }
  async function start() {
    if (entry.css) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = base + 'style.css'
      document.head.appendChild(link)
      dispose(() => link.remove())
    }
    // Only URLs for locally pre-approved programs. No arbitrary URL, blob or
    // source from a content manifest is accepted here.
    const mod = await import(/* @vite-ignore */ base + 'client.mjs?attempt=' + generation)
    signal.throwIfAborted()
    if (typeof mod.activate !== 'function') throw Error('client.mjs 应导出 activate')
    const returned = await scope.run(() => mod.activate(api))
    registering = false
    // A one-line activation can return the key from navbar.add/addSection.
    if (returned != null && !pages.some(item => item.nav && item.key === returned)) dispose(returned)
  }
  function stop() {
    if (signal.aborted) return
    controller.abort()
    filters.clear()
    scope.stop()
    for (const fn of cleanup.reverse()) {
      try { Promise.resolve(fn()).catch(console.error) } catch (error) { console.error(error) }
    }
  }
  return { id, token: entry.token, start, stop, signal, views, filters, pages, interfaces }
}

export async function syncCode(data, router) {
  const current = ++generation
  codeSyncing.value = true
  const state = data ?? empty()
  codeState.value = state
  const expected = new Map(state.entries.filter(m => m.client && m.token).map(m => [m.id, m]))
  for (const [id, client] of [...clients].reverse()) {
    if (expected.get(id)?.token === client.token) continue
    clients.delete(id)
    client.stop()
  }
  codeClients.value = codeClients.value.filter(c => clients.get(c.id) === c)
  const errors = {}, ready = []
  for (const id of state.order) {
    const entry = expected.get(id)
    if (!entry) continue
    let client = clients.get(id)
    if (!client) {
      client = makeClient(entry, router)
      clients.set(id, client)
      client.started = client.start()
    }
    try {
      await client.started
      ready.push(client)
    } catch (err) {
      if (current === generation && clients.get(id) === client) {
        clients.delete(id)
        client.stop()
        errors[id] = '前端未加载，请检查入口并刷新'
        console.warn('[mods]', id, err)
      }
    }
    if (current !== generation) return
  }
  codeErrors.value = errors
  codeClients.value = ready
  codeReady.value = true
  codeSyncing.value = false
}
