import { Hooks, randomID } from './core.js';

// Approval is bound to the current frame, document instance and exact source.
// A flag in an imported world or compendium cannot supply that approval.
const approved = new WeakMap();
export function isApproved(macro) {
  return approved.has(macro) && approved.get(macro) === macro.command;
}

export async function executeScript(macro, scope, { prompt = true } = {}) {
  if (!game.user.isGM || !macro.visible) throw new Error('脚本宏需要守秘人权限');
  const source = macro.command;
  if (!source?.trim()) throw new Error('脚本宏内容为空');
  if (!isApproved(macro)) {
    if (!prompt) return;
    const content = document.createElement('div');
    const preview = document.createElement('pre');
    preview.textContent = source;
    content.append('此脚本可以读写当前世界的数据。请确认来源和代码，修改后将重新询问。', preview);
    const confirmed = await foundry.applications.api.DialogV2.confirm({
      window: { title: '运行脚本宏 · ' + macro.name }, content, yes: { label: '本次打开期间允许运行' },
    });
    if (!confirmed || source !== macro.command) return;
    approved.set(macro, source);
  }
  const token = Object.hasOwn(scope, 'token') ? scope.token : canvas.tokens.controlled[0];
  const actor = scope.actor ?? token?.actor ?? game.user.character;
  const speaker = scope.speaker ?? ChatMessage.getSpeaker({ actor, token });
  const context = { speaker, actor, token, event: scope.event, character: game.user.character, scope };
  // Compile only inside the existing script-enabled tabletop sandbox. No host
  // APIs, network requests, dynamic evaluation or permanent scripts are added.
  const key = 'linsheMacro' + randomID();
  const script = document.createElement('script');
  script.textContent = 'window.' + key + ' = async function(context) {\n"use strict";\nconst {speaker,actor,token,event,character,scope} = context;\n' + source + '\n};';
  let command;
  try {
    document.head.append(script);
    command = window[key];
  } finally {
    script.remove();
    delete window[key];
  }
  if (typeof command !== 'function') throw new Error('脚本宏语法错误');
  return command.call(macro, context);
}

export function parseMacroCommand(text) {
  const name = text.replace(/^\/(?:macro|m)\s+/i, '');
  const macro = game.macros.contents.filter(m => m.visible && (name === m.name || name.startsWith(m.name + ' ')))
    .sort((a, b) => b.name.length - a.name.length)[0];
  if (!macro) throw new Error('找不到宏');
  const args = name.slice(macro.name.length);
  const scope = Object.fromEntries(Array.from(args.matchAll(/([\w-]+)=(?:"([^"]*)"|([^\s]+))/g),
    ([, key, quoted, value]) => [key, quoted ?? value]));
  return macro.execute(scope);
}

export class Hotbar {
  static async toggleDocumentSheet(uuid) {
    const document = await fromUuid(uuid);
    if (!document?.visible) return ui.notifications.warn('文档不可见或已移除');
    if (document.documentName === 'JournalEntryPage') return document.parent.sheet.render({ pageId: document.id });
    const sheet = document.sheet;
    if (sheet.rendered) await sheet.close();
    else await sheet.render({ force: true });
  }
}

export function registerHotbar(action, element) {
  const root = element('nav');
  root.id = 'hotbar';
  root.setAttribute('aria-label', '宏快捷栏');
  document.querySelector('#map').append(root);
  let dragging = false;
  const bar = ui.hotbar = Object.assign(new Hotbar(), {
    element: root, page: 1,
    changePage(page) {
      if (!Number.isInteger(page) || page < 1 || page > 5) return;
      this.page = page;
      this.render();
    },
    executeMacro(slot, event) {
      const macro = game.macros.get(game.user.hotbar[slot]);
      if (macro) return macro.execute({ event });
    },
    render() {
      root.replaceChildren();
      root.hidden = !dragging && !Object.values(game.user.hotbar).some(id => game.macros.has(id));
      if (root.hidden) return;
      const previous = action('‹', () => this.changePage(this.page === 1 ? 5 : this.page - 1));
      previous.title = '上一页';
      root.append(previous);
      for (const { slot, macro } of game.user.getHotbarMacros(this.page)) {
        const button = action('', event => this.executeMacro(slot, event));
        button.dataset.slot = slot;
        button.title = macro ? macro.name + (game.linshe.creating ? ' · 右键移出快捷栏' : '') : '空位';
        button.append(element('small', slot % 10), element('span', macro?.name || '·'));
        root.append(button);
        if (!game.linshe.creating) continue;
        button.oncontextmenu = event => {
          event.preventDefault();
          if (macro) return game.user.assignHotbarMacro(null, slot);
        };
        button.draggable = Boolean(macro);
        button.ondragstart = event => event.dataTransfer.setData('text/plain', JSON.stringify({ type: 'Macro', uuid: macro.uuid, slot }));
        button.ondragover = event => event.preventDefault();
        button.ondrop = async event => {
          event.preventDefault();
          const data = TextEditor.getDragEventData(event);
          if (!game.user.isGM || !data?.uuid || !Hooks.call('hotbarDrop', this, data, slot)) return;
          const dropped = await fromUuid(data.uuid);
          if (!dropped?.visible || dropped.documentName !== data.type) return;
          if (dropped.documentName === 'Macro' && game.macros.get(dropped.id) === dropped) {
            return game.user.assignHotbarMacro(dropped, slot, { fromSlot: data.slot });
          }
          if (!['Actor', 'Item', 'JournalEntry', 'JournalEntryPage'].includes(dropped.documentName)) return;
          const command = 'await foundry.applications.ui.Hotbar.toggleDocumentSheet(' + JSON.stringify(dropped.uuid) + ')';
          const shortcut = game.macros.find(doc => doc.type === 'script' && doc.command === command) ||
            await Macro.create({ type: 'script', name: dropped.name, command, img: dropped.img, author: game.userId });
          if (shortcut) await game.user.assignHotbarMacro(shortcut, slot);
        };
      }
      const next = action(this.page + ' ›', () => this.changePage(this.page === 5 ? 1 : this.page + 1));
      next.title = '下一页';
      root.append(next);
      Hooks.callAll('renderHotbar', this, root, {});
    },
  });
  document.addEventListener('dragstart', event => {
    if (game.linshe.creating && TextEditor.getDragEventData(event)?.uuid) {
      root.classList.add('dragging');
      if (!root.hidden) return;
      dragging = true;
      bar.render();
    }
  });
  const reset = () => {
    root.classList.remove('dragging');
    if (!dragging) return;
    dragging = false;
    bar.render();
  };
  document.addEventListener('dragend', reset, true);
  document.addEventListener('drop', () => queueMicrotask(reset), true);
  for (let index = 1; index <= 10; index++) {
    game.keybindings.register('core', 'hotbar' + index, {
      editable: [{ key: 'Digit' + (index % 10) }],
      onDown: ({ event }) => {
        if (root.hidden || foundry.applications.instances.size) return false;
        bar.executeMacro((bar.page - 1) * 10 + index, event);
        return true;
      },
    });
  }
}
