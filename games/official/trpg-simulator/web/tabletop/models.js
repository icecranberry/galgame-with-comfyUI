import { deepClone, mergeObject, getProperty, setProperty } from './core.js';

class DataField {
  static get _defaults() { return {}; }
  initialize(value, model, options) { return prepareField(this,value,model,options); }
  constructor(options = {}) {
    this.options = options;
    this.nullable = options.initial === null;
    Object.assign(this, options);
  }
  getInitialValue(data) { return typeof this.initial === 'function' ? this.initial(data) : deepClone(this.initial); }
  clean(value, data) {
    if (value === undefined || value === null && !this.nullable) {
      value = this.getInitialValue(data);
    }
    if (value === null && this.nullable || value === undefined && !this.required) return value;
    if (value == null) throw new Error(`${this.name} 缺少必填值`);
    const result = this.cast(value);
    const choices = typeof this.choices === 'function' ? this.choices() : this.choices;
    if (choices && !(Array.isArray(choices) ? choices.includes(result) : Object.hasOwn(choices, result))) throw new Error(`${this.name} 选项无效`);
    if (this.options.validate?.(result) === false) throw new Error(`${this.name} 未通过校验`);
    return result;
  }
  cast(value) { return value; }
}
class NumberField extends DataField {
  constructor(options) { super({ initial: 0, ...options }); }
  cast(value) {
    const number = Number(value);
    if (this.persisted === false && number === this.initial && Math.abs(number) === Infinity) return number;
    if (!Number.isFinite(number) || this.integer && !Number.isInteger(number) ||
        number < this.min || number > this.max) throw new Error(`${this.name} 数值超出范围`);
    return number;
  }
}
class StringField extends DataField {
  constructor(options) { super({ initial: '', ...options }); }
  cast(value) {
    const text = String(value);
    if (this.blank === false && !text.trim()) throw new Error(`${this.name} 不可为空`);
    return text;
  }
}
class BooleanField extends DataField {
  constructor(options) { super({ initial: false, ...options }); }
  cast(value) { return ![false, 0, '0', 'false', ''].includes(value); }
}
class ObjectField extends DataField {
  constructor(options) { super({ initial: {}, ...options }); }
  cast(value) {
    if (typeof value !== 'object' || Array.isArray(value)) throw new Error(`${this.name} 需要对象`);
    return deepClone(value);
  }
}
class SchemaField extends ObjectField {
  extendFields(fields) {
    for (const [key,field] of Object.entries(fields)) {
      field.name = key;
      this.fields[key] = field;
    }
    return this;
  }
  constructor(fields, options) {
    super(options);
    this.fields = fields;
    for (const [key, field] of Object.entries(fields)) field.name = key;
  }
  get(key) { return this.fields[key]; }
  getField(path) {
    let field = this;
    for (const key of Array.isArray(path) ? path : String(path).split('.')) {
      if (field instanceof EmbeddedDataField) field = field.model.schema;
      field = field instanceof SchemaField ? field.get(key) : field?.element;
      if (!field) return undefined;
    }
    return field;
  }
  keys() { return Object.keys(this.fields); }
  values() { return Object.values(this.fields); }
  entries() { return Object.entries(this.fields); }
  [Symbol.iterator]() { return this.values()[Symbol.iterator](); }
  cast(value) {
    const output = super.cast(value);
    for (const [key, field] of Object.entries(this.fields)) output[key] = field.clean(value[key], value);
    return output;
  }
}
class TypedSchemaField extends ObjectField {
  constructor(types, options = {}) {
    super(options);
    this.typeField = options.typeField ?? 'type';
    this.types = Object.fromEntries(Object.entries(types).map(([key, fields]) =>
      [key, fields instanceof SchemaField ? fields : new SchemaField(fields)]));
  }
  cast(value) {
    const type = value?.[this.typeField];
    return Object.hasOwn(this.types, type) ? this.types[type].cast(value) : super.cast(value);
  }
}
class TypedObjectField extends ObjectField {
  constructor(element, options) { super(options); this.element = element; }
  cast(value) {
    const object = super.cast(value);
    const initialKeys = typeof this.initialKeys === 'function' ? this.initialKeys() : this.initialKeys;
    const keys = Array.isArray(initialKeys) ? initialKeys : Object.keys(initialKeys ?? {});
    for (const key of keys) {
      if (Object.hasOwn(object,key) || ['__proto__','constructor','prototype'].includes(key)) continue;
      const initial = this.element.clean(undefined,value);
      object[key] = this.initialValue ? this.initialValue(key,initial,value) : initial;
    }
    for (const [key, entry] of Object.entries(object)) object[key] = this.element.clean(entry, value);
    return object;
  }
}
class ColorField extends StringField {
  cast(value) {
    if (typeof value === 'number') return '#' + value.toString(16).padStart(6, '0');
    return super.cast(value);
  }
}
class ArrayField extends DataField {
  constructor(element, options) {
    super({ initial: [], ...options });
    this.element = element;
  }
  cast(value) {
    if (!Array.isArray(value)) throw new Error(`${this.name} 需要数组`);
    return value.map(entry => this.element.clean(entry, value));
  }
}
class JSONField extends DataField {
  cast(value) { return typeof value === 'string' ? JSON.parse(value) : deepClone(value); }
}
class SetField extends ArrayField {
  cast(value) { return [...new Set(super.cast(value instanceof Set ? [...value] : value))]; }
}
class EmbeddedDataField extends ObjectField {
  constructor(model, options) { super(options); this.model = model; }
  cast(value) { return new this.model(value); }
}

