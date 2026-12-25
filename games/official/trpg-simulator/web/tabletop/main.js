import { Collection, Hooks, Roll, utils, ForcedDeletion } from './core.js';
import { registerDice } from './dice.js';
import { installDiceTray } from './dice-tray.js';
import { registerRegions, regionEvents } from './regions.js';
import { Document, fromUuidSync, parseUuid, registerDocuments } from './documents.js';
import { bindWorld, createTransport } from './world.js';
import { configurePackages, startPackages } from './packages.js';
import { notify, registerApplications } from './applications.js';
import { createCanvas, Token, PlaceableObject, PlaceablesLayer, CanvasLayer } from './canvas.js';
import { CanvasAnimation } from './animation.js';
import { VFXEffect } from './vfx.js';
import { mountInterface, RecordSheet, QuickCharacterSheet } from './interface.js';
import { fields, DataModel, TypeDataModel } from './models.js';
import { registerMedia } from './media.js';
import { AmbientSound, SoundsLayer } from './sounds.js';
import { AmbientLight, LightingLayer, installLighting } from './lighting.js';
import { registerInput } from './input.js';
import { ContextMenu, Tabs, AbstractFormInputElement, TooltipManager } from './package-ux.js';
import { BaseGrid, gridTypes, templateTypes } from './grid.js';

window.addEventListener('unhandledrejection', event => notify(event.reason?.message || String(event.reason), 'error'));
window.addEventListener('error', event => notify(event.message, 'error'));

async function fromUuid(uuid) {
  if (!uuid) return null;
  if (uuid.startsWith('Compendium.')) {
    const { collection, id, embedded } = parseUuid(uuid);
    if (!collection?.visible) return null;
    if (!embedded.length) return collection.getDocument(id);
    await collection.getIndex();
  }
  return fromUuidSync(uuid);
}

class Game {
  constructor(initial) {
    this.ready = false;
    this.version = '14.371';
    this.release = { generation: 14, build: 371, version: this.version };
    this.world = { id: initial.id, title: initial.title, system: initial.system, flags:{} };
    // Presentation is independent of GM authority. Gameplay still needs GM
    // operations for movement, investigations, encounters and quest commits.
    this.linshe = {
      campaign: initial.campaign, safeMode: initial.safeMode === true,
      authoring: initial.authoring === true && !initial.safeMode,
      get mapPlay() { return !this.campaign && !this.authoring && !this.safeMode; },
      get creating() { return this.authoring && game.user.isGM; },
    };
  }
  get data() { return { system: this.system, world: this.world, modules: this.modules, version: this.version }; }
  async initialize(restore) {
    Hooks.callAll('init');
    Hooks.callAll('i18nInit');
    restore();
    Hooks.callAll('setup');
    mountInterface();
    this.ready = true;
    document.querySelector('#status').textContent = '已就绪';
    Hooks.callAll('ready');
    await this.onChange('check');
  }
}

