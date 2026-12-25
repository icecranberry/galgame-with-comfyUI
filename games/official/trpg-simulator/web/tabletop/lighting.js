import { Collection, Hooks } from './core.js';
import { PlaceableObject, PlaceablesLayer } from './canvas.js';
import { blocks, sightPolygon } from './vision.js';
import { lightStyles, radiance } from './radiance.js';

const tau = Math.PI * 2;
const unit = n => Math.clamp(Number(n) || 0, 0, 1);
const pixels = n => Math.clamp(Number(n) || 0, 0, 1e6) * canvas.grid.size / canvas.grid.distance;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
import { daylight } from './daylight.js';
const levelOf = scene => unit(daylight(scene)?.darkness ?? scene?.environment?.darknessLevel ?? scene?.darkness);
const within = (config, level) => level >= (config?.darkness?.min ?? 0) && level <= (config?.darkness?.max ?? 1);
const negative = config => Boolean(config?.negative || config?.luminosity < 0);
const enabled = (object, config) => !object.document.hidden && !config?.disabled &&
  Math.max(config?.dim ?? 0, config?.bright ?? 0) > 0 && within(config, canvas.environment.darknessLevel);

export class AmbientLight extends PlaceableObject {
  get center() { return { x: this.x, y: this.y }; }
  get config() { return this.document.config ?? { dim: 6 }; }
  get dimRadius() { return pixels(this.config.dim); }
  get brightRadius() { return pixels(this.config.bright); }
  get radius() { return Math.max(this.dimRadius, this.brightRadius); }
  get isDarknessSource() { return negative(this.config); }
  get isLightSource() { return !this.isDarknessSource; }
  get emitsLight() { return this.isLightSource && enabled(this, this.config); }
  get emitsDarkness() { return this.isDarknessSource && enabled(this, this.config); }
  get sourceId() { return 'AmbientLight.' + this.id; }
  get source() { return canvas.effects.lightSources.get(this.sourceId) ?? canvas.effects.darknessSources.get(this.sourceId); }
  initializeLightSource({ deleted = false } = {}) {
    canvas.lighting.initialize(this, deleted);
    canvas.effects.refreshLighting();
  }
}

