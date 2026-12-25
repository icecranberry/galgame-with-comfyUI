import { Collection, Hooks, randomID, deepClone } from './core.js';
import { captureRegions, dispatchRegions } from './regions.js';
import {onQuestMutation,announceQuest} from './quests.js';

export function sceneData(name) {
  return {
    _id: randomID(), name, active: true, width: 1600, height: 1000,
    grid: { type: 1, size: 80, distance: 1.5, units: '米' }, background: { src: '' },
    tokens: [], walls: [], lights: [], notes: [], flags: {},
  };
}

export function worldData(initial) {
  const data = deepClone(initial.world) ?? { collections: {}, modules: [], settings: {} };
  const source = data.collections;
  source.actors ??= [];
  source.scenes ??= [];
  source.journal ??= [];
  const campaign = initial.campaign;
  const previousUser = source.users?.find(entry => entry._id === 'local');
  const user = { ...previousUser, hotbar: previousUser?.hotbar || {}, flags: previousUser?.flags || {}, _id: 'local', name: '守秘人', role: 4 };
  source.users = [user, ...(source.users || []).filter(entry => entry._id !== 'local')];
  for (const item of source.users) {
    item.hotbar ??= {};
    item.active = item._id === (initial.userId || 'local');
  }
  if (!campaign) {
    if (!source.scenes.length) source.scenes.push(sceneData('起始场景'));
    return data;
  }
  if (campaign.mode !== 'keeper') Object.assign(user, { role: 1, name: '调查员' });
  const marker = id => ({ linshe: { managed: id } });
  const find = (list, id) => list.find(doc => doc.flags?.linshe?.managed === id);
  const key = `scene:${campaign.scene.id}`;
  let scene = find(source.scenes, key);
  if (!scene) {
    scene = { ...sceneData(campaign.scene.name), flags: marker(key) };
    source.scenes.push(scene);
  }
  for (const entry of source.scenes) entry.active = entry === scene;
  if (campaign.background && (!scene.background?.src || scene.background.src === scene.flags.linshe.autoBackground)) {
    scene.background = { src: campaign.background };
    scene.flags.linshe.autoBackground = campaign.background;
  }
  function handout(id, title, content) {
    let entry = find(source.journal, id);
    if (!entry) {
      entry = { _id: randomID(), flags: marker(id), pages: [], ownership: { default: 2 } };
      source.journal.push(entry);
    }
    entry.name = title;
    entry.pages = [{ _id: entry.pages[0]?._id || randomID(), name: title, type: 'text', text: { content, format: 1 } }];
  }
  handout(key, campaign.scene.name, campaign.scene.publicDesc);
  for (const clue of campaign.clues) handout(`clue:${clue.id}`, clue.title, clue.content);
  const grid = scene.grid.size;
  function openSpace(x, y, occupied, clearance) {
    return x >= 0 && y >= 0 && x + grid <= scene.width && y + grid <= scene.height &&
      !occupied.some(t => t.x < x+grid && t.y < y+grid && t.x+(t.width || 1)*grid > x && t.y+(t.height || 1)*grid > y) &&
      !(campaign.scene.mapSites || []).some(p =>
        Math.hypot(x+grid/2-p.x*scene.width/100,y+grid/2-p.y*scene.height/100) < grid*clearance);
  }
  function startingPoint(index) {
    const x = grid * (3 + index * 2);
    for (const row of [6,7,5,8,4,9,3,10,2,1]) {
      if (openSpace(x, row*grid, scene.tokens, 1.5)) return { x, y: row*grid };
    }
    return { x, y: 6*grid };
  }
  campaign.investigators.forEach((card, index) => {
    const id = `investigator:${card.name}`;
    let actor = find(source.actors, id);
    if (!actor) {
      actor = { _id: randomID(), type: 'investigator', flags: marker(id) };
      source.actors.push(actor);
    }
    const { name, avatar, standing, player, ...system } = card;
    Object.assign(actor, { name, img: avatar || standing, system, ownership: { default: 2, local: player ? 3 : 2 } });
    if (player) Object.assign(user, { character: actor._id, name });
    if (!scene.tokens.some(token => token.actorId === actor._id)) {
      scene.tokens.push({ _id: randomID(), actorId: actor._id, name, texture: { src: actor.img },
        actorLink: true, ...startingPoint(index), width: 1, height: 1 });
    }
  });
  // Cast is a projection of presented dialogue. Reuse document IDs on reload,
  // and never import the scenario's private NPC record or its full name.
  const live = new Set();
  const staged = token => token.flags?.linshe?.cast === true;
  const occupied = scene.tokens.filter(token => !staged(token));
  for (const cue of campaign.cast || []) {
    const site = campaign.scene.mapSites.find(point => point.name === cue.site);
    if (!site) continue;
    const id = 'cast:' + cue.id;
    let actor = find(source.actors, id);
    if (!actor) {
      actor = { _id: randomID(), type: 'npc', flags: marker(id), ownership: { default: 2 }, system: {} };
      source.actors.push(actor);
    }
    actor.name = cue.name;
    const anchor = { x: site.x * scene.width / 100, y: site.y * scene.height / 100 };
    const positions = [];
    for (const step of [1, 2]) for (let i=0; i<8; i++) {
      const x = Math.round((anchor.x / grid - .5) + step*Math.cos(i*Math.PI/4)) * grid;
      const y = Math.round((anchor.y / grid - .5) + step*Math.sin(i*Math.PI/4)) * grid;
      if (openSpace(x, y, occupied, .87)) positions.push({ x, y });
    }
    if (!positions.length) continue;
    let token = find(scene.tokens, id);
    if (!token) {
      token = { _id: randomID(), actorId: actor._id, actorLink: true, width: 1, height: 1, flags: marker(id) };
      scene.tokens.push(token);
    }
    token.flags.linshe.cast = true;
    Object.assign(token, positions[0], { name: cue.name });
    occupied.push(token);
    live.add(token);
  }
  for (const entry of source.scenes) entry.tokens = entry.tokens.filter(t => !staged(t) || live.has(t));
  return data;
}

