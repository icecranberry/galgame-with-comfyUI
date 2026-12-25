import { Collection, Hooks, mergeObject, randomID } from './core.js';
import { loadScript } from './packages.js';
import { registerTextEditor, richText } from './text.js';
import { prepareCompendiumBrowserPart } from './package-ux.js';
import { entryName, entryType, localizeCocPart } from './sheet-zh.js';
import { ruleName } from './rules-zh.js';
import { Hotbar } from './macros.js';
import { Sidebar } from './sidebar.js';
import { leaveWindow } from './transitions.js';

const templates = new Map();
async function getTemplate(path) {
  path = path.replace(/^\.\//, '');
  if (path === Roll.CHAT_TEMPLATE) return data => {
    const card = element('div', undefined, 'dice-roll');
    card.append(element('div', data.formula, 'dice-formula'), element('strong', data.total, 'dice-total'));
    return card.outerHTML;
  };
  if (path === 'templates/generic/tab-navigation.hbs') return ({ tabs = {} }) => {
    const nav = element('nav', undefined, 'tabs');
    nav.setAttribute('role', 'tablist');
    for (const tab of Object.values(tabs)) {
      const button = element('button', game.i18n.localize(tab.label || tab.id));
      button.type = 'button';
      button.setAttribute('role', 'tab');
      Object.assign(button.dataset, { action: 'tab', group: tab.group, tab: tab.id });
      nav.append(button);
    }
    return nav.outerHTML;
  };
  if (path === 'templates/generic/form-footer.hbs') return ({ buttons = [] }) => {
    const footer = element('footer', undefined, 'form-footer flexrow');
    for (const option of buttons) {
      const button = element('button', game.i18n.localize(option.label));
      button.type = option.type || 'button';
      if (option.action) button.dataset.action = option.action;
      if (option.cssClass) button.className = option.cssClass;
      if (option.type === 'nothing') { button.disabled = true; button.style.visibility = 'hidden'; }
      if (option.disabled) button.disabled = true;
      footer.append(button);
    }
    return footer.outerHTML;
  };
  if (!/^(modules|systems)\/[\w.-]+\/[\w\/ .-]+\.(hbs|html)$/.test(path) || path.includes('..')) throw new Error('模板路径无效');
  if (!templates.has(path)) {
    templates.set(path, loadScript(`${path}?template=1`).then(() => {
      const template = Handlebars.partials[path];
      if (!template) throw new Error(`无法编译模板 ${path}`);
      return template;
    }));
  }
  return templates.get(path);
}
async function loadTemplates(paths) {
  const entries = Array.isArray(paths) ? paths.map(path => [path, path]) : Object.entries(paths);
  return Promise.all(entries.map(async ([name, path]) => {
    const template = await getTemplate(path);
    Handlebars.registerPartial(name, template);
    return template;
  }));
}
async function renderTemplate(path, context) {
  const template = await getTemplate(path);
  if (path === 'systems/dnd5e/templates/compendium/browser-entry.hbs' && context.entry) {
    const entry = { ...context.entry, name: ruleName('dnd5e', context.entry.name) };
    if (entry.img?.startsWith('icons/')) entry.img = entry.uuid?.includes('.Actor.') ? './icons/actor.svg' : './icons/item.svg';
    context = { ...context, entry };
  }
  return template(context, {
    allowedProtoProperties: { id: true, uuid: true, documentName: true, isOwner: true, visible: true,
      isEditable: true, isEmbedded: true, isToken: true, actor: true, item: true, contents: true, size: true,
      getTempoInsaneDurationText: true, value: true, valueUnmodified: true, isSkillSet: true },
  });
}
function HandlebarsApplicationMixin(Base) {
  return class extends Base {
    get parts() { return this._parts ??= Object.create(null); }
    async _preparePartContext(_id, context) { return context; }
    _attachPartListeners() {}
    async _renderHTML(context, options) {
      const parts = this.constructor.PARTS;
      const rendered = new Map();
      for (const [id, part] of Object.entries(parts)) {
        if (options.parts && !options.parts.includes(id)) continue;
        if (part.templates?.length) await loadTemplates(part.templates);
        const partId = this.id + '-' + (part.id || id);
        const data = await this._preparePartContext(id, { ...context, partId }, options) || context;
        const template = element('template');
        template.innerHTML = (await renderTemplate(part.template, data)).trim();
        const root = template.content;
        const node = root.childNodes.length === 1 && root.firstElementChild || element('section');
        if (!node.parentNode) node.append(root);
        node.id ||= partId;
        node.classList.add(...part.classes || []);
        node.dataset.applicationPart = id;
        if (part.template.startsWith('systems/dnd5e/templates/compendium/browser-')) prepareCompendiumBrowserPart(id, node);
        if (part.template.startsWith('systems/CoC7/templates/')) localizeCocPart(part.template, node, data);
        rendered.set(id, node);
      }
      return rendered;
    }
    async _replaceHTML(rendered, content, options) {
      const ids = Object.keys(this.constructor.PARTS);
      if (this.constructor.PARTS.tabs?.template === 'systems/dnd5e/templates/compendium/browser-tabs.hbs') {
        content.style.gridTemplateAreas = '"tabs tabs" "sidebar results" "sidebar footer"';
        content.style.gridTemplateRows = 'auto minmax(0,1fr) auto';
      }
      if (!options.parts) {
        content.replaceChildren();
        this._parts = Object.create(null);
      }
      for (const [id, node] of rendered) {
        const old = this.parts[id];
        const targets = this.constructor.PARTS[id].scrollable || [];
        const scroll = targets.map(selector => (selector ? old?.querySelector(selector) : old)?.scrollTop);
        if (old?.isConnected) old.replaceWith(node);
        else {
          const after = ids.slice(ids.indexOf(id) + 1).find(key => this.parts[key]?.isConnected);
          const next = this.parts[after];
          content.insertBefore(node, next?.closest('[data-container-id]') ?? next ?? null);
        }
        this.parts[id] = node;
        targets.forEach((selector, i) => {
          const target = selector ? node.querySelector(selector) : node;
          if (target && scroll[i]) target.scrollTop = scroll[i];
        });
      }
      for (const [id, node] of rendered) await this._attachPartListeners(id, node, options);
    }
  };
}

export function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function action(text, handler, className) {
  const button = element('button', text, className);
  button.type = 'button';
  button.onclick = handler;
  return button;
}

export function notify(message, type = 'info', options = {}) {
  const node = element('div', undefined, type);
  if (options.scene) node.dataset.scene = options.scene;
  const label = element('span');
  node.append(label);
  async function dismiss() {
    if (!node.isConnected || node.classList.contains('leaving')) return;
    await leaveWindow(node);
    node.remove();
  }
  if (options.permanent || options.progress) {
    const close = element('button', '×');
    close.type = 'button';
    close.setAttribute('aria-label', '关闭通知');
    close.onclick = dismiss;
    node.append(close);
  }
  document.querySelector('#toasts').append(node);
  node.update = ({ message: text, pct }) => {
    if (text != null) message = text;
    const value = options.localize ? game.i18n.format(message, options.format) : message;
    label.textContent = String(value) + (Number.isFinite(pct) ? ' · ' + Math.round(pct * 100) + '%' : '');
    return node;
  };
  node.update(options);
  if (!options.permanent && !options.progress) setTimeout(dismiss, 4500);
  return node;
}

class FormDataExtended extends FormData {
  constructor(form, { dtypes = {}, disabled = false, readonly = true } = {}) {
    super();
    const values = new Map();
    for (const input of form.elements) {
      if (!input.name || !disabled && input.disabled || !readonly && input.readOnly ||
          ['button', 'submit', 'reset'].includes(input.type) || input.type === 'radio' && !input.checked) continue;
      const dtype = dtypes[input.name] || input.dataset.dtype;
      let value = input.value;
      if (input.type === 'checkbox') value = input.checked;
      else if (input.type === 'select-multiple') value = Array.from(input.selectedOptions, option => option.value);
      else if (dtype === 'Number' || ['number', 'range'].includes(input.type)) value = value === '' ? null : Number(value);
      else if (dtype === 'Boolean') value = value === 'true';
      else if (dtype === 'JSON') value = JSON.parse(value);
      this.append(input.name, value);
      values.set(input.name, value);
    }
    this.object = Object.fromEntries(values);
  }
}

export class ApplicationV2 extends EventTarget {
  static emittedEvents = ['render', 'close'];
  static LOCALIZATION_PREFIXES = [];
  static PARTS = {};
  static TABS = {};
  _doEvent(method, { async=true, hookName, hookResponse, args=[] }={}) {
    const finish = result => {
      if (hookName) Hooks.callAll(hookName, this, ...args, ...(hookResponse ? [result] : []));
      return result;
    };
    const value = method.apply(this,args);
    return async ? Promise.resolve(value).then(finish) : finish(value);
  }
  static get defaultOptions() { return { classes: [] }; }
  static DEFAULT_OPTIONS = { classes: [], actions: {}, window: { title: '' } };
  static RENDER_STATES = { NONE: 0, RENDERING: 1, RENDERED: 2, CLOSING: -2, CLOSED: -1 };
  constructor(options = {}) {
    super();
    const defaults = [];
    for (let type = this.constructor; type; type = Object.getPrototypeOf(type)) {
      if (Object.hasOwn(type, 'DEFAULT_OPTIONS')) defaults.unshift(type.DEFAULT_OPTIONS);
    }
    this.options = mergeObject(defaults.reduce((base, data) => mergeObject(base, data), {}), options);
    this.options.classes = [...new Set([...defaults, options].flatMap(data => data.classes || []))];
    this.id = this.options.id || `app-${randomID()}`;
    this.state = 0;
    this.children = new Set();
    this.position = { width: 'auto', height: 'auto', ...this.options.position };
    this.tabGroups = {};
    // Systems may supply their own array of tab descriptors and select a
    // different set on each render. Only initialize declared tab groups here.
    const tabs = this.constructor.TABS;
    for (const [group, config] of Object.entries(Array.isArray(tabs) ? {} : tabs)) {
      this.tabGroups[group] = config.initial ?? config.tabs?.[0]?.id ?? null;
    }
  }
  get title() { return game.i18n.localize(this.options.window?.title || this.options.title || ''); }
  get rendered() { return this.state === 2; }
  async _prepareContext() {
    if (Array.isArray(this.constructor.TABS)) return {};
    const groups = Object.keys(this.constructor.TABS);
    return groups.length === 1 ? { tabs: this._prepareTabs(groups[0]) } : {};
  }
  _prepareTabs(group) {
    const { tabs = [], labelPrefix } = this.constructor.TABS[group] || {};
    return Object.fromEntries(tabs.map(tab => {
      const active = this.tabGroups[group] === tab.id;
      const label = tab.label ?? (labelPrefix ? labelPrefix + '.' + tab.id : tab.id);
      return [tab.id, { ...tab, label, active, group, cssClass: active ? 'active' : '' }];
    }));
  }
  changeTab(tab, group, { force = false } = {}) {
    if (!force && this.tabGroups[group] === tab) return;
    this.tabGroups[group] = tab;
    this.#syncTab(tab, group);
  }
  #syncTab(tab, group) {
    for (const node of this.content?.querySelectorAll('[data-group][data-tab]') || []) {
      if (node.dataset.group !== group) continue;
      const active = node.dataset.tab === tab;
      node.classList.toggle('active', active);
      if (node.matches('[data-action="tab"], nav [data-tab]')) node.setAttribute('aria-selected', String(active));
      else if (node.classList.contains('tab') || node.getAttribute('role') === 'tabpanel') node.hidden = !active;
    }
  }
  async _preFirstRender() {}
  _configureRenderOptions(options) {
    options.window ??= {};
  }
  _onChangeForm(config, event) {
    if (config?.submitOnChange) return this._submitForm(event);
  }
  _attachFrameListeners() {}
  async _preRender() {}
  async _preClose() {}
  _onPosition() {}
  bringToFront() {
    if (!this.element) return;
    const apps = foundry.applications.instances;
    if (apps.contents.at(-1) === this) return;
    apps.delete(this.id);
    apps.set(this.id, this);
    let index = 10;
    for (const app of apps) app.element.style.zIndex = String(++index);
  }
  setPosition(changes = {}) {
    Object.assign(this.position, changes);
    if (!this.element) return this.position;
    const style = this.element.style;
    for (const [key, limit] of [['width', '94vw'], ['height', '88dvh']]) {
      const size = this.position[key];
      if (Number.isFinite(size)) style[key] = 'min(' + size + 'px,' + limit + ')';
      else if (changes[key] === 'auto') style[key] = '';
    }
    const rect = this.element.getBoundingClientRect();
    if (Number.isFinite(this.position.left) || Number.isFinite(this.position.top)) {
      this.position.left = Math.clamp(this.position.left ?? rect.left, 0, Math.max(0, innerWidth - rect.width));
      this.position.top = Math.clamp(this.position.top ?? rect.top, 0, Math.max(0, innerHeight - rect.height));
      Object.assign(style, { margin: '0', inset: 'auto', left: this.position.left + 'px', top: this.position.top + 'px' });
    }
    this._onPosition(this.position);
    return this.position;
  }
  _bindWindow(header) {
    this.element.addEventListener('pointerdown', () => this.bringToFront(), true);
    const bind = (handle, resize) => {
      let start;
      handle.onpointerdown = event => {
        if (event.button !== 0 || event.target.closest('button,a,input,select')) return;
        const { left, top, width, height } = this.element.getBoundingClientRect();
        start = { x: event.clientX, y: event.clientY, left, top, width, height };
        handle.setPointerCapture(event.pointerId);
      };
      handle.onpointermove = event => {
        if (!start || !handle.hasPointerCapture(event.pointerId)) return;
        const dx = event.clientX - start.x, dy = event.clientY - start.y;
        this.setPosition(resize ? { left: start.left, top: start.top, width: Math.max(260, start.width + dx), height: Math.max(150, start.height + dy) } :
          { left: start.left + dx, top: start.top + dy });
      };
      handle.onlostpointercapture = () => { start = null; };
    };
    if (this.options.window?.draggable !== false) bind(header, false);
    if (this.options.window?.resizable || this.options.resizable) {
      const handle = element('div', undefined, 'window-resize');
      this.element.append(handle);
      bind(handle, true);
    }
  }
  _onRender() {}
  _onFirstRender() {}
  _onClose() {}
  async renderChild(child, options = { force: true }) {
    child.parent = this;
    this.children.add(child);
    return child.render(options);
  }
  async _submitForm(event) {
    if (this instanceof DocumentSheetV2 && !this.isEditable) return;
    const config = this.options.form || {};
    const form = this.element;
    if (this.submitting || !form.reportValidity()) return;
    this.submitting = true;
    try {
      const data = new FormDataExtended(form);
      if (config.handler) await config.handler.call(this, event, form, data);
      else if (this.document && this.isEditable) await this.document.update(data.object);
      if (config.closeOnSubmit) await this.close();
    } finally { this.submitting = false; }
  }
  async _renderHTML() { return ''; }
  _replaceHTML(html, content) {
    if (typeof html === 'string') content.innerHTML = html;
    else content.replaceChildren(html);
  }
  async render(options = {}) {
    if (typeof options === 'boolean') options = { force: options };
    if (this.state === -2) return this;
    const first = !this.element;
    options = { ...options, isFirstRender: first };
    this._configureRenderOptions(options);
    const context = await this._prepareContext(options);
    if (first) await this._preFirstRender(context, options);
    await this._preRender(context, options);
    const html = await this._renderHTML(context, options);
    if (first) {
      const isForm = this.options.tag === 'form' || !this.options.tag && this.options.form?.submitOnChange;
      this.element = element(isForm ? 'form' : 'section', undefined, 'application');
      this.element.id = this.id;
      if (this instanceof DocumentSheetV2) this.element.classList.add('sheet');
      this.element.classList.add(...this.options.classes || []);
      const header = element('header', undefined, 'window-header');
      header.append(element('h2', this.title));
      for (const entry of this.options.window?.controls || []) {
        if ((typeof entry.visible === 'function' ? entry.visible.call(this) : entry.visible) === false) continue;
        const control = element('button', game.i18n.localize(entry.label || entry.action));
        control.type = 'button';
        control.dataset.action = entry.action;
        header.append(control);
      }
      header.append(action('关闭', () => this.close()));
      this.content = element('section', undefined, 'window-content');
      this.content.classList.add(...this.options.window?.contentClasses || []);
      if (isForm) {
        // The sandbox disallows browser form navigation. Dispatch via the application instead.
        this.element.addEventListener('submit', event => {
          event.preventDefault();
          this._submitForm(event);
        });
        this.element.addEventListener('click', event => {
          const button = event.target.closest('button,input');
          if (button?.type !== 'submit') return;
          event.preventDefault();
          this.element.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true, submitter: button }));
        });
        this.element.addEventListener('change', event => this._onChangeForm(this.options.form, event));
      }
      this.element.append(header, this.content);
      this._bindWindow(header);
      this.element.addEventListener('click', event => {
        const portrait = event.target.closest('img[data-edit]');
        if (portrait && this.isEditable && game.user.isGM) {
          const key = portrait.dataset.edit;
          return new FilePicker({ type: 'image', callback: path => this.document.update({ [key]: path }) }).browse();
        }
        const target = event.target.closest('[data-action]');
        const handler = this.options.actions?.[target?.dataset.action];
        if (target && typeof handler === 'function') {
          handler.call(this, event, target);
          if (target.matches('nav [data-group][data-tab].active')) {
            this.tabGroups[target.dataset.group] = target.dataset.tab;
            this.#syncTab(target.dataset.tab, target.dataset.group);
          }
        }
        else if (target?.dataset.action === 'tab') {
          event.preventDefault();
          this.changeTab(target.dataset.tab, target.dataset.group, { event });
        }
      });
      document.body.append(this.element);
      ui.windows[this.id] = this;
      this._attachFrameListeners();
    }
    await this._replaceHTML(html, this.content, options);
    if (this instanceof DocumentSheetV2) {
      this._preparePortraits(this.content);
      if (!this.isEditable) {
        for (const field of this.content.querySelectorAll('input[name], select[name], textarea[name]')) field.disabled = true;
      }
    }
    if (first || !options.background) this.bringToFront();
    this.element.querySelector('.window-header h2').textContent = this.title;
    // A subclass changeTab may start another render. Synchronize the DOM here
    // without treating a partial render as an explicit user navigation.
    for (const node of this.content.querySelectorAll('nav .active[data-group][data-tab]')) {
      this.tabGroups[node.dataset.group] ??= node.dataset.tab;
    }
    for (const [group, tab] of Object.entries(this.tabGroups)) this.#syncTab(tab, group);
    this.setPosition(options.position);
    this.state = 2;
    if (first) await this._onFirstRender?.(context, options);
    await this._onRender?.(context, options);
    this.dispatchEvent(new CustomEvent('render', { detail:{context,options} }));
    this.activateListeners?.($(this.content));
    for (const type of new Set(['ApplicationV2', this.constructor.name])) Hooks.callAll(`render${type}`, this, this.element, context, options);
    return this;
  }
  async close(options = {}) {
    if (!this.rendered) return this;
    if (await this._preClose(options) === false) return this;
    this.state = -2;
    this.parent?.children?.delete(this);
    await Promise.all(Array.from(this.children, child => child.close()));
    await leaveWindow(this.element, 'closing');
    for (const type of new Set(['ApplicationV2', this.constructor.name])) Hooks.callAll(`close${type}`, this, this.element, options);
    this.element.remove();
    this.element = null;
    foundry.applications.instances.delete(this.id);
    delete ui.windows[this.id];
    this.state = -1;
    await this._onClose?.(options);
    this.dispatchEvent(new CustomEvent('close', { detail:options }));
    return this;
  }
}

