import { Collection, Hooks, deepClone, getProperty, mergeObject, randomID, Roll, ForcedDeletion } from './core.js';
import { applyEffects, DataModel } from './models.js';
import { trackNpcUpdate } from './npc-memory.js';
import {resolveBeacon} from './beacon.js';
import { executeScript, isApproved } from './macros.js';
import { cardDocuments } from './cards.js';
import { tableDocuments } from './roll-tables.js';
import { ActorDelta } from './actor-delta.js';
import { regionDocuments, moveToken } from './regions.js';
import { tokenPosition, tokenCenter } from './region-geometry.js';
import { withEffectSource } from './vfx.js';
import { usesCoC7, initiative } from './coc-encounter.js';
import { initiativeFormula } from './check-rules.js';

// Keep deletion operators meaningful across the document JSON boundary.
function serializeChanges(key, value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
  let copy;
  for (const field of Object.keys(value)) {
    if (!(value[field] instanceof ForcedDeletion)) continue;
    copy ??= { ...value };
    delete copy[field];
    const split = field.lastIndexOf('.') + 1;
    copy[field.slice(0,split) + '-=' + field.slice(split)] = null;
  }
  return copy ?? value;
}

const roots = {
  Actor: 'actors', Item: 'items', Scene: 'scenes', ChatMessage: 'messages', JournalEntry: 'journal',
  Combat: 'combats', Macro: 'macros', RollTable: 'tables', Playlist: 'playlists', Folder: 'folders',
  Cards: 'cards', User: 'users', Adventure: 'adventures',
};
const children = {
  Actor: { Item: 'items', ActiveEffect: 'effects' },
  Item: { ActiveEffect: 'effects' },
  Scene: {
    Token: 'tokens', Wall: 'walls', Tile: 'tiles', Note: 'notes', Drawing: 'drawings',
    AmbientLight: 'lights', AmbientSound: 'sounds', MeasuredTemplate: 'templates', Region: 'regions',
  },
  JournalEntry: { JournalEntryPage: 'pages' }, Combat: { Combatant: 'combatants' },
  Region: { RegionBehavior: 'behaviors' },
  RollTable: { TableResult: 'results' }, Cards: { Card: 'cards' }, Playlist: { PlaylistSound: 'sounds' },
};

export class WorldCollection extends Collection {
  get documentsByType() {
    const grouped = Object.create(null);
    for (const type of Object.keys(CONFIG[this.documentName].dataModels)) grouped[type] = [];
    for (const doc of this) (grouped[doc.type] ??= []).push(doc);
    return grouped;
  }
  invalidDocumentIds = new Set();
  constructor(name, parent) {
    super();
    this.documentName = name;
    this.parent = parent;
  }
  get documentClass() { return CONFIG[this.documentName].documentClass; }
  get active() { return this.find(document => document.active); }
  get activeGM() { return this.find(user => user.active && user.isGM); }
  get players() { return this.filter(user => !user.isGM); }
  get viewed() { return this.get(game.viewedScene) || this.active || this.contents[0]; }
  restore(data) {
    const previous = new Map(this.entries());
    this.clear();
    for (const raw of data) {
      if (!raw || typeof raw !== 'object') throw new Error(this.documentName + ' 载入时缺少嵌入文档');
      const source = raw._id ? raw : { ...raw, _id: randomID() };
      if (this.has(source._id)) throw new Error(this.documentName + ' 编号重复');
      const doc = previous.get(source._id);
      if (doc) doc.resetSource(source);
      this.set(source._id, doc || new this.documentClass(source, { parent: this.parent }));
    }
  }
}

class StatusSet extends Set {
  find(predicate,thisArg) {
    for (const value of this) if (predicate.call(thisArg,value,value,this)) return value;
  }
  toJSON() { return [...this]; }
}

