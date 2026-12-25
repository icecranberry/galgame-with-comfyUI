import { ruleName } from './rules-zh.js';

export class ContextMenu {
  static current;
  constructor(container,selector,items,options={}) {
    this.element = container;
    this.selector = selector;
    this.menuItems = items;
    this.options = options;
    this.eventName = options.eventName || 'contextmenu';
    this.bind();
  }
  bind() {
    this.binding?.abort();
    this.binding = new AbortController();
    this.element.addEventListener(this.eventName,event=>{
      const target = event.target.closest(this.selector);
      if (!target || !this.element.contains(target)) return;
      event.preventDefault();
      event.stopPropagation();
      this.render(target,{event});
    },{signal:this.binding.signal});
  }
  render(target,options={}) {
    ContextMenu.current?.close();
    this.options.onOpen?.(target);
    const menu = document.createElement('nav');
    menu.id = 'context-menu';
    menu.style.cssText = 'position:fixed;z-index:100000;display:grid;max-height:80vh;overflow:auto;padding:5px;background:#142634;border:1px solid #b59c72;border-radius:6px;box-shadow:0 7px 30px #0008';
    for (const item of this.menuItems) {
      if (typeof item.condition==='function' ? !item.condition(target) : item.condition===false) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = game.i18n.localize(item.name);
      button.onclick = () => { this.close(); item.callback(target); };
      menu.append(button);
    }
    if (!menu.childElementCount) return;
    this.target = target;
    this.menu = menu;
    ContextMenu.current = this;
    document.body.append(menu);
    this._setPosition(menu,target,options);
    this.listeners = new AbortController();
    const opts = {capture:true,signal:this.listeners.signal};
    document.addEventListener('pointerdown',e=>{ if (!menu.contains(e.target)) this.close(); },opts);
    document.addEventListener('keydown',e=>{ if (e.key==='Escape') { e.stopImmediatePropagation(); this.close(); } },opts);
  }
  _setPosition(...args) { return this._setFixedPosition(...args); }
  _setFixedPosition(menu,target,{event}={}) {
    const r = target.getBoundingClientRect();
    menu.style.left = Math.max(0,Math.min(event?.clientX ?? r.left,innerWidth-menu.offsetWidth))+'px';
    menu.style.top = Math.max(0,Math.min(event?.clientY ?? r.bottom,innerHeight-menu.offsetHeight))+'px';
  }
  close() {
    this.listeners?.abort();
    this.menu?.remove();
    if (ContextMenu.current===this) {
      ContextMenu.current = null;
      this.options.onClose?.(this.target);
    }
  }
}

export class Tabs {
  constructor({navSelector,contentSelector,initial,callback,group}={}) {
    Object.assign(this,{navSelector,contentSelector,active:initial,callback,group});
  }
  bind(html) {
    this.binding?.abort();
    this.binding = new AbortController();
    this._nav = html.querySelector(this.navSelector);
    this._content = this.contentSelector ? html.querySelector(this.contentSelector) : html;
    if (!this._nav || !this._content) return;
    this.group ??= this._nav.dataset.group;
    this._nav.addEventListener('click',event=>{
      const item = event.target.closest('[data-tab]');
      if (!item) return;
      event.preventDefault();
      this.activate(item.dataset.tab,{triggerCallback:true,event});
    },{signal:this.binding.signal});
    this.activate(this.active ?? this._nav.querySelector('[data-tab]')?.dataset.tab);
  }
  activate(tab,{triggerCallback=false,event=null}={}) {
    if (!tab || !this._nav) return;
    this.active = tab;
    for (const item of this._nav.querySelectorAll('[data-tab]')) item.classList.toggle('active',item.dataset.tab===tab);
    for (const item of this._content.querySelectorAll('.tab[data-tab]')) {
      if (this.group && item.dataset.group && this.group!==item.dataset.group) continue;
      item.classList.toggle('active',item.dataset.tab===tab);
      item.hidden = item.dataset.tab!==tab;
    }
    if (triggerCallback) this.callback?.(event,this,tab);
  }
}

export class TooltipManager {
  static get implementation() { return this; }
  static TOOLTIP_DIRECTIONS = { LEFT:'LEFT', RIGHT:'RIGHT', UP:'UP', DOWN:'DOWN', CENTER:'CENTER' };
  static TOOLTIP_MARGIN_PX = 5;
}

// The sandbox allows images but not the inlined SVG fetches used by the 5e
// browser. Adapt its detached template before custom elements connect.
export function prepareCompendiumBrowserPart(id, node) {
  if (id === 'tabs') {
    node.classList.remove('tabs-left');
    node.style.cssText = 'position:static;grid-column:1/-1;grid-row:1;z-index:auto;flex-flow:row wrap;width:auto;background:transparent;gap:3px';
    for (const link of node.querySelectorAll('[data-tab]')) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.textContent = link.getAttribute('aria-label') || link.dataset.tab;
      Object.assign(tab.dataset, link.dataset);
      tab.classList.toggle('active', link.classList.contains('active'));
      tab.style.cssText = 'font-size:13px;padding:5px 7px;flex:1 0 auto';
      link.replaceWith(tab);
    }
  }
  if (id === 'header') {
    const toggle = node.querySelector('.mode-toggle');
    if (toggle) toggle.style.width = 'max-content';
  }
  // Some filter labels come from the class or spell list document itself.
  for (const label of node.querySelectorAll('.filter-choice label')) {
    const name = label.textContent.trim();
    const localized = ruleName('dnd5e', name);
    if (localized !== name) label.textContent = localized;
  }
  for (const icon of node.querySelectorAll('dnd5e-icon')) {
    if (icon.closest('.filter-range')) icon.replaceWith('–');
  }
  for (const group of node.querySelectorAll('.filter-range .form-fields')) {
    group.style.cssText = 'display:flex;align-items:center;gap:4px';
    for (const input of group.querySelectorAll('input')) input.style.minWidth = '0';
  }
}

export class AbstractFormInputElement extends HTMLElement {
  static formAssociated = true;
  constructor() {
    super();
    this._internals = this.attachInternals();
  }
  get name() { return this.getAttribute('name') || ''; }
  set name(v) { this.setAttribute('name',v); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { this.toggleAttribute('disabled',!!v); }
  get editable() { return !this.matches(':disabled') && !this.hasAttribute('readonly'); }
  formDisabledCallback(disabled) { this._toggleDisabled(disabled || !this.editable); }
  _toggleDisabled(disabled) { this._internals.ariaDisabled = String(disabled); }
  get value() { return this._getValue(); }
  set value(v) {
    const previous = this.value;
    this._setValue(v);
    if (!this.isConnected) return;
    this._refresh();
    if (!Object.is(previous, this.value)) this.dispatchEvent(new Event('change', { bubbles: true }));
  }
  _getValue() { return this._value; }
  _setValue(v) { this._value = v; this._internals.setFormValue(typeof v==='string' ? v : JSON.stringify(v)); }
  _refresh() {}
  connectedCallback() {
    if (this._initialized) return;
    this._initialized = true;
    const children = this._buildElements?.() ?? [];
    this.append(...children);
    this._activateListeners?.();
    this._refresh();
  }
}
