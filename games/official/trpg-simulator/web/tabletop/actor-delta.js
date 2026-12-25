import { deepClone, mergeObject } from './core.js';

// Store changes against the unmodified source. Derived values from the rule
// system and temporary effects must never become permanent token overrides.
function difference(base, current) {
  const patch = {};
  for (const [key, value] of Object.entries(current)) {
    if (JSON.stringify(base[key]) === JSON.stringify(value)) continue;
    if (value && base[key] && Object.getPrototypeOf(value) === Object.prototype &&
        Object.getPrototypeOf(base[key]) === Object.prototype) {
      const changes = difference(base[key], value);
      if (Object.keys(changes).length) patch[key] = changes;
    } else patch[key] = deepClone(value);
  }
  for (const key of Object.keys(base)) if (!Object.hasOwn(current, key)) patch['-=' + key] = null;
  return patch;
}

function collectionChanges(base, current) {
  const remaining = new Map(base.map(row => [row._id, row]));
  const changes = [];
  for (const row of current) {
    const original = remaining.get(row._id);
    remaining.delete(row._id);
    if (!original) changes.push(row);
    else {
      const patch = difference(original, row);
      if (Object.keys(patch).length) changes.push({ _id: row._id, ...patch });
    }
  }
  for (const _id of remaining.keys()) changes.push({ _id, _deleted: true });
  return changes;
}

function applyCollection(base, changes) {
  const entries = new Map(base.map(row => [row._id, row]));
  for (const row of changes || []) {
    if (!row?._id) continue;
    if (row._deleted) entries.delete(row._id);
    else entries.set(row._id, mergeObject(entries.get(row._id) || {}, row));
  }
  return [...entries.values()];
}

export class ActorDelta {
  constructor(token) { this.parent = token; }
  get id() { return this._source._id ?? this.parent.actorId; }
  get _source() { return this.parent._source.delta ?? this.parent._source.actorData ?? {}; }
  get system() { return this._source.system || {}; }
  get syntheticActor() { return this.parent.actor; }
  get uuid() { return this.parent.uuid + '.ActorDelta.' + this.id; }
  toObject() { return deepClone(this._source); }
  toJSON() { return this.toObject(); }
  apply() {
    const { _id, items, effects, ...changes } = this._source;
    const base = this.parent.baseActor.toObject();
    base.items = applyCollection(base.items, items);
    base.effects = applyCollection(base.effects, effects);
    return mergeObject(base, changes);
  }
  capture(actor) {
    const { items, effects, ...base } = this.parent.baseActor.toObject();
    const { items: ownItems, effects: ownEffects, ...current } = actor.toObject();
    this.parent._source.delta = { _id: this.id, ...difference(base, current),
      items: collectionChanges(items, ownItems), effects: collectionChanges(effects, ownEffects) };
    delete this.parent._source.actorData;
    delete this.parent.actorData;
  }
  async update(changes, options) {
    await this.syntheticActor.update(changes, options);
    return this;
  }
  async restore() {
    await this.parent.update({ '-=delta': null, '-=actorData': null });
    return this.syntheticActor;
  }
}