export class Document {
  static get hierarchy() {
    return Object.fromEntries(Object.entries(this.metadata.embedded).map(([type,key]) => [key, CONFIG[type]?.documentClass]));
  }
  static LOCALIZATION_PREFIXES = [];
  static get documentName() { return this.metadata.name; }
  static get TYPES() {
    return game.documentTypes?.[this.documentName] ?? Object.keys(CONFIG[this.documentName]?.dataModels ?? {});
  }
  static get collectionName() { return this.metadata.collection; }
  static get implementation() { return CONFIG[this.documentName].documentClass; }
  constructor(data = {}, { parent = null, pack = null } = {}) {
    this.parent = parent;
    this.pack = pack;
    const schema = game.system?.model?.[this.documentName];
    if (schema?.[data.type]) {
      const { templates = [], ...properties } = schema[data.type];
      const system = {};
      for (const template of templates) mergeObject(system, deepClone(schema.templates[template]));
      mergeObject(system, deepClone(properties));
      data = { ...data, system: mergeObject(system, data.system || {}) };
    }
    this.resetSource({ _id: randomID(), flags: {}, ...data });
  }
  resetSource(data) {
    for (const key of Object.keys(this._source || {})) {
      if (!(key in data) && !Object.hasOwn(this.constructor.metadata.embedded, key)) delete this[key];
    }
    this._source = deepClone(data);
    const nested = children[this.documentName] || {};
    for (const [key, value] of Object.entries(this._source)) {
      if (key in Document.prototype || ['__proto__', 'constructor', '_source', 'parent', 'pack'].includes(key) ||
          Object.values(nested).includes(key)) continue;
      let prototype = this.constructor.prototype;
      while (prototype && !Object.hasOwn(prototype, key)) prototype = Object.getPrototypeOf(prototype);
      if (!prototype) this[key] = deepClone(value);
    }
    for (const [type, key] of Object.entries(nested)) {
      this[key] ??= new WorldCollection(type, this);
      this[key].restore(data[key] || []);
    }
    this.prepareData();
  }
  prepareData() {
    const Model = CONFIG[this.documentName]?.dataModels?.[this.type];
    if (Model) {
      this.system = new Model(this._source.system || {}, { parent: this });
      this._source.system = this.system.toObject();
    } else if (this._source.system) this.system = deepClone(this._source.system);
    this.prepareBaseData();
    this.system?.prepareBaseData?.();
    this.prepareEmbeddedDocuments();
    if (this.documentName === 'Actor') applyEffects(this);
    this.system?.prepareDerivedData?.();
    this.prepareDerivedData();
  }
  prepareBaseData() {}
  prepareEmbeddedDocuments() {
    // Embedded collections are already initialized during resetSource.
  }
  prepareDerivedData() {}
  async _preCreate() {}
  async _preUpdate() {}
  async _preDelete() {}
  _onCreate() {}
  _onUpdate() {}
  _onDelete() {}
  static get(id, options) { return game.collections.get(this.documentName)?.get(id, options); }
  static fromSource(source, options) { return new this.implementation(source, options); }
  static fromJSON(source, options) { return this.fromSource(JSON.parse(source), options); }
  static async fromDropData(data) { return data.uuid ? fromUuid(data.uuid) : this.fromSource(data.data); }
  toDragData() { return { type: this.documentName, uuid: this.uuid }; }
  get inCompendium() { return Boolean(this.pack || this.parent?.inCompendium); }
  get link() { return '@UUID[' + this.uuid + ']{' + (this.name || this.documentName) + '}'; }
  get folder() { return game.folders.get(this._source.folder) || null; }
  get id() { return this._source._id; }
  get documentName() { return this.constructor.documentName; }
  get uuid() {
    const prefix = this.parent ? `${this.parent.uuid}.` : this.pack ? `Compendium.${this.pack}.` : '';
    return `${prefix}${this.documentName}.${this.id}`;
  }
  get isEmbedded() { return Boolean(this.parent); }
  get isOwner() { return this.testUserPermission(game.user, 'OWNER'); }
  canUserModify(user, action) {
    if (!user || this.inCompendium || !['create','update','delete'].includes(action)) return false;
    if (this.getFlag('linshe', 'managed') && (action === 'delete' || this.documentName !== 'Scene')) return false;
    if (user.isGM) return true;
    if (this.documentName === 'ChatMessage') return action === 'create';
    if (this.documentName === 'Token') return action === 'update' && !game.paused && this.actor?.testUserPermission(user, 'OWNER') === true;
    return user === game.user && this.canEditSheet && (action === 'update' || this.documentName === 'Item');
  }
  get canEditSheet() {
    if (this.inCompendium) return false;
    if (game.user.isGM) return true;
    const actor = this.documentName === 'Item' ? this.parent : this;
    return !game.linshe.campaign && actor?.documentName === 'Actor' && !actor.parent &&
      actor === game.user.character && !actor.getFlag('linshe', 'managed') &&
      game.user.getFlag('linshe', 'editableActor') === actor.id;
  }
  get visible() { return this.testUserPermission(game.user, 'LIMITED'); }
  get collection() { return this.parent?.getEmbeddedCollection(this.documentName) ?? game.collections.get(this.documentName); }
  get sheet() { return game.sheetFor(this); }
  get object() { return canvas[this.constructor.collectionName]?.get?.(this.id); }
  testUserPermission(user, level) {
    if (user?.isGM) return true;
    if (this.parent) return this.parent.testUserPermission(user, level);
    if (this.pack) return Boolean(game.packs.get(this.pack)?.testUserPermission(user, level));
    if (this.documentName === 'Actor' && user?.character === this) return true;
    return (this.ownership?.[user?.id] ?? this.ownership?.default ?? 0) >= (CONST.DOCUMENT_OWNERSHIP_LEVELS[level] ?? level);
  }
  toObject(source = true) {
    const data = deepClone(this._source);
    if (!source && this.system) data.system = this.system instanceof DataModel ? this.system.toObject(false) : deepClone(this.system);
    for (const key of Object.values(children[this.documentName] || {})) data[key] = this[key].toJSON();
    return data;
  }
  toJSON() { return this.toObject(); }
  clone(data = {}, { keepId = false } = {}) {
    const source = this.toObject();
    if (!keepId) delete source._id;
    return new this.constructor(mergeObject(source, data), { parent: this.parent });
  }
  getFlag(scope, key) { return getProperty(this.flags, `${scope}.${key}`); }
  setFlag(scope, key, value) { return this.update({ [`flags.${scope}.${key}`]: value }); }
  unsetFlag(scope, key) {
    const path = key.split('.'), last = path.pop();
    return this.update({ [['flags', scope, ...path, `-=${last}`].join('.')]: null });
  }
  updateSource(data) {
    this.resetSource(mergeObject(this.toObject(), data));
    return data;
  }
  getEmbeddedCollection(type) {
    const key = children[this.documentName]?.[type];
    if (!key) throw new Error(`${this.documentName} 不支持 ${type}`);
    return this[key];
  }
  getEmbeddedDocument(type, id, options) { return this.getEmbeddedCollection(type).get(id, options); }
  createEmbeddedDocuments(type, data, options) { return CONFIG[type].documentClass.createDocuments(data, { ...options, parent: this }); }
  updateEmbeddedDocuments(type, data, options) { return CONFIG[type].documentClass.updateDocuments(data, { ...options, parent: this }); }
  deleteEmbeddedDocuments(type, ids, options) { return CONFIG[type].documentClass.deleteDocuments(ids, { ...options, parent: this }); }
  async update(data, options) {
    if (this.inCompendium) throw new Error('请先把资料库文档导入世界');
    if (this.documentName === 'Actor' && this.isToken && this.token.actor !== this) throw new Error('独立角色已失效');
    const [result] = await this.constructor.updateDocuments([{ ...data, _id: this.id }], { ...options, parent: this.parent });
    return result;
  }
  async delete(options) {
    if (this.inCompendium) throw new Error('资料库仅供读取');
    const [result] = await this.constructor.deleteDocuments([this.id], { ...options, parent: this.parent });
    return result;
  }
  static async create(data, options) {
    if (Array.isArray(data)) return this.createDocuments(data, options);
    const [result] = await this.createDocuments([data], options);
    return result;
  }
  static createDocuments(data, options) { return this.modify('Create', data, options); }
  static updateDocuments(data, options) { return this.modify('Update', data, options); }
  static deleteDocuments(ids, options) { return this.modify('Delete', ids, options); }
  static async modify(operation, entries, options = {}) {
    const batch = this._prepareBatch(operation, entries, options);
    await game.commit(batch.apply, batch.options);
    return batch.notify();
  }
  // Multiple document types can participate in one world save. Run the same
  // permission checks and pre-hooks, deferring notifications until it succeeds.
  static _prepareBatch(operation, entries, options) {
    const type = this.documentName, parent = options.parent;
    if (type === 'Actor' && parent?.documentName === 'Token' && operation !== 'Update') throw new Error('请通过棋子管理独立角色');
    const collection = parent ? parent.getEmbeddedCollection(type) : game.collections.get(type);
    const create = operation === 'Create', remove = operation === 'Delete';
    const results = [];
    const sheetEdit = !game.user.isGM && (type === 'Actor' && operation === 'Update' || type === 'Item' && parent?.documentName === 'Actor')
      ? { actorId: parent?.id ?? game.user.character?.id, type, operation, ids: [] } : null;
    const apply = async () => {
      if (!collection) throw new Error('文档集合不存在');
      for (let owner = parent; owner; owner = owner.parent) {
        if (owner.inCompendium || owner.collection.get(owner.id) !== owner) throw new Error('所属文档已失效');
      }
      const batch = remove && options.deleteAll ? [...collection.keys()] : entries;
      for (const entry of batch) {
        const source = JSON.parse(JSON.stringify(entry, operation === 'Update' ? serializeChanges : undefined));
        let data = create ? mergeObject({}, source) : source;
        if (sheetEdit && create) {
          const { name, type, system = {}, sort } = data;
          data = { name, type, system, ...(Number.isSafeInteger(sort) ? { sort } : {}) };
        }
        if (create && !options.keepId) delete data._id;
        if (create && !options.keepEmbeddedIds) {
          // A generator can draw the same compendium entry twice. Preserve
          // internal references to the first copy and give repeats new IDs.
          for (const key of Object.values(this.metadata.embedded)) {
            if (!Array.isArray(data[key])) continue;
            const seen = new Set();
            for (const child of data[key]) {
              if (!child?._id) continue;
              if (seen.has(child._id)) child._id = randomID();
              seen.add(child._id);
            }
          }
        }
        const doc = create ? new this.implementation(data, { parent }) : collection.get(remove ? data : data._id, { strict: true });
        if (create && collection.has(doc.id)) throw new Error('文档编号重复');
        const toggleDoor = type === 'Wall' && operation === 'Update' && doc.door === 1 && doc.ds !== 2 &&
          [0, 1].includes(data.ds) && Object.keys(data).every(key => ['_id', 'ds'].includes(key));
        if (!game.user.isGM && game.paused && (type === 'Token' || toggleDoor)) throw new Error('桌面已暂停');
        if (sheetEdit) {
          if (!doc.canEditSheet || !create && !remove && !Object.keys(data).every(key =>
            ['_id', 'name', 'system'].includes(key) || key.startsWith('system.') || type === 'Item' && key === 'sort')) {
            throw new Error('当前席位不能修改这张卡或此字段');
          }
        } else if (!game.user.isGM && !toggleDoor && !(type === 'ChatMessage' && create) &&
            !(type === 'Token' && operation === 'Update' && doc.actor?.isOwner && Object.keys(data).every(key => ['x', 'y', '_id'].includes(key)))) {
          throw new Error('当前身份无权修改此文档');
        }
        if (!create && doc.getFlag('linshe', 'managed') && (remove || type !== 'Scene' && Object.keys(data).some(key => !key.startsWith('flags.') && key !== '_id'))) {
          throw new Error('此文档由当前跑团维护');
        }
        const args = remove ? [options, game.user.id] : [data, options, game.user.id];
        if (await doc[`_pre${operation}`]?.(...args) === false) continue;
        if (!options.noHook && !Hooks.call(`pre${operation}${type}`, doc, ...args)) continue;
        if (parent === canvas.scene && ['Wall', 'Token', 'AmbientLight'].includes(type) || doc === canvas.scene && !remove) canvas.visibility.remember();
        if (remove) collection.delete(doc.id);
        else if (create) collection.set(doc.id, doc);
        else doc.updateSource(data);
        if (type==='Token' && operation==='Update' && options.npcTurn && data['flags.linshe.npcStep'])
          resolveBeacon(doc,data['flags.linshe.npcStep'],options.beaconItem);
        if (!create) trackNpcUpdate(doc,remove ? null : data);
        if (doc.active && !remove && ['Scene', 'Combat'].includes(type)) {
          for (const other of collection) if (other !== doc && other.active) other.updateSource({ active: false });
        }
        for (let owner = parent; owner; owner = owner.parent) owner.prepareData();
        for (let owner = doc; owner; owner = owner.parent) {
          if (owner.documentName !== 'Actor') continue;
          if (owner.isToken) owner.token.delta.capture(owner);
          else for (const scene of game.scenes) {
            for (const token of scene.tokens) if (token.actorId === owner.id) token.refreshActor();
          }
          break;
        }
        sheetEdit?.ids.push(doc.id);
        results.push({ doc, args });
      }
      if (type === 'Combat' && results.length) {
        const delta = options.worldTime?.delta;
        if (Number.isFinite(delta) && delta) game.values['core.time'] = game.time.worldTime + delta;
        game.prepareTimedEffects();
      }
      return results.length > 0;
    };
    const notify = () => {
      for (const { doc, args } of results) {
        const completedArgs = create ? [options, game.user.id] : args;
        withEffectSource(doc, () => {
          doc[`_on${operation}`]?.(...completedArgs);
          if (!options.noHook) Hooks.callAll(`${operation.toLowerCase()}${type}`, doc, ...completedArgs);
        });
      }
      return results.map(result => result.doc);
    };
    return { apply, notify, get count() { return results.length; }, options: sheetEdit ? { ...options, sheetEdit } : options };
  }
}

