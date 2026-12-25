import { Roll } from './core.js';

// Rebuild handouts from a small set of formatting tags. Imported markup never
// contributes handlers, arbitrary attributes or embedded browsing contexts.
const allowed = new Set('P BR EM I B STRONG U S UL OL LI H1 H2 H3 H4 H5 HR CODE PRE BLOCKQUOTE TABLE TBODY THEAD TR TD TH DIV SPAN FIGURE FIGCAPTION'.split(' '));

const cardClasses = new Set(('keeper-only-block not-keeper-block owner-and-keeper-block other-players-only-block ' +
  'owner-only-block keeper-only-control coc7-card-buttons coc7-group-actor-roll actor-portrait roll-details roll-header ' +
  'coc7-tags tag won tie attacker switched-on dice-roll dice-result dice-formula dice-total success failure critical fumble ' +
  'success-regular success-hard success-extreme').split(' '));
const groupActions = {
  rollNoPlayers: '开始掷骰',
  rollActor: '掷骰', participant: '切换阵营', removeRoll: '移除', toggleValue: '切换', setValue: '选择',
};
function groupElement(child, type) {
  const { action, set, value, actorUuid, actorRollOffset } = child.dataset;
  if (child.tagName === 'IMG' && child.classList.contains('open-actor')) {
    const actor = actorUuid && fromUuidSync(actorUuid);
    if (!actor?.visible) return;
    const name = document.createElement('strong');
    name.textContent = actor.name;
    name.className = 'open-actor';
    name.dataset.actorUuid = actorUuid;
    return name;
  }
  if (!allowed.has(child.tagName) && !['A','BUTTON'].includes(child.tagName)) return;
  if (child.classList.contains('dice-tooltip')) {
    const detail = document.createElement('details');
    detail.className = 'check-breakdown';
    const summary = document.createElement('summary');
    summary.textContent = '骰点明细';
    detail.append(summary);
    for (const part of child.querySelectorAll('.tooltip-part')) {
      const line = document.createElement('div');
      const label = part.querySelector('.part-formula')?.textContent.trim();
      const total = part.querySelector('.part-total')?.textContent.trim();
      if (label && total) {
        line.textContent = label + ' · ' + total;
        const dice = [...part.querySelectorAll('.dice-rolls li')].map(die => die.textContent.trim());
        if (dice.length > 1) line.textContent += ' (' + dice.join(' / ') + ')';
        detail.append(line);
      }
    }
    if (type === 'CoC7Check' && game.user.isGM) {
      const buttons = document.createElement('div');
      buttons.className = 'check-adjustment';
      for (const source of child.querySelectorAll('button[data-action=bonus]')) {
        if (!/^-?[12]$/.test(source.dataset.quantity)) continue;
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.action = 'bonus';
        button.dataset.quantity = source.dataset.quantity;
        button.textContent = source.textContent.trim();
        button.disabled = source.disabled;
        buttons.append(button);
      }
      if (buttons.childElementCount) detail.append(buttons);
    }
    return detail.childElementCount > 1 ? detail : null;
  }
  const control = ['A','BUTTON'].includes(child.tagName);
  if (control && !Object.hasOwn(groupActions,action)) return;
  const el = document.createElement(control ? 'button' : child.tagName);
  for (const key of child.classList) if (cardClasses.has(key)) el.classList.add(key);
  if (el.classList.contains('dice-total') && child.dataset.tooltip) el.dataset.grade = child.dataset.tooltip;
  if (actorUuid && /^(Actor|Scene)\.[\w.-]+$/.test(actorUuid)) el.dataset.actorUuid = actorUuid;
  if (control) {
    el.type = 'button';
    el.disabled = Boolean(child.disabled);
    el.dataset.action = action;
    if (['isCombat','cardOpen','combinedType','advantage'].includes(set)) el.dataset.set = set;
    if (['all','any','A','D'].includes(value)) el.dataset.value = value;
    if (/^\d+$/.test(actorRollOffset)) el.dataset.actorRollOffset = actorRollOffset;
    el.textContent = child.textContent.trim() || (child.dataset.tooltip && game.i18n.localize(child.dataset.tooltip)) || groupActions[action];
  }
  return el;
}