export const fields = { DataField, NumberField, StringField, ObjectField, BooleanField, SchemaField, ArrayField, TypedObjectField, ColorField,
  IntegerSortField: class extends NumberField {
    constructor(options) { super({...options, integer:true}); }
  },
  TypedSchemaField, DocumentFlagsField:ObjectField, ForeignDocumentField: class extends StringField {
    constructor(model, options) { super(options); this.model = model; }
  },
  EmbeddedDataField, JSONField, SetField, JavaScriptField: StringField, AnyField: DataField, HTMLField: StringField, FilePathField: StringField, DocumentUUIDField: StringField };

// Maintain JSON arrays in the stored source, including for nested SetFields.
function prepareField(field, value, model, options) {
  if (value == null || value instanceof DataModel) return value;
  const init = (child,v) => child?.initialize ? child.initialize(v,model,options) : deepClone(v);
  if (field instanceof SetField) return new Set([...value].map(v => init(field.element,v)));
  if (field instanceof ArrayField && Array.isArray(value)) return value.map(v => init(field.element,v));
  if (field instanceof TypedSchemaField) return init(field.types[value[field.typeField]],value);
  if (field instanceof SchemaField || field instanceof TypedObjectField) {
    return Object.fromEntries(Object.entries(value).map(([key,v]) =>
      [key, init(field instanceof SchemaField ? field.get(key) : field.element,v)]));
  }
  return deepClone(value);
}

export class DataModel {
  static LOCALIZATION_PREFIXES = [];
  static defineSchema() { return {}; }
  static get schema() {
    if (!Object.hasOwn(this, '_schema')) this._schema = new SchemaField(this.defineSchema());
    return this._schema;
  }
  static migrateData(data) { return data; }
  static cleanData(data) { return this.schema.clean(this.migrateData(deepClone(data))); }
  static fromSource(data, options) { return new this(data, options); }
  static fromJSON(json) { return new this(JSON.parse(json)); }
  constructor(data = {}, { parent = null } = {}) {
    Object.defineProperty(this, 'parent', { value: parent });
    Object.defineProperty(this, '_source', { writable: true, value: this.constructor.cleanData(data) });
    this.reset();
  }
  get schema() { return this.constructor.schema; }
  reset() {
    for (const key of Object.keys(this)) delete this[key];
    for (const [key, value] of Object.entries(this._source)) {
      if (key in this) continue;
      const field = this.schema.get(key);
      this[key] = field?.initialize ? field.initialize(value,this,{}) : deepClone(value);
    }
  }
  updateSource(changes) {
    this._source = this.constructor.cleanData(mergeObject(this.toObject(), changes));
    this.reset();
    return changes;
  }
  toObject(source = true) { return deepClone(source ? this._source : Object.fromEntries(Object.entries(this))); }
  toJSON() { return this.toObject(); }
  clone(changes = {}) { return new this.constructor(mergeObject(this.toObject(), changes), { parent: this.parent }); }
  prepareBaseData() {}
  prepareDerivedData() {}
}
export class TypeDataModel extends DataModel {}

export function applyEffects(actor) {
  const changes = [];
  for (const effect of actor.allApplicableEffects()) {
    if (effect.active) changes.push(...effect.changes || []);
  }
  actor.overrides = {};
  changes.sort((left, right) => (left.priority ?? left.mode * 10) - (right.priority ?? right.mode * 10));
  for (const change of changes) {
    if (!change.key?.startsWith('system.')) continue;
    const current = getProperty(actor, change.key);
    const value = typeof current === 'number' ? Number(change.value) : change.value;
    if (Number.isNaN(value)) continue;
    let next;
    switch (change.mode) {
      case 1: next = current * value; break;
      case 2: next = current + value; break;
      case 3: next = Math.min(current, value); break;
      case 4: next = Math.max(current, value); break;
      case 5: next = value; break;
      default: Hooks.callAll('applyActiveEffect', actor, change, current, value, actor.overrides); continue;
    }
    setProperty(actor, change.key, next);
    setProperty(actor.overrides, change.key, next);
  }
}
