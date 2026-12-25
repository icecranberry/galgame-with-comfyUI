import { Collection } from './core.js';

export function registerInput() {
  const actions = new Collection();
  game.keybindings = {
    actions,
    register(namespace, action, config) {
      const id = namespace + '.' + action;
      actions.set(id, { ...config, namespace, action, id });
    },
    get(namespace, action) {
      const id = namespace + '.' + action;
      const config = actions.get(id, { strict: true });
      return [...config.uneditable || [], ...game.preferences['keybindings.' + id] || config.editable || []];
    },
    async set(namespace, action, bindings) {
      const key = 'keybindings.' + namespace + '.' + action;
      await game.commit(() => {
        if (bindings) game.preferences[key] = bindings;
        else delete game.preferences[key];
      });
    },
  };
  const downKeys = new Set();
  game.keyboard = {
    downKeys,
    get hasFocus() { return document.activeElement?.matches('input, textarea, select, [contenteditable=true]'); },
    isModifierActive(key) { return codes[key]?.some(code => downKeys.has(code)) ?? false; },
  };
  const modifiers = { CONTROL: 'Control', SHIFT: 'Shift', ALT: 'Alt' };
  const codes = { Control:['ControlLeft','ControlRight','MetaLeft','MetaRight'], Shift:['ShiftLeft','ShiftRight'], Alt:['AltLeft','AltRight'] };
  const KeyboardManager = { MODIFIER_KEYS: modifiers, MODIFIER_CODES:codes };
  foundry.helpers.interaction = { KeyboardManager };
  window.KeyboardManager = KeyboardManager;
  function trigger(event) {
    const up = event.type === 'keyup';
    if (up) downKeys.delete(event.code);
    else downKeys.add(event.code);
    if (game.keyboard.hasFocus || event.isComposing || event.target.closest?.('dialog[open]')) return;
    const pressed = [event.ctrlKey || event.metaKey ? 'Control' : '', event.shiftKey ? 'Shift' : '', event.altKey ? 'Alt' : ''].filter(Boolean);
    for (const action of actions) {
      if (action.restricted && !game.user.isGM || event.repeat && !action.repeat) continue;
      const bindings = game.keybindings.get(action.namespace, action.action);
      const matched = bindings.some(binding => {
        const required = binding.modifiers || [];
        return binding.key === event.code && required.every(key => pressed.includes(key)) &&
          pressed.every(key => required.includes(key) || action.reservedModifiers?.includes(key));
      });
      if (!matched) continue;
      const handler = up ? action.onUp : action.onDown;
      if (handler?.({ event, key: event.code, up, modifiers: pressed, repeat: event.repeat })) {
        event.preventDefault();
        return;
      }
    }
    if (!up && event.key === 'Escape') {
      const top = foundry.applications.instances.contents.at(-1);
      if (top) top.close();
      else canvas.tokens.releaseAll();
    }
  }
  window.addEventListener('keydown', trigger);
  window.addEventListener('keyup', trigger);
  window.addEventListener('blur', () => downKeys.clear());
}