async function saveIllustration({title,caption,src}) {
  if (!game.ready || !game.linshe.creating || game.userId!=='local' || game.linshe.campaign ||
      !src.startsWith('/game-media/trpg-simulator/'+game.world.id+'/assets/')) throw Error('此桌面暂时无法保存插画');
  const note=document.createElement('p');
  note.textContent=caption;
  const existing=game.journal.find(entry=>entry.getFlag('linshe','illustration')===src);
  const entry=existing ?? await JournalEntry.create({
    name:'绘卷 · '+title,ownership:{default:0},flags:{linshe:{illustration:src}},
    pages:[{_id:randomID(),name:'插画',type:'image',src,sort:0},
      {_id:randomID(),name:'现场手记',type:'text',text:{content:note.outerHTML,format:1},sort:1000}],
  });
  if (!entry) throw Error('创建日志已取消，可以重试保存');
  ui.sidebar.changeTab('journal');
  await entry.sheet.render(true);
}

export function createTransport(port) {
  const pending = new Map();
  port.onmessage = ({ data,ports }) => {
    if (typeof data.tableCovered === 'boolean') {
      game.linshe.tableCovered = data.tableCovered;
      return;
    }
    if (data.illustration && ports[0]) {
      saveIllustration(data.illustration).then(()=>ports[0].postMessage({ok:true}),e=>ports[0].postMessage({error:e.message}));
      return;
    }
    if (typeof data.npcEnabled === 'boolean') {
      game.linshe.npcEnabled = data.npcEnabled;
      Hooks.callAll('linsheNpcToggle', data.npcEnabled);
      return;
    }
    if (data.keeperCommand) {
      const keeperReply = data.keeperCommand;
      import('./keeper.js').then(m => m.keeperCommand(data.payload))
        .then(result => port.postMessage({ keeperReply, result }))
        .catch(error => port.postMessage({ keeperReply, error: error.message }));
      return;
    }
    if (data.online) return game.onPresence?.(data.online);
    if (data.change) return game.onChange?.(data.change);
    if (data.socket) return game.socket?.receive(data.socket);
    const request = pending.get(data.id);
    if (!request) return;
    pending.delete(data.id);
    if (data.error) request.reject(Object.assign(new Error(data.error), { status: data.status }));
    else request.resolve(data.result);
  };
  return (method, payload) => new Promise((resolve, reject) => {
    const id = randomID();
    pending.set(id, { resolve, reject });
    port.postMessage({ id, method, payload });
  });
}

