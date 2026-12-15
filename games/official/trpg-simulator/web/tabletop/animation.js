import { Color } from './core.js';

const states = Object.freeze({ WAITING: 0, RUNNING: 1, COMPLETED: 2, TERMINATED: -1, FAILED: -2 });
const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const skipMotion = () => reduced?.matches || globalThis.document?.hidden;

function prepare({ parent, attribute, from = parent[attribute], to, color }) {
  if (![from, to].every(v => Number.isFinite(v) || v instanceof Color && v.valid)) {
    throw new TypeError('动画属性需要有限数值或有效颜色');
  }
  color ??= from instanceof Color || to instanceof Color;
  return { parent, attribute, from, to, color, delta: to - from, done: 0 };
}

function blendColor(from, to, progress) {
  let rgb = 0;
  for (const shift of [16, 8, 0]) {
    const start = (from >> shift) & 255;
    const channel = Math.round(start + (((to >> shift) & 255) - start) * progress);
    rgb |= Math.max(0, Math.min(255, channel)) << shift;
  }
  return to instanceof Color ? new Color(rgb) : rgb;
}

export class CanvasAnimation {
  static animations = Object.create(null);
  static get STATES() { return states; }
  static get ticker() { return canvas.app.ticker; }

  static easeInCircle(t) { return 1 - Math.sqrt(1 - t * t); }
  static easeOutCircle(t) { return Math.sqrt(t * (2 - t)); }
  static easeInOutCosine(t) { return .5 + .5 * Math.sin((t - .5) * Math.PI); }

  static getAnimation(name) { return this.animations[name]; }
  static terminateAnimation(name) { this.animations[name]?.resolve(false); }

  static async terminateAll() {
    // Unnamed animations have symbol keys, just like explicitly named symbols.
    for (const name of Reflect.ownKeys(this.animations)) this.terminateAnimation(name);
  }

  static animate(attributes, options = {}) {
    const { name = Symbol(), duration = 1000, time = 0, context, priority, wait, ontick } = options;
    this.terminateAnimation(name);
    const data = { name, duration, time, context, priority, wait, ontick, easing: options.easing,
      attributes, state: states.WAITING };
    this.animations[name] = data;
    let ticker, movesToken;
    data.promise = new Promise((resolve, reject) => {
      const finish = (state, error) => {
        // A callback can replace its own animation, including on the final tick.
        if (this.animations[name] !== data) return;
        delete this.animations[name];
        ticker?.remove(data.fn, context);
        data.state = state;
        if (state === states.FAILED) reject(error);
        else resolve(state === states.COMPLETED);
      };
      data.resolve = completed => finish(completed ? states.COMPLETED : states.TERMINATED);
      data.reject = error => finish(states.FAILED, error);
    });

    data.fn = () => {
      if (data.state !== states.RUNNING) return;
      try {
        const elapsed = ticker?.elapsedMS ?? 0;
        data.time = skipMotion() ? duration : Math.min(duration, data.time + elapsed);
        const final = data.time >= duration;
        const progress = final ? 1 : data.time / duration;
        const amount = data.easing ? data.easing(progress) : progress;
        if (!Number.isFinite(amount)) throw new TypeError('动画进度无效');
        for (const attr of data.attributes) {
          if (data.state !== states.RUNNING) return;
          const { parent, attribute, from, to, color, delta } = attr;
          let value = to;
          if (!final) value = color ? blendColor(from, to, amount) : +from + delta * amount;
          attr.done = value - from;
          parent[attribute] = value;
        }
        if (movesToken) canvas.requestPaint();
        if (data.state === states.RUNNING) ontick?.call(context, elapsed, data);
        if (final) data.resolve(true);
      } catch (error) { data.reject(error); }
    };

    const start = () => {
      if (data.state !== states.WAITING) return;
      try {
        if (!Number.isFinite(duration) || !Number.isFinite(time)) throw new TypeError('动画时间无效');
        if (typeof data.easing === 'string') {
          if (!['easeInCircle', 'easeOutCircle', 'easeInOutCosine'].includes(data.easing)) throw new TypeError('未知的缓动函数');
          data.easing = this[data.easing];
        }
        // A preceding animation may have changed the starting values while we waited.
        data.attributes = attributes.map(prepare);
        // Token artwork lives on the map surface, separate from PIXI overlays.
        movesToken = data.attributes.some(({ parent, attribute }) =>
          (attribute === 'x' || attribute === 'y') && canvas.tokens?.placeables.some(t => t === parent || t.position === parent));
        if (data.state !== states.WAITING) return;
        data.state = states.RUNNING;
        if (duration <= time || skipMotion()) return data.fn();
        ticker = this.ticker;
        ticker.add(data.fn, context, priority);
      } catch (error) { data.reject(error); }
    };
    if (wait) Promise.resolve(wait).then(start, data.reject);
    else start();
    return data.promise;
  }
}
