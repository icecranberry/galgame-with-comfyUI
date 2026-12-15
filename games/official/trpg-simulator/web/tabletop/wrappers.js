import { Hooks } from './core.js';

export function installWrappers(pkg) {
  const targets = new Map();
  let counter = 0;
  function resolve(target) {
    const path = target.replace(/#set$/, '').split('.');
    const key = path.pop();
    const owner = path.reduce((object, name) => object?.[name], globalThis);
    if (!owner) throw new Error('找不到包装目标 ' + target);
    let ancestor = owner;
    while (ancestor && !Object.hasOwn(ancestor, key)) ancestor = Object.getPrototypeOf(ancestor);
    if (!ancestor) throw new Error('找不到包装方法 ' + target);
    const descriptor = Object.getOwnPropertyDescriptor(ancestor, key);
    const slot = target.endsWith('#set') ? 'set' : descriptor.get ? 'get' : 'value';
    if (typeof descriptor[slot] !== 'function') throw new Error('此属性无法包装 ' + target);
    return { owner, key, slot, original: descriptor[slot], descriptor, inherited: ancestor !== owner, entries: [] };
  }
  function rebuild(target, info) {
    const { owner, key, slot, entries, descriptor, original, inherited } = info;
    if (!entries.length) {
      if (inherited) delete owner[key];
      else Object.defineProperty(owner, key, descriptor);
      targets.delete(target);
      return;
    }
    const chain = entries.reduce((next, { fn, type, bind }) => function (...args) {
      if (type === 'OVERRIDE') return fn.call(this, ...bind, ...args);
      if (type === 'LISTENER') {
        fn.call(this, ...bind, ...args);
        return next.apply(this, args);
      }
      return fn.call(this, next.bind(this), ...bind, ...args);
    }, original);
    Object.defineProperty(owner, key, { ...descriptor, [slot]: chain });
  }
  const api = {
    WRAPPER: 'WRAPPER', MIXED: 'MIXED', OVERRIDE: 'OVERRIDE', LISTENER: 'LISTENER',
    version: pkg.version, is_fallback: true,
    register(packageId, target, fn, type = 'MIXED', { bind = [] } = {}) {
      const info = targets.get(target) || resolve(target);
      if (info.entries.some(entry => entry.packageId === packageId)) throw new Error('扩展已注册此方法 ' + target);
      const id = ++counter;
      info.entries.push({ packageId, fn, id, type, bind });
      rebuild(target, info);
      targets.set(target, info);
      return id;
    },
    unregister(packageId, targetOrId) {
      for (const [target, info] of targets) {
        const index = info.entries.findIndex(entry => entry.packageId === packageId && (target === targetOrId || entry.id === targetOrId));
        if (index < 0) continue;
        info.entries.splice(index, 1);
        rebuild(target, info);
        return true;
      }
      return false;
    },
    unregister_all(packageId) {
      for (const target of targets.keys()) api.unregister(packageId, target);
    },
  };
  window.libWrapper = api;
  pkg.adapter = '邻舍方法包装接口';
  Hooks.once('init', () => Hooks.callAll('libWrapper.Ready', api));
}
