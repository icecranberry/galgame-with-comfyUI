import { Hooks, randomID } from './core.js';
import { TypeDataModel, fields } from './models.js';
import { regionGeometry, tokenCenter, tokenPosition } from './region-geometry.js';
import { blocks, intersection } from './vision.js';
import { BaseGrid } from './grid.js';

export const regionEvents = {
  BEHAVIOR_ACTIVATED: 'behaviorActivated', BEHAVIOR_DEACTIVATED: 'behaviorDeactivated',
  BEHAVIOR_VIEWED: 'behaviorViewed', BEHAVIOR_UNVIEWED: 'behaviorUnviewed',
  REGION_BOUNDARY: 'regionBoundary', TOKEN_ENTER: 'tokenEnter', TOKEN_EXIT: 'tokenExit',
  TOKEN_ANIMATE_IN: 'tokenAnimateIn', TOKEN_ANIMATE_OUT: 'tokenAnimateOut',
  TOKEN_MOVE_IN: 'tokenMoveIn', TOKEN_MOVE_OUT: 'tokenMoveOut', TOKEN_MOVE_WITHIN: 'tokenMoveWithin',
  TOKEN_ROUND_START: 'tokenRoundStart', TOKEN_ROUND_END: 'tokenRoundEnd',
  TOKEN_TURN_START: 'tokenTurnStart', TOKEN_TURN_END: 'tokenTurnEnd',
};

export class RegionBehaviorType extends TypeDataModel {
  static events = {};
  get behavior() { return this.parent; }
  get region() { return this.behavior?.region; }
  get scene() { return this.region?.parent; }
  get events() { return new Set(this._source.events ?? Object.keys(this.constructor.events)); }
  async _handleRegionEvent(event) {
    await this.constructor.events[event.name]?.call(this, event);
  }
}

class Notify extends RegionBehaviorType {
  static defineSchema() {
    return { message: new fields.StringField(), events: new fields.ArrayField(new fields.StringField(), { initial: ['tokenEnter'] }) };
  }
  async _handleRegionEvent({ data: { token } }) {
    if (this.scene === canvas.scene && token?.actor?.isOwner && this.message) ui.notifications.info(this.message);
  }
}

class PauseGame extends RegionBehaviorType {
  static events = {
    tokenMoveIn({ data: { token } }) {
      if (game.user.isGM && !game.paused && token.actor && game.users.players.some(user => token.actor.testUserPermission(user, 'OWNER'))) {
        game.togglePause(true, { broadcast: true });
      }
    },
  };
}

class SuppressWeatherRegionBehaviorType extends RegionBehaviorType {
  static LOCALIZATION_PREFIXES = ['BEHAVIOR.TYPES.suppressWeather', 'BEHAVIOR.TYPES.base'];
  static events = {
    behaviorViewed() { canvas.weather.invalidateSuppression(); },
    behaviorUnviewed() { canvas.weather.invalidateSuppression(); },
  };
  get suppressionClips() {
    return boundary(this.region).exteriorClips(this.scene.width, this.scene.height);
  }
}

class Portal extends RegionBehaviorType {
  static defineSchema() { return { destination: new fields.DocumentUUIDField() }; }
  static events = {
    async tokenMoveIn({ data: { token, movement } }) {
      if (!game.user.isGM || game.linshe.campaign || movement.teleport || !this.region.tokens.has(token)) return;
      const target = await fromUuid(this.destination);
      if (target?.documentName !== 'Region') return ui.notifications.warn('传送目标已失效，请重新设置区域。');
      const prompt = document.createElement('p');
      prompt.textContent = '将「' + token.name + '」移至「' + target.scene.name + ' · ' + target.name + '」并激活目标场景？';
      const accepted = await foundry.applications.api.DialogV2.confirm({ window: { title: '区域传送' }, content: prompt });
      if (!accepted || !this.behavior.active || this.region.behaviors.get(this.behavior.id) !== this.behavior ||
          this.behavior.system.destination !== this.destination || !this.region.tokens.has(token)) return;
      await teleportToRegion(token, target);
    },
  };
}