class PackageSocket {
  constructor(request) {
    this.request = request;
    this.listeners = new Map();
  }
  on(channel, listener) {
    if (!this.listeners.has(channel)) this.listeners.set(channel, new Set());
    this.listeners.get(channel).add(listener);
    return this;
  }
  once(channel, listener) {
    const handler = (...args) => {
      this.off(channel, handler);
      return listener(...args);
    };
    return this.on(channel, handler);
  }
  off(channel, listener) {
    if (!listener) this.listeners.delete(channel);
    else this.listeners.get(channel)?.delete(listener);
    return this;
  }
  emit(channel, ...args) {
    const callback = typeof args.at(-1) === 'function' ? args.pop() : null;
    this.request('socket', { channel, args }).then(result => callback?.(result))
      .catch(error => Hooks.onError(channel, error));
    return this;
  }
  receive({ channel, args, userId }) {
    if (channel === 'system.' + game.system.id && args.length === 1 && args[0]?.linsheAudio === 1) {
      return canvas.sounds.receiveSound(args[0], userId).catch(error => Hooks.onError('位置音效', error));
    }
    for (const fn of this.listeners.get(channel) || []) {
      Promise.resolve().then(() => fn(...args, userId)).catch(error => Hooks.onError(channel, error));
    }
  }
}

function documentIndex() {
  const index = new Map();
  function collect(collection) {
    for (const doc of collection) {
      const data = doc.toObject();
      for (const key of Object.values(doc.constructor.metadata.embedded)) {
        delete data[key];
        collect(doc[key]);
      }
      if (doc.documentName === 'Token' && !doc.isLinked && doc.actor) collect([doc.actor]);
      index.set(doc.uuid, { doc, data });
    }
  }
  for (const collection of game.collections) collect(collection);
  return index;
}

function dispatchChanges(previous, author) {
  const options = { remote: true };
  for (const [uuid, { doc, data }] of documentIndex()) {
    const before = previous.get(uuid);
    previous.delete(uuid);
    if (!before) {
      Hooks.callAll('create' + doc.documentName, doc, options, author);
      continue;
    }
    const delta = {};
    for (const [key, value] of Object.entries(data)) {
      if (JSON.stringify(before.data[key]) !== JSON.stringify(value)) delta[key] = value;
    }
    for (const key of Object.keys(before.data)) if (!(key in data)) delta['-=' + key] = null;
    if (Object.keys(delta).length) Hooks.callAll('update' + doc.documentName, doc, delta, options, author);
  }
  for (const { doc } of previous.values()) Hooks.callAll('delete' + doc.documentName, doc, options, author);
}