// All geometry lives in scene coordinates. Panning and zooming don't invalidate
// the ray cast. Moving emitters share the token's interpolated position.
class PointSource {
  constructor(object, config, walls) {
    this.object = object;
    this.sourceId = object.sourceId;
    this.data = config;
    this.active = true;
    this.bright = pixels(config.bright);
    this.dim = pixels(config.dim);
    this.radius = Math.max(this.dim, this.bright);
    this.color = /^#[\da-f]{6}$/i.test(config.color) ? config.color : '#ffd38b';
    this.alpha = unit(config.alpha ?? .42);
    this.phase = [...object.id].reduce((a, b) => a + b.charCodeAt(0), 0);
    this.angle = Math.clamp(Number(config.angle ?? 360), 1, 360);
    this.rotation = Number(object.document.rotation ?? config.rotation ?? 0);
    this.walls = (object.document.walls ?? config.walls) === false ? [] : walls;
    this.locate();
  }
  locate() {
    const { x, y } = this.object.displayCenter ?? this.object.center;
    if (this.x === x && this.y === y) return;
    this.x = x;
    this.y = y;
    const r = this.radius;
    const nearby = this.walls.filter(({ c: [x1, y1, x2, y2] }) =>
      Math.min(x1, x2) <= x + r && Math.max(x1, x2) >= x - r &&
      Math.min(y1, y2) <= y + r && Math.max(y1, y2) >= y - r);
    this.shape = sightPolygon(this, r, nearby, this.angle, this.rotation);
  }
  contains(x, y) {
    this.locate();
    return canvas.lighting.shadowContext.isPointInPath(this.shape, x, y);
  }
  get animated() {
    const { type, speed = 4, intensity = 5 } = this.data.animation ?? {};
    return Boolean(type && speed > 0 && intensity > 0);
  }
  intensity(seconds) {
    const { type, speed = 4, intensity = 5 } = this.data.animation ?? {};
    // Colour-only animations leave the illuminated ground at a constant level.
    if (!this.animated || seconds === null || type === 'hexa' || type === 'starlight') return 1;
    const t = seconds * Math.clamp(speed, 0, 10) * (this.data.animation.reverse ? -1 : 1) + this.phase;
    const wave = type === 'torch' ? .55 * Math.sin(t * 2.1) + .3 * Math.sin(t * 5.3) + .15 * Math.sin(t * 11.7) : Math.sin(t * .6);
    return 1 - unit(intensity / 10) * .27 * (1 - wave);
  }
  fill(ctx, color, strength) {
    const { x, y, radius } = this;
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    const edge = Math.min(.94, this.bright / radius);
    g.addColorStop(0, color);
    if (edge) g.addColorStop(edge, color + 'de');
    g.addColorStop(edge + (1 - edge) * .46, color + Math.round(158 - unit(this.data.attenuation ?? .5) * 128).toString(16));
    g.addColorStop(1, color + '00');
    ctx.fillStyle = g;
    ctx.globalAlpha = unit(strength);
    ctx.fill(this.shape);
  }
  bloom(ctx, strength, seconds, quiet = false) {
    if (!this.alpha) return;
    const { x, y, color, radius: r } = this;
    ctx.save();
    ctx.clip(this.shape);
    this.fill(ctx, color, this.alpha * strength * .78);
    if (!quiet && this.data.animation?.type && (this.data.animation.intensity ?? 5) > 0) {
      const pulse = this.data.animation.type === 'pulse';
      const core = Math.min(r * .28, canvas.grid.size * .94);
      const flare = ctx.createRadialGradient(x, y, 0, x, y, core);
      flare.addColorStop(0, '#fffbe4');
      flare.addColorStop(.1, color + 'ca');
      flare.addColorStop(.4, color + '48');
      flare.addColorStop(1, color + '00');
      ctx.fillStyle = flare;
      ctx.globalAlpha = unit(this.alpha * strength * (pulse ? .65 : 1.6));
      ctx.fillRect(x - core, y - core, core * 2, core * 2);
      ctx.translate(x, y);
      const { type, speed = 4, intensity = 5, reverse } = this.data.animation;
      const time = (seconds ?? 0) * Math.clamp(speed, 0, 10) * (reverse ? -.25 : .25) + this.phase;
      radiance(ctx, type, color, r, time, unit(this.alpha * intensity / 5) * strength);
      if (type !== 'ghost' && type !== 'starlight' && type !== 'hexa') this.embers(ctx, core, strength, time);
    }
    ctx.restore();
  }
  embers(ctx, core, strength, time) {
    const { radius: r, color } = this;
    ctx.scale(1.9, .08);
    ctx.fillRect(-core, -core, core * 2, core * 2);
    ctx.scale(1 / 1.9, 1 / .08);
    for (let i = 1; i <= 19; i++) {
      const phase = i * 7.8 + this.phase;
      const t = ((time * (.05 + i % 4 * .013) + phase) % 1 + 1) % 1;
      ctx.globalAlpha = unit(Math.sin(t * Math.PI) * this.alpha * strength * 1.8);
      ctx.fillStyle = i % 3 ? color : '#fff7cd';
      ctx.beginPath();
      ctx.arc(Math.sin(phase) * r * .67 + Math.sin(t * tau + phase) * 10,
        (1 - t * 2) * r * .64, .85 + i % 4 * .5, 0, tau);
      ctx.fill();
    }
  }
}

// A preview has no world document or registered light source. Rebuild the
// clipping path only on input, and detach from the ticker with the dialog.
export function previewLight(form, types, id = 'preview') {
  const sample = document.createElement('canvas');
  sample.width = 720;
  sample.height = 240;
  sample.setAttribute('aria-label', '光效预览，按总半径缩放，不模拟场景遮挡');
  form.prepend(sample);
  const ctx = sample.getContext('2d');
  let source;
  function refresh() {
    const read = key => form.elements.namedItem(key);
    const number = key => Number(read(key).value) || 0;
    const config = {
      dim: number('dim'), bright: number('bright'), angle: number('angle'), rotation: number('rotation'),
      color: read('color').value, alpha: number('alpha') / 100, negative: read('negative').checked,
      animation: { type: types[number('type')], speed: number('speed'), intensity: number('intensity'),
        reverse: read('reverse').checked },
    };
    source = new PointSource({ id, center: { x: 0, y: 0 }, document: {} }, config, []);
    paint();
  }
  function paint() {
    ctx.fillStyle = '#081126';
    ctx.fillRect(0, 0, 720, 240);
    ctx.fillStyle = '#1c3045';
    for (let i = 0; i < 720; i += 40) ctx.fillRect(i, 0, 1, 240);
    for (let i = 0; i < 240; i += 40) ctx.fillRect(0, i, 720, 1);
    if (!source.radius) return;
    const seconds = canvas.environment.seconds;
    ctx.save();
    ctx.translate(360, 120);
    ctx.scale(118 / source.radius, 118 / source.radius);
    if (negative(source.data)) source.fill(ctx, '#010310', 1);
    else {
      ctx.globalCompositeOperation = 'lighter';
      source.fill(ctx, '#586885', source.intensity(seconds) * .38);
      source.bloom(ctx, source.intensity(seconds), seconds);
    }
    ctx.restore();
  }
  const ticker = canvas.app.ticker;
  let moving = false;
  function tick() {
    if (!sample.isConnected) return ticker.remove(tick);
    const animate = canvas.environment.cycle && source.animated && !negative(source.data);
    if (animate || moving) paint();
    moving = animate;
  }
  form.addEventListener('input', refresh);
  refresh();
  ticker.add(tick);
}

