import { CanvasAnimation } from './animation.js';
import { deepClone, getProperty, mergeObject, Hooks } from './core.js';

// Detach overlays before any extension can draw the next scene. The animation
// promise alone only runs its cleanup in a later microtask.
const activeEffects = new Set();
Hooks.on('canvasTearDown', () => {
  for (const effect of activeEffects) void effect.cancel();
});

// A system can convert a token to plain {x,y} in its update handler. Keep the
// originating document only during the synchronous notification, before that
// point loses its scene and visibility information.
let effectSource;
export function withEffectSource(document, notify) {
  const previous = effectSource;
  effectSource = document;
  try { return notify(); }
  finally { effectSource = previous; }
}

function sample(range, fallback) {
  if (Number.isFinite(range)) return range;
  const min = range?.min ?? range?.[0] ?? fallback;
  const max = range?.max ?? range?.[1] ?? min;
  return min + (max - min) * Math.random();
}

function burst(data, count, signal) {
  const { area, config = {}, fade, duration = 0 } = data;
  const velocity = config.velocity ?? data.velocity;
  const initial = Math.clamp(data.initial ?? .25, 0, 1);
  const group = canvas.effects.addChild(new PIXI.Container());
  group.position.set(area.x, area.y);
  group.eventMode = 'none';
  signal.addEventListener('abort', () => group.destroy({ children: true }), { once: true });
  const particles = [];
  for (let i = 0; i < count; i++) {
    const radial = Math.random() * 2 * Math.PI;
    const radius = (area.radius ?? 0) * Math.sqrt(Math.random());
    const angle = sample(velocity?.angle, radial * 180 / Math.PI) * Math.PI / 180;
    const speed = sample(velocity?.speed, 0);
    const sprite = group.addChild(new PIXI.Sprite(PIXI.Texture.WHITE));
    sprite.anchor.set(.5);
    sprite.scale.set(sample(data.scale, 1));
    sprite.alpha = Math.clamp(sample(config.alpha ?? data.alpha, 1), 0, 1);
    sprite.angle = sample(config.rotation ?? data.rotation, 0);
    sprite.blendMode = data.blend ?? PIXI.BLEND_MODES.NORMAL;
    sprite.position.set(radius * Math.cos(radial), radius * Math.sin(radial));
    config.onSpawn?.(sprite);
    if (signal.aborted) return;
    particles.push({ sprite, x: sprite.x, y: sprite.y, alpha: sprite.alpha,
      vx: sample(velocity?.x, speed * Math.cos(angle)), vy: sample(velocity?.y, speed * Math.sin(angle)),
      birth: i < count * initial ? 0 : duration * Math.random(), life: sample(data.lifetime, 1000) });
  }
  return elapsed => {
    for (const p of particles) {
      const age = elapsed - p.birth;
      p.sprite.visible = age >= 0 && age < p.life;
      if (!p.sprite.visible) continue;
      p.sprite.position.set(p.x + p.vx * age / 1000, p.y + p.vy * age / 1000);
      p.sprite.alpha = p.alpha * Math.min(1, fade?.in ? age / fade.in : 1, fade?.out ? (p.life - age) / fade.out : 1);
    }
  };
}

function shake(data, duration, signal) {
  const size = Math.clamp(data.maxDisplacement ?? 35, 0, 35);
  const step = 16 + Math.clamp(data.smoothness ?? .5, 0, 1) * 64;
  const phase = data.seed ?? Math.random() * 2 * Math.PI;
  const frames = [];
  for (let i = 0; i * step < duration; i++) {
    const amplitude = size * (1 - i * step / duration) ** 2;
    const x = Math.sin(phase + i * 2.4) * amplitude;
    const y = Math.cos(phase + i * 3.7) * amplitude;
    frames.push({ transform: `translate(${x}px,${y}px)` });
  }
  frames.push({ transform: 'translate(0,0)' });
  // Move both compositor surfaces together, independently of camera pan/zoom.
  for (const surface of document.querySelectorAll('#board, .scene-surface')) {
    const motion = surface.animate(frames, { duration, composite: 'add' });
    signal.addEventListener('abort', () => motion.cancel(), { once: true });
  }
}

function startComponent(track, signal) {
  const { data, duration } = track;
  switch (data.type) {
    case 'particleGenerator': return burst(data, track.count, signal);
    case 'shake': return shake(data, duration, signal);
    case 'scrollingText':
      canvas.interface.createScrollingText(data.origin, data.content, {
        direction: data.scrollDirection, anchor: data.textAnchor, textStyle: data.textStyle,
        distance: data.distance ?? 2 * (data.textStyle?.fontSize ?? 24), jitter: data.jitter, duration, signal,
      }).catch(error => Hooks.onError('VFXEffect.scrollingText', error));
  }
}

