import { bad, validId } from './gamePaths.js';

// The desktop host selects the local seat. The nested module frame never gets
// a method for switching it. This is a shared local table, not account login.
function seat(world, id) {
  if (id === 'local') return { _id: id, role: 4 };
  const user = world?.collections?.users?.find(entry => entry._id === id && entry.role === 1);
  if (!user) throw bad('玩家席位已移除', 403);
  return user;
}

const canRead = (doc, user) => (doc.ownership?.[user._id] ?? doc.ownership?.default ?? 0) >= 2;
const owns = (actor, user) => user.character === actor._id || (actor.ownership?.[user._id] ?? actor.ownership?.default) === 3;
const visible = entry => !entry.hidden;

function publicNpc(doc) {
  if (!doc.flags?.linshe) return doc;
  const {npc,npcStep,...rest}=doc.flags.linshe;
  return {...doc,flags:{...doc.flags,linshe:rest}};
}

function publicCombat(combat, scenes) {
  const tokens = scenes.find(scene => scene._id === combat.scene)?.tokens ?? [];
  const hiddenTokens = new Set(tokens.filter(token => token.hidden).map(token => token._id));
  const canSee = entry => visible(entry) && !hiddenTokens.has(entry.tokenId);
  const entries = combat.combatants ?? [];
  // Match Combat.turns, including stable ties, without sorting the stored collection.
  const order = [...entries].sort((a, b) => (b.initiative ?? -Infinity) - (a.initiative ?? -Infinity));
  const turn = order.filter(canSee).indexOf(order[combat.turn]);
  return { ...combat, turn: turn < 0 ? null : turn, combatants: entries.filter(canSee).map(publicNpc) };
}

// Resolve only effects on documents already visible to the seat. Their timers
// count hidden turns too, but the full initiative order stays with the keeper.
function projectEffectTurns(collections, combat) {
  const size = combat.combatants.length;
  function withEffects(owner, base) {
    if (!owner.effects?.length) return owner;
    const effects = owner.effects.map(effect => {
      if (!effect.duration || effect._deleted) return effect;
      // A synthetic actor can override only part of an inherited duration.
      const original = base?.effects?.find(entry => entry._id === effect._id)?.duration;
      const duration = { ...original, ...effect.duration };
      for (const key of Object.keys(effect.duration)) {
        if (key.startsWith('-=')) delete duration[key.slice(2)];
      }
      if (duration.seconds || !(duration.turns || duration.rounds)) return effect;
      const passed = (combat.round - (duration.startRound ?? 1)) * size + combat.turn - (duration.startTurn ?? 0);
      const remaining = duration.combat && duration.combat !== combat._id ? 0 :
        (duration.rounds || 0) * size + (duration.turns || 0) - passed;
      return { ...effect, linsheSeatTurns: remaining };
    });
    return { ...owner, effects };
  }
  function withActorEffects(actor, base) {
    const projected = withEffects(actor, base);
    return actor.items?.length ? { ...projected, items: actor.items.map(item => withEffects(item)) } : projected;
  }
  collections.actors = collections.actors.map(actor => withActorEffects(actor));
  collections.items = collections.items.map(item => withEffects(item));
  const actors = new Map(collections.actors.map(actor => [actor._id, actor]));
  for (const scene of collections.scenes) {
    scene.tokens = scene.tokens.map(token => {
      if (token.actorLink !== false || !(token.delta || token.actorData)) return token;
      const key = token.delta ? 'delta' : 'actorData';
      return { ...token, [key]: withActorEffects(token[key], actors.get(token.actorId)) };
    });
  }
}

