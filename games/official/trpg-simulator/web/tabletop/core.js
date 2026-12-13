export function randomID(length = 16) {
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  return Array.from(crypto.getRandomValues(new Uint8Array(length)), byte => alphabet[byte % alphabet.length]).join('');
}

export function deepClone(value) {
  if (!value || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(deepClone);
  if (value instanceof Date) return new Date(value);
  if (Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null) return value;
  return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, deepClone(child)]));
}
const forbidden = new Set(['__proto__', 'constructor', 'prototype']);
export function getProperty(object, path) {
  if (path == null) return undefined;
  return path.split('.').reduce((value, key) => forbidden.has(key) ? undefined : value?.[key], object);
}

export function setProperty(object, path, value) {
  const keys = path.split('.');
  if (keys.some(key => forbidden.has(key))) throw new Error('属性路径不可用');
  const last = keys.pop();
  for (const key of keys) {
    if (!Object.hasOwn(object, key) || !object[key] || typeof object[key] !== 'object') object[key] = {};
    object = object[key];
  }
  if (last.startsWith('-=')) return delete object[last.slice(2)];
  if (object[last] === value) return false;
  object[last] = value;
  return true;
}

export function mergeObject(original, changes = {}, { inplace = true, overwrite = true, recursive = true } = {}) {
  const result = inplace ? original : deepClone(original);
  for (const [key, value] of Object.entries(changes)) {
    const previous = getProperty(result, key);
    if (value instanceof ForcedDeletion) {
      const keys = key.split('.');
      const last = keys.pop();
      setProperty(result, [...keys, '-=' + last].join('.'), null);
    } else if (recursive && value && Object.getPrototypeOf(value) === Object.prototype) {
      const base = previous && Object.getPrototypeOf(previous) === Object.prototype ? previous : {};
      setProperty(result, key, mergeObject(base, value, { overwrite }));
    } else if (overwrite || previous === undefined) setProperty(result, key, value);
  }
  return result;
}

export function flattenObject(data, prefix = '', result = {}) {
  for (const [key, value] of Object.entries(data)) {
    if (value && Object.getPrototypeOf(value) === Object.prototype && Object.keys(value).length) {
      flattenObject(value, `${prefix}${key}.`, result);
    } else result[prefix + key] = value;
  }
  return result;
}

export class Collection extends Map {
  get contents() { return [...this.values()]; }
  [Symbol.iterator]() { return this.values(); }
  get(key, { strict = false } = {}) {
    if (strict && !this.has(key)) throw new Error(`找不到文档 ${key}`);
    return super.get(key);
  }
  getName(name) { return this.find(entry => entry.name === name); }
  find(predicate) { return this.contents.find(predicate); }
  filter(predicate) { return this.contents.filter(predicate); }
  map(mapper) { return this.contents.map(mapper); }
  reduce(...args) { return this.contents.reduce(...args); }
  some(predicate) { return this.contents.some(predicate); }
  every(predicate) { return this.contents.every(predicate); }
  toJSON() { return this.map(entry => entry.toJSON?.() ?? entry); }
}

export class Hooks {
  static events = Object.create(null);
  static sequence = 0;
  static on(event, fn, { once = false } = {}) {
    const id = ++this.sequence;
    (this.events[event] ??= []).push({ id, fn, once });
    return id;
  }
  static once(event, fn) { return this.on(event, fn, { once: true }); }
  static off(event, target) {
    this.events[event] = (this.events[event] || []).filter(listener => listener.id !== target && listener.fn !== target);
  }
  static *dispatch(event, args) {
    for (const listener of [...this.events[event] || []]) {
      if (listener.once) this.off(event, listener.id);
      try {
        const result = listener.fn(...args);
        result?.catch?.(error => this.onError(event, error));
        yield result;
      } catch (error) { this.onError(event, error); }
    }
  }
  static call(event, ...args) {
    for (const result of this.dispatch(event, args)) if (result === false) return false;
    return true;
  }
  static callAll(event, ...args) {
    Array.from(this.dispatch(event, args));
    return true;
  }
  static onError(location, error) {
    console.error(location, error);
    globalThis.ui?.notifications.error(`${location} · ${error.message}`);
  }
}

export function isNewerVersion(first, second) {
  const left = String(first).split('.'), right = String(second).split('.');
  for (let index = 0; index < Math.max(left.length, right.length); index++) {
    const diff = (parseInt(left[index]) || 0) - (parseInt(right[index]) || 0);
    if (diff) return diff > 0;
  }
  return false;
}