function appendText(parent, text, options) {
  const syntax = /@UUID\[([^\]\n]+)\](?:\{([^}\n]*)\})?|\[\[(?:\/(?:r|roll)\s+)?([^\]\n]+)\]\](?:\{([^}\n]*)\})?/gi;
  let offset = 0;
  for (const match of text.matchAll(syntax)) {
    const [token, uuid, name, formula, label] = match;
    parent.append(text.slice(offset, match.index));
    const button = document.createElement('button');
    button.type = 'button';
    if (uuid && options.documents !== false) {
      const doc = fromUuidSync(uuid);
      button.className = 'content-link';
      button.dataset.uuid = uuid;
      button.textContent = name || (doc?.visible && doc.name) || '查看文档';
    } else if (formula && options.rolls !== false) {
      button.className = 'inline-roll';
      button.dataset.formula = Roll.replaceFormulaData(formula, options.rollData || {});
      button.textContent = '⚄ ' + (label || formula);
    }
    parent.append(button.className ? button : token);
    offset = match.index + token.length;
  }
  parent.append(text.slice(offset));
}

export function richText(text, options = {}) {
  const result = document.createElement('div');
  result.className = 'journal-text';
  if (options.groupCard) result.classList.add('group-check');
  const template = document.createElement('template');
  template.innerHTML = String(text ?? '');
  function copy(source, target, depth) {
    if (depth > 40) return;
    for (const child of source.childNodes) {
      if (child.nodeType === Node.TEXT_NODE && options.groupCard) target.append(child.data);
      else if (child.nodeType === Node.TEXT_NODE) appendText(target, child.data, options);
      else if (child.nodeType === Node.ELEMENT_NODE) {
        if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT'].includes(child.tagName)) continue;
        if (child.classList.contains('secret') && !options.secrets && !child.classList.contains('revealed')) continue;
        // Native roll details are rebuilt from persisted terms. Never reuse
        // inline events, styles, URLs or arbitrary attributes from a chat card.
        if (options.card && !options.groupCard && child.classList.contains('dice-tooltip')) continue;
        let next = target;
        if (options.groupCard) {
          const el = groupElement(child, options.groupCard);
          if (!el) continue;
          target.append(el);
          if (el.tagName !== 'DETAILS' && !['BUTTON','A','IMG'].includes(child.tagName)) copy(child, el, depth+1);
          continue;
        }
        if ((options.card && ['A', 'BUTTON'].includes(child.tagName) && child.dataset.targets) ||
            (options.speakerToken && child.tagName === 'BUTTON')) {
          const ids = child.dataset.targets?.split(';') ?? [options.speakerToken];
          if (options.scene && options.scene !== canvas.scene?.id || ids.some(id => !canvas.scene?.tokens.has(id))) continue;
          next = document.createElement('button');
          next.type = 'button';
          if (child.dataset.targets) next.dataset.targets = child.dataset.targets;
          next.disabled = child.disabled === true;
          next.classList.add('card-control');
          for (const key of child.classList) {
            if (/^[a-z][a-z0-9]*-[a-z0-9-]+$/i.test(key) && !['inline-roll','content-link'].includes(key)) next.classList.add(key);
          }
          next.textContent = child.textContent.trim() || child.dataset.tooltip || child.title || '应用';
          next.title = ids.map(id => canvas.scene.tokens.get(id).name).join('、');
          target.append(next);
          continue;
        } else if (allowed.has(child.tagName)) {
          next = document.createElement(child.tagName);
          if (options.card) for (const key of ['dice-roll', 'dice-result', 'dice-total', 'dice-formula', 'success', 'failure']) {
            if (child.classList.contains(key)) next.classList.add(key);
          }
          target.append(next);
        }
        copy(child, next, depth + 1);
      }
    }
  }
  copy(template.content, result, 0);
  return result;
}