function canEditRecord(doc) {
  if (!game.linshe.authoring || !doc.canEditSheet) return false;
  // The story owns the investigator and handout data, including embedded pages.
  const record = doc.parent ?? doc;
  return record.documentName === 'Scene' || !record.getFlag('linshe', 'managed');
}

export class DocumentSheetV2 extends ApplicationV2 {
  constructor({ document, ...options }) {
    super(options);
    this.document = document;
  }
  get object() { return this.document; }
  get actor() { return this.document.documentName === 'Actor' ? this.document : undefined; }
  get item() { return this.document.documentName === 'Item' ? this.document : undefined; }
  get isEditable() {
    return this.options.editable !== false && canEditRecord(this.document);
  }
  _prepareSubmitData(event, form, formData, updateData = {}) {
    // A change event can originate in a sheet with many uninitialized fields.
    // Submit just that field unless a full submission was explicitly requested.
    const name = event.type === 'change' && event.target?.name;
    const values = name && Object.hasOwn(formData.object, name) ? { [name]: formData.object[name] } : formData.object;
    return mergeObject(mergeObject({}, values), updateData);
  }
  async _processSubmitData(event, form, data) {
    if (this.isEditable) return this.document.update(data);
  }
  _preparePortraits(content) {
    for (const image of content.querySelectorAll('img[data-edit]')) {
      const placeholder = () => {
        image.onerror = null;
        image.src = this.item ? './icons/item.svg' : './icons/actor.svg';
      };
      if (!image.getAttribute('src') || image.complete && !image.naturalWidth) placeholder();
      else image.onerror = placeholder;
    }
  }
  get title() {
    const doc = this.document;
    if (game.system.id === 'CoC7' && doc.documentName === 'Item' && ['skill','occupation','archetype','setup'].includes(doc.type)) {
      return ruleName('CoC7', doc.name);
    }
    return doc.name;
  }
  async _prepareContext(options) {
    return { ...await super._prepareContext(options), document: this.document, system: this.document.system, editable: this.isEditable };
  }
}