function startTime(position, end, labels) {
  if (position == null) return end;
  if (Number.isFinite(position)) return Math.max(0, position);
  if (labels.has(position)) return labels.get(position);
  const offset = /^(.+?)?([+-])=?(\d+(?:\.\d+)?)$/.exec(position);
  if (!offset || offset[1] && !labels.has(offset[1])) throw new Error(`无法定位特效时间 ${position}`);
  const base = offset[1] ? labels.get(offset[1]) : end;
  return Math.max(0, base + Number(offset[2] + offset[3]));
}

function schedule(components, timeline) {
  const tracks = [], labels = new Map();
  let end = 0;
  // Bound the total work even for packs authored for much larger particle pools.
  let available = canvas.app.renderer.gl ? 1200 : 384;
  if (timeline.length > 64) throw new Error('一次特效最多包含 64 个片段');
  for (const { component, position } of timeline) {
    if (!Object.hasOwn(components, component)) throw new Error(`找不到特效组件 ${component}`);
    const data = components[component];
    const start = startTime(position, end, labels);
    let duration = data.duration, count = 0;
    switch (data.type) {
      case 'particleGenerator':
        data.area ??= canvas.scenePosition;
        if (!Number.isFinite(data.count ?? 50)) throw new Error('粒子数量无效');
        count = Math.clamp(Math.floor(data.count ?? 50), 0, available);
        available -= count;
        duration = (duration ?? 0) + (data.lifetime?.max ?? data.lifetime?.min ?? 1000);
        break;
      case 'shake':
        if (data.target && data.target !== 'stage') throw new Error('目前只支持舞台震动');
        duration ??= 5000;
        break;
      case 'scrollingText': duration ??= 2000; break;
      default: throw new Error(`尚未支持特效类型 ${data.type}`);
    }
    if (!Number.isFinite(start + duration) || duration < 0 || start + duration > 60000) throw new Error('特效时间须在一分钟内');
    labels.set(component, start);
    tracks.push({ data, start, duration, count });
    end = Math.max(end, start + duration);
  }
  return { tracks, end };
}

export class VFXEffect {
  #source;
  #controller;
  #key = Symbol('vfx');
  constructor(data = {}) {
    this.#source = deepClone(data);
    this.name = data.name ?? '';
    this.timeline = deepClone(data.timeline ?? []);
    this.components = deepClone(data.components ?? {});
  }
  get started() { return Boolean(this.#controller); }
  get playing() { return this.started && !this.#controller.signal.aborted; }
  clone(data = {}) { return new this.constructor(mergeObject(this.#source, data, { inplace: false })); }

  resolveReferences(references = {}) {
    for (const component of Object.values(this.components)) {
      for (const [key, value] of Object.entries(component)) {
        if (typeof value?.reference !== 'string') continue;
        const resolved = getProperty(references, value.reference);
        if (resolved !== undefined) component[key] = resolved;
        else if (this.started) throw new Error(`缺少特效参数 ${value.reference}`);
      }
    }
  }

  async play(references = {}) {
    if (this.started) throw new Error('请用 clone() 创建新特效再播放');
    this.#controller = new AbortController();
    const { signal } = this.#controller;
    const token = effectSource?.documentName === 'Token' ? effectSource : null;
    const scene = canvas.scene;
    try {
      if (!canvas.ready || !canvas.environment.cycle) return false;
      this.resolveReferences(references);
      const { tracks, end } = schedule(this.components, this.timeline);
      const origins = tracks.map(({ data }) => data.area ?? data.origin).filter(Boolean);
      const visible = () => canvas.scene === scene && canvas.environment.cycle &&
        (!token || token.rendered && token.object.visible) &&
        origins.every(p => Number.isFinite(p.x) && Number.isFinite(p.y) && canvas.visibility.testVisibility(p));
      if (!visible()) return false;
      activeEffects.add(this);
      document.addEventListener('visibilitychange', () => { if (document.hidden) void this.cancel(); }, { signal });
      const advance = time => {
        if (!visible()) return void this.cancel();
        for (const track of tracks) {
          const elapsed = time - track.start;
          if (elapsed < 0 || signal.aborted) continue;
          if (elapsed >= track.duration) {
            track.controller?.abort();
            continue;
          }
          if (!track.controller) {
            track.controller = new AbortController();
            signal.addEventListener('abort', () => track.controller.abort(), { once: true });
            track.update = startComponent(track, track.controller.signal);
          }
          track.update?.(elapsed);
        }
      };
      advance(0);
      if (signal.aborted) return false;
      return await CanvasAnimation.animate([], {
        name: this.#key, duration: end, ontick: (_, state) => advance(state.time),
      });
    } finally {
      activeEffects.delete(this);
      this.#controller.abort();
    }
  }

  async stop() {
    CanvasAnimation.getAnimation(this.#key)?.resolve(true);
    this.#controller?.abort();
  }
  async cancel() {
    CanvasAnimation.terminateAnimation(this.#key);
    this.#controller?.abort();
  }
}