// Desktop sheets can submit the original HTML even when the field has only
// been viewed. An explicit edit opens the source without losing inline rolls.
class SheetEditor extends HTMLElement {
  connectedCallback() {
    if (this.input) return;
    const preview = document.createElement('div');
    preview.append(...this.childNodes);
    const input = this.input = document.createElement('textarea');
    input.name = this.getAttribute('name') || '';
    input.setAttribute('aria-label', input.name);
    input.value = this.getAttribute('value') ?? preview.innerHTML;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    const show = edit => {
      toggle.textContent = edit ? '预览' : '编辑正文';
      input.hidden = !edit;
      preview.hidden = edit;
    };
    show(this.getAttribute('toggled') === 'true');
    toggle.onclick = () => {
      show(input.hidden);
      if (!input.hidden) input.focus();
    };
    input.addEventListener('input', () => preview.replaceChildren(richText(input.value)));
    if (this.getAttribute('editable') === 'false') input.disabled = toggle.hidden = true;
    this.append(toggle, input, preview);
  }
  get value() { return this.input?.value ?? this.getAttribute('value'); }
  set value(value) {
    this.setAttribute('value', value);
    if (this.input) this.input.value = value;
  }
}

const dropBindings = new WeakMap();
export class DragDrop {
  constructor({ dragSelector, dropSelector, permissions = {}, callbacks = {} } = {}) {
    Object.assign(this, { dragSelector, dropSelector, permissions, callbacks });
  }
  bind(root) {
    // Extensions often bind anew after a partial render on the same root.
    if (!dropBindings.has(root)) dropBindings.set(root, new Map());
    const entries = dropBindings.get(root);
    const key = JSON.stringify([this.dragSelector, this.dropSelector]);
    entries.get(key)?.abort();
    const controller = new AbortController();
    entries.set(key, controller);
    const listen = (node, type, selector) => node.addEventListener(type, event => {
      const dragging = type === 'dragstart' || type === 'dragend';
      const permission = this.permissions[dragging ? 'dragstart' : 'drop'];
      if (permission && !permission(selector, event)) {
        if (dragging) event.preventDefault();
        return;
      }
      if (!dragging) {
        event.preventDefault();
        event.stopPropagation();
      }
      try {
        const result = this.callbacks[type]?.(event);
        result?.catch?.(error => Hooks.onError(type, error));
      } catch (error) { Hooks.onError(type, error); }
    }, { signal: controller.signal });
    if (this.dragSelector) for (const node of root.querySelectorAll(this.dragSelector)) {
      node.draggable = true;
      listen(node, 'dragstart', this.dragSelector);
      listen(node, 'dragend', this.dragSelector);
    }
    if (this.callbacks.drop || this.callbacks.dragover) {
      for (const node of this.dropSelector ? root.querySelectorAll(this.dropSelector) : [root]) {
        listen(node, 'dragover', this.dropSelector);
        listen(node, 'drop', this.dropSelector);
      }
    }
    return this;
  }
}

export function registerTextEditor() {
  customElements.define('prose-mirror', SheetEditor);
  const TextEditor = {
    enrichHTML: async (text, options) => richText(text, options).innerHTML,
    getDragEventData(event) {
      try { return JSON.parse(event.dataTransfer.getData('text/plain')); }
      catch { return {}; }
    },
  };
  document.addEventListener('click', async event => {
    const target = event.target.closest('button.content-link, button.inline-roll');
    if (!target) return;
    event.preventDefault();
    if (target.dataset.formula) return new Roll(target.dataset.formula).toMessage();
    const doc = await fromUuid(target.dataset.uuid);
    if (!doc?.visible) return ui.notifications.warn('文档不可见或已移除');
    if (doc.documentName === 'JournalEntryPage') return doc.parent.sheet.render({ pageId: doc.id });
    return doc.sheet.render(true);
  });
  window.TextEditor = TextEditor;
  foundry.applications.ux = { TextEditor: { implementation: TextEditor }, DragDrop };
  window.DragDrop = DragDrop;
}
