import { randomUUID } from 'node:crypto';
import { EVENTS, FILTERS, filterCode, notifyCode, queryCode } from './codeBus.js';
import { modHooks, validModName as validName } from '../shared/modHooks.js';
import { sceneTime } from './codeBindings.js';
import { modError } from './schema.js';
import { layerRegistry } from './contextLayers.js';

// The store is a convenience, not a security boundary. Only explicitly trusted
// programs may use this API. They can also access SQLite and Node directly.
function storage(db, id, signal) {
  const read = db.prepare('SELECT value FROM mod_code_data WHERE id=? AND key=?');
  const write = db.prepare('INSERT OR REPLACE INTO mod_code_data(id,key,value) VALUES(?,?,?)');
  const remove = db.prepare('DELETE FROM mod_code_data WHERE id=? AND key=?');
  function guard(key) {
    signal.throwIfAborted();
    if (typeof key !== 'string' || !key.length || key.length > 160) throw Error('无效的存储键');
  }
  return {
    get(key, fallback = null) {
      guard(key);
      const row = read.get(id, key);
      return row ? JSON.parse(row.value) : fallback;
    },
    set(key, value) {
      guard(key);
      const json = JSON.stringify(value);
      if (json === undefined || Buffer.byteLength(json) > 1024 * 1024) throw Error('单条记录应为 1 MiB 内的 JSON');
      write.run(id, key, json);
    },
    delete(key) { guard(key); remove.run(id, key); },
  };
}

export async function startInstance(pack, db, host, fail, runtime) {
  const id = pack.manifest.id;
  const controller = new AbortController();
  const { signal } = controller;
  const token = randomUUID();
  const filters = new Map(), events = new Map(), methods = new Map(), providers = new Map(), cleanup = [];
  let registering = true;
  function register(map, name, fn, allowed) {
    if (!registering || !allowed || typeof fn !== 'function' || map.has(name)) throw Error('请检查扩展注册项 ' + name);
    map.set(name, fn);
  }
  function dispose(fn) {
    if (typeof fn !== 'function' || signal.aborted) throw Error('无效的清理函数');
    cleanup.push(fn);
  }
  function stop() {
    if (signal.aborted) return;
    controller.abort();
    for (const fn of cleanup.reverse()) {
      try { Promise.resolve(fn()).catch(error => fail('dispose', error)); }
      catch (error) { fail('dispose', error); }
    }
  }
  const { hooks, hook, extend } = modHooks(id, signal,
    (key, fn) => register(filters, key, fn, true), filterCode);
  const services = runtime?.bind(pack, signal);
  const { layers, register: addLayer } = layerRegistry(() => registering, services?.allowance ?? (() => 1024));
  const api = {
    id, apiVersion: 1, db, host: { ...host, sceneTime }, signal, store: storage(db, id, signal),
    ...services?.api, context: { register: addLayer },
    filter: (key, fn) => register(filters, key, fn, FILTERS.includes(key)),
    on: (key, fn) => register(events, key, fn, EVENTS.includes(key)),
    rpc: (key, fn) => register(methods, key, fn, validName(key)),
    provide: (key, fn) => register(providers, key, fn, validName(key)),
    hook(name, accepts) {
      if (!registering) throw Error('请在激活时声明处理点');
      return hook(name, accepts);
    },
    extend,
    emit(name, detail) {
      signal.throwIfAborted();
      if (!validName(name)) throw Error('请检查扩展事件名');
      // An extension cannot manufacture a host notification through this API.
      notifyCode('extension', { source: id, name, detail: structuredClone(detail) });
    },
    query(other, key, params) {
      signal.throwIfAborted();
      return queryCode(other, key, params);
    },
    dispose,
    interval(fn, ms) {
      if (typeof fn !== 'function' || !Number.isSafeInteger(ms) || ms < 250 || ms > 2147483647) throw Error('请检查定时任务参数');
      signal.throwIfAborted();
      let busy = false;
      const timer = setInterval(async () => {
        if (busy || signal.aborted) return;
        busy = true;
        try { await fn(); } catch (err) { fail('interval', err); } finally { busy = false; }
      }, ms);
      timer.unref();
      dispose(() => clearInterval(timer));
    },
  };
  try {
    if (pack.server) {
      // Import only the bytes previously hashed. The path cannot be swapped
      // between review and activation. Each activation gets fresh ESM state.
      const source = pack.files['server.mjs'].toString('base64');
      const entry = await import('data:text/javascript;base64,' + source + '#' + token);
      if (typeof entry.activate !== 'function') throw Error('server.mjs 应导出 activate');
      const returned = await entry.activate(api);
      if (returned != null) dispose(returned);
    }
    registering = false;
    return {
      id, token, filters, hooks, events, providers, layers, signal, fail, stop,
      methods: [...methods.keys()],
      async invoke(method, params) {
        const fn = methods.get(method);
        if (!fn) throw modError('没有这个扩展操作', 404);
        let output;
        try { output = await fn(params); }
        catch (err) {
          fail('rpc.' + method, err);
          throw modError('扩展操作失败，请检查参数和本机日志');
        }
        if (signal.aborted) throw modError('代码扩展已停用', 409);
        return output ?? null;
      },
    };
  } catch (error) { stop(); throw error; }
}