function project(world, id) {
  const user = seat(world, id);
  if (user.role === 4) return world;
  const source = world.collections;
  const collections = {
    users: source.users.map(({ _id, role, name, character, color, hotbar, flags }) =>
      ({ _id, role, name, character, color, ...(id === _id ? { hotbar, flags } : {}) })),
    actors: (source.actors || []).filter(actor => owns(actor, user) || canRead(actor, user)).map(actor => owns(actor, user)
      ? { ...actor, ownership: { ...actor.ownership, [id]: 3 } } : actor),
    messages: (source.messages || []).filter(message => !message.whisper?.length || message.whisper.includes(id) ||
      message.author === id && !message.blind),
    journal: source.journal.filter(entry => canRead(entry, user)),
    items: (source.items || []).filter(item => canRead(item, user)),
    macros: source.macros.filter(macro => macro.type === 'chat' && canRead(macro, user)),
    tables: source.tables.filter(table => canRead(table, user)),
    cards: (source.cards || []).filter(stack => stack.type !== 'deck' && canRead(stack, user)),
    playlists: (source.playlists || []).filter(track => track.playing || track.sounds?.some(sound => sound.playing) || canRead(track, user)),
    combats: (source.combats || []).filter(encounter => encounter.active).map(combat => publicCombat(combat, source.scenes)),
  };
  const scenes = source.scenes.filter(scene => scene.active);
  collections.scenes = (scenes.length ? scenes : source.scenes.slice(0, 1)).map(scene => ({
    ...scene, tokens: scene.tokens.filter(visible).map(publicNpc).map(token => {
      if (collections.actors.some(actor => actor._id === token.actorId)) return token;
      const { delta, actorData, ...publicToken } = token;
      return publicToken;
    }),
    walls: scene.walls.map(wall => wall.door === 2 ? { _id: wall._id, c: wall.c, door: 0, ds: 0 } : wall),
    notes: scene.notes.filter(note => visible(note) && (!note.entryId || collections.journal.some(entry => entry._id === note.entryId))),
    regions: (scene.regions || []).filter(visible).map(region => ({ ...region,
      behaviors: (region.behaviors || []).filter(entry => entry.type !== 'linshe.portal' && entry.type !== 'executeScript') })),
    ...Object.fromEntries(['lights','tiles','drawings','sounds','templates'].map(key => [key, (scene[key] || []).filter(visible)])),
  }));
  const combat = source.combats?.find(entry => entry.active);
  if (combat?.combatants?.length > collections.combats[0]?.combatants.length) projectEffectTurns(collections, combat);
  const exploration = Object.fromEntries(Object.entries(world.exploration || {}).filter(([key]) => key.endsWith(':' + id)));
  const motion = world.motion && collections.scenes.some(scene => scene._id === world.motion.scene &&
    scene.tokens.some(token => token._id === world.motion.token)) ? world.motion : undefined;
  return { collections, modules: world.modules, settings: world.settings, exploration, motion,
    userSettings: { [id]: world.userSettings?.[id] || {} } };
}

function intersects(start, end, wall) {
  if (wall.move === 0 || wall.door && wall.ds === 1) return false;
  const [x, y, u, v] = wall.c;
  const dx = end.x - start.x, dy = end.y - start.y;
  const det = dx * (v - y) - dy * (u - x);
  if (!det) return false;
  const a = ((x - start.x) * (v - y) - (y - start.y) * (u - x)) / det;
  const b = ((x - start.x) * dy - (y - start.y) * dx) / det;
  return a >= 0 && a < 1 && b >= 0 && b <= 1;
}

// A sheet edit describes a single document batch. Consult only the stored
// assignment and grant. Never copy user flags, ownership, effects or macros
// from the player's snapshot, even for a character they control.
function mergeSheetEdit(source, user, next) {
  const { actorId, type, operation, ids } = next.sheetEdit;
  const actor = source.actors.find(entry => entry._id === actorId);
  if (!actor || actor.flags?.linshe?.managed || user.character !== actorId ||
      user.flags?.linshe?.editableActor !== actorId) throw bad('此席位无权编辑该角色', 403);
  const view = next.collections.actors?.find(entry => entry._id === actorId);
  if (!view || !Array.isArray(ids) || !ids.length || new Set(ids).size !== ids.length) throw bad('角色卡修改无效');
  function copyFields(doc, proposed) {
    if (typeof proposed?.name !== 'string' || !proposed.name.trim() || proposed.name.length > 512 ||
        !proposed.system || typeof proposed.system !== 'object' || Array.isArray(proposed.system)) throw bad('无效的角色卡字段');
    doc.name = proposed.name;
    doc.system = proposed.system;
  }
  if (type === 'Actor' && operation === 'Update' && ids.length === 1 && ids[0] === actorId) {
    return copyFields(actor, view);
  }
  if (type !== 'Item' || !Array.isArray(view.items)) throw bad('此席位只可修改角色卡及随身物品', 403);
  const items = new Map((actor.items || []).map(item => [item._id, item]));
  const incoming = new Map(view.items.map(item => [validId(item?._id), item]));
  if (incoming.size !== view.items.length) throw bad('物品编号重复');
  for (const id of ids) {
    validId(id);
    const existing = items.get(id), proposed = incoming.get(id);
    if (existing?.flags?.linshe?.managed) throw bad('此物品由剧情维护', 403);
    if (operation === 'Delete' && existing && !proposed) { items.delete(id); continue; }
    if (operation === 'Create' && !existing && typeof proposed?.type === 'string' && /^[\w.-]{1,100}$/.test(proposed.type)) {
      items.set(id, { _id: id, type: proposed.type, flags: {}, effects: [] });
    } else if (operation !== 'Update' || !existing) throw bad('物品修改无效');
    const item = items.get(id);
    copyFields(item, proposed);
    if (Number.isSafeInteger(proposed.sort)) item.sort = proposed.sort;
  }
  actor.items = [...items.values()];
}

