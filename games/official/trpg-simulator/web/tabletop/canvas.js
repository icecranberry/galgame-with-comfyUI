import { Hooks } from './core.js';
import { BaseGrid, templateData, drawTemplate, templateTypes } from './grid.js';
import { commitShape, drawingTools, drawRegions, drawShape, previewShape } from './shapes.js';

import { CanvasVisibility, blocks, intersection } from './vision.js';
import { MapActions } from './map-actions.js';
import { TokenDrag, TokenDragLayer } from './token-drag.js';
import { Weather, paintMidnight } from './weather.js';
import { EncounterAnimation } from './encounter.js';
import { SpellStage } from './spells.js';
import {drawBeacon} from './beacon.js';
import { SceneEffects } from './scene-effects.js';
import {paintQuest,questAnimating} from './quests.js';
import { drawNpcPath,drawNpcSpeech } from './npc-turn.js';
import { sceneCurtain, trackMapWindows } from './transitions.js';
import { Investigation } from './investigation.js';

export class PlaceableObject extends PIXI.Container {
  constructor(document) {
    super();
    this.document = document;
    this.refresh();
  }
  get id() { return this.document.id; }
  get layer() { return this.parent; }
  refresh() {
    this.position.set(this.document.x || 0, this.document.y || 0);
    this.name = this.document.name || this.document.actor?.name || '棋子';
    this.visible = !this.document.hidden || game.user.isGM;
    return this;
  }
}

export class Token extends PlaceableObject {
  get sourceId() { return 'Token.' + this.id; }
  get light() { return canvas.effects.lightSources.get(this.sourceId) ?? canvas.effects.darknessSources.get(this.sourceId); }
  get emitsLight() { return canvas.effects.lightSources.has(this.sourceId); }
  get emitsDarkness() { return canvas.effects.darknessSources.has(this.sourceId); }
  initializeLightSource({ deleted = false } = {}) {
    canvas.lighting.initialize(this, deleted);
    canvas.effects.refreshLighting();
  }
  targeted = new Set();
  get isTargeted() { return this.targeted.has(game.user); }
  setTarget(targeted = true, { releaseOthers = true } = {}) {
    if (this.destroyed || this.document.parent !== canvas.scene || targeted && !this.visible) return;
    const ids = releaseOthers ? new Set() : new Set([...game.user.targets].map(token => token.id));
    if (targeted) ids.add(this.id);
    else ids.delete(this.id);
    game.user.updateTokenTargets(ids);
  }
  get regions() { return this.document.regions; }
  get actor() { return this.document.actor; }
  get isLinked() { return this.document.isLinked; }
  get combatant() { return this.document.combatant; }
  get inCombat() { return this.document.inCombat; }
  get w() { return (this.document.width || 1) * canvas.grid.sizeX; }
  get h() { return (this.document.height || 1) * canvas.grid.sizeY; }
  get center() { return { x: this.x + this.w / 2, y: this.y + this.h / 2 }; }
  get displayCenter() { return this._animationCenter || this.center; }
  get movementAnimationPromise() { return this._moving ?? Promise.resolve(); }
  animateMovement(start, end, crossings) {
    this._finishMovement?.();
    if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const duration = Math.clamp(Math.hypot(end.x - start.x, end.y - start.y) / canvas.grid.size * 100, 140, 900);
    const began = performance.now();
    let finish, index = 0;
    const frame = () => tick(performance.now());
    this._moving = new Promise(resolve => { finish = resolve; });
    this._finishMovement = () => {
      canvas.app.ticker.remove(frame);
      this._animationCenter = this._moving = this._finishMovement = null;
      document.removeEventListener('visibilitychange', onVisibility);
      finish();
    };
    const onVisibility = () => { if (document.hidden) tick(began + duration); };
    const tick = time => {
      if (this.destroyed || canvas.scene !== this.document.parent) return this._finishMovement();
      const t = Math.clamp((time - began) / duration, 0, 1);
      this._animationCenter = { x: start.x + (end.x - start.x) * t, y: start.y + (end.y - start.y) * t };
      while (index < crossings.length && crossings[index].t <= t) crossings[index++].emit();
      if (t === 1) this._finishMovement();
      if (canvas.visibility.active) canvas.visibility.refresh();
      canvas.sounds.refresh();
      canvas.requestPaint();
    };
    document.addEventListener('visibilitychange', onVisibility);
    canvas.app.ticker.add(frame, undefined, PIXI.UPDATE_PRIORITY.HIGH);
    tick(began);
  }
  get controlled() { return canvas.tokens.controlled.includes(this); }
  get isVisible() { return this.visible; }
  checkCollision(destination, { origin = this.center, type = 'move' } = {}) {
    return this.document.parent.walls.some(wall => blocks(wall, type) && intersection(origin, destination, wall) < 1);
  }
  control({ releaseOthers = true } = {}) {
    if (!game.user.isGM && !this.actor?.isOwner) return false;
    if (releaseOthers) canvas.tokens.releaseAll();
    if (!this.controlled) canvas.tokens.controlled.push(this);
    Hooks.callAll('controlToken', this, true);
    canvas.visibility.refresh();
    canvas.sounds.refresh();
    canvas.paint();
    return true;
  }
  release() {
    canvas.tokens.controlled = canvas.tokens.controlled.filter(token => token !== this);
    Hooks.callAll('controlToken', this, false);
    canvas.visibility.refresh();
    canvas.sounds.refresh();
    canvas.paint();
  }
}