import { seedNpcHistory } from './npc-memory.js';
export function bindWorld(initial, request) {
  if (!initial.campaign && initial.system==='dnd5e' && !initial.safeMode && initial.userId==='local') {
    game.linshe.describeSpell = messageId => request('describeSpell',{messageId});
  }
  if (!initial.campaign && initial.system === 'CoC7' && !initial.safeMode && (initial.userId || 'local') === 'local') {
    game.linshe.inspectSet = name => request('inspectSet',{ sceneId:canvas.scene.id, url:canvas.weather.keeperSet?.url, name });
  }
  if (initial.campaign) game.linshe.draftSite = site => request('draftSite', {
    site, scene: game.linshe.campaign.scene.id, frame: game.linshe.campaign.frameId,
  });
  game.socket = new PackageSocket(request);
  game.time = {
    get components() { return this.calendar.timeToComponents(this.worldTime); },
    calendar: {
      days:{secondsPerMinute:60,minutesPerHour:60,hoursPerDay:24,daysPerYear:365,daysPerLeapYear:366},
      isLeapYear(year) { return year%4===0 && (year%100!==0 || year%400===0); },
      timeToComponents(seconds) {
        const date = new Date(seconds*1000);
        const start = new Date(date);
        start.setUTCMonth(0,1);
        start.setUTCHours(0,0,0,0);
        return { year:date.getUTCFullYear(), month:date.getUTCMonth(), dayOfMonth:date.getUTCDate(),
          day:Math.floor((date-start)/86400000), dayOfWeek:date.getUTCDay(),
          hour:date.getUTCHours(), minute:date.getUTCMinutes(), second:date.getUTCSeconds() };
      },
      progressDay() { return ((game.time.worldTime % 86400) + 86400) % 86400 / 86400; },
      progressNight() { return (this.progressDay() + .5) % 1; },
      format(c, formatter) {
        if (typeof formatter === 'function') return formatter(c);
        const pad = n => String(n).padStart(2,'0');
        const time = pad(c.hour) + ':' + pad(c.minute);
        const date = (c.month + 1) + '月' + c.dayOfMonth + '日';
        if (/hour|minute|second|time/i.test(formatter)) return /second/i.test(formatter) ? time + ':' + pad(c.second) : time;
        return /year/i.test(formatter) ? c.year + '年' + date : date;
      }
    },
    get worldTime() { return game.values?.['core.time'] ?? 0; },
    get serverTime() { return Date.now(); },
    async advance(seconds) {
      if (!game.user.isGM || !Number.isFinite(seconds)) throw new Error('无法推进世界时间');
      await game.commit(() => { game.values['core.time'] = this.worldTime + seconds; });
      return this.worldTime;
    },
    async set(seconds) {
      if (!game.user.isGM || !Number.isFinite(seconds)) throw new Error('无法调整世界时间');
      await game.commit(() => { game.values['core.time'] = seconds; });
      return this.worldTime;
    },
  };
  let revision = initial.revision;
  let performers = initial.performers || [];
  game.linshe.performer = actorId => {
    if (game.linshe.campaign) {
      const key = game.actors.get(actorId)?.getFlag('linshe', 'managed');
      return game.linshe.campaign.investigators.find(card => 'investigator:' + card.name === key);
    }
    return performers.find(p => p.actorId === actorId);
  };
  const guided = initial.guide === 'echo-station' && !initial.safeMode && !game.linshe.authoring && initial.userId === 'local';
  if (guided) game.linshe.finishGuide = (story = false) => request('finishGuide', { story });
  const canHost=!initial.campaign && !initial.safeMode && initial.userId==='local' && !initial.guide;
  document.body.classList.toggle('has-illustration',canHost && game.linshe.authoring);
  if (canHost) {
    document.body.classList.toggle('has-npc-toggle', !game.linshe.authoring);
    if (!game.linshe.authoring) game.linshe.discuss = async actorId => {
      if (await game.linshe.pauseForCompanion?.() === false) return;
      await game.linshe.afterTurnWrites();
      try { await request('discuss', { actorId, sceneId: canvas.scene.id, revision }); }
      catch (error) { ui.notifications.warn(error.message); }
    };
    if (game.linshe.authoring) game.linshe.castActor = async actorId => {
      if (await game.linshe.pauseForCompanion?.() === false) return;
      await game.linshe.afterTurnWrites();
      const types = (game.documentTypes.Actor || []).map(id => {
        const key = 'TYPES.Actor.' + id;
        return { id, label: game.i18n.has(key) ? game.i18n.localize(key) : id };
      });
      try {
        const result = await request('castActor', { actorId, revision, types,
          seed: !revision && !initial.world ? snapshot() : undefined });
        if (!result) return;
        await game.onChange(result.revision);
        ui.sidebar.changeTab('actors');
        ui.notifications.info(actorId ? '已更新扮演者' : '已加入队伍，可将角色放上地图');
      } catch (error) {
        ui.notifications.warn(error.message);
        await game.onChange('check');
      }
    };
    game.linshe.npcDecision=async (entryId,signal)=>{
      signal?.throwIfAborted();
      const decisionId=randomID();
      const cancel=()=>request('cancelNpcDecision',{decisionId}).catch(error=>Hooks.onError('取消 AI 行动',error));
      signal?.addEventListener('abort',cancel,{once:true});
      try { return await request('npcDecision',{entryId,revision,decisionId}); }
      finally { signal?.removeEventListener('abort',cancel); }
    };
    game.linshe.worldRevision=()=>revision;
  }
  // Module scripts can enqueue writes before the system registers its document classes.
  // Keep those writes behind hydration so they cannot replace an existing world with empty collections.
  let hydrated;
  let queue = new Promise(resolve => { hydrated = resolve; });
  // Turn-change listeners can enqueue chat and time updates synchronously.
  // Capture their writes after all listeners have been called.
  game.linshe.afterTurnWrites = async () => {
    await Promise.resolve();
    await queue;
  };
  const status = document.querySelector('#status');
  game.userId = initial.userId || 'local';
  let online = [game.userId];
  game.onPresence = ids => {
    online = ids;
    for (const user of game.users) {
      const active = ids.includes(user.id);
      if (user.active === active) continue;
      user.active = active;
      Hooks.callAll('userConnected', user, active);
    }
    game.renderPlayers?.();
  };
  function loadSettings(data) {
    game.values = data.settings;
    game.userSettings = data.userSettings ?? {};
    game.preferences = game.userSettings[game.userId] ??= {};
  }
  let localPause = false;
  let pendingPause = null;
  const emitPause = (paused, broadcast, userId) => {
    if (game.paused === paused) return;
    game.paused = paused;
    Hooks.callAll('pauseGame', paused, { broadcast, userId });
  };
  const syncPause = author => {
    const shared = Boolean(game.values['core.paused']);
    if (shared) localPause = false;
    emitPause(pendingPause?.value ?? (shared || localPause), true, author);
  };
  game.togglePause = (pause = !game.paused, { broadcast = false, userId = game.userId } = {}) => {
    pause = Boolean(pause);
    if (!broadcast) {
      localPause = pause && !game.values['core.paused'];
      emitPause(pendingPause?.value ?? (localPause || Boolean(game.values['core.paused'])), false, userId);
      return game.paused;
    }
    if (!game.user.isGM) throw new Error('只有守秘人能暂停整个桌面');
    localPause = false;
    if (pendingPause?.value === pause || !pendingPause && pause === Boolean(game.values['core.paused'])) {
      syncPause(game.userId);
      return game.paused;
    }
    const change = pendingPause = { value: pause };
    const done = () => {
      if (pendingPause === change) {
        pendingPause = null;
        syncPause(game.userId);
      }
    };
    game.commit(() => { game.values['core.paused'] = pause; }).then(done, error => {
      done();
      Hooks.onError('同步暂停状态', error);
    });
    emitPause(pause, true, game.userId);
    return game.paused;
  };
  function restore(data) {
    canvas.visibility.explored = data.exploration || {};
    game.enabled = data.modules;
    loadSettings(data);
    game.users.restore(data.collections.users);
    game.user = game.users.get(game.userId, { strict: true });
    for (const user of game.users) user.active = online.includes(user.id);
    for (const collection of game.collections) {
      if (collection !== game.users) collection.restore(data.collections[collection.documentClass.collectionName] || []);
    }
    seedNpcHistory();
    prepareTimedEffects();
  }
  function prepareTimedEffects() {
    const prepare = actor => {
      if (Array.from(actor.allApplicableEffects()).some(effect => effect.isTemporary)) actor.prepareData();
    };
    for (const actor of game.actors) prepare(actor);
    for (const scene of game.scenes) {
      for (const token of scene.tokens) if (!token.isLinked && token.actor) prepare(token.actor);
    }
  }
  game.prepareTimedEffects = prepareTimedEffects;
  function timeChanged(previous, author, remote = false) {
    const delta = game.time.worldTime - previous;
    if (delta) {
      const options={remote};
      Hooks.callAll('updateWorldTime', game.time.worldTime, delta, options, author);
      const hud=foundry.applications.instances.get('calendar-hud');
      if (hud?.rendered && typeof hud.renderCore==='function')
        Promise.resolve().then(()=>hud.renderCore(options.dnd5e?.deltas)).catch(e=>Hooks.onError('日历刷新',e));
    }
  }
  function snapshot() {
    const collections = {};
    for (const collection of game.collections) collections[collection.documentClass.collectionName] = collection.toJSON();
    for (const user of collections.users) delete user.active;
    return deepClone({ modules: game.enabled, settings: game.values, userSettings: game.userSettings, collections, exploration: canvas.visibility.explored });
  }
  function enqueue(task) {
    const operation = queue.then(task);
    queue = operation.catch(() => {});
    return operation;
  }
  function notifyRegions(previous, author, operation) {
    try { dispatchRegions(previous, author, operation); }
    catch (error) { Hooks.onError('区域事件', error); }
  }
  game.commit = (mutate, operation) => enqueue(async () => {
    let quest;
    const previous = snapshot();
    const regions = captureRegions();
    const before = game.time.worldTime;
    try {
      if (await mutate() === false) {
        restore(previous);
        return;
      }
      if (!operation?.questAction) quest=onQuestMutation(regions,operation);
      if (before !== game.time.worldTime) prepareTimedEffects();
      status.classList.remove('error');
      status.textContent = '保存中';
      const world = snapshot();
      if (operation?.sheetEdit && !game.user.isGM) world.sheetEdit = operation.sheetEdit;
      const movement = operation?.movement;
      if (movement?.token && game.user.isGM) {
        world.motion = { id: movement.id, action: movement.action, scene: movement.token.scene.id, token: movement.token.id };
      }
      const result = await request('write', { world, revision, operationId: randomID() });
      revision = result.revision;
      performers = performers.filter(p => game.actors.has(p.actorId));
      status.textContent = '已保存';
      timeChanged(before, game.userId);
    } catch (error) {
      restore(previous);
      status.classList.add('error');
      status.textContent = '保存失败';
      if (error.status === 409) game.onChange('check').catch(syncError => Hooks.onError('同步世界', syncError));
      throw error;
    } finally {
      game.refresh?.();
    }
    notifyRegions(regions, game.userId, operation);
    // The NPC's committed throw must finish before presenting any branch.
    if (quest && operation?.npcTurn && operation.onQuest) operation.onQuest(quest);
    else announceQuest(quest);
  });
  game.onChange = next => enqueue(async () => {
    if (revision >= next) return;
    const latest = await request('read');
    const storyChanged = latest.campaign && JSON.stringify(latest.campaign) !== JSON.stringify(game.linshe.campaign);
    if (latest.revision < revision || latest.revision === revision && !storyChanged) return;
    const previous = documentIndex();
    const regions = captureRegions();
    const before = game.time.worldTime;
    const oldValues = { ...game.values, ...game.preferences };
    if (latest.revision === revision) latest.world = snapshot();
    performers = latest.performers || [];
    restore(worldData(latest));
    syncPause(latest.author);
    const motion = latest.revision === revision + 1 ? latest.world?.motion : null;
    game.linshe.campaign = latest.campaign;
    if (storyChanged) game.viewedScene = game.scenes.active?.id;
    revision = latest.revision;
    game.refresh?.();
    dispatchChanges(previous, latest.author);
    notifyRegions(regions, latest.author, { remote: true, motion });
    timeChanged(before, latest.author, true);
    for (const [id, value] of Object.entries({ ...game.values, ...game.preferences })) {
      if (JSON.stringify(oldValues[id]) === JSON.stringify(value)) continue;
      game.settings.settings.get(id)?.onChange?.(value);
      Hooks.callAll('updateSetting', { key: id, value }, { value }, { remote: true }, latest.author);
    }
    status.classList.remove('error');
    status.textContent = '已同步';
    Hooks.callAll('linsheWorldSync', revision);
  });
  game.settings = {
    get storage() {
      const entries = store => new Collection(Object.entries(store ?? {}).map(([key,value]) => [key,{key,value:deepClone(value)}]));
      return new Map([['world',entries(game.values)],['client',entries(game.preferences)]]);
    },
    settings: new Collection(), menus: new Collection(),
    register(namespace, key, config) {
      if (config.type instanceof foundry.data.fields.DataField) {
        config = { default: config.type.getInitialValue(), choices: config.type.choices, ...config };
      }
      this.settings.set(`${namespace}.${key}`, { ...config, namespace, key });
    },
    registerMenu(namespace, key, config) { this.menus.set(`${namespace}.${key}`, config); },
    get(namespace, key) {
      const id = `${namespace}.${key}`;
      const config = this.settings.get(id, { strict: true });
      if (config.scope !== 'world' && Object.hasOwn(game.preferences, id)) return deepClone(game.preferences[id]);
      const value = deepClone(Object.hasOwn(game.values, id) ? game.values[id] : config.default);
      if (config.type?.prototype instanceof foundry.abstract.DataModel) return new config.type(value ?? {});
      return value;
    },
    async set(namespace, key, value) {
      const id = `${namespace}.${key}`;
      const config = this.settings.get(id, { strict: true });
      if (config.scope === 'world' && !game.user.isGM) throw new Error('仅守秘人可以修改世界设置');
      if (config.type instanceof foundry.data.fields.DataField) value = config.type.clean(value);
      await game.commit(() => {
        const store = config.scope === 'world' ? game.values : game.preferences;
        store[id] = deepClone(value);
      });
      config.onChange?.(value);
      Hooks.callAll('updateSetting', { key: id, value }, { value }, {}, game.user.id);
      return value;
    },
  };
  game.settings.register('core', 'rollMode', { scope: 'client', type: String, default: 'publicroll' });
  game.settings.register('linshe', 'quickPlay', { name:'快捷行动 · 直显骰点与快速走近', scope:'client', type:Boolean, default:false, config:!guided });
  game.settings.register('core', 'collectionSortingModes', { scope:'client', type:Object, default:{} });
  game.settings.register('core', 'adventureImports', { scope:'world', type:Object, default:{} });
  game.settings.register('core', 'uiConfig', { scope: 'client', type: Object, default: { fontScale: 1 } });
  game.settings.register('core', 'sheetThemes', { scope: 'client', type: Object, default: {} });
  game.settings.register('core', 'diceConfiguration', { scope: 'client', type: Object, default: {} });
  game.settings.register('core', 'globalAmbientVolume', { scope: 'client', type: Number, default: .7,
    onChange: () => canvas.sounds.refresh() });
  game.settings.register('core', 'time', { scope: 'world', type: Number, default: 0 });
  game.settings.register('core', 'messageMode', { scope: 'client', type: String, default: 'publicroll' });
  game.settings.register('core', 'language', { scope: 'client', type: String, default: 'cn' });
  game.settings.register('linshe', 'renderer', {
    name:'地图特效显示方式（重新进入后生效）', scope:'client', type:String, config:true, default:'auto',
    choices:{auto:'自动选择', webgl:'优先硬件加速（WebGL）', canvas:'二维画布（Canvas 2D）'},
  });
  if (initial.campaign) game.settings.register('linshe', 'mapPlates', { scope: 'client', type: Object, default: {} });
  if (initial.campaign) game.settings.register('linshe', 'siteLayouts', { scope: 'client', type: Object, default: {} });
  const data = worldData(initial);
  // A fresh local board already contains a generated scene. It has no legacy
  // documents to migrate. Never stamp imported or previously saved worlds.
  if (!initial.world && !initial.campaign && !initial.safeMode) {
    if (game.system.id === 'dnd5e') data.settings['dnd5e.systemMigrationVersion'] = game.system.version;
    if (game.system.id === 'CoC7') data.settings['CoC7.systemUpdateVersion'] = game.system.version;
  }
  game.enabled = data.modules;
  loadSettings(data);
  game.paused = Boolean(game.values['core.paused']);
  game.users.restore(data.collections.users);
  game.user = game.users.get(game.userId, { strict: true });
  return () => {
    restore(data);
    hydrated();
  };
}