export async function teleportToRegion(token, target) {
  if (!game.user.isGM || game.linshe.campaign) throw new Error('仅独立世界的守秘人可转移棋子');
  const source = token.scene, scene = target.scene;
  const live = () => game.scenes.get(source.id) === source && source.tokens.get(token.id) === token &&
    game.scenes.get(scene.id) === scene && scene.regions.get(target.id) === target;
  if (!live() || !target.center) throw new Error('棋子或目标区域不可用');
  const grid = new BaseGrid(scene.grid);
  const w = grid.sizeX * (token.width || 1), h = grid.sizeY * (token.height || 1);
  const position = { x: target.center.x - w / 2, y: target.center.y - h / 2 };
  if (position.x < 0 || position.y < 0 || position.x + w > scene.width || position.y + h > scene.height) {
    throw new Error('目标位置超出地图范围');
  }
  const z = Math.clamp(token.elevation ?? 0, target.elevation?.bottom ?? -Infinity, target.elevation?.top ?? Infinity);
  if (z !== (token.elevation ?? 0)) position.elevation = z;
  if (source === scene) {
    if (!await token.move({ ...position, action: 'teleport' })) throw new Error('棋子传送被阻止');
    return token;
  }
  const changed = [];
  let created;
  const options = { teleport: true, keepId: true };
  await game.commit(async () => {
    if (!live() || scene.tokens.has(token.id)) throw new Error('棋子已变更或目标场景存在同编号棋子');
    if (token.inCombat) throw new Error('请先结束该棋子参与的遭遇');
    const data = { ...token.toObject(), ...position };
    created = new CONFIG.Token.documentClass(data, { parent: scene });
    if (await token._preDelete(options, game.userId) === false ||
        !Hooks.call('preDeleteToken', token, options, game.userId) ||
        await created._preCreate(data, options, game.userId) === false ||
        !Hooks.call('preCreateToken', created, data, options, game.userId)) throw new Error('扩展取消了传送');
    for (const other of game.scenes) {
      if (Boolean(other.active) === (other === scene)) continue;
      const changes = { active: other === scene };
      if (await other._preUpdate(changes, options, game.userId) === false ||
          !Hooks.call('preUpdateScene', other, changes, options, game.userId) ||
          changes.active !== (other === scene)) throw new Error('扩展阻止了场景切换');
      changed.push(other);
    }
    source.tokens.delete(token.id);
    scene.tokens.set(created.id, created);
    for (const other of changed) other.active = other._source.active = other === scene;
  });
  token._onDelete(options, game.userId);
  created._onCreate(options, game.userId);
  Hooks.callAll('deleteToken', token, { ...options, parent: source }, game.userId);
  Hooks.callAll('createToken', created, { ...options, parent: scene }, game.userId);
  for (const other of changed) {
    other._onUpdate({ active: other.active }, options, game.userId);
    Hooks.callAll('updateScene', other, { active: other.active }, options, game.userId);
  }
  await scene.view();
  canvas.tokens.get(created.id)?.control();
  return created;
}

const geometry = new WeakMap();
function boundary(region) {
  let cached = geometry.get(region);
  if (cached?.source !== region._source) {
    cached = { source: region._source, shape: regionGeometry(region) };
    geometry.set(region, cached);
  }
  return cached.shape;
}

export function regionDocuments(Document) {
  class RegionDocument extends Document {
    get scene() { return this.parent; }
    get tokens() {
      return new Set(this.scene?.tokens.filter(token => this.testPoint(tokenCenter(tokenPosition(token), this.scene))) || []);
    }
    get center() { return boundary(this).center; }
    testPoint(point, elevation = point.elevation) { return boundary(this).contains({ ...point, elevation }); }
    get object() { return this.scene === canvas.scene ? canvas.regions.get(this.id) : null; }
    async _handleEvent(event) {
      return Promise.all(this.behaviors.filter(row => row.active).map(row => row._handleRegionEvent(event)));
    }
  }
  class RegionBehavior extends Document {
    get region() { return this.parent; }
    get scene() { return this.region?.parent; }
    get active() { return !this.disabled && !this.region?.hidden; }
    get viewed() { return this.active && this.scene === canvas.scene; }
    async _handleRegionEvent(event) {
      if (!this.system?.events?.has?.(event.name)) return;
      try { await this.system._handleRegionEvent(event); }
      catch (error) { Hooks.onError(this.uuid + ' · ' + event.name, error); }
    }
  }
  return { Region: RegionDocument, RegionBehavior };
}

function fire(region, name, data, user, targets, broadcast = !targets) {
  if (game.linshe.authoring && data.token) return;
  const event = { region, name, data, user };
  if (broadcast) {
    Hooks.callAll('regionEvent', region, event);
    if (name === 'tokenEnter' && region.scene === canvas.scene && data.token.actor?.isOwner) {
      const legacy = region.getFlag('linshe', 'message');
      if (legacy) ui.notifications.info(legacy);
    }
  }
  for (const behavior of targets || region.behaviors) {
    if (!targets && !behavior.active) continue;
    behavior._handleRegionEvent(event).catch(error => Hooks.onError(name, error));
  }
}