export class CanvasLayer extends PIXI.Container {
  #generation = 0;
  static get layerOptions() { return { name: this.name, zIndex: 0 }; }
  constructor() {
    super();
    this.options = this.constructor.layerOptions;
    this.name = this.options.name;
    this.zIndex = this.options.zIndex;
  }
  async draw(options = {}) {
    const generation = ++this.#generation;
    await this._draw?.(options);
    if (generation === this.#generation) Hooks.callAll('draw' + this.constructor.name, this);
    return this;
  }
  async tearDown() {
    const generation = ++this.#generation;
    await this._tearDown?.();
    if (generation === this.#generation) this.removeChildren();
  }
}

export class PlaceablesLayer extends CanvasLayer {
  constructor(name, type) {
    super();
    this.name = name;
    this.type = type;
    this.controlled = [];
    this.placeables = [];
  }
  get(id) { return this.placeables.find(object => object.id === id); }
  releaseAll() { for (const object of [...this.controlled]) object.release?.(); }
  sync(scene) {
    const previous = new Map(this.placeables.map(object => [object.document, object]));
    const ObjectClass = CONFIG[this.type].objectClass || PlaceableObject;
    this.placeables = [];
    for (const doc of scene[this.name]) {
      if (doc.hidden && !game.user.isGM) continue;
      let object = previous.get(doc);
      if (object) {
        previous.delete(doc);
        object.refresh();
      } else {
        object = this.addChild(new ObjectClass(doc));
      }
      this.placeables.push(object);
    }
    for (const object of previous.values()) {
      if (object.targeted instanceof Set) {
        for (const user of object.targeted) {
          user.targets.delete(object);
          object.targeted.delete(user);
          Hooks.callAll('targetToken', user, object, false);
        }
      }
      object._finishMovement?.();
      Hooks.callAll('destroy' + this.type, object);
      object.destroy({ children: true });
    }
    this.controlled = this.controlled.filter(object => this.placeables.includes(object));
    for (const object of this.placeables) {
      if (!object.drawn) {
        object.drawn = true;
        Hooks.callAll('draw' + this.type, object);
      }
      Hooks.callAll('refresh' + this.type, object, { refreshPosition: true });
    }
  }
}

export class TokenLayer extends PlaceablesLayer {
  constructor() { super('tokens', 'Token'); }
  _onClickLeft(event) { return Hooks.call('clickCanvas', this, event); }
  _onClickRight(event) { return Hooks.call('rightClickCanvas', this, event); }
}

// Map-space origins with screen-sized labels. PIXI renders these independently
// of the backdrop, so a static scene doesn't need to be redrawn every frame.
export class InterfaceCanvasGroup extends PIXI.Container {
  #pending = new Set();
  clearText() {
    for (const finish of this.#pending) finish();
  }
  async createScrollingText(origin, content, options = {}) {
    if (options.signal?.aborted || !canvas.ready || !content || !Number.isFinite(origin?.x) || !Number.isFinite(origin?.y)) return;
    const point = { x: origin.x, y: origin.y };
    if (!canvas.visibility.testVisibility(point)) return;
    const { CENTER, TOP } = CONST.TEXT_ANCHOR_POINTS;
    const { direction = TOP, anchor = CENTER, distance = 64, duration = 1800, jitter = 0, textStyle } = options;
    if (!Number.isFinite(duration) || duration <= 0) return;
    const vectors = [[0, 0], [0, 1], [0, -1], [-1, 0], [1, 0]];
    const [dx, dy] = vectors[direction] ?? vectors[TOP];
    const [ax, ay] = vectors[anchor] ?? vectors[CENTER];
    const label = new PIXI.Text(String(content), {
      fontFamily: 'system-ui', fontSize: 24, fontWeight: 'bold', fill: '#fff2cd',
      stroke: '#0a1520', strokeThickness: 5, lineJoin: 'round', ...textStyle,
    });
    label.resolution = 2;
    label.anchor.set((1 + ax) / 2, (1 + ay) / 2);
    const spread = Math.clamp(Number(jitter) || 0, 0, 1);
    const ox = spread ? (Math.random() - .5) * label.width * spread : 0;
    const oy = spread ? (Math.random() - .5) * label.height * spread : 0;
    const length = Number.isFinite(distance) ? distance : 64;
    const ticker = canvas.app.ticker;
    const start = performance.now();
    this.addChild(label);
    return new Promise(resolve => {
      const finish = () => {
        if (!this.#pending.delete(finish)) return;
        clearTimeout(timeout);
        options.signal?.removeEventListener('abort', finish);
        ticker.remove(tick);
        label.destroy();
        resolve();
      };
      const tick = () => {
        const p = (performance.now() - start) / duration;
        if (p >= 1 || !canvas.visibility.testVisibility(point)) return finish();
        const scale = 1 / canvas.stage.scale.x;
        const travel = canvas.environment.cycle ? 1 - (1 - p) ** 3 : .68;
        label.scale.set(scale);
        label.position.set(point.x + (ox + dx * length * travel) * scale, point.y + (oy + dy * length * travel) * scale);
        label.alpha = Math.min(1, p * 9, (1 - p) * 4);
      };
      const timeout = setTimeout(finish, duration);
      this.#pending.add(finish);
      options.signal?.addEventListener('abort', finish, { once: true });
      ticker.add(tick);
      tick();
    });
  }
}

function createRenderer(view, mode) {
  const options = { backgroundAlpha: 0, resolution: Math.min(devicePixelRatio, 2) };
  if (mode !== 'canvas') {
    // Auto skips software WebGL. A user can opt in for a specific module.
    PIXI.settings.FAIL_IF_MAJOR_PERFORMANCE_CAVEAT = mode !== 'webgl';
    try {
      return new PIXI.Application({ ...options, view });
    } catch (error) {
      // A canvas with a GL context can't be reused for a 2D context.
      console.warn('WebGL 初始化失败，已切换至 Canvas 2D', error);
      const replacement = view.cloneNode(false);
      view.replaceWith(replacement);
      view = replacement;
    }
  }
  return new PIXI.Application({ ...options, view, forceCanvas: true });
}

async function runLayerHook(layer, key, method) {
  try { await layer[method](); }
  catch (error) { Hooks.onError(`${method}.${key}`, error); }
}

export function createCanvas(view, mode = 'auto') {
  const app = createRenderer(view, mode);
  view = app.view;
  const surface = document.createElement('canvas');
  const context = surface.getContext('2d');
  // The sandbox can display local artwork without permission to read its
  // pixels. Keep maps out of WebGL textures and composite in the browser.
  let backdrop;
  if (app.renderer.type === PIXI.RENDERER_TYPE.WEBGL) {
    surface.className = 'scene-surface';
    surface.setAttribute('aria-hidden', 'true');
    view.before(surface);
    view.addEventListener('webglcontextlost', () => ui.notifications.warn('显卡上下文丢失，地图可继续操作。可在扩展中选择 Canvas 2D'));
    view.addEventListener('webglcontextrestored', () => paint());
  } else {
    backdrop = app.stage.addChild(new PIXI.Sprite(PIXI.Texture.from(surface)));
    if (mode === 'webgl') ui.notifications.warn('浏览器未提供 WebGL，已使用 Canvas 2D');
  }
  const stage = app.stage.addChild(new PIXI.Container());
  const primary = stage.addChild(new PIXI.Container());
  const effects = stage.addChild(new PIXI.Container());
  foundry.canvas.groups = { ...foundry.canvas.groups, InterfaceCanvasGroup };
  const interfaceGroup = stage.addChild(new InterfaceCanvasGroup());
  app.ticker.maxFPS = 60;
  const images = new Map();
  const transition = sceneCurtain(view.parentElement);
  let startTransitions;
  const opening = new Promise(resolve => { startTransitions = resolve; });
  let plate, dissolve;
  function backgroundSource(scene) {
    return board.weather.keeperSet?.url || board.weather.pinned?.url || scene.background?.src || board.weather.backdrop;
  }
  const camera = { x: 0, y: 0, scale: 1 };
  const previews = new TokenDragLayer(app, camera, drawPreview);
  const actions = new MapActions(view);
  const bounded = game.linshe.mapPlay;
  const holdScenery = bounded ? trackMapWindows() : () => false;
  function minScale(width, height) {
    const scene = board.scene;
    return bounded && scene ? Math.max(.04, width / scene.width, height / scene.height) : .04;
  }
  function limitScale(scale) {
    // Cover takes precedence even for a scene smaller than 1/6 of the viewport.
    return Math.max(minScale(view.clientWidth, view.clientHeight), Math.min(6, scale));
  }
  function frameCenter(scene) {
    // A portrait viewport only shows a slice of the scene. Start on the party.
    const party = bounded && tokens.placeables.filter(t =>
      t.visible && !t.document.hidden && t.actor?.isOwner && !t.document.getFlag('linshe','cast'));
    if (!party?.length) return { x:scene.width/2, y:scene.height/2 };
    return {
      x: party.reduce((sum,t) => sum + t.displayCenter.x, 0) / party.length,
      y: party.reduce((sum,t) => sum + t.displayCenter.y, 0) / party.length,
    };
  }
  let drag, flight, wheelScale, pulse;
  const touches = new Map();
  let touchPress, pinch;
  function stopFlight() {
    flight?.cancel();
    wheelScale = undefined;
  }
  const viewport = () => ({
    x: (view.clientWidth / 2 - camera.x) / camera.scale,
    y: (view.clientHeight / 2 - camera.y) / camera.scale,
    scale: camera.scale,
  });
  function moveCamera({ x, y, scale = camera.scale }) {
    camera.scale = limitScale(scale);
    if (x !== undefined) camera.x = view.clientWidth / 2 - x * camera.scale;
    if (y !== undefined) camera.y = view.clientHeight / 2 - y * camera.scale;
    paint();
    Hooks.callAll('canvasPan', board, viewport());
  }
  const grid = new BaseGrid();
  const tokens = new TokenLayer();
  foundry.canvas.layers.TokenLayer = TokenLayer;
  const customLayers = new Map();
  const visibility = new CanvasVisibility();
  let paintRequested = false;
  const board = {
    modelMaps: new Map(),
    originalMaps: new Set(),
    get modelMap() {
      if (board.weather.keeperSet || board.weather.pinned) return;
      return board.modelMaps.get(board.scene?.background?.src)?.src;
    },
    get showingModel() {
      return !!board.modelMap && plate?.src === board.modelMap && plate.scene === board.scene.id;
    },
    async playTransition(scene, options) {
      // The opening chapter must not run down while the map is still covered.
      if (startTransitions) await opening;
      return scene === board.scene && transition(scene, options);
    },
    async presentOpeningFrame() {
      // paint() already requested the active artwork. Prefer the model, falling
      // back to the original if unavailable. Empty worlds need no artwork.
      // A world sync can replace the viewed scene during decode.
      while (board.scene) {
        const scene = board.scene;
        const model = !board.originalMaps.has(scene.id) && board.modelMap;
        for (const src of [model, backgroundSource(scene)]) {
          const image = images.get(src);
          if (!image) continue;
          try {
            await image.decode();
            break;
          } catch { /* Keep the normal canvas fallback for missing artwork. */ }
        }
        if (scene !== board.scene) continue;
        // Do not crossfade from an earlier image that was never shown.
        plate = dissolve = null;
        paint();
        app.render();
        break;
      }
      startTransitions();
      startTransitions = null;
    },
    investigation: new Investigation(),
    sceneEffects: new SceneEffects(),
    visibility, weather: new Weather(), encounter: new EncounterAnimation(),
    spells: new SpellStage(),
    fog: { reset: () => visibility.reset() },
    ready: false, tokens, grid, tool: 'select', paint, app, stage, primary, effects, interface: interfaceGroup,
    requestPaint() { paintRequested = true; },
    layers: [],
    getLayerByEmbeddedName(type) { return board.layers.find(layer => layer.type === type); },
    draw(scene = game.scenes.viewed) {
      if (!scene) return;
      const switched = scene !== board.scene;
      const changing = switched && board.ready;
      if (switched) {
        stopFlight();
        actions.feedback(null);
        pulse = null;
        board.encounter.events = [];
        board.spells.clear();
        interfaceGroup.clearText();
        for (const notice of document.querySelectorAll('#toasts > [data-scene]')) {
          if (notice.dataset.scene !== scene.id) notice.remove();
        }
        if (board.ready) {
          board.sounds.stopAll();
          void foundry.canvas.animation.CanvasAnimation.terminateAll();
          Hooks.callAll('canvasTearDown', board);
          // A module can await work in _tearDown. The next scene must not
          // share its children or receive a late draw hook from the old one.
          for (const [key, layer] of customLayers) {
            layer.parent?.removeChild(layer);
            delete board[key];
            void runLayerHook(layer, key, 'tearDown');
          }
          customLayers.clear();
        }
        board.scene = scene;
        board.ready = false;
        tokens.controlled = [];
        drag = null;
        for (const op of previews.pieces.values()) previews.remove(op);
        resetTouches();
        images.clear();
        Hooks.callAll('canvasInit', board);
        for (const [key, config] of Object.entries(CONFIG.Canvas.layers)) {
          if (customLayers.has(key) || key in board) continue;
          const group = board[config.group] instanceof PIXI.Container ? board[config.group] : interfaceGroup;
          const layer = group.addChild(new config.layerClass());
          board[key] = layer;
          customLayers.set(key, layer);
        }
      }
      Object.assign(grid, new BaseGrid(scene.grid || {}));
      board.dimensions = { width: scene.width, height: scene.height, size: grid.size, distance: grid.distance };
      for (const layer of board.layers) layer.sync(scene);
      if (drag?.token?.destroyed) cancelTokenDrag();
      board.environment.sync(switched);
      visibility.refresh();
      board.weather.sync(scene);
      actions.sync(scene);
      board.sceneEffects.sync(scene);
      board.investigation.sync(scene);
      // A committed move starts its animation after draw. Read the displayed
      // position then so the destination doesn't interrupt the current track.
      queueMicrotask(() => board.sounds.refresh());
      if (switched) board.fit({ opening:true });
      else paint();
      if (switched) {
        for (const [key, layer] of customLayers) void runLayerHook(layer, key, 'draw');
        board.ready = true;
        if (changing) void board.playTransition(scene);
        Hooks.callAll('canvasReady', board);
      }
      board.weather.directCamera();
    },
    fit({ animate = false, opening = false } = {}) {
      const scene = board.scene;
      if (!scene) return;
      // The initial sidebar state can change before the first ResizeObserver delivery.
      previousWidth = view.clientWidth;
      previousHeight = view.clientHeight;
      const scale = frameScale(scene,previousWidth,previousHeight,opening);
      const target = { ...frameCenter(scene), scale };
      return animate ? board.animatePan(target) : board.pan(target);
    },
    get scenePosition() { return viewport(); },
    framePath(points) {
      const xs = points.map(p => p.x), ys = points.map(p => p.y);
      const left = Math.min(...xs), right = Math.max(...xs), top = Math.min(...ys), bottom = Math.max(...ys);
      const scale = limitScale(Math.min(view.clientWidth*.8/(right-left+grid.size*2),
        view.clientHeight*.68/(bottom-top+grid.size*2),Math.max(camera.scale,85/grid.size)));
      // When the full path won't fit, keep its destination on screen.
      const end = points.at(-1);
      const dx = view.clientWidth*.4/scale, dy = view.clientHeight*.34/scale;
      return board.animatePan({
        x: Math.clamp((left+right)/2, end.x-dx, end.x+dx),
        y: Math.clamp((top+bottom)/2, end.y-dy, end.y+dy), scale,
      });
    },
    pan(target) {
      stopFlight();
      moveCamera(target);
    },
    async animatePan({ x, y, scale, duration = 480 }) {
      stopFlight();
      const from = viewport();
      x ??= from.x;
      y ??= from.y;
      scale = limitScale(scale ?? from.scale);
      if (!board.environment.cycle || !(duration > 0)) {
        moveCamera({ x, y, scale });
        return true;
      }
      const start = performance.now();
      return new Promise(resolve => {
        flight = { cancel() { flight = null; resolve(false); }, tick(now) {
          const t = board.environment.cycle ? Math.clamp((now - start) / duration, 0, 1) : 1;
          const w = 1 - (1 - t) ** 3;
          // Interpolate inverse scale to hold the world point under the cursor.
          const zoom = 1 / ((1 - w) / from.scale + w / scale);
          if (t === 1) {
            flight = wheelScale = undefined;
            resolve(true);
          }
          moveCamera({ x: from.x + (x - from.x) * w, y: from.y + (y - from.y) * w, scale: zoom });
        } };
      });
    },
    async focusPoint({ x, y }, { scale = camera.scale, duration } = {}) {
      if (!await board.animatePan({ x, y, scale, duration })) return false;
      pulse = { x, y, start: performance.now() };
      paint();
      return true;
    },
  };
  let nextAmbientFrame = 0;
  app.ticker.add(() => {
    if (!board.ready) return;
    const now = performance.now();
    if (drag?.token && !drag.token.visible) cancelTokenDrag();
    previews.update(now, board.environment.cycle);
    // Only hold decorative frames. Camera, actions and explicit paint requests
    // (including visibility changes) must still reach the screen immediately.
    const hold = holdScenery();
    const lighting = board.environment.tick(now, hold);
    // Let the preview use every display frame. Keep ambient map work at
    // 30 Hz during direct manipulation without slowing the scene clock.
    const ambient = !previews.pieces.size || now >= nextAmbientFrame;
    if (ambient) nextAmbientFrame = now + 1000 / 30 - 2;
    if (pinch?.dirty) applyPinch();
    else if (flight) flight.tick(now);
    else if (paintRequested || (ambient && (lighting || pulse || dissolve || board.encounter.event || board.spells.effect))) board.paint();
    else if (ambient && board.environment.cycle) {
      const { sceneEffects } = board;
      if (board.spells.aim || sceneEffects.cues.length || sceneEffects.fade) board.paint();
      else if (!hold && (sceneEffects.animated || questAnimating() ||
        board.tool === 'select' && board.investigation.sites.length ||
        game.combat?.scene === board.scene.id && game.combat.started)) board.paint();
    }
    previews.paint();
  }, undefined, PIXI.UPDATE_PRIORITY.LOW + 1);
  function cancelTokenDrag() {
    if (!drag?.token) return;
    previews.remove(drag);
    drag = null;
  }
  window.addEventListener('blur', () => {
    cancelTokenDrag();
    resetTouches();
    actions.feedback(null);
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    cancelTokenDrag();
    if (touches.size) resetTouches();
    flight?.tick(performance.now());
  });
  function bitmap(src) {
    if (!src) return;
    if (!images.has(src)) {
      const image = new Image();
      images.set(src, image);
      image.onload = paint;
      image.src = src;
    }
    const image = images.get(src);
    return image.naturalWidth ? image : null;
  }
  function line(start, end, color, width, ctx = context) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width / camera.scale;
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }
  function label(text, x, y, ctx = context) {
    ctx.font = `bold ${13 / camera.scale}px system-ui`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 4 / camera.scale;
    ctx.strokeStyle = '#102123';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = '#fff1cf';
    ctx.fillText(text, x, y);
  }
  function drawToken(context, token, center, preview = false) {
    const radius = Math.min(token.w, token.h) * .43;
    const image = bitmap(token.document.texture?.src || token.actor?.img);
    const acting = token.controlled || game.linshe.manualToken === token.id;
    const selected = acting || token.isTargeted;
    const focus = game.system.id==='dnd5e' && game.user.isGM && !board.visibility.active && token.actor?.getFlag('linshe','focusSpell');
    const cast = token.document.getFlag('linshe', 'cast') || focus;
    const accent = '#ff7928';
    const unit = 1 / camera.scale;
    context.save();
    if (cast) {
      const phase = board.environment.cycle ? board.environment.seconds * 1.4 : 0;
      context.save();
      context.translate(center.x, center.y);
      context.rotate(phase);
      context.shadowColor = context.strokeStyle = '#74faff';
      context.shadowBlur = 10;
      context.lineWidth = 2 * unit;
      for (let i=0;i<3;i++) {
        context.rotate(2*Math.PI/3);
        context.beginPath();
        context.arc(0,0,radius + (8+2*Math.sin(phase*2))*unit,0,1.34);
        context.stroke();
      }
      context.restore();
    }
    const ink = '#232421', paper = '#fffef6';
    const rim = selected ? accent : paper;
    const disk = (offset, r, color) => {
      context.beginPath();
      context.arc(center.x, center.y + offset * unit, r, 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
    };
    context.shadowColor = '#19181470';
    context.shadowBlur = 8;
    context.shadowOffsetY = 4;
    if (board.showingModel) {
      context.beginPath();
      context.ellipse(center.x, center.y + radius * .88, radius * 1.18, radius * .34, 0, 0, Math.PI * 2);
      context.fillStyle = ink;
      context.fill();
      context.strokeStyle = rim;
      context.lineWidth = 2 * unit;
      context.stroke();
    }
    disk(2, radius + 4 * unit, ink);
    context.shadowColor = 'transparent';
    disk(0, radius + 3 * unit, rim);
    disk(0, radius, token.actor?.system?.outOfAction ? '#776a60' : ink);
    if (acting && !token.actor?.statuses?.size && !focus) {
      const y = center.y - radius - 8 * unit;
      context.beginPath();
      context.moveTo(center.x, y);
      context.lineTo(center.x - 8 * unit, y - 11 * unit);
      context.lineTo(center.x + 8 * unit, y - 11 * unit);
      context.closePath();
      context.fillStyle = accent;
      context.fill();
      context.strokeStyle = ink;
      context.lineWidth = 1.5 * unit;
      context.stroke();
    }
    if (image) {
      context.beginPath();
      context.arc(center.x, center.y, radius, 0, Math.PI * 2);
      context.clip();
      const side = Math.min(image.width, image.height);
      context.filter = 'grayscale(1) contrast(1.1)';
      context.drawImage(image, (image.width - side) / 2, 0, side, side, center.x - radius, center.y - radius, radius * 2, radius * 2);
    } else label(token.name.slice(0, 2), center.x, center.y + 4 * unit, context);
    context.restore();
    if (token.isTargeted) {
      context.save();
      context.strokeStyle = '#ff805d';
      context.lineWidth = 3 / camera.scale;
      const r = radius + 5 / camera.scale;
      context.beginPath();
      for (const dx of [-1, 1]) for (const dy of [-1, 1]) {
        context.moveTo(center.x + dx * r * .5, center.y + dy * r);
        context.lineTo(center.x + dx * r, center.y + dy * r);
        context.lineTo(center.x + dx * r, center.y + dy * r * .5);
      }
      context.stroke();
      context.restore();
    }
    context.save();
    const nameY = center.y + radius + (game.combat?.combatant?.token === token.document ? 21 : 11) * unit;
    context.translate(center.x, nameY);
    context.scale(unit, unit);
    context.font = 'bold 12px system-ui';
    context.textAlign = 'center';
    const width = Math.min(context.measureText(token.name).width, Math.max(36, radius * camera.scale * 2.5));
    const card = board.tool==='select' && token.actor?.visible && !board.spells.aim && !board.investigation.placing;
    const key = 'card:'+token.id;
    const hot = card && actions.hot===key;
    const tagWidth=width+(card ? 27 : 12);
    context.fillStyle = hot ? '#ffca72' : acting ? accent : ink;
    context.beginPath();
    context.roundRect(-tagWidth/2, -11, tagWidth, 22, 4);
    context.fill();
    context.fillStyle = acting || hot ? ink : paper;
    context.fillText(token.name, card ? -6 : 0, 4, width);
    if (card) {
      const edge=tagWidth/2-8;
      context.strokeStyle=context.fillStyle;
      context.lineWidth=1.7;
      context.beginPath();
      context.moveTo(edge-3,-4); context.lineTo(edge+1,0); context.lineTo(edge-3,4);
      context.stroke();
      if (!preview) actions.targets.push({key,actor:token.actor,x:center.x,y:nameY+4*unit,width:tagWidth,height:30});
    }
    context.restore();
    const statuses = token.actor?.statuses;
    if (statuses?.size || focus) {
      const labels = Object.values(CONFIG.statusEffects).filter(entry => statuses.has(entry.id)).map(entry => game.i18n.localize(entry.name || entry.label || entry.id));
      if (focus) labels.push('专注 · '+focus);
      label(labels.join(' · '), center.x, center.y - radius - (selected ? 12 : 6) * unit, context);
    }
  }
  function drawPreview(ctx, op) {
    if (!op.dropped && op.moved(camera.scale)) {
      const { points, blocked, distance } = routePreview(op, op.end);
      ctx.save();
      ctx.setLineDash([7 / camera.scale, 4 / camera.scale]);
      for (let i = 1; i < points.length; i++) {
        line(points[i-1], points[i], blocked[i-1] ? '#fa745d' : '#ffdb86', 3, ctx);
        if (i < points.length - 1) label('◆', points[i].x, points[i].y, ctx);
      }
      // When the snapped centre falls outside the portrait, mark the real
      // landing point and connect the grip without adding a measured leg.
      const landing = points.at(-1);
      const gap = Math.hypot(landing.x - op.position.x, landing.y - op.position.y);
      if (gap > Math.min(op.token.w, op.token.h) * .43) {
        const ink = blocked.some(Boolean) ? '#fa745d' : '#ffdb86';
        ctx.setLineDash([]);
        line(landing, op.position, ink, 1.5, ctx);
        ctx.beginPath();
        ctx.arc(landing.x, landing.y, 4 / camera.scale, 0, Math.PI * 2);
        ctx.fillStyle = '#102123';
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
      label(distance.toFixed(1) + ' ' + grid.units + (blocked.some(Boolean) ? ' · 路径受阻' : ' · 空格加拐点'),
        op.position.x, op.position.y - op.token.h / 2 - 26 / camera.scale, ctx);
    }
    drawToken(ctx, op.token, op.position, true);
  }
  function paint() {
    const scene = board.scene;
    if (!scene) return;
    paintRequested = false;
    previews.dirty = true;
    const ratio = app.renderer.resolution;
    // Dragging writes screen offsets directly. Enforce the same bounds here
    // for it, every flight frame and a resize before ResizeObserver fires.
    if (bounded) {
      const width = view.clientWidth, height = view.clientHeight;
      const resized = width && height && (width !== previousWidth || height !== previousHeight);
      if (resized) {
        stopFlight();
        const atMinimum = Math.abs(camera.scale - minScale(previousWidth, previousHeight)) < .001;
        const center = frameCenter(scene);
        // Only recenter an axis that previously showed the whole map.
        if (scene.width * camera.scale > previousWidth + 1) center.x = (previousWidth/2-camera.x)/camera.scale;
        if (scene.height * camera.scale > previousHeight + 1) center.y = (previousHeight/2-camera.y)/camera.scale;
        previousWidth = width;
        previousHeight = height;
        camera.scale = atMinimum ? minScale(width, height) : limitScale(camera.scale);
        camera.x = width/2 - center.x * camera.scale;
        camera.y = height/2 - center.y * camera.scale;
      }
      camera.scale = Math.max(camera.scale, minScale(width, height));
      camera.x = Math.clamp(camera.x, Math.min(0, width - scene.width * camera.scale), 0);
      camera.y = Math.clamp(camera.y, Math.min(0, height - scene.height * camera.scale), 0);
      if (resized && pinch && touches.size >= 2) anchorPinch();
    }
    if (app.screen.width !== view.clientWidth || app.screen.height !== view.clientHeight) {
      app.renderer.resize(view.clientWidth, view.clientHeight);
    }
    if (surface.width !== view.width || surface.height !== view.height) {
      surface.width = view.width;
      surface.height = view.height;
      backdrop?.texture.baseTexture.resource.resize(surface.width, surface.height);
    }
    stage.position.set(camera.x, camera.y);
    stage.scale.set(camera.scale);
    context.resetTransform();
    context.clearRect(0, 0, view.width, view.height);
    context.scale(ratio, ratio);
    context.translate(camera.x, camera.y);
    context.scale(camera.scale, camera.scale);
    const { width, height } = scene;
    context.fillStyle = '#e7e5da';
    context.fillRect(0, 0, width, height);
    const original = backgroundSource(scene);
    const model = board.modelMap;
    const variant = model && !board.originalMaps.has(scene.id) && bitmap(model);
    const src = variant ? model : original;
    const background = variant || bitmap(original);
    const swapping = model && (plate?.src === model || plate?.src === original);
    // Only blend the public background layer, before walls, vision and fog.
    // Never retain pixels across scenes or manual background removal.
    const auto = swapping || board.weather.keeperSet || board.weather.pinned || src && game.linshe.campaign?.background === src;
    if (plate && (plate.scene !== scene.id || (!auto && plate.src !== src))) plate = dissolve = null;
    if (background && plate?.src !== src) {
      dissolve = auto && plate && board.environment.cycle ? { image: plate.image, start: performance.now(), duration: swapping ? 300 : 1100 } : null;
      plate = { src, scene: scene.id, image: background };
    }
    let modelMix = board.showingModel ? 1 : 0;
    if (plate) {
      context.drawImage(plate.image, 0, 0, width, height);
      if (dissolve) {
        const p = board.environment.cycle ? Math.min(1,(performance.now()-dissolve.start)/dissolve.duration) : 1;
        context.save();
        context.globalAlpha = 1-p*p*(3-2*p);
        if (swapping) modelMix = board.showingModel ? 1-context.globalAlpha : context.globalAlpha;
        context.drawImage(dissolve.image, 0, 0, width, height);
        context.restore();
        if (p === 1) dissolve = null;
      }
    }
    else if (board.investigation.sheet) context.drawImage(board.investigation.sheet.image, 0, 0, width, height);
    else if (board.weather.set) paintMidnight(context, board.weather.set, width, height,
      board.environment.cycle ? board.environment.seconds - board.weather.start : null, true);
    board.sceneEffects.lights.clear();
    if (scene.getFlag('linshe', 'animateBackdrop')) {
      context.save();
      context.beginPath();
      context.rect(0, 0, width, height);
      context.clip();
      Hooks.callAll('linsheDrawBackdrop', context, scene, board.environment.seconds);
      context.restore();
    }
    for (const tile of scene.tiles) {
      const image = bitmap(tile.texture?.src);
      if (!image || tile.hidden && !game.user.isGM) continue;
      context.save();
      context.translate(tile.x + tile.width / 2, tile.y + tile.height / 2);
      context.rotate((tile.rotation || 0) * Math.PI / 180);
      context.globalAlpha = tile.alpha ?? 1;
      context.drawImage(image, -tile.width / 2, -tile.height / 2, tile.width, tile.height);
      context.restore();
    }
    grid.draw(context, width, height, camera.scale, !src || board.showingModel);
    for (const drawing of scene.drawings) drawShape(context, drawing);
    const seconds = board.environment.seconds;
    board.sceneEffects.paintScenery(context,scene,seconds,modelMix);
    board.lighting.drawLighting(context, seconds);
    board.encounter.illuminate(context, camera.scale);
    board.spells.paint(context,camera.scale);
    drawBeacon(context);
    drawNpcPath(context,camera.scale);
    board.weather.paint(context, scene, seconds);
    board.sceneEffects.paint(context, seconds);
    drawRegions(context, scene, camera.scale);
    paintQuest(context,camera.scale);
    if (drag?.points) previewShape(context, drag);
    for (const template of scene.templates) {
      if (!template.hidden || game.user.isGM) drawTemplate(context, template, grid, camera.scale);
    }
    if (drag?.template) drawTemplate(context, templateData(drag.tool, drag.start, drag.end, grid), grid, camera.scale);
    for (const wall of scene.walls) {
      const [x, y, endX, endY] = wall.c;
      const door = wall.door === 1 || wall.door === 2 && game.user.isGM && !visibility.preview;
      if (wall.door && wall.ds === 1) context.setLineDash([6, 6]);
      const editing = ['wall', 'door'].includes(board.tool);
      line({ x, y }, { x: endX, y: endY }, door ? '#72d9cc' : editing ? '#eab681' : '#eab68185', editing ? 4 : 2);
      context.setLineDash([]);
    }
    visibility.paint(context);
    actions.draw(context,scene,camera.scale,label);
    board.investigation.paint(context, camera.scale, actions.hot);
    for (const token of tokens.placeables) {
      if (token.visible && !previews.pieces.has(token)) drawToken(context, token, token.displayCenter);
    }
    board.encounter.paint(context, camera.scale);
    board.spells.labels(context,camera.scale);
    drawNpcSpeech(context,camera.scale);
    if (pulse) {
      const t = (performance.now() - pulse.start) / 1350;
      if (t >= 1) pulse = null;
      else if (visibility.testVisibility(pulse)) {
        context.save();
        context.lineWidth = 2 / camera.scale;
        context.strokeStyle = '#ffe09e';
        for (const offset of board.environment.cycle ? [0, .28] : [0]) {
          if (t < offset) continue;
          const progress = board.environment.cycle ? (t - offset) / (1 - offset) : .3;
          context.globalAlpha = 1 - progress;
          context.beginPath();
          context.arc(pulse.x, pulse.y, (25 + progress * 70) / camera.scale, 0, Math.PI * 2);
          context.stroke();
        }
        context.restore();
      }
    }
    if (game.user.isGM && board.tool === 'sound') board.sounds.paint(context, drag, label, camera.scale);
    if (game.user.isGM && board.tool === 'light') board.lighting.paintHandles(context, drag, label, camera.scale);
    if (drag?.line) {
      line(drag.start, drag.end, '#ffca72', 3);
      const { distance } = grid.measurePath([drag.start, drag.end]);
      label(`${distance.toFixed(1)} ${grid.units}`, drag.end.x, drag.end.y - 12 / camera.scale);
    }
    if (backdrop) {
      backdrop.texture.baseTexture.update();
      backdrop.scale.set(1 / ratio);
    }
  }
  function localPoint(event) {
    const { left, top } = view.getBoundingClientRect();
    return { x: event.clientX - left, y: event.clientY - top };
  }
  function scenePoint({ x, y }) {
    return { x: (x - camera.x) / camera.scale, y: (y - camera.y) / camera.scale };
  }
  function zoomAt(anchor, screen, scale) {
    return {
      x: anchor.x + (view.clientWidth / 2 - screen.x) / scale,
      y: anchor.y + (view.clientHeight / 2 - screen.y) / scale,
      scale,
    };
  }
  function resetTouches() {
    if (touches.has(drag?.pointer)) drag = null;
    touches.clear();
    touchPress = pinch = null;
  }
  function fingerPair() {
    const [a, b] = touches.values();
    return {
      x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
      distance: Math.max(8, Math.hypot(a.x - b.x, a.y - b.y)),
    };
  }
  function anchorPinch() {
    const pair = fingerPair();
    pinch = { anchor: scenePoint(pair), scale: camera.scale, distance: pair.distance, dirty: false };
  }
  // Consume both pointers together on the canvas ticker. The scene point under
  // their original midpoint follows the current midpoint even at a zoom limit.
  function applyPinch() {
    const pair = fingerPair();
    const scale = limitScale(pinch.scale * pair.distance / pinch.distance);
    pinch.dirty = false;
    board.pan(zoomAt(pinch.anchor, pair, scale));
  }
  function endTouch(event, cancelled) {
    if (!touches.has(event.pointerId)) return;
    if (!cancelled && pinch?.dirty) applyPinch();
    touches.delete(event.pointerId);
    if (pinch) {
      if (touches.size >= 2) anchorPinch();
      else if (!touches.size) pinch = null;
      else pinch.dirty = false; // Wait for the last finger to lift before accepting new taps.
      return;
    }
    const press = touchPress;
    touchPress = null;
    if (press && !cancelled) beginPointer(press.event, press.start, true);
  }
  function hit(position) {
    return tokens.placeables.findLast(token => token.visible && Math.abs(token.displayCenter.x - position.x) <= token.w / 2 && Math.abs(token.displayCenter.y - position.y) <= token.h / 2);
  }
  function actionAt(point) {
    if (board.tool!=='select' || board.spells.aim || board.investigation.placing) return;
    const target=actions.pick(point,camera.scale);
    if (target?.actor) return target;
    const piece=hit(point);
    if (piece && !piece.document.getFlag('linshe','cast')) return;
    const site=board.investigation.hit(point,camera.scale);
    return site ? {key:'site:'+site.index,site} : target;
  }
  function waypoint(token, point) {
    const target = grid.getSnappedPoint({ x: point.x - token.w / 2, y: point.y - token.h / 2 });
    return { x: Math.max(0, Math.min(target.x, board.scene.width - token.w)),
      y: Math.max(0, Math.min(target.y, board.scene.height - token.h)) };
  }
  function routePreview(operation, end) {
    const { token, waypoints } = operation;
    const points = [token.center], blocked = [], path = [];
    for (const corner of [...waypoints, waypoint(token, end)]) {
      const next = { x: corner.x + token.w / 2, y: corner.y + token.h / 2 };
      const origin = points.at(-1);
      if (next.x === origin.x && next.y === origin.y) continue;
      blocked.push(token.checkCollision(next, { origin }));
      path.push(corner);
      points.push(next);
    }
    return { points, path, blocked, distance: grid.measurePath(points).distance };
  }
  async function dropToken(op, point) {
    const { token } = op;
    op.end = op.target(point);
    const moved = op.moved(camera.scale);
    if (!moved && previews.pieces.get(token) !== op) return;
    const { path, points, blocked } = routePreview(op, op.end);
    if (blocked.some(Boolean)) {
      previews.remove(op);
      return ui.notifications.warn('墙壁阻挡了移动');
    }
    previews.track(op);
    op.drop(moved ? points.at(-1) : token.center, camera.scale, board.environment.cycle);
    if (!moved || !path.length) {
      op.saved = true;
      return;
    }
    token.routing = true;
    try {
      // Keep the avatar at the drop while storage and region hooks run. Only
      // this client's manual drag has already shown the movement to its user.
      op.saved = await token.document.move(path, { animate: false });
      if (!op.saved) ui.notifications.warn(game.paused ? '桌面已暂停' : '移动已停止');
    } catch (error) {
      ui.notifications.warn(error.message || '移动未保存');
    } finally {
      token.routing = false;
      if (!op.saved) previews.remove(op);
    }
  }
  window.addEventListener('keydown', event => {
    if (board.spells.aim && event.code === 'Escape') {
      event.preventDefault();
      event.stopImmediatePropagation();
      return board.spells.select(null,true);
    }
    if (board.investigation.placing && event.code === 'Escape') {
      event.preventDefault();
      event.stopImmediatePropagation();
      board.investigation.stopPlacement();
      game.refresh();
      return;
    }
    if (!drag?.token || !['Space','Backspace','Escape'].includes(event.code) || event.isComposing || event.repeat) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.code === 'Escape') return cancelTokenDrag();
    if (event.code === 'Backspace') drag.waypoints.pop();
    else if (drag.waypoints.length < 99) drag.waypoints.push(waypoint(drag.token, drag.end));
    previews.track(drag);
  });
  view.onwheel = event => {
    event.preventDefault();
    if (!board.ready || drag || touches.size) return;
    const screen = localPoint(event);
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? view.clientHeight : 1);
    const scale = limitScale((wheelScale ?? camera.scale) * Math.exp(-delta * .001));
    board.animatePan({ ...zoomAt(scenePoint(screen), screen, scale), duration: 140 });
    if (flight) wheelScale = scale;
  };
  view.onpointerdown = event => {
    const touch = event.pointerType === 'touch';
    if (!board.ready || (touches.size && !touch) || (drag && !touches.size)) return;
    stopFlight();
    view.setPointerCapture(event.pointerId);
    const screen = localPoint(event);
    if (!touch) return beginPointer(event, scenePoint(screen), true);
    touches.set(event.pointerId, screen);
    if (touches.size === 1) {
      // Defer clicks (doors, placement, targeting, hooks) until a single tap
      // is confirmed. A drag may still preview as soon as the finger moves.
      touchPress = { event, start: scenePoint(screen) };
      actions.feedback(actionAt(touchPress.start)?.key,true);
    } else if (touches.size === 2) {
      cancelTokenDrag();
      touchPress = drag = null;
      actions.feedback(null);
      anchorPinch();
      paint();
    }
  };
  function beginPointer(event, start, click) {
    if (!game.linshe.creating && !['select', 'pan', 'target', 'measure'].includes(board.tool)) return;
    if (!click && (board.spells.aim || board.investigation.placing || board.tool === 'target')) return;
    if (board.spells.aim) return board.spells.select(start,event.button!==0);
    if (board.investigation.placing) {
      if (!event.button) return board.investigation.placeAt(start);
      board.investigation.stopPlacement();
      game.refresh();
      return;
    }
    if (click && board.tool === 'select' && !hit(start)) {
      const data = { nativeEvent: event, interactionData: { origin: start }, getLocalPosition: () => start };
      if ((event.button === 2 ? tokens._onClickRight(data) : tokens._onClickLeft(data)) === false) return;
    }
    if (click && event.button === 0 && (board.tool === 'target' || board.tool === 'select' && event.altKey)) {
      const token = hit(start);
      if (token) token.setTarget(!token.isTargeted, { releaseOthers: !event.shiftKey });
      else game.user.updateTokenTargets();
      return;
    }
    drag = { start, end: start, pointer: event.pointerId, tool: event.button ? 'pan' : board.tool };
    const target=actionAt(start);
    if (target && (!event.button || event.button===2 && target.door)) {
      drag.tool='pan';
      if (click) {
        drag.action=target.key;
        drag.screen={ x:event.clientX, y:event.clientY };
        actions.feedback(target.key,true);
      }
      return;
    }
    if (board.tool === 'light' && game.user.isGM) {
      const light = board.lights.placeables.findLast(p => Math.hypot(p.x - start.x, p.y - start.y) * camera.scale <= 14);
      if (light && event.button === 2) {
        drag = null;
        return light.document.update({ hidden: !light.document.hidden });
      }
      if (light && !event.button) { drag.light = light; drag.line = true; }
    }
    if (drag.tool === 'select') {
      const token = hit(start);
      if (!token?.document.getFlag('linshe','cast') && token?.control({ releaseOthers: !event.shiftKey })) {
        if (token._moving || token.routing) { drag = null; return; }
        drag = new TokenDrag(token, event.pointerId, start);
        return;
      }
      else {
        tokens.releaseAll();
        drag.tool = 'pan';
      }
    }
    drag.template = Object.hasOwn(templateTypes, drag.tool);
    if (Object.hasOwn(drawingTools, drag.tool)) drag.points = [0, 0];
    drag.line = drag.template || ['wall', 'door', 'measure'].includes(drag.tool);
  }
  view.onpointerleave = () => {
    actions.feedback(null);
    if (board.investigation.placing) { board.investigation.pointer = null; paint(); }
    if (board.sounds.livePreview) board.sounds.previewSound(null);
  };
  view.onpointermove = event => {
    const screen = localPoint(event);
    if (event.pointerType === 'touch') {
      if (!touches.has(event.pointerId)) return;
      touches.set(event.pointerId, screen);
      if (pinch) {
        pinch.dirty = touches.size >= 2;
        return;
      }
      if (touchPress) {
        const { event: origin, start } = touchPress;
        if (Math.hypot(origin.clientX - event.clientX, origin.clientY - event.clientY) <= (actions.hot ? 9 : 4)) return;
        touchPress = null;
        actions.feedback(null);
        beginPointer(origin, start, false);
      }
    } else if (touches.size) return;
    if (!drag && event.pointerType!=='touch') actions.feedback(event.altKey ? null : actionAt(scenePoint(screen))?.key);
    if (board.spells.aim) return board.spells.move(scenePoint(screen));
    if (board.investigation.placing) { board.investigation.pointer = scenePoint(screen); paint(); return; }
    if (board.sounds.livePreview && game.user.isGM) board.sounds.previewSound(scenePoint(screen));
    if (drag?.pointer !== event.pointerId) return;
    if (drag.token) {
      drag.move(scenePoint(screen), camera.scale, app.ticker.elapsedMS, board.environment.cycle);
      if (drag.moved(camera.scale) || previews.pieces.has(drag.token)) previews.track(drag);
      return;
    }
    drag.end = scenePoint(screen);
    if (drag.tool === 'pencil' && drag.points.length < 16000) {
      const x = drag.end.x - drag.start.x, y = drag.end.y - drag.start.y;
      if (Math.hypot(x - drag.points.at(-2), y - drag.points.at(-1)) * camera.scale >= 2) drag.points.push(x, y);
    }
    if (drag.tool === 'pan') {
      if (drag.action) {
        if (Math.hypot(event.clientX - drag.screen.x, event.clientY - drag.screen.y) < 5) return;
        drag.action = null;
        actions.feedback(null);
      }
      camera.x += (drag.end.x - drag.start.x) * camera.scale;
      camera.y += (drag.end.y - drag.start.y) * camera.scale;
    }
    paint();
    if (bounded && drag?.tool === 'pan') drag.start = scenePoint(screen);
  };
  view.onlostpointercapture = view.onpointercancel = event => {
    if (event.type==='pointercancel' || event.pointerType==='touch' || drag?.action) actions.feedback(null);
    if (event.pointerType === 'touch') endTouch(event, true);
    if (drag?.pointer !== event.pointerId) return;
    if (drag.token) return cancelTokenDrag();
    drag = null;
    paint();
  };
  view.onpointerup = async event => {
    if (event.pointerType === 'touch') {
      endTouch(event, false);
      actions.feedback(null);
    }
    if (drag?.pointer !== event.pointerId) return;
    const operation = drag;
    const { start, token, tool } = operation;
    drag = null;
    const scene = board.scene, end = scenePoint(localPoint(event));
    if (operation.action) {
      const target=actionAt(end);
      actions.feedback(event.pointerType==='touch' ? null : target?.key);
      if (target?.key!==operation.action || Math.hypot(event.clientX-operation.screen.x,event.clientY-operation.screen.y) >
          (event.pointerType==='touch' ? 9 : 5)) return;
      if (target.site) return board.investigation.select(target.site);
      return actions.activate(target,event.button);
    }
    if (token) return dropToken(operation, end);
    paint();
    if (!game.linshe.creating) return;
    if (operation.points) {
      await commitShape(scene, operation, end);
    } else if (Object.hasOwn(templateTypes, tool)) {
      if (Math.hypot(end.x - start.x, end.y - start.y) * camera.scale > 4) {
        await scene.createEmbeddedDocuments('MeasuredTemplate', [templateData(tool, start, end, grid)]);
      }
    } else if (tool === 'wall' || tool === 'door') {
      const first = grid.getSnappedPoint(start), last = grid.getSnappedPoint(end);
      if (first.x !== last.x || first.y !== last.y) await scene.createEmbeddedDocuments('Wall', [{
        c: [first.x, first.y, last.x, last.y], door: tool === 'door' ? 1 : 0, ds: 0,
      }]);
    } else if (tool === 'light' && game.user.isGM) {
      const distance = Math.hypot(start.x - end.x, start.y - end.y);
      const moved = distance * camera.scale > 4;
      if (operation.light && moved) return operation.light.document.update(end);
      const radius = moved ? Math.round(distance * grid.distance / grid.size * 10) / 10 : 4 * grid.distance;
      await game.editLight(operation.light?.document, { ...start, radius });
    }
    else if (tool === 'sound' && game.user.isGM) {
      const radius = Math.hypot(start.x - end.x, start.y - end.y) * grid.distance / grid.size;
      await game.addSound({ ...start, radius: Math.round(radius * 10) / 10 || grid.distance * 4 });
    }
    else if (tool === 'note') {
      const entry = game.journal.get(board.pendingNote);
      if (!entry) return game.addNote(end);
      await scene.createEmbeddedDocuments('Note', [{ ...end, entryId: entry.id, text: entry.name }]);
      board.pendingNote = null;
      board.tool = 'select';
    }
  };
  view.oncontextmenu = event => event.preventDefault();
  function frameScale(scene, width, height, opening) {
    if (bounded) return minScale(width, height);
    const x = width / scene.width, y = height / scene.height;
    // Editors keep a margin around the whole scene for edge placement.
    return opening && board.modelMaps.has(scene.background?.src)
      ? Math.min(Math.max(x,y), width / 700, height / 550)
      : Math.min(x,y) * .94;
  }
  let previousWidth=view.clientWidth, previousHeight=view.clientHeight;
  new ResizeObserver(() => {
    const width=view.clientWidth, height=view.clientHeight;
    if (!width || !height || width===previousWidth && height===previousHeight) return;
    if (bounded) return paint();
    const oldWidth=previousWidth, oldHeight=previousHeight;
    previousWidth=width;
    previousHeight=height;
    if (!board.ready || !oldWidth || !oldHeight) return board.fit();
    // Preserve a user's close-up when the sidebar opens. If the entire scene
    // was framed, refit it using the new viewport instead.
    const x=(oldWidth/2-camera.x)/camera.scale, y=(oldHeight/2-camera.y)/camera.scale;
    const scene=board.scene;
    const centered=Math.abs(x-scene.width/2)<1 && Math.abs(y-scene.height/2)<1;
    const matches=opening=>centered && Math.abs(camera.scale-frameScale(scene,oldWidth,oldHeight,opening))<.001;
    const scale=matches(true) ? frameScale(scene,width,height,true) : matches(false) ? frameScale(scene,width,height,false) : camera.scale;
    void board.animatePan({x,y,scale,duration:300});
  }).observe(view);
  for (const [type, key] of Object.entries(Scene.metadata.embedded)) {
    const Layer = CONFIG[type].layerClass ?? PlaceablesLayer;
    const layer = type === 'Token' ? tokens : new Layer(key, type);
    board[key] = interfaceGroup.addChild(layer);
    board.layers.push(layer);
  }
  return board;
}