class Item extends Document {
  get actor() { return this.parent?.documentName === 'Actor' ? this.parent : null; }
  get isOwned() { return Boolean(this.actor); }
  getRollData() { return { ...this.actor?.getRollData(), item: this.toObject(false).system ?? {} }; }
}

class Actor extends Document {
  get itemTypes() { return this.items.documentsByType; }
  get prototypeToken() {
    const source = this._source.prototypeToken || {};
    return { ...source, texture: { src: this.img, ...source.texture } };
  }
  get isToken() { return this.parent?.documentName === 'Token'; }
  get token() { return this.isToken ? this.parent : null; }
  testUserPermission(user, level) {
    return this.isToken ? Boolean(this.token.baseActor?.testUserPermission(user, level)) : super.testUserPermission(user, level);
  }
  get appliedEffects() { return Array.from(this.allApplicableEffects()).filter(effect => effect.active); }
  get temporaryEffects() { return this.appliedEffects.filter(effect => effect.isTemporary); }
  get statuses() { return new StatusSet(this.appliedEffects.flatMap(effect => [...effect.statuses])); }
  async toggleStatusEffect(statusId, { active, overlay = false } = {}) {
    const entry = this.effects.find(effect => effect.statuses.has(statusId));
    if (active === undefined) active = !entry?.active;
    if (!active) {
      if (entry) await entry.delete();
      return false;
    }
    if (entry) {
      await entry.update({ disabled: false });
      return true;
    }
    const status = Object.values(CONFIG.statusEffects).find(status => status.id === statusId);
    if (!status) throw new Error('未知状态 ' + statusId);
    await this.createEmbeddedDocuments('ActiveEffect', [{ name: status.name, img: status.img, statuses: [statusId],
      flags: { core: { overlay } }, changes: [] }]);
    return true;
  }
  *allApplicableEffects() {
    yield* this.effects;
    for (const item of this.items) for (const effect of item.effects) if (effect.transfer) yield effect;
  }
  getRollData() { return this.toObject(false).system || {}; }
  getActiveTokens(linked = false, document = false) {
    return canvas.tokens.placeables.filter(token => this.isToken ? token.document === this.token :
      token.document.actorId === this.id && (!linked || token.document.isLinked)).map(token => document ? token.document : token);
  }
  async getTokenDocument(data = {}) {
    return new CONFIG.Token.documentClass({ name: this.name, actorId: this.id, actorLink: true, width: 1, height: 1,
      texture: { src: this.img }, ...this.prototypeToken, ...data }, { parent: canvas.scene });
  }
}
class ActiveEffect extends Document {
  get statuses() { return new StatusSet(this._source.statuses || []); }
  get isTemporary() {
    const duration = this._source.duration;
    return Boolean(duration?.seconds || duration?.rounds || duration?.turns);
  }
  get duration() {
    const duration = this._source.duration || {};
    const combat = game.combat;
    if (duration.seconds) {
      const remaining = duration.seconds - (game.time.worldTime - (duration.startTime ?? 0));
      return { ...duration, type: 'seconds', remaining, label: Math.max(0, remaining) + ' 秒' };
    }
    if (duration.rounds || duration.turns) {
      const seatTurns = this._source.linsheSeatTurns;
      if (game.userId !== 'local' && game.user?.isGM === false && Number.isFinite(seatTurns)) {
        return { ...duration, type: 'turns', remaining: seatTurns, label: Math.max(0, seatTurns) + ' 回合' };
      }
      const size = Math.max(1, combat?.turns.length || 1);
      const passed = combat ? (combat.round - (duration.startRound ?? 1)) * size + combat.turn - (duration.startTurn ?? 0) : 0;
      const remaining = duration.combat && duration.combat !== combat?.id ? 0 :
        (duration.rounds || 0) * size + (duration.turns || 0) - passed;
      return { ...duration, type: 'turns', remaining, label: Math.max(0, remaining) + ' 回合' };
    }
    return { ...duration, type: 'none', remaining: null, label: '持续' };
  }
  get active() { return !this.disabled && (!this.isTemporary || this.duration.remaining > 0); }
  async _preCreate() {
    if (!this.isTemporary) return;
    this.updateSource({ duration: { startTime: game.time.worldTime, startRound: game.combat?.round ?? 1,
      startTurn: game.combat?.turn ?? 0, combat: game.combat?.id ?? null, ...this._source.duration } });
  }
}
const synthetic = new WeakMap(), deltas = new WeakMap();
class TokenDocument extends Document {
  get ring() { return this._source.ring ?? {enabled:false}; }
  getCenterPoint(data = {}) {
    const position = { ...tokenPosition(this), ...data };
    const { x, y, elevation } = tokenCenter(position, this.scene ?? canvas.scene ?? {});
    return { x, y, elevation };
  }
  get regions() {
    if (!this.scene) return new Set();
    const center = tokenCenter(tokenPosition(this), this.scene);
    return new Set(this.scene.regions.filter(region => region.testPoint(center)));
  }
  get rendered() { return this.scene === canvas.scene && Boolean(this.object); }
  move(waypoints, options) { return moveToken(this, waypoints, options); }
  get baseActor() { return game.actors.get(this.actorId) ?? null; }
  get isLinked() { return this.actorLink !== false; }
  get scene() { return this.parent; }
  get combatant() { return game.combat?.combatants.find(entry => entry.token === this); }
  get inCombat() { return Boolean(this.combatant); }
  get delta() {
    if (this.isLinked) return null;
    if (!deltas.has(this)) deltas.set(this, new ActorDelta(this));
    return deltas.get(this);
  }
  get actor() {
    if (this.isLinked || !this.baseActor) return this.baseActor;
    if (!synthetic.has(this)) synthetic.set(this, new CONFIG.Actor.documentClass(this.delta.apply(), { parent: this }));
    return synthetic.get(this);
  }
  resetSource(source) {
    super.resetSource(source);
    this.texture ??= { src:this.baseActor?.img || '' };
    this.refreshActor();
  }
  refreshActor() {
    const actor = synthetic.get(this);
    if (!actor) return;
    if (this.isLinked || !this.baseActor || actor.id !== this.actorId) synthetic.delete(this);
    else actor.resetSource(this.delta.apply());
  }
  getEmbeddedCollection(type) {
    if (type === 'Actor' || type === 'ActorDelta') {
      const doc = type === 'Actor' ? (this.isLinked ? null : this.actor) : this.delta;
      return new Collection(doc ? [[doc.id, doc]] : []);
    }
    return super.getEmbeddedCollection(type);
  }
}
class Scene extends Document {
  async view() {
    if (game.scenes.get(this.id) !== this) throw new Error('请先将场景导入当前世界');
    game.viewedScene = this.id;
    if (game.refresh) game.refresh();
    else canvas.draw(this);
    return this;
  }
  async activate() {
    await this.update({ active: true });
    return this.active ? this.view() : this;
  }
}
class ChatMessage extends Document {
  get rolls() { return (this._source.rolls || []).map(data => typeof data === 'string' ? Roll.fromJSON(data) : Roll.fromData(data)); }
  static getWhisperRecipients(name) {
    if (name.toLowerCase() === 'gm') return game.users.filter(user => user.isGM);
    return game.users.filter(user => user.name === name || user.character?.name === name);
  }
  static applyRollMode(data, mode) {
    if (mode === 'selfroll') data.whisper = [game.userId];
    else if (['gmroll', 'blindroll'].includes(mode)) {
      data.whisper = this.getWhisperRecipients('gm').map(user => user.id);
      if (!data.whisper.length) throw new Error('当前世界没有守秘人席位');
      data.blind = mode === 'blindroll';
    }
    return data;
  }
  static applyMode(data, mode) { return this.applyRollMode(data, mode); }
  get visible() { return !this.whisper?.length || this.whisper.includes(game.userId) || !this.blind && this.author?.isSelf; }
  async _preCreate() {
    this.updateSource({ author: game.userId, timestamp: Date.now() });
  }
  static getSpeaker({ actor, token, alias } = {}) {
    token ??= actor?.token || canvas.tokens.controlled.find(entry => !actor || entry.actor === actor);
    actor ??= token?.actor;
    return { scene: token?.scene?.id ?? canvas.scene?.id, actor: actor?.id, token: token?.id, alias: alias || actor?.name || game.user.name };
  }
  get isRoll() { return Boolean(this.rolls?.length); }
  static getSpeakerActor(speaker) {
    return game.scenes.get(speaker.scene)?.tokens.get(speaker.token)?.actor || game.actors.get(speaker.actor);
  }
  get author() { return game.users.get(this._source.author) || game.user; }
}
class Combat extends Document {
  get turns() { return this.combatants.contents.sort((a, b) => (b.initiative ?? -Infinity) - (a.initiative ?? -Infinity)); }
  get combatant() { return this.turns[this.turn]; }
  get current() { return { round: this.round, turn: this.turn, combatantId: this.combatant?.id, tokenId: this.combatant?.tokenId }; }
  get started() { return this.round > 0; }
  getCombatantByToken(id) { return this.combatants.find(entry => entry.tokenId === id); }
  startCombat() {
    const update = { active: true, round: 1, turn: 0 };
    Hooks.callAll('combatStart', this, update);
    return this.update(update);
  }
  _move(round, turn) {
    if (round < 1 || !this.turns.length) return this;
    const previous = this.current;
    const delta = round - this.round;
    const turns = delta * this.turns.length + turn - this.turn;
    const changes = { round, turn };
    const options = { direction: Math.sign(turns), worldTime: { delta: delta * CONFIG.time.roundTime + turns * CONFIG.time.turnTime } };
    Hooks.callAll(delta ? 'combatRound' : 'combatTurn', this, changes, options);
    this.previous = previous;
    return this.update(changes, options);
  }
  nextRound() { return this._move(this.round + 1, 0); }
  previousRound() { return this._move(this.round - 1, 0); }
  _step(direction) {
    const order = this.turns, size = order.length;
    for (let offset = 1; offset <= size; offset++) {
      const index = this.turn + direction * offset;
      const turn = (index + size) % size;
      if (this.getFlag('linshe', 'skipDefeated') && order[turn].isDefeated) continue;
      return this._move(this.round + Math.floor(index / size), turn);
    }
    ui.notifications.warn('没有可行动的参与者');
    return this;
  }
  nextTurn() { return this._step(1); }
  previousTurn() { return this._step(-1); }
  async endCombat() {
    const updated = await this.update({ active: false });
    if (updated) Hooks.callAll('combatEnd', this);
    return updated;
  }
  async setInitiative(id, value) {
    await this.combatants.get(id, { strict: true }).update({ initiative: value });
    return this;
  }
  async rollInitiative(ids, { formula, updateTurn = true, messageOptions = {} } = {}) {
    const current = this.combatant?.id;
    const updates = [], messages = [];
    for (const id of [ids].flat()) {
      const entry = this.combatants.get(id, { strict: true });
      if (!formula && usesCoC7()) {
        updates.push({ _id:id,initiative:await initiative(entry.actor,entry) });
        continue;
      }
      const roll = await entry.getInitiativeRoll(formula).evaluate();
      updates.push({ _id: id, initiative: roll.total });
      messages.push(await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor: entry.actor }), flavor: '先攻', ...messageOptions }, { create: false }));
    }
    await this.updateEmbeddedDocuments('Combatant', updates);
    if (updateTurn && current) await this.update({ turn: this.turns.findIndex(item => item.id === current) });
    if (messages.length) await ChatMessage.createDocuments(messages);
    return this;
  }
  rollAll(options) { return this.rollInitiative(this.combatants.filter(entry => entry.initiative == null).map(entry => entry.id), options); }
}
class Combatant extends Document {
  get actor() { return this.token?.actor ?? game.actors.get(this.actorId); }
  get token() { return game.scenes.get(this.parent.scene)?.tokens.get(this.tokenId); }
  getInitiativeRoll(formula) {
    return new Roll(formula || initiativeFormula(this.actor), this.actor?.getRollData());
  }
  get isDefeated() { return Boolean(this.defeated); }
}
class Playlist extends Document {
  get playing() { return this.sounds.some(sound => sound.playing); }
  playSound(track) {
    const updates = [{ _id: track.id, playing: true }];
    if (this.mode !== 2) {
      for (const sound of this.sounds) if (sound !== track && sound.playing) updates.push({ _id: sound.id, playing: false });
    }
    return this.updateEmbeddedDocuments('PlaylistSound', updates);
  }
  stopSound(track) { return track.update({ playing: false }); }
  stopAll() {
    return this.updateEmbeddedDocuments('PlaylistSound', this.sounds.map(track => ({ _id: track.id, playing: false })));
  }
}
class Macro extends Document {
  get isApproved() { return this.type === 'chat' || isApproved(this); }
  get isAuthor() { return this._source.author === game.userId; }
  get canExecute() { return this.canUserExecute(game.user); }
  canUserExecute(user) { return this.testUserPermission(user, 'LIMITED') && (this.type === 'chat' || user.isGM && this.isApproved); }
  async execute(scope = {}, options = {}) {
    if (this.type === 'script') return executeScript(this, scope, options);
    if (!this.canExecute) throw new Error('没有运行此宏的权限');
    if (/^\/(?:m|macro)\s+/i.test(this.command)) throw new Error('聊天宏不能嵌套调用宏');
    return game.sendChat(this.command);
  }
}