async function boot(initial, packages, port) {
  const request = createTransport(port);
  const notifications = {
    info: (message, options) => notify(message, 'info', options),
    warn: (message, options) => notify(message, 'warn', options),
    error: (message, options) => notify(message, 'error', options),
  };
  Object.assign(window, {
    Hooks, Roll, Token, Collection, fromUuid, fromUuidSync, PlaceableObject, PlaceablesLayer, CanvasLayer,
    Game, game: new Game(initial), Color:utils.Color, CanvasAnimation,
    ui: { notifications, windows: {} },
    CONFIG: { debug: {}, Dice: { rolls: [Roll] }, time: { roundTime: 6, turnTime: 0 },
      statusEffects: [{ id: 'unconscious', name: '昏迷' }, { id: 'prone', name: '倒地' }, { id: 'stunned', name: '眩晕' }], Canvas: { layers: {} } },
    CONST: {
      BASE_DOCUMENT_TYPE: 'base',
      REGION_EVENTS: regionEvents,
      TEXT_ANCHOR_POINTS: Object.freeze({ CENTER: 0, BOTTOM: 1, TOP: 2, LEFT: 3, RIGHT: 4 }),
      TABLE_RESULT_TYPES: { TEXT: 'text', DOCUMENT: 'document', COMPENDIUM: 'pack' },
      TOKEN_DISPOSITIONS: { SECRET: -2, HOSTILE: -1, NEUTRAL: 0, FRIENDLY: 1 },
      DOCUMENT_OWNERSHIP_LEVELS: { INHERIT: -1, NONE: 0, LIMITED: 1, OBSERVER: 2, OWNER: 3 },
      USER_ROLES: { NONE: 0, PLAYER: 1, TRUSTED: 2, ASSISTANT: 3, GAMEMASTER: 4 },
      DICE_ROLL_MODES: { PUBLIC: 'publicroll', PRIVATE: 'gmroll', BLIND: 'blindroll', SELF: 'selfroll' },
      ACTIVE_EFFECT_MODES: { CUSTOM: 0, MULTIPLY: 1, ADD: 2, DOWNGRADE: 3, UPGRADE: 4, OVERRIDE: 5 },
      WALL_DOOR_TYPES: { NONE: 0, DOOR: 1, SECRET: 2 },
      WALL_DOOR_STATES: { CLOSED: 0, OPEN: 1, LOCKED: 2 },
      WALL_MOVEMENT_TYPES: { NONE: 0, NORMAL: 20 },
      WALL_SENSE_TYPES: { NONE: 0, LIMITED: 10, NORMAL: 20, PROXIMITY: 30, DISTANCE: 40 },
      GRID_TYPES: gridTypes, MEASURED_TEMPLATE_TYPES: templateTypes,
      CARD_DRAW_MODES: { TOP: 0, BOTTOM: 1, RANDOM: 2 },
      CHAT_MESSAGE_STYLES: { OTHER: 0, OOC: 1, IC: 2, EMOTE: 3, WHISPER: 4 },
    },
    foundry: {
      Game, grid: { BaseGrid },
      utils: { ...utils, fromUuid, fromUuidSync, parseUuid }, helpers: { Hooks }, abstract: { Document, DataModel, TypeDataModel }, data: { fields, operators: { ForcedDeletion } },
      documents: {}, dice: { Roll }, canvas: { animation: { CanvasAnimation }, vfx: { VFXEffect }, placeables: { Token },
        layers: { PlaceablesLayer, CanvasLayer }, base: { PlaceableObject, CanvasLayer } },
    },
  });
  registerDice();
  registerDocuments();
  const isSubclass = utils.isSubclass;
  foundry.utils.isSubclass = (type,base) => isSubclass(type,base) || (base === DataModel && isSubclass(type,Document));
  CONFIG.Token.movement = { actions: { walk: { label: '步行' }, teleport: { label: '传送' },
    crawl:{ label:'爬行' }, fall:{ label:'坠落' }, jump:{ label:'跳跃' } } };
  class DataFieldOperator {
    constructor(value) { this.value = value; }
    static get(data) { return data instanceof DataFieldOperator ? data.value : data; }
    static set(data, value) { data.value = value; }
  }
  Object.assign(foundry.data.operators,{ DataFieldOperator, ForcedReplacement:class extends DataFieldOperator {} });
  game.documentIndex = {
    lookup(prefix, {documentTypes=[...game.collections.keys()], limit=10}={}) {
      const results = Object.create(null);
      const term = String(prefix).toLowerCase();
      for (const type of documentTypes) {
        const collection = game.collections.get(type);
        if (!collection) continue;
        results[type] = collection.filter(doc => doc.visible !== false && doc.name?.toLowerCase().startsWith(term))
          .slice(0,limit).map(entry => ({ entry, uuid:entry.uuid, documentName:type }));
      }
      return results;
    }
  };
  CONFIG.TextEditor = { enrichers: [], inserts: [] };
  CONFIG.RegionBehavior.typeIcons = {};
  CONFIG.ChatMessage.modes = CONFIG.Dice.rollModes = {
    publicroll: '公开掷骰', gmroll: '守秘人可见', blindroll: '暗骰', selfroll: '仅自己',
  };
  foundry.data.validators = { isValidId: id => typeof id === 'string' && /^[A-Za-z0-9]{16}$/.test(id) };
  registerRegions();
  CONFIG.Token.objectClass = Token;
  CONFIG.AmbientSound.objectClass = foundry.canvas.placeables.AmbientSound = window.AmbientSound = AmbientSound;
  CONFIG.AmbientSound.layerClass = foundry.canvas.layers.SoundsLayer = SoundsLayer;
  CONFIG.AmbientLight.objectClass = foundry.canvas.placeables.AmbientLight = window.AmbientLight = AmbientLight;
  CONFIG.AmbientLight.layerClass = foundry.canvas.layers.LightingLayer = LightingLayer;
  const renderer = initial.safeMode ? 'canvas' : initial.world?.userSettings?.[initial.userId]?.['linshe.renderer'];
  window.canvas = createCanvas(document.querySelector('#board'), renderer);
  installLighting(canvas);
  registerApplications(RecordSheet, QuickCharacterSheet);
  registerMedia(request);
  foundry.helpers.media = { VideoHelper:{
    hasVideoExtension: src => /\.(webm|mp4|ogv|m4v|mov)(?:$|[?#])/i.test(src ?? '')
  } };
  configurePackages(packages, initial.system, request);
  const restore = bindWorld(initial, request);
  registerInput();
  foundry.helpers.interaction.TooltipManager = TooltipManager;
  foundry.applications.ux.DragDrop.implementation = foundry.applications.ux.DragDrop;
  foundry.applications.apps.FilePicker.implementation = foundry.applications.apps.FilePicker;
  Object.assign(foundry.applications.ux,{ ContextMenu,Tabs });
  foundry.applications.elements = { AbstractFormInputElement, AdoptableHTMLElement:HTMLElement, HTMLRangePickerElement:AbstractFormInputElement };
  foundry.applications.sidebar.tabs = { ChatLog:Application, CombatTracker:Application, ItemDirectory:Application, JournalDirectory:Application };
  foundry.applications.hud = { TokenHUD:Application };
  class JournalPageSheet extends RecordSheet {
    static EDIT_PARTS = { header:{}, content:{}, footer:{} };
  }
  Object.assign(foundry.applications.sheets, { ActiveEffectConfig:RecordSheet, AdventureImporterV2:RecordSheet, TokenConfig:RecordSheet, PrototypeTokenConfig:RecordSheet,
    RollTableSheet:RecordSheet,
    journal:{ JournalEntrySheet:RecordSheet, JournalEntryPageProseMirrorSheet:JournalPageSheet, JournalEntryPageHandlebarsSheet:JournalPageSheet } });
  foundry.canvas.containers = { ControlIcon:PIXI.Container, PreciseText:PIXI.Text };
  foundry.canvas.geometry = { Ray:window.Ray };
  CONFIG.Canvas.detectionModes = {};
  CONFIG.Canvas.layers.tokens = { layerClass:foundry.canvas.layers.TokenLayer };
  // Systems opt into timeline playback independently of the renderer.
  CONFIG.Canvas.vfx = { enabled:false };
  CONFIG.MeasuredTemplate.defaults = { angle:90 };
  CONFIG.ActiveEffect.expiryEvents = {};
  CONFIG.ActiveEffect.changeTypes = {};
  CONFIG.fontDefinitions ??= {};
  foundry.helpers.Localization = {
    localizeDataModel(model, { prefixes=model.LOCALIZATION_PREFIXES ?? [] }={}) {
      for (const [key, field] of Object.entries(model.schema.fields ?? {})) {
        for (const prefix of prefixes) {
          const path = prefix + '.FIELDS.' + key + '.label';
          const label = game.i18n.localize(path);
          if (label !== path) field.label = label;
        }
      }
    }
  };
  CONFIG.specialStatusEffects = {};
  CONFIG.compendium = { uuidRedirects:{} };
  window._loc = (key, data) => data ? game.i18n.format(key,data) : game.i18n.localize(key);
  window._fmt = (key, data) => game.i18n.format(key,data);
  CONFIG.ui = {};
  CONFIG.ux = { DragDrop:foundry.applications.ux.DragDrop };
  CONFIG.CombatantGroup ??= {};
  foundry.canvas.perception = { DetectionMode:class extends DataModel {
    static DETECTION_TYPES = { SIGHT:0, SOUND:1, MOVE:2, OTHER:3 };
  } };
  Object.assign(foundry.canvas.placeables,{ MeasuredTemplate:PlaceableObject, Note:PlaceableObject, tokens:{TokenRuler:PIXI.Container} });
  foundry.documents.CombatantGroup ??= class CombatantGroup extends Document {};
  foundry.appv1.sheets.JournalSheet = foundry.appv1.sheets.ActorSheet;
  Object.assign(foundry.data,{ CalendarData:DataModel, TerrainData:DataModel, ActiveEffectTypeDataModel:TypeDataModel });
  fields.DocumentIdField = fields.StringField;
  installDiceTray(port);
  await startPackages();
  Hooks.on('linsheSceneTransitionStart', (_scene, _mode, curtain) => {
    if (!curtain.matches('main.sidebar-collapsed .corner-title')) return;
    port.postMessage({ chapterPlaying: true });
    Hooks.once('linsheSceneTransitionEnd', () => port.postMessage({ chapterPlaying: false }));
  });
  await game.initialize(restore);
}

window.addEventListener('message', async function initialize(event) {
  if (event.source !== parent || !event.ports[0]) return;
  window.removeEventListener('message', initialize);
  const port = event.ports[0];
  try {
    await boot(event.data.initial, event.data.packages, port);
    await canvas.presentOpeningFrame();
    port.postMessage({ tabletopReady: true });
  }
  catch (error) {
    const message = '启动桌面失败 · ' + (error?.message || String(error)) +
      '。请检查规则系统及其依赖。独立世界可返回大厅，在「管理」中选择「排错进入」。';
    port.postMessage({ tabletopError: message });
    Hooks.onError('启动桌面', error);
  }
});