class ActorSheetV2 extends DocumentSheetV2 {
  static DEFAULT_OPTIONS = { tag: 'form', form: { submitOnChange: true, closeOnSubmit: false } };
  _onRender(context, options) {
    super._onRender(context, options);
    // Frameworks such as VTTForge bind their own declared configurations.
    if (this.constructor.DRAG_DROP?.length) return;
    const configs = this.options.dragDrop ?? [{ dragSelector: '[data-item-id], [data-effect-id]' }];
    for (const config of configs) {
      new DragDrop({
        ...config,
        permissions: { dragstart: () => this.document.visible, drop: () => this.isEditable, ...config.permissions },
        callbacks: { dragstart: e => this._onDragStart(e), drop: e => this._onDrop(e), ...config.callbacks },
      }).bind(this.element);
    }
  }
  _onDragStart(event) {
    const { itemId, effectId } = event.currentTarget.dataset;
    const doc = itemId ? this.actor.items.get(itemId) : this.actor.effects.get(effectId);
    if (doc) event.dataTransfer.setData('text/plain', JSON.stringify(doc.toDragData()));
  }
  async _onDrop(event) {
    const data = TextEditor.getDragEventData(event);
    if (!this.isEditable || typeof data?.uuid !== 'string') return null;
    if (!Hooks.call('dropActorSheetData', this.actor, this, data)) return null;
    const doc = await fromUuid(data.uuid);
    if (!doc?.visible || doc.documentName !== data.type) return null;
    return this._onDropDocument(event, doc);
  }
  _onDropDocument(event, doc) {
    switch (doc.documentName) {
      case 'Item': return this._onDropItem(event, doc);
      case 'Actor': return this._onDropActor(event, doc);
      case 'ActiveEffect': return this._onDropActiveEffect(event, doc);
      case 'Folder': return this._onDropFolder(event, doc);
      default: return null;
    }
  }
  _onDropActor() { return null; }
  async _onDropItem(event, item) {
    if (item.parent === this.actor) return this._onSortItem(event, item);
    const [created] = await this.actor.createEmbeddedDocuments('Item', [item.toObject()]);
    return created;
  }
  async _onSortItem(event, item) {
    const other = this.actor.items.get(event.target.closest('[data-item-id]')?.dataset.itemId);
    if (!other || item === other) return null;
    const items = this.actor.items.contents.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
    const index = items.indexOf(other);
    items.splice(items.indexOf(item), 1);
    items.splice(index, 0, item);
    await this.actor.updateEmbeddedDocuments('Item', items.map((entry, i) => ({ _id: entry.id, sort: (i + 1) * 100000 })));
    return item;
  }
  async _onDropActiveEffect(event, effect) {
    if (effect.parent === this.actor) return null;
    const [created] = await this.actor.createEmbeddedDocuments('ActiveEffect', [effect.toObject()]);
    return created;
  }
  async _onDropFolder(event, folder) {
    if (folder.type !== 'Item' || folder.inCompendium) return null;
    const entries = game.items.filter(item => item.visible && item.folder === folder);
    if (!entries.length) return null;
    await this.actor.createEmbeddedDocuments('Item', entries.map(item => item.toObject()));
    return folder;
  }
}