export function registerRegions() {
  foundry.data.regionBehaviors = { RegionBehaviorType, SuppressWeatherRegionBehaviorType };
  CONFIG.RegionBehavior.dataModels['linshe.notify'] = Notify;
  CONFIG.RegionBehavior.typeLabels['linshe.notify'] = '区域提示';
  CONFIG.RegionBehavior.dataModels['linshe.portal'] = Portal;
  CONFIG.RegionBehavior.typeLabels['linshe.portal'] = '守秘人确认传送';
  CONFIG.RegionBehavior.dataModels.pauseGame = PauseGame;
  CONFIG.RegionBehavior.typeLabels.pauseGame = '玩家进入后暂停';
  CONFIG.RegionBehavior.dataModels.suppressWeather = SuppressWeatherRegionBehaviorType;
  CONFIG.RegionBehavior.typeLabels.suppressWeather = '遮挡天气效果';
  CONFIG.RegionBehavior.typeIcons.suppressWeather = 'fa-solid fa-cloud-slash';
  game.linshe.teleportToRegion = teleportToRegion;
  for (const [hook, name] of [['canvasReady', 'behaviorViewed'], ['canvasTearDown', 'behaviorUnviewed']]) {
    Hooks.on(hook, board => {
      for (const region of board.scene.regions) for (const behavior of region.behaviors) {
        if (behavior.active) fire(region, name, {}, game.user, [behavior]);
      }
    });
  }
}

function movementData(token, origin, destination, id = randomID(), action = 'walk') {
  return { id, origin, destination, action, waypoints: [{ ...destination, action }], token, teleport: action === 'blink' || action === 'teleport' };
}

export async function moveToken(token, path, options = {}) {
  const waypoints = Array.isArray(path) ? path : [path];
  if (!waypoints.length || waypoints.length > 100) throw new Error('请提供 1 至 100 个移动路径点');
  for (const point of waypoints) {
    if (game.paused && !game.user.isGM) return false;
    const { action = 'walk', explicit, checkpoint, ...changes } = point;
    if (token.parent.tokens.get(token.id) !== token || !game.user.isGM && !token.actor?.isOwner) return false;
    const origin = tokenPosition(token), destination = tokenPosition({ ...origin, ...changes });
    const movement = movementData(token, origin, destination, undefined, action);
    if (!Hooks.call('preMoveToken', token, movement, options)) return false;
    if (![destination.x, destination.y, destination.elevation].every(Number.isFinite)) throw new Error('移动坐标无效');
    const a = tokenCenter(origin, token.parent), b = tokenCenter(destination, token.parent);
    if ((!movement.teleport || !game.user.isGM) && token.parent.walls.some(wall => blocks(wall, 'move') && intersection(a, b, wall) < 1)) return false;
    for (const key of Object.keys(destination)) if (origin[key] !== destination[key]) changes[key] = destination[key];
    const intermediateStep = options.intermediateStep || point !== waypoints.at(-1);
    if (!await token.update(changes, { ...options, movement, intermediateStep })) return false;
    if (token.rendered) await token.object.movementAnimationPromise;
  }
  return true;
}

function captureCombat() {
  const combat = game.combat;
  if (!combat?.started) return;
  const { round, turn } = combat;
  const participants = combat.turns.map((combatant, index) => {
    const token = combatant.token;
    return { combat, combatant, token, round, turn: index, skipped: false, regions: token?.regions };
  });
  return { combat, round, turn, participants, current: participants[turn] };
}

export function captureRegions() {
  const scenes = new Map();
  for (const scene of game.scenes) {
    const tokens = new Map(), regions = new Map();
    for (const token of scene.tokens) {
      const position = tokenPosition(token);
      tokens.set(token.id, { token, position, center: tokenCenter(position, scene) });
    }
    for (const region of scene.regions) {
      const shape = boundary(region);
      const inside = new Set();
      for (const [key, entry] of tokens) if (shape.contains(entry.center)) inside.add(key);
      const active = new Map(region.behaviors.filter(row => row.active).map(row => [row.id, row]));
      const signature = JSON.stringify([region.shapes, region.elevation, scene.grid]);
      regions.set(region.id, { region, inside, shape, active, signature });
    }
    scenes.set(scene.id, { scene, tokens, regions });
  }
  return { scenes, combat: captureCombat() };
}

function combatEvents(old, next, user) {
  const roundChanged = old?.combat !== next?.combat || old?.round !== next?.round;
  if (!roundChanged && old?.turn === next?.turn && old?.current?.combatant === next?.current?.combatant) return;
  function notify(entry, name) {
    if (!entry?.token) return;
    const { regions, ...data } = entry;
    for (const region of regions) if (!region.hidden) fire(region, name, data, user);
  }
  notify(old?.current, 'tokenTurnEnd');
  if (roundChanged) {
    for (const entry of old?.participants || []) notify(entry, 'tokenRoundEnd');
    for (const entry of next?.participants || []) notify(entry, 'tokenRoundStart');
  }
  notify(next?.current, 'tokenTurnStart');
}

