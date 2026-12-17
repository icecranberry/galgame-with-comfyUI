import { defineComponent, h, inject, provide, readonly } from 'vue'
import { modHooks, validModId, validModName } from '../../../agent-core/src/shared/modHooks.js'
import ModMount from '../components/mods/ModMount.vue'

const outletParents = Symbol('extensionOutlets')
const reading = new Set()
const versionOK = n => Number.isSafeInteger(n) && n > 0

// Read from the current list on each access. A missing optional publisher can
// appear later, and a stale component must never retain its old provider.
function query(clients, owner, name, params) {
  const source = clients.value.find(c => c.id === owner)
  const fn = source?.interfaces.providers.get(name)
  const key = owner + '/' + name
  if (!fn || source.signal.aborted || reading.has(key)) return
  reading.add(key)
  try {
    const value = fn(structuredClone(params))
    if (value?.then) {
      Promise.resolve(value).catch(() => {})
      throw Error('扩展查询应同步返回')
    }
    return structuredClone(value)
  } catch (error) {
    console.warn('[mods]', key, error)
  } finally { reading.delete(key) }
}

function outletComponent(clients, ownerSignal, key, version) {
  return defineComponent({
    name: 'ModOutlet',
    props: { context: { type: Object, default: () => ({}) } },
    setup(props, { slots }) {
      const parents = inject(outletParents, [])
      if (parents.includes(key)) return () => null
      provide(outletParents, [...parents, key])
      return () => {
        if (ownerSignal.aborted) return null
        const children = []
        for (const client of clients.value) {
          if (client.signal.aborted) continue
          for (const entry of client.interfaces.contributions) {
            if (entry.target !== key || entry.version !== version) continue
            children.push(h(ModMount, {
              key: client.token + '/' + entry.id, owner: client.id, view: entry.component,
              context: readonly(props.context),
            }))
          }
        }
        return children.length ? children : slots.default?.()
      }
    },
  })
}

export function createModInterfaces({ id, signal, clients, filters, apply, check }) {
  const providers = new Map(), outlets = new Map(), contributions = []
  const { hooks, hook, extend } = modHooks(id, signal, (key, fn) => {
    if (filters.has(key) || typeof fn !== 'function') throw Error('请检查扩展处理器 ' + key)
    filters.set(key, fn)
  }, apply)
  const api = {
    provide(name, fn) {
      check()
      if (!validModName(name) || providers.has(name) || typeof fn !== 'function') throw Error('请检查前端查询 ' + name)
      providers.set(name, fn)
    },
    query(owner, name, params) {
      signal.throwIfAborted()
      return query(clients, owner, name, params)
    },
    hook(name, accepts) { check(); return hook(name, accepts) },
    extend(owner, name, fn) { check(); extend(owner, name, fn) },
    outlet(name, version = 1) {
      check()
      if (!validModName(name) || !versionOK(version) || outlets.has(name)) throw Error('请检查扩展插槽 ' + name)
      outlets.set(name, version)
      return outletComponent(clients, signal, id + '/' + name, version)
    },
    contribute(owner, name, component, { id: item = 'main', version = 1 } = {}) {
      check()
      const target = owner + '/' + name
      if (!validModId(owner) || !validModName(name) || !validModName(item) || !versionOK(version)
          || !component || !['object', 'function'].includes(typeof component)
          || contributions.some(c => c.id === item && c.target === target)) throw Error('请检查扩展插槽组件 ' + target)
      contributions.push({ target, id: item, component, version })
    },
  }
  return { api, providers, hooks, outlets, contributions }
}