export class LightingLayer extends PlaceablesLayer {
  shadowContext = document.createElement('canvas').getContext('2d');
  walls = [];
  initialize(object, deleted = false) {
    const { lightSources, darknessSources } = canvas.effects;
    lightSources.delete(object.sourceId);
    darknessSources.delete(object.sourceId);
    const config = object instanceof AmbientLight ? object.config : object.document.light;
    if (deleted || !enabled(object, config)) return;
    const collection = negative(config) ? darknessSources : lightSources;
    collection.set(object.sourceId, new PointSource(object, config, this.walls));
  }
  prepare({ levelOnly = false } = {}) {
    const { effects, scene } = canvas;
    if (!levelOnly) {
      effects.lightSources.clear();
      effects.darknessSources.clear();
      this.walls = scene.walls.filter(wall => blocks(wall, 'light'));
    }
    for (const object of [...this.placeables, ...canvas.tokens.placeables]) {
      const config = object instanceof AmbientLight ? object.config : object.document.light;
      if (levelOnly && Boolean(enabled(object, config)) ===
        (effects.lightSources.has(object.sourceId) || effects.darknessSources.has(object.sourceId))) continue;
      this.initialize(object);
    }
    const global = scene.environment?.globalLight ?? { enabled: scene.globalLight, darkness: { max: scene.globalLightThreshold ?? 1 } };
    canvas.environment.globalLightSource = { active: Boolean(global.enabled && within(global, canvas.environment.darknessLevel)), data: global };
    this.animated = effects.lightSources.some(source => source.animated);
    if (levelOnly && canvas.visibility.useLighting) canvas.visibility.refreshLighting();
  }
  drawLighting(ctx, seconds) {
    // A hidden or resizing iframe may have a zero-sized render target.
    if (!ctx.canvas.width || !ctx.canvas.height) return;
    const { effects, environment, scene } = canvas;
    // Art direction is display-only. Do not alter vision polygons or save
    // a lamp's transient brightness to its document.
    const levels = canvas.sceneEffects.lights;
    const { width, height } = scene;
    const darkness = environment.darknessLevel * (environment.globalLightSource.active ? .3 : 1);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.clip();
    if (darkness) {
      const mask = this.shadowContext;
      if (mask.canvas.width !== ctx.canvas.width) mask.canvas.width = ctx.canvas.width;
      if (mask.canvas.height !== ctx.canvas.height) mask.canvas.height = ctx.canvas.height;
      mask.save();
      mask.clearRect(0, 0, mask.canvas.width, mask.canvas.height);
      mask.setTransform(ctx.getTransform());
      mask.fillStyle = '#040c21';
      mask.globalAlpha = darkness * .92;
      mask.fillRect(0, 0, width, height);
      mask.globalCompositeOperation = 'destination-out';
      for (const source of effects.lightSources) {
        source.locate();
        source.fill(mask, '#ffffff', levels.get(source.sourceId) ?? source.intensity(seconds));
      }
      mask.restore();
      ctx.save();
      ctx.resetTransform();
      ctx.drawImage(mask.canvas, 0, 0);
      ctx.restore();
    }
    const iso = canvas.sceneEffects.iso.frame;
    const model = iso || canvas.showingModel;
    ctx.globalCompositeOperation = model ? 'screen' : 'lighter';
    for (const source of effects.lightSources) {
      source.locate();
      const level = levels.get(source.sourceId);
      if (model) {
        const exposure = iso?.profile.lamps?.[source.object.id] ?? .6;
        source.bloom(ctx, (level ?? source.intensity(seconds)) * exposure, seconds, true);
      } else source.bloom(ctx, level ?? source.intensity(seconds), seconds, level != null);
    }
    ctx.globalCompositeOperation = 'source-over';
    for (const source of effects.darknessSources) {
      source.locate();
      source.fill(ctx, '#010310', 1);
    }
    ctx.restore();
  }
  paintHandles(ctx, drag, label, scale) {
    ctx.save();
    const outline = (point, radius, color) => {
      ctx.beginPath();
      ctx.arc(point.x, point.y, radius, 0, tau);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6 / scale;
      ctx.stroke();
    };
    for (const light of this.placeables) {
      const color = light.source?.color || '#aaaeb6';
      ctx.setLineDash([5 / scale, 5 / scale]);
      outline(light, light.radius, color);
      ctx.setLineDash([]);
      outline(light, 10 / scale, color);
      label(light.document.hidden ? '×' : '✦', light.x, light.y + 4 / scale);
    }
    if (drag?.tool === 'light' && !drag.light) {
      const r = Math.hypot(drag.start.x - drag.end.x, drag.start.y - drag.end.y);
      outline(drag.start, r, '#fff0ac');
      label((r / pixels(1)).toFixed(1) + ' ' + canvas.grid.units, drag.end.x, drag.end.y);
    }
    ctx.restore();
  }
}