// The same reader handles an inventory link, a world item and a pack preview.
class ItemReader extends DocumentSheetV2 {
  get isEditable() { return false; }
  get title() {
    const name = ruleName(game.system.id, this.document.name);
    return name === this.document.name ? name : `${name} · ${this.document.name}`;
  }
  _renderHTML() {
    const item = this.document;
    if (!item.visible) throw new Error('当前席位不能访问此资料');
    const body = element('article', undefined, 'case-item item-reader');
    const system = item.system ?? {};
    const type = item.type === 'gear' ? '随身物品' : entryType('Item', item.type);
    const source = system.source?.value || system.source?.book || game.packs.get(item.pack)?.title;
    const spell = game.system.id === 'dnd5e' && item.type === 'spell';
    const level = Number.isFinite(system.level) ? (spell ? system.level ? `${system.level} 环` : '戏法' : `等级 ${system.level}`) : '';
    const labels = item.labels?.description;
    const owner = item.parent?.documentName === 'Actor' ? item.parent.name : '';
    if (item.img) {
      const image = element('img');
      image.alt = '';
      image.onerror = () => image.remove();
      image.src = item.img;
      body.append(image);
    }
    const count = Number.isFinite(system.quantity) ? '× ' + system.quantity : '';
    body.append(element('strong', [owner, type, count].filter(Boolean).join(' · ')));
    const info = [level, labels?.range, source].filter(Boolean);
    if (info.length) body.append(element('small', info.join(' · ')));
    const description = system.description?.value ?? system.description ?? item.description;
    if (typeof description === 'string') {
      const text = richText(description, { secrets: game.linshe.creating, rolls: false });
      // Resolve display labels as plain text only, never as HTML or a formula.
      const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
      const lookup = /\[\[lookup @labels\.description\.(\w+)( capitalize)?\]\]/g;
      while (walker.nextNode()) {
        const node = walker.currentNode;
        node.data = node.data.replace(lookup, (raw, key, capitalize) => {
          const label = labels?.[key];
          return typeof label === 'string' ? (capitalize ? label.capitalize() : label) : raw;
        });
      }
      body.append(text);
    }
    return body;
  }
}

