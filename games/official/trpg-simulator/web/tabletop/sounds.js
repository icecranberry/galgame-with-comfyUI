import { PlaceableObject, PlaceablesLayer } from './canvas.js';
import { Hooks } from './core.js';
import { blocks, intersection } from './vision.js';
import { releaseSpatialAudio, resumeSpatialAudio, spatialize } from './spatial-audio.js';

const clamp = value => Number.isFinite(value) ? Math.clamp(value, 0, 1) : 0;
const pixels = distance => distance * canvas.grid.size / canvas.grid.distance;

function positionalMix(origin, radius, listeners, options) {
  const mix = { volume: 0, pan: 0, frequency: 22000, reverb: clamp(options.reverb ?? 0) };
  if (!(radius > 0)) return mix;
  let maximum = options.gmAlways && game.user.isGM ? 1 : 0;
  let filtered = false;
  for (const point of listeners) {
    const dx = point.x - origin.x, dy = point.y - origin.y;
    const height = pixels((origin.elevation ?? 0) - (point.elevation ?? 0));
    const distance = Math.hypot(dx, dy, height);
    if (distance > radius) continue;
    const blocked = canvas.scene.walls.some(wall => blocks(wall, 'sound') && intersection(origin, point, wall) < 1);
    if (blocked && options.walls !== false) continue;
    const angle = Math.clamp(Number(options.angle) || 360, 1, 360);
    const direction = ((Number(options.rotation) || 0) + 90) * Math.PI / 180;
    const offset = Math.atan2(dy, dx) - direction;
    const outside = distance && angle < 360 && Math.cos(offset) < Math.cos(angle * Math.PI / 360);
    const muffled = blocked && options.muffledEffect?.type === 'lowpass';
    const strength = (options.easing === false ? 1 : 1 - distance / radius) *
      (outside ? .12 : 1) * (muffled ? .46 : 1);
    if (strength <= maximum) continue;
    maximum = strength;
    filtered = muffled;
    mix.pan = Math.clamp(-dx / Math.max(distance, canvas.grid.size) * .85, -.85, .85);
  }
  const effect = filtered ? options.muffledEffect : options.baseEffect;
  if (effect?.type === 'lowpass') mix.frequency = 14000 * Math.pow(.012, clamp((effect.intensity ?? 6) / 10));
  if (options.baseEffect?.type === 'reverb') mix.reverb = clamp((options.baseEffect.intensity ?? 4) / 10);
  mix.volume = clamp(maximum * clamp(options.volume ?? 1) * clamp(game.settings.get('core', 'globalAmbientVolume')));
  return mix;
}

// Only packaged media and files in this world's asset library may be broadcast.
function soundMessage({ src, origin, radius, options = {} }) {
  if (typeof src !== 'string' || src.length > 2048 || !Number.isFinite(origin?.x) ||
      !Number.isFinite(origin?.y) || !(Number.isFinite(radius) && radius > 0)) return;
  const resolved = new URL(src, location.href);
  if (resolved.origin !== location.origin || resolved.search || resolved.hash ||
      !/\.(mp3|wav|ogg|webm|flac)$/i.test(resolved.pathname)) return;
  const path = resolved.pathname;
  if (!path.startsWith('/game-media/trpg-simulator/' + game.world.id + '/assets/') &&
      !['systems/', 'modules/'].some(root => path.startsWith(new URL(root, location.href).pathname))) return;
  const { walls, volume, easing, angle, rotation, gmAlways, reverb, baseEffect, muffledEffect } = options;
  return { src, origin: { x: origin.x, y: origin.y, elevation: Number(origin.elevation) || 0 }, radius,
    options: { walls, volume, easing, angle, rotation, gmAlways, reverb, baseEffect, muffledEffect } };
}

export class AmbientSound extends PlaceableObject {
  get radius() { return pixels(this.document.radius); }
  get center() { return { x: this.x, y: this.y, elevation: this.document.elevation ?? 0 }; }
  get isAudible() {
    const { hidden, path, darkness } = this.document;
    const level = canvas.environment.darknessLevel;
    return !hidden && Boolean(path) && level >= (darkness?.min ?? 0) && level <= (darkness?.max ?? 1);
  }
  get volume() { return this.sound?.volume ?? 0; }
  stop() {
    this.sound?.stop();
    releaseSpatialAudio(this.sound);
    this.sound = null;
    this.retry = false;
  }
  listen(listeners) {
    const doc = this.document;
    const mix = this.isAudible ? positionalMix(this.center, this.radius, listeners, doc) : { volume: 0 };
    const { volume } = mix;
    if (!volume || this.sound?.src !== doc.path) this.stop();
    if (!volume) return;
    if (this.sound) {
      spatialize(this.sound, mix);
      this.sound.volume = volume;
      this.sound.audio.loop = doc.repeat !== false;
      return;
    }
    const sound = this.sound = game.audio.create({ src: doc.path, spatial: true });
    spatialize(sound, mix);
    sound.play({ volume, loop: doc.repeat !== false }).catch(error => {
      if (this.sound !== sound) return;
      if (error.name === 'NotAllowedError') this.retry = true;
      else ui.notifications.warn('无法播放环境音「' + (doc.name || doc.id) + '」，请检查音频文件。');
    });
  }
}