// Apply individual allowed changes to the authoritative world. Never replace
// hidden collections with a player's partial copy.
function merge(world, id, next) {
  const user = seat(world, id);
  if (user.role === 4) return next;
  delete world.motion;
  const source = world.collections;
  const changes = next.collections;
  if (next.sheetEdit) mergeSheetEdit(source, user, next);
  const scene = source.scenes.find(entry => entry.active) || source.scenes[0];
  const view = changes.scenes?.find(entry => entry._id === scene?._id);
  if (view) {
    for (const item of view.tokens || []) {
      const token = scene.tokens.find(entry => entry._id === item._id && visible(entry));
      if (!token || token.x === item.x && token.y === item.y) continue;
      if (world.settings?.['core.paused']) throw bad('桌面已暂停', 403);
      const actor = source.actors.find(entry => entry._id === token.actorId);
      if (!actor || !owns(actor, user)) throw bad('没有移动该棋子的权限', 403);
      const size = scene.grid?.size || 80;
      const w = size * (token.width || 1) * (scene.grid?.type >= 4 ? 2 / Math.sqrt(3) : 1);
      const h = size * (token.height || 1) * ([2, 3].includes(scene.grid?.type) ? 2 / Math.sqrt(3) : 1);
      const center = doc => ({ x: doc.x + w / 2, y: doc.y + h / 2 });
      if (!Number.isFinite(item.x) || !Number.isFinite(item.y) || item.x < 0 || item.y < 0 ||
          item.x + w > scene.width + 1e-6 || item.y + h > scene.height + 1e-6 ||
          scene.walls.some(wall => intersects(center(token), center(item), wall))) throw bad('棋子不能移至此处');
      Object.assign(token, { x: item.x, y: item.y });
    }
    for (const item of view.walls || []) {
      const wall = scene.walls.find(entry => entry._id === item._id);
      if (wall?.door === 1 && wall.ds !== 2 && wall.ds !== item.ds && [0, 1].includes(item.ds)) {
        if (world.settings?.['core.paused']) throw bad('桌面已暂停', 403);
        wall.ds = item.ds;
      }
    }
    const key = scene._id + ':' + id;
    if (next.exploration?.[key]) (world.exploration ??= {})[key] = next.exploration[key];
  }
  const ids = new Set(source.messages.map(message => message._id));
  for (const message of changes.messages || []) {
    if (ids.has(message._id)) continue;
    source.messages.push({ ...message, author: id, timestamp: Date.now(),
      speaker: { alias: user.name, actor: user.character, scene: scene?._id } });
  }
  (world.userSettings ??= {})[id] = next.userSettings?.[id] || {};
  return world;
}

export function createTabletopSeats(emit) {
  const connections = new Map();
  function presence(sessionId, sender, userId, leave = false) {
    const now = Date.now();
    let changed = false;
    for (const [key, connection] of connections) {
      if (connection.expires <= now || leave && sender === key && connection.sessionId === sessionId) {
        connections.delete(key);
        if (connection.sessionId === sessionId) changed = true;
      }
    }
    if (!leave) {
      if (!connections.has(sender)) changed = true;
      connections.set(sender, { sessionId, userId, expires: now + 65000 });
    }
    const users = [...new Set(Array.from(connections.values()).filter(item => item.sessionId === sessionId).map(item => item.userId))];
    if (changed) emit('tabletop-presence', { sessionId, users });
    return users;
  }
  return { seat, presence, project, merge };
}