class ItemSheetV2 extends DocumentSheetV2 {
  static DEFAULT_OPTIONS = { tag: 'form', form: { submitOnChange: true, closeOnSubmit: false } };
  get actor() { return this.item.actor; }
}

class DialogV2 extends ApplicationV2 {
  _renderHTML() {
    const root = element('div');
    const content = element('form');
    if (typeof this.options.content === 'string') content.innerHTML = this.options.content;
    else if (this.options.content) content.append(this.options.content);
    const footer = element('footer', undefined, 'form-footer flexrow');
    for (const option of this.options.buttons || []) {
      const button = action(game.i18n.localize(option.label || option.action), async event => {
        if (this.pending || !content.reportValidity()) return;
        this.pending = true;
        try {
          const result = option.callback ? await option.callback(event, button, this) : option.action;
          this.chosen = true;
          this.settle?.(result === undefined ? option.action : result);
          await this.close();
        } finally { this.pending = false; }
      }, option.default ? 'primary' : '');
      button.dataset.action = option.action;
      footer.append(button);
    }
    content.onsubmit = event => { event.preventDefault(); footer.querySelector('.primary')?.click(); };
    content.append(footer);
    root.append(content);
    return root;
  }
  async _onClose() {
    if (!this.chosen) {
      if (this.options.rejectClose) this.cancel?.(new Error('对话框已关闭'));
      else this.settle?.(null);
    }
    await this.options.close?.(this);
  }
  static wait(options) {
    return new Promise((resolve, reject) => {
      const dialog = new this(options);
      dialog.settle = resolve;
      dialog.cancel = reject;
      dialog.render(true).then(() => options.render?.(null, dialog)).catch(reject);
    });
  }
  static confirm({ yes, no, ...options } = {}) {
    return this.wait({ ...options, buttons: [
      { action: 'yes', label: '确认', callback: () => true, ...yes },
      { action: 'no', label: '取消', callback: () => false, default: true, ...no },
    ] });
  }
  static prompt({ ok, ...options } = {}) {
    return this.wait({ ...options, buttons: [{ action: 'ok', label: '确认', default: true, ...ok }] });
  }
}