function lifecycle(prev, next, oldScene, scene, user) {
  for (const [id, row] of prev?.active || []) {
    if (next?.active.has(id)) continue;
    for (const key of prev.inside) fire(prev.region, 'tokenExit', { token: oldScene.tokens.get(key).token, movement: null }, user, [row]);
    if (prev.region.scene === canvas.scene) fire(prev.region, 'behaviorUnviewed', {}, user, [row]);
    fire(prev.region, 'behaviorDeactivated', {}, user, [row]);
  }
  for (const [id, row] of next?.active || []) {
    if (prev?.active.has(id)) continue;
    fire(next.region, 'behaviorActivated', {}, user, [row]);
    if (next.region.scene === canvas.scene) fire(next.region, 'behaviorViewed', {}, user, [row]);
    for (const key of next.inside) fire(next.region, 'tokenEnter', { token: scene.tokens.get(key).token, movement: null }, user, [row]);
  }
}

// Compute events only after storage accepted the revision. Canvas refreshes,
// optimistic mutations and rollbacks must never replay gameplay effects.
export function dispatchRegions(previous, author, operation = {}) {
  const current = captureRegions();
  const user = game.users.get(author) ?? { id: author };
  for (const [sceneId, scene] of current.scenes) {
    const old = previous.scenes.get(sceneId);
    if (!old && !game.user.isGM) continue;
    const ids = new Set([...old?.regions.keys() || [], ...scene.regions.keys()]);
    for (const id of ids) {
      const a = old?.regions.get(id), b = scene.regions.get(id);
      lifecycle(a, b, old, scene, user);
      if (a && b && a.signature !== b.signature) fire(b.region, 'regionBoundary', {}, user);
    }
    if (!old) continue;
    for (const key of new Set([...old.tokens.keys(), ...scene.tokens.keys()])) {
      const start = old.tokens.get(key), end = scene.tokens.get(key);
      const token = (end || start).token;
      const moved = start && end && Object.keys(start.position).some(field => start.position[field] !== end.position[field]);
      const motion = operation.motion?.scene === sceneId && operation.motion.token === key ? operation.motion : null;
      const movement = moved ? (operation.movement?.token === token ? operation.movement :
        movementData(token, start.position, end.position, motion?.id, motion?.action)) : null;
      const events = [];
      for (const id of ids) {
        const a = old.regions.get(id), b = scene.regions.get(id);
        if (!a || !b || b.region.hidden) continue;
        const before = a.inside.has(key), after = b.inside.has(key);
        const targets = [...b.active].filter(([key]) => a.active.has(key)).map(([, row]) => row);
        const changes = moved && !movement.teleport && a.signature === b.signature ?
          b.shape.transitions(start.center, end.center) : before !== after ? [{ t: 1, enter: after }] : [];
        for (const { t, enter } of changes) {
          if (moved) events.push({ t, region: b.region, name: enter ? 'tokenMoveIn' : 'tokenMoveOut', targets });
          events.push({ t, region: b.region, name: enter ? 'tokenEnter' : 'tokenExit', targets });
        }
        if (moved && before && after && !changes.length) events.push({ t: 1, region: b.region, name: 'tokenMoveWithin', targets });
      }
      events.sort((a, b) => a.t - b.t);
      if (movement && token.rendered) {
        if (movement.teleport || operation.animate === false) token.object._finishMovement?.();
        else {
          const crossings = events.filter(event => event.name === 'tokenMoveIn' || event.name === 'tokenMoveOut').map(event => ({
            t: event.t,
            emit() {
              if (event.region.scene.regions.get(event.region.id) !== event.region) return;
              const position = { ...start.position };
              for (const key of ['x','y','width','height','elevation']) {
                position[key] += (end.position[key] - start.position[key]) * event.t;
              }
              fire(event.region, event.name === 'tokenMoveIn' ? 'tokenAnimateIn' : 'tokenAnimateOut',
                { token, position }, user, event.targets.filter(row => row.active && row.region.behaviors.get(row.id) === row), true);
            },
          }));
          token.object.animateMovement?.(start.center, end.center, crossings);
        }
      }
      for (const event of events) {
        fire(event.region, event.name, { token, movement }, user, event.targets, true);
      }
      if (movement) Hooks.callAll('moveToken', token, movement, operation, user);
    }
  }
  combatEvents(previous.combat, current.combat, user);
}