export class SoundsLayer extends PlaceablesLayer {
  constructor() {
    super('sounds', 'AmbientSound');
    this.sources = new Map();
    this.effects = new Set();
    this.livePreview = false;
    const unlock = () => {
      resumeSpatialAudio();
      const blocked = this.placeables.filter(object => object.retry);
      if (!blocked.length) return;
      for (const object of blocked) object.stop();
      this.refresh();
    };
    document.addEventListener('pointerdown', unlock);
    document.addEventListener('keydown', unlock);
  }
  getListenerPositions() {
    const { controlled, placeables } = canvas.tokens;
    let tokens = controlled;
    if (!game.user.isGM && !tokens.length) tokens = placeables.filter(t => t.actor?.testUserPermission(game.user, 'OBSERVER'));
    if (canvas.visibility.active) {
      const seeing = tokens.filter(t => !t.document.hidden && t.document.sight?.enabled !== false && t.actor?.isOwner);
      if (seeing.length || !game.user.isGM) tokens = seeing;
    }
    return tokens.map(t => ({ ...t.displayCenter, elevation: t.document.elevation ?? 0 }));
  }
  initializeSources() {
    this.sources.clear();
    for (const source of this.placeables) this.sources.set(source.document.uuid, source);
    Hooks.callAll('initializeSoundSources', this);
  }
  sync(scene) {
    const previous = this.placeables;
    super.sync(scene);
    for (const old of previous) if (old.destroyed) old.stop();
    if (previous.length !== this.placeables.length || previous.some((entry, i) => entry !== this.placeables[i])) {
      this.initializeSources();
    }
  }
  previewSound(position) {
    this.previewPosition = position;
    this.refresh();
  }
  refresh() {
    if (!this.placeables.length) return;
    const listeners = this.previewPosition ? [this.previewPosition] : this.getListenerPositions();
    for (const object of this.placeables) object.listen(listeners);
  }
  async playAtPosition(src, origin, radius, options = {}) {
    const mix = positionalMix(origin, pixels(radius), this.getListenerPositions(), options);
    const { volume } = mix;
    if (!volume) return null;
    const sound = game.audio.create({ src, spatial: true });
    spatialize(sound, mix);
    this.effects.add(sound);
    const release = () => {
      this.effects.delete(sound);
      releaseSpatialAudio(sound);
    };
    sound.on('ended', release);
    sound.on('pause', release);
    sound.on('error', release);
    try {
      return await sound.play({ ...options.playbackOptions, loop: false, volume });
    } catch (error) {
      release();
      throw error;
    }
  }
  async emitAtPosition(src, origin, radius, options) {
    if (!game.user.isGM) throw new Error('仅守秘人可向其他席位播放音效');
    const data = soundMessage({ src, origin, radius, options });
    if (!data) throw new Error('请选择本世界或扩展包内的音频，并检查播放位置和半径');
    await game.socket.request('socket', { channel: 'system.' + game.system.id,
      args: [{ linsheAudio: 1, scene: canvas.scene.id, ...data }] });
  }
  async receiveSound(message, userId) {
    if (!game.ready || message.scene !== canvas.scene.id || !game.users.get(userId)?.isGM) return;
    const data = soundMessage(message);
    if (!data) return;
    await this.playAtPosition(data.src, data.origin, data.radius, data.options);
  }
  stopAll() {
    this.previewPosition = null;
    for (const source of this.placeables) source.stop();
    for (const sound of this.effects) {
      sound.stop();
      releaseSpatialAudio(sound);
    }
    this.effects.clear();
  }
  paint(context, drag, label, scale) {
    const circle = (origin, radius, name, muted, angle = 360, rotation = 0) => {
      if (!(radius > 0)) return;
      context.beginPath();
      const start = (rotation + 90 - angle / 2) * Math.PI / 180;
      if (angle < 360) context.moveTo(origin.x, origin.y);
      context.arc(origin.x, origin.y, radius, start, start + angle * Math.PI / 180);
      context.closePath();
      context.fillStyle = muted ? '#bec2c217' : '#6cd6c52b';
      context.fill();
      context.lineWidth = 2 / scale;
      context.strokeStyle = muted ? '#bbb' : '#83e8db';
      context.stroke();
      label(name, origin.x, origin.y);
    };
    context.save();
    for (const object of this.placeables) {
      const doc = object.document;
      circle(object, object.radius, (doc.hidden ? '静音 · ' : '♫ ') + (doc.name || '环境音'), doc.hidden, doc.angle, doc.rotation);
    }
    if (drag?.tool === 'sound') {
      const radius = Math.hypot(drag.start.x - drag.end.x, drag.start.y - drag.end.y);
      circle(drag.start, radius, (radius / pixels(1)).toFixed(1) + ' ' + canvas.grid.units, false);
    }
    context.restore();
  }
}