class FormApplication extends ApplicationV2 {
  static _customElements = [];
  constructor(object = {}, options = {}) {
    super({ ...new.target.defaultOptions, ...options });
    this.object = object;
  }
  getData() { return { object: this.object, options: this.options }; }
  _prepareContext() { return this.getData(); }
  _renderHTML(context) { return renderTemplate(this.template || this.options.template, context); }
  activateListeners(html) {
    this.form = html.find('form')[0];
    html.on('click', '[type=submit]', async event => {
      event.preventDefault();
      if (!this.form?.reportValidity()) return;
      await this._updateObject(event, Object.fromEntries(new FormData(this.form)));
      if (this.options.closeOnSubmit !== false) await this.close();
    });
  }
}

class LegacySheet extends DocumentSheetV2 {
  static get defaultOptions() { return { classes: [], tabs: [] }; }
  constructor({ document, ...options }) {
    super({ ...new.target.defaultOptions, ...options, document });
  }
  getData() {
    const data = this.document.toObject(false);
    return { data, actor: this.actor && data, item: this.item && data, document: this.document, editable: this.isEditable,
      owner: this.isEditable, items: data.items || [], effects: data.effects || [], system: data.system, cssClass: this.isEditable ? 'editable' : 'locked' };
  }
  _prepareContext() { return this.getData(); }
  _renderHTML(context) { return renderTemplate(this.template, context); }
  activateListeners(html) {
    html.off();
    for (const group of this.options.tabs) {
      const links = html.find(`${group.navSelector} [data-tab]`);
      const panes = html.find(`${group.contentSelector} > [data-tab]`);
      const show = key => {
        links.each((_index, link) => link.classList.toggle('active', link.dataset.tab === key));
        panes.each((_index, pane) => { pane.hidden = pane.dataset.tab !== key; });
      };
      links.on('click', event => show(event.currentTarget.dataset.tab));
      show(group.initial);
    }
    html.on('change', '[name]', async event => {
      if (!this.isEditable) return;
      const input = event.currentTarget;
      const value = input.type === 'checkbox' ? input.checked : input.dataset.dtype === 'Number' || input.type === 'number' ? Number(input.value) : input.value;
      await this.document.update({ [input.name]: value });
      await this.render();
    });
  }
}