class Adventure extends Document {
  async import({ importFields } = {}) {
    if (!game.user.isGM) throw new Error('仅守秘人可以导入冒险');
    const fields = ['folders', 'items', 'actors', 'journal', 'tables', 'cards', 'playlists', 'macros', 'scenes', 'combats'];
    const created = {};
    if (!Hooks.call('preImportAdventure', this, { importFields })) return;
    await game.commit(() => {
      for (const key of fields) {
        if (importFields && !importFields.includes(key)) continue;
        const collection = game[key];
        for (const source of this._source[key] || []) {
          if (!source?._id || collection.has(source._id)) throw new Error('冒险中有缺失或重复的文档编号，已取消整次导入');
          const document = new collection.documentClass({ ...source, ...(key === 'scenes' || key === 'combats' ? { active: false } : {}) });
          collection.set(document.id, document);
          (created[document.documentName] ??= []).push(document);
        }
      }
    });
    for (const [type, documents] of Object.entries(created)) {
      for (const doc of documents) Hooks.callAll('create' + type, doc, { keepId: true }, game.userId);
    }
    Hooks.callAll('importAdventure', this, { importFields }, created, {});
    return { created, updated: {} };
  }
}
class User extends Document {
  targets = new Set();
  updateTokenTargets(tokenIds = []) {
    const ids = new Set(tokenIds ?? []);
    const targets = new Set(canvas.tokens.placeables.filter(token => token.visible && ids.has(token.id)));
    for (const token of this.targets) {
      if (targets.has(token)) continue;
      this.targets.delete(token);
      token.targeted.delete(this);
      Hooks.callAll('targetToken', this, token, false);
    }
    for (const token of targets) {
      if (this.targets.has(token)) continue;
      this.targets.add(token);
      token.targeted.add(this);
      Hooks.callAll('targetToken', this, token, true);
    }
    canvas.paint();
  }
  hasPermission(permission) { return this.can(permission); }
  can(permission) {
    return this.isGM || ['CHAT_CREATE', 'TOKEN_MOVE'].includes(permission);
  }
  get isSelf() { return this.id === game.userId; }
  get isGM() { return this.role >= 3; }
  get character() { return game.actors.get(this._source.character); }
  getHotbarMacros(page = 1) {
    return Array.from({ length: 10 }, (_, i) => {
      const slot = (page - 1) * 10 + i + 1;
      return { slot, macro: game.macros.get(this.hotbar?.[slot]) };
    });
  }
  async assignHotbarMacro(macro, slot, { fromSlot } = {}) {
    if (!this.isSelf || !this.isGM) throw new Error('只能编辑自己的快捷栏');
    if (!Number.isInteger(slot) || slot < 1 || slot > 50) throw new Error('快捷栏位置应为 1 至 50');
    if (macro && game.macros.get(macro.id) !== macro) throw new Error('请先将宏导入世界');
    const changes = {};
    if (macro) changes['hotbar.' + slot] = macro.id;
    else changes['hotbar.-=' + slot] = null;
    if (fromSlot !== slot && this.hotbar?.[fromSlot] === macro?.id && Number.isInteger(fromSlot)) {
      if (this.hotbar[slot]) changes['hotbar.' + fromSlot] = this.hotbar[slot];
      else changes['hotbar.-=' + fromSlot] = null;
    }
    return this.update(changes);
  }
}