export function installLighting(board) {
  const { effects, lights } = board;
  CONFIG.Canvas.lightAnimations = {};
  for (const [type, label] of Object.entries(lightStyles)) {
    if (type) CONFIG.Canvas.lightAnimations[type] = { label };
  }
  board.lighting = lights;
  reduced.addEventListener('change', () => board.requestPaint());
  let level = 0, committed, transition;
  let heldAt, heldDuration = 0;
  const environment = board.environment = {
    get darknessLevel() { return level; },
    get darknessLevelSource() { return levelOf(board.scene); },
    get cycle() { return effects.animateLightSources && !reduced.matches && !document.hidden; },
    get elapsed() { return ((heldAt ?? performance.now()) - heldDuration) / 1000; },
    get seconds() { return this.cycle ? this.elapsed : null; },
    tick(now, hold = false) {
      // Resume the weather and lights at the last visible phase.
      if (hold) heldAt ??= now;
      else if (heldAt != null) {
        heldDuration += now - heldAt;
        heldAt = undefined;
      }
      if (!transition) return !hold && this.cycle && (lights.animated || board.weather.animated);
      transition.tick(now);
      return true;
    },
    sync(switched) {
      const next = this.darknessLevelSource;
      if (switched || next !== committed) {
        transition?.finish();
        level = committed = next;
      }
      lights.prepare();
      Hooks.callAll('lightingRefresh', effects);
    },
    preview(value) {
      transition?.finish();
      level = unit(value);
      lights.prepare({ levelOnly: true });
      board.sounds.refresh();
      board.paint();
    },
  };
  Object.assign(effects, {
    lightSources: new Collection(), darknessSources: new Collection(), visionSources: new Collection(), animateLightSources: true,
    *allSources() { yield* this.lightSources; yield* this.darknessSources; },
    initializeLightSources() { lights.prepare(); },
    refreshLightSources() { lights.prepare(); },
    refreshLighting() {
      lights.animated = this.lightSources.some(source => source.animated);
      if (board.visibility.useLighting) board.visibility.refreshLighting();
      Hooks.callAll('lightingRefresh', this);
      board.paint();
    },
    testInsideLight({ x, y }, { condition } = {}) {
      const global = environment.globalLightSource;
      return Boolean(global?.active && (!condition || condition(global))) ||
        this.lightSources.some(source => source.contains(x, y) && (!condition || condition(source)));
    },
    testInsideDarkness({ x, y }, { condition } = {}) {
      return this.darknessSources.some(source => source.contains(x, y) && (!condition || condition(source)));
    },
    getDarknessLevel() { return level; },
    animateDarkness(target = environment.darknessLevelSource, duration = 1000) {
      transition?.finish();
      const from = level, to = unit(target), start = performance.now();
      if (!environment.cycle || !(duration > 0) || from === to) {
        environment.preview(to);
        return Promise.resolve(true);
      }
      return new Promise(resolve => {
        transition = { tick(now) {
          const t = environment.cycle ? unit((now - start) / duration) : 1;
          level = from + (to - from) * t * t * (3 - 2 * t);
          lights.prepare({ levelOnly: true });
          board.sounds.refresh();
          if (t === 1) this.finish(true);
        }, finish(done = false) {
          transition = null;
          resolve(done);
        } };
      });
    },
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) transition?.tick(performance.now());
  });
}