class Tour {
  constructor(config = {}) { this.config = config; this.stepIndex = -1; }
  get steps() { return this.config.steps || []; }
  get currentStep() { return this.steps[this.stepIndex]; }
  get status() { return this.stepIndex < 0 ? 'unstarted' : this.stepIndex >= this.steps.length ? 'completed' : 'in-progress'; }
  async start() { return this.progress(Math.max(0, this.stepIndex)); }
  async next() { return this.progress(this.stepIndex + 1); }
  async previous() { return this.progress(Math.max(0, this.stepIndex - 1)); }
  async exit() { await this.dialog?.close(); this.dialog = null; }
  async reset() { await this.exit(); this.stepIndex = -1; }
  async progress(index) {
    await this.exit();
    this.stepIndex = index;
    const step = this.currentStep;
    if (!step) return;
    await this._preStep?.();
    const dialog = this.dialog = new ApplicationV2({ window: { title: game.i18n.localize(step.title || this.config.title) } });
    dialog._renderHTML = () => {
      const body = element('section');
      body.append(element('p', game.i18n.localize(step.content)));
      if (index) body.append(action('上一步', () => this.previous()));
      body.append(action(index + 1 < this.steps.length ? '下一步' : '完成', () => this.next()));
      return body;
    };
    return dialog.render(true);
  }
}

