// Both hosts address extension hooks by the publishing program's ID. Host
// filters never contain a slash, so they cannot collide with a private hook.
export const validModId = id => typeof id === 'string' && id.length <= 64 &&
  /^[a-z][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+$/.test(id);
export const validModName = key => typeof key === 'string' && /^[a-z][a-zA-Z0-9_.-]{0,47}$/.test(key);

// Shared by the Vue registrar and the offline API reference builder.
export const clientSlots = Object.freeze([
  'settings', 'character', 'chat.private', 'chat.group', 'studio', 'moments', 'workspace', 'app',
]);
export const clientFilters = Object.freeze(['chat.restoreDraft', 'chat.timeOffset', 'studio.frame']);

export function modHooks(id, signal, register, apply) {
  const hooks = new Set();
  return {
    hooks,
    hook(name, accepts) {
      if (!validModName(name) || typeof accepts !== 'function' || hooks.has(name)) throw Error('请检查扩展处理点 ' + name);
      hooks.add(name);
      return (initial, context) => {
        signal.throwIfAborted();
        // The publisher owns its contract. Only an explicit true accepts a
        // replacement. An accidental async validator must not approve it.
        return apply(id + '/' + name, initial, context, value => {
          const valid = accepts(value);
          if (valid?.then) Promise.resolve(valid).catch(() => {});
          return valid === true;
        });
      };
    },
    extend(owner, name, fn) {
      signal.throwIfAborted();
      if (!validModId(owner) || !validModName(name)) throw Error('请检查目标扩展和处理点');
      register(owner + '/' + name, fn);
    },
  };
}