export class ForcedDeletion {}
export function diffObject(before, after, { inner = false, deletionKeys = false } = {}) {
  const delta = {};
  const plain = v => v && typeof v === 'object' && [null,Object.prototype].includes(Object.getPrototypeOf(v));
  for (const [key, value] of Object.entries(after)) {
    if (forbidden.has(key) || inner && !Object.hasOwn(before,key)) continue;
    const old = before[key];
    if (Object.is(value, old)) continue;
    if (plain(value) && plain(old)) {
      const nested = diffObject(old, value, { inner, deletionKeys });
      if (Object.keys(nested).length) delta[key] = nested;
    } else if (!Array.isArray(value) || !Array.isArray(old) || JSON.stringify(value) !== JSON.stringify(old)) {
      delta[key] = deepClone(value);
    }
  }
  if (deletionKeys) for (const key of Object.keys(before)) {
    if (!forbidden.has(key) && !Object.hasOwn(after,key)) delta['-=' + key] = null;
  }
  return delta;
}
export class Color extends Number {
  static from(value) {
    if (Array.isArray(value)) return this.fromRGB(value);
    if (typeof value === 'string' && value.startsWith('#')) {
      const raw = value.slice(1);
      return new this(Number('0x' + (raw.length === 3 ? raw.replace(/./g,'$&$&') : raw)));
    }
    return new this(value);
  }
  static fromRGB(rgb) {
    return new this(rgb.slice(0,3).reduce((n,v) => n*256 + Math.round(Math.clamp(v,0,1)*255),0));
  }
  get valid() { return Number.isInteger(+this) && this >= 0 && this <= 0xffffff; }
  get css() { return '#' + (+this).toString(16).padStart(6,'0'); }
  get rgb() { return [16,8,0].map(shift => ((this >> shift) & 255)/255); }
  toString(radix) { return radix ? super.toString(radix) : this.css; }
}
export const utils = {
  getType: value => value === null ? 'null' : typeof value === 'object' ? Object.prototype.toString.call(value).slice(8,-1) : typeof value,
  Color,
  invertObject: object => Object.fromEntries(Object.entries(object).map(([key,value]) => [value,key])),
  isPlainObject: value => value != null && [Object.prototype,null].includes(Object.getPrototypeOf(value)),
  isSubclass: (type,base) => typeof type === 'function' && typeof base === 'function' && (type === base || type.prototype instanceof base),
  isElementInstanceOf: (el,type) => el instanceof type,
  parseHTML(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const elements = template.content.children;
    return elements.length > 1 ? elements : elements.item(0);
  },
  debounce(fn, delay) {
    let timer;
    return function(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this,args), delay);
    };
  },
  objectEntries: value => value instanceof Map ? [...value.entries()] : Object.entries(value),
  objectKeys: value => value instanceof Map ? [...value.keys()] : Object.keys(value),
  objectValues: value => value instanceof Map ? [...value.values()] : Object.values(value),
  *iterateEntries(value) { yield* utils.objectEntries(value); },
  *iterateValues(value) { yield* utils.objectValues(value); },
  logCompatibilityWarning: message => console.warn(message),
  diffObject,
  randomID, Collection, getProperty, setProperty, mergeObject, deepClone,
  duplicate: value => value === undefined ? undefined : JSON.parse(JSON.stringify(value)),
  flattenObject, expandObject: data => mergeObject({}, data), isNewerVersion,
  hasProperty: (object, path) => getProperty(object, path) !== undefined,
  isEmpty: object => !object || (object instanceof Map ? !object.size : !Object.keys(object).length),
};

export { Roll } from './dice.js';
// Compatibility helpers are scoped to the tabletop frame.
function defineHelper(target, name, value) {
  if (!(name in target)) Object.defineProperty(target, name, { value, configurable: true, writable: true });
}
defineHelper(Number, 'isNumeric', value => (typeof value === 'number' || typeof value === 'string' && value.trim() !== '') && Number.isFinite(Number(value)));
defineHelper(Math, 'clamp', (value, min, max) => Math.min(max, Math.max(min, value)));
defineHelper(Number.prototype, 'between', function(min, max, inclusive = true) {
  return inclusive ? this >= min && this <= max : this > min && this < max;
});
for (const name of ['some','every','find']) {
  defineHelper(Set.prototype, name, function(...args) { return [...this][name](...args); });
}
defineHelper(Array.prototype, 'filterJoin', function(separator=' ') { return this.filter(Boolean).join(separator); });
defineHelper(Set.prototype, 'first', function() { return this.values().next().value; });
defineHelper(Set.prototype, 'reduce', function(...args) { return [...this].reduce(...args); });
defineHelper(Set.prototype, 'map', function(...args) { return [...this].map(...args); });
defineHelper(Set.prototype, 'filter', function(...args) { return new Set([...this].filter(...args)); });
defineHelper(Set.prototype, 'intersects', function(other) {
  const [smaller, larger] = this.size <= other.size ? [this, other] : [other, this];
  for (const item of smaller) if (larger.has(item)) return true;
  return false;
});
defineHelper(Number.prototype, 'toNearest', function(multiple=1, method='round') {
  if (!['round','ceil','floor','trunc'].includes(method)) throw new RangeError('取整模式无效');
  return multiple ? Number((Math[method](+this / multiple) * multiple).toPrecision(15)) : +this;
});
defineHelper(Number.prototype, 'signedString', function() { return this >= 0 ? '+' + this : String(this); });
defineHelper(Number.prototype, 'paddedString', function(digits) {
  const sign = this < 0 ? '-' : '';
  return sign + String(Math.abs(this)).padStart(digits, '0');
});
defineHelper(String.prototype, 'slugify', function({strict=false}={}) {
  const value = this.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'');
  return value.replace(strict ? /[^a-z0-9]+/g : /[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'');
});
defineHelper(String.prototype, 'capitalize', function() { return this.charAt(0).toUpperCase() + this.slice(1); });
defineHelper(String.prototype, 'titleCase', function() { return this.replace(/\S+/g, word => word.capitalize()); });
defineHelper(Array, 'fromRange', (count, start = 0) => Array.from({ length: count }, (_, index) => start + index));