export function registerApplications(defaultSheet, quickSheet) {
  window.addEventListener('resize', () => {
    for (const app of foundry.applications.instances) app.setPosition();
  });
  const sheets = new Map(), instances = new WeakMap();
  // Refresh only open sheets for the document and its owners. Multiple changes
  // to siblings within a single batch share a redraw.
  const pending = new Set();
  function redraw(doc, options) {
    if (options?.render === false) return;
    for (let current = doc; current; current = current.parent) {
      const sheet = instances.get(current);
      if (!sheet?.rendered || pending.has(sheet) || !options?.remote && (sheet instanceof LegacySheet || sheet.constructor === defaultSheet)) continue;
      pending.add(sheet);
      queueMicrotask(async () => {
        pending.delete(sheet);
        if (!sheet.rendered) return;
        try {
          const active = document.activeElement;
          const name = sheet.element.contains(active) && active.name;
          const scroll = sheet.content.scrollTop;
          await sheet.render({ background: true });
          if (!sheet.rendered) return;
          sheet.content.scrollTop = scroll;
          if (name && document.activeElement === document.body) sheet.element.elements?.namedItem(name)?.focus?.({ preventScroll: true });
        } catch (error) { Hooks.onError('刷新文档', error); }
      });
    }
  }
  Hooks.on('updateUser', (user, changes, options) => {
    if (!user.isSelf || !options.remote || !('flags' in changes || 'character' in changes)) return;
    for (const app of foundry.applications.instances) {
      if (app instanceof DocumentSheetV2 && ['Actor', 'Item'].includes(app.document.documentName)) redraw(app.document, options);
    }
  });
  for (const type of ['Actor', 'Item', 'ActiveEffect']) {
    Hooks.on('create' + type, redraw);
    Hooks.on('update' + type, (doc, changes, options) => redraw(doc, options));
    Hooks.on('delete' + type, (doc, options) => {
      const sheet = instances.get(doc);
      if (sheet?.rendered) sheet.close();
      redraw(doc.parent, options);
    });
  }
  class DocumentSheetConfig extends ApplicationV2 {
    static registerSheet(type, scope, sheet, options = {}) {
      const name = type.documentName;
      const entries = sheets.get(name) || [];
      entries.push({ scope, sheet, ...options });
      for (const subtype of options.types ?? ['base']) {
        const mapping = CONFIG[name].sheetClasses[subtype] ??= Object.create(null);
        mapping[scope + '.' + sheet.name] = { cls: sheet, label: options.label, default: Boolean(options.makeDefault) };
      }
      sheets.set(name, entries);
    }
    static unregisterSheet(type, scope, sheet) {
      for (const mapping of Object.values(CONFIG[type.documentName].sheetClasses)) delete mapping[scope + '.' + sheet.name];
      sheets.set(type.documentName, (sheets.get(type.documentName) || []).filter(entry => entry.scope !== scope || entry.sheet !== sheet));
    }
  }
  game.sheetFor = document => {
    if (!instances.has(document)) {
      const available = (sheets.get(document.documentName) || []).filter(entry => !entry.types || entry.types.includes(document.type));
      const selected = available.findLast(entry => entry.makeDefault) || available[0];
      const useQuick = game.system.id === 'dnd5e' && game.system.version?.startsWith('6.') &&
        document.documentName === 'Actor' && document.type === 'character' && selected?.scope === 'dnd5e';
      const editing = canEditRecord(document);
      let Sheet = useQuick ? quickSheet : selected?.sheet || defaultSheet;
      if (!editing && document.documentName === 'Item') Sheet = ItemReader;
      if (!editing && ['JournalEntry', 'JournalEntryPage'].includes(document.documentName)) Sheet = defaultSheet;
      instances.set(document, new Sheet(editing ? { document } : { document, editable: false }));
    }
    return instances.get(document);
  };
  foundry.applications = {
    detached:document,
    instances: new Collection(), ApplicationV2,
    ui: { Hotbar },
    api: { ApplicationV2, DocumentSheetV2, HandlebarsApplicationMixin, DialogV2 },
    fields: { FormDataExtended },
    handlebars: { loadTemplates, renderTemplate, getTemplate },
    sheets: { ActorSheetV2, ItemSheetV2, RegionBehaviorConfig: defaultSheet },
    apps: { DocumentSheetConfig },
  };
  for (const type of [Actor, Item]) {
    window[`${type.documentName}s`] = class extends Collection {
      static registerSheet(...args) { return DocumentSheetConfig.registerSheet(type, ...args); }
      static unregisterSheet(...args) { return DocumentSheetConfig.unregisterSheet(type, ...args); }
    };
  }
  class Compendium extends ApplicationV2 {
    constructor(collection, options) { super(options); this.collection = collection; }
    _onSearchFilter(event, query, pattern, html) {
      for (const row of html.querySelectorAll('[data-document-id]')) row.hidden = !pattern.test(row.textContent);
    }
    async _renderHTML() {
      const body = element('div');
      for (const doc of await this.collection.getDocuments()) {
        const button = action(entryName(this.collection, doc.name), () => doc.sheet.render(true));
        button.dataset.documentId = doc.id;
        body.append(button);
      }
      return body;
    }
  }
  registerTextEditor();
  const tooltip = element('div', undefined, 'table-tooltip');
  tooltip.setAttribute('role', 'tooltip');
  tooltip.id = 'tooltip';
  tooltip.hidden = true;
  document.body.append(tooltip);
  game.tooltip = {
    tooltip,
    activate(target, { text, html } = {}) {
      if (!target?.isConnected) return;
      this.deactivate();
      this.element = target;
      if (html) {
        const template = element('template');
        template.innerHTML = html;
        tooltip.textContent = template.content.textContent.trim();
      } else tooltip.textContent = game.i18n.localize(text ?? target.dataset.tooltip ?? '');
      if (!tooltip.textContent) return;
      tooltip.hidden = false;
      tooltip.classList.add('active');
      const rect = target.getBoundingClientRect();
      tooltip.style.left = Math.max(4, Math.min(rect.left, innerWidth - tooltip.offsetWidth - 5)) + 'px';
      tooltip.style.top = (rect.bottom + 8 + tooltip.offsetHeight < innerHeight ? rect.bottom + 8 :
        Math.max(4, rect.top - tooltip.offsetHeight - 8)) + 'px';
      target.addEventListener('pointerleave', this.hide, { once: true });
    },
    hide: () => game.tooltip.deactivate(),
    deactivate() {
      this.element?.removeEventListener('pointerleave', this.hide);
      this.element = null;
      tooltip.hidden = true;
      tooltip.classList.remove('active');
    },
  };
  document.addEventListener('pointerdown', game.tooltip.hide);
  document.addEventListener('scroll', game.tooltip.hide, true);
  CONFIG.JournalEntry.sheetClasses.base = { 'core.JournalEntrySheet': { cls: class JournalEntrySheet extends defaultSheet {} } };
  DocumentSheetConfig.registerSheet(JournalEntry, 'core', CONFIG.JournalEntry.sheetClasses.base['core.JournalEntrySheet'].cls);
  foundry.applications.sidebar = { Sidebar, apps: { Compendium } };
  foundry.appv1 = { sheets: { ActorSheet: LegacySheet, ItemSheet: LegacySheet } };
  foundry.documents.collections = { Actors, Items };
  foundry.applications.ux ??= {};
  foundry.applications.ux.FormDataExtended = FormDataExtended;
  foundry.nue = { Tour };
  game.tours = new Collection();
  game.tours.register = (scope, name, tour) => {
    tour.namespace = scope;
    tour.id = name;
    game.tours.set(scope + '.' + name, tour);
    return tour;
  };
  Object.assign(window, { Application: ApplicationV2, FormApplication, FormDataExtended, DocumentSheetConfig, ActorSheet: LegacySheet, ItemSheet: LegacySheet,
    loadTemplates, renderTemplate, getTemplate });
  Handlebars.registerHelper({
    selectOptions: (choices, { hash }) => {
      const selected = new Set([hash.selected ?? []].flat().map(String));
      const rows = Object.entries(choices ?? {}).map(([id, item]) => {
        const value = hash.valueAttr ? item?.[hash.valueAttr] : Array.isArray(choices) ? item?.value ?? item : id;
        const label = hash.labelAttr ? item?.[hash.labelAttr] : item?.label ?? item;
        return [String(value), String(hash.localize ? game.i18n.localize(label) : label)];
      });
      if (hash.sort) rows.sort((a, b) => a[1].localeCompare(b[1]));
      if (hash.blank != null) rows.unshift(['', hash.blank]);
      return new Handlebars.SafeString(rows.map(([value, text]) =>
        new Option(text, value, selected.has(value)).outerHTML).join(''));
    },
    localize: (key, options) => game.i18n.format(key, options.hash),
    numberFormat: (value, { hash }) => `${hash.sign && value >= 0 ? '+' : ''}${Number(value).toFixed(hash.decimals || 0)}`,
    checked: value => value ? 'checked' : '',
    disabled: value => value ? 'disabled' : '',
    readonly: value => value ? 'readonly' : '',
    ifThen: (condition, yes, no) => condition ? yes : no,
    eq: (left, right) => left === right,
    ne: (left, right) => left !== right,
    gt: (left, right) => left > right,
    gte: (left, right) => left >= right,
    lt: (left, right) => left < right,
    lte: (left, right) => left <= right,
    and: (...args) => args.slice(0, -1).every(Boolean),
    or: (...args) => args.slice(0, -1).some(Boolean),
    not: value => !value,
    concat: (...parts) => parts.slice(0, -1).join(''),
    editor: (value, { hash }) => {
      const input = element('textarea');
      input.name = hash.target;
      input.textContent = value;
      return new Handlebars.SafeString(input.outerHTML);
    },
  });
}