export function parseUuid(uuid) {
  const parts = uuid.split('.');
  let collection, documentType;
  if (parts[0] === 'Compendium') {
    collection = game.packs.get(parts.slice(1, 3).join('.'));
    parts.splice(0, 3);
    documentType = collection?.documentName;
    if (parts[0] === documentType) parts.shift();
  } else {
    documentType = parts.shift();
    collection = game.collections.get(documentType);
  }
  return { collection, documentType, type: documentType, id: parts.shift(), embedded: parts };
}

export function fromUuidSync(uuid) {
  if (!uuid) return null;
  const { collection, id, embedded: parts } = parseUuid(uuid);
  // System filters can look up thousands of pack entries synchronously. Only
  // a request for a full document should instantiate its rules model.
  if (collection?.index && !parts.length) return collection.visible ? collection.index.get(id) ?? null : null;
  let doc = collection?.get(id);
  while (doc && parts.length >= 2) doc = doc.getEmbeddedDocument(parts.shift(), parts.shift());
  return doc;
}

export function registerDocuments() {
  window.ActorDelta = foundry.documents.ActorDelta = ActorDelta;
  const classes = { Actor, Item, Scene, ChatMessage, Token: TokenDocument, Combat, Combatant, Macro, User, Adventure, Playlist, ActiveEffect };
  Object.assign(classes, cardDocuments(Document), tableDocuments(Document), regionDocuments(Document));
  const definitions = Object.assign({}, roots, ...Object.values(children));
  game.collections = new Collection();
  for (const [type, key] of Object.entries(definitions)) {
    const documentClass = classes[type] || class extends Document {};
    const name = ['Token', 'Region', 'AmbientSound', 'AmbientLight'].includes(type) ? type + 'Document' : type;
    documentClass.metadata = { name: type, label: 'DOCUMENT.' + type, collection: key, embedded: children[type] || {} };
    CONFIG[type] = { documentClass, dataModels: Object.create(null), typeLabels: {}, typeIcons:{}, sheetClasses: {}, compendiumIndexFields: [] };
    window[name] = foundry.documents[name] = documentClass;
    foundry.documents['Base' + type] = documentClass;
    if (roots[type]) {
      game[key] = new WorldCollection(type);
      game.collections.set(type, game[key]);
    }
  }
  Object.defineProperty(game, 'combat', { get: () => game.combats.active });
}
