import { midnightSet } from './midnight.js';
import { paintSet } from './scenery.js';
export { paintSet };
export { midnightSet, paintMidnight } from './midnight.js';

// Deterministic trajectories in map coordinates keep the weather anchored
// while panning. The seed and the clock are local rendering state only.
const wrap = (v, size) => ((v % size) + size) % size;
const fraction = seed => wrap(Math.sin(seed * 37.25) * 9147.8, 1);
import { daylight } from './daylight.js';
export const conditions = { '': '晴朗', rain: '斜雨', snow: '飘雪', embers: '流萤', mist: '薄雾' };

// Register light and wind to the 1024×640 illustration, including CSS cover cropping.
export function paintRidge(c, plate, width, height, seconds, weather, map = false, clips = []) {
  const t = seconds ?? 0, cover = Math.max(width / 1024, height / 640);
  const mapTransform = clips.length ? c.getTransform() : null;
  c.save();
  c.translate(width / 2, height / 2);
  c.scale(map ? width / 1024 : cover, map ? height / 640 : cover);
  c.translate(-512, -320);
  c.globalCompositeOperation = 'screen';
  function glow(x, y, r, color, intensity) {
    const g = c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(1,color + '00');
    c.globalAlpha = intensity;
    c.fillStyle = g;
    c.fillRect(x-r,y-r,r*2,r*2);
  }
  const flicker = .59 + .09*Math.sin(8*t) + .06*Math.sin(17*t);
  if (plate === 1) {
    glow(62,460,194,'#ff8e19',flicker);
    glow(995,379,162,'#ff9521',1.1-flicker);
    c.beginPath();
    c.moveTo(476,0); c.lineTo(567,0); c.lineTo(887,504);
    c.lineTo(777,542); c.lineTo(232,541); c.lineTo(143,488);
    c.closePath(); c.clip();
  } else if (plate === 4) {
    glow(748,506,187,'#ffb22a',flicker);
    glow(875,564,32,'#ff2030',Math.pow(.5+.5*Math.cos(t*4),5));
  } else if (plate === 5) {
    const pulse = .5+.5*Math.sin(t*1.85);
    glow(523,206,235+80*pulse,'#20eeff',.22+.45*pulse);
    c.strokeStyle = '#85faff';
    for (let i=0;i<3;i++) {
      const p = (t*.16+i/3)%1;
      c.globalAlpha = .48*(1-p)**2;
      c.beginPath();
      c.ellipse(523,254,75+435*p,6+104*p*p,0,0,Math.PI*2);
      c.stroke();
    }
  } else if (plate === 3) glow(526,86,360,'#bcfaff',.34+.14*Math.sin(t));
  if (plate < 4 && (!weather || weather === 'snow')) {
    if (mapTransform) {
      const plateTransform = c.getTransform();
      c.setTransform(mapTransform);
      for (const clip of clips) c.clip(clip);
      c.setTransform(plateTransform);
    }
    c.strokeStyle = '#d8faff';
    for (let i=1;i<=145;i++) {
      const z = .25+.75*fraction(i+13);
      const x = wrap(fraction(i)*1100-t*z*290,1100)-38;
      const y = wrap(fraction(i+300)*680+t*z*93+8*Math.sin(i+t*2),680)-20;
      c.globalAlpha = z*.65;
      c.lineWidth = z*1.8;
      c.beginPath(); c.moveTo(x,y); c.lineTo(x+z*12,y-z*4); c.stroke();
    }
  }
  c.restore();
}

export class Weather {
  #clips;
  invalidateSuppression() { this.#clips = null; }
  #suppressionClips(scene) {
    if (this.#clips) return this.#clips;
    const clips = [];
    for (const region of scene.regions) {
      const behavior = region.behaviors.find(row => row.active && row.type === 'suppressWeather');
      if (behavior) clips.push(...behavior.system.suppressionClips);
    }
    this.#clips = clips;
    return clips;
  }
  get type() {
    const weather = this.grade?.weather;
    return weather === 'clear' ? '' : weather || (daylight(canvas.scene)?.weather ?? canvas.scene?.weather ?? '');
  }
  sync(scene) {
    // Refresh on shape edits, scene switches and restores, even when the
    // same behavior stays active and no lifecycle event is dispatched.
    this.invalidateSuppression();
    const campaign = game.linshe.campaign;
    const managed = scene.getFlag('linshe', 'managed');
    const current = campaign && managed === 'scene:' + campaign.scene.id;
    this.keeperSet = !campaign && game.system.id === 'CoC7' ? scene.getFlag('linshe','keeperSet') : null;
    this.direction = current ? campaign.direction : this.keeperSet;
    const auto = current && scene.background?.src && scene.getFlag('linshe','autoBackground') === scene.background.src;
    const art = current && campaign.scene.artwork, ridge = current && campaign.scene.ridge;
    const builtIn = art ? '../sets/' + art + '.webp' : ridge ? '../ridge/' + ridge + '.webp' : '';
    const bare = !scene.tiles.size && !scene.drawings.size && !scene.getFlag('linshe','animateBackdrop');
    this.plates = auto ? [...(campaign.plates || [])] : [];
    if (auto && builtIn && bare) this.plates.unshift({ id: 'builtin', url: builtIn });
    this.pinned = this.plates.find(p => p.id === game.preferences['linshe.mapPlates']?.[scene.id]);
    this.backdrop = bare && (!scene.background?.src || this.pinned?.id === 'builtin') ? builtIn : '';
    this.ridge = this.backdrop && ridge;
    this.art = this.backdrop && art;
    this.setting = campaign?.scene.setting;
    this.set = !scene.background?.src && typeof managed === 'string' && managed.startsWith('scene:') &&
      midnightSet({ setting: this.setting, id: managed.slice(6) });
    if (this.scene !== scene.id) this.start = canvas.environment.elapsed;
    this.scene = scene.id;
    this.grade = game.preferences['linshe.storyAtmosphere'] !== false ? this.direction : null;
  }
  focus() {
    const name = this.direction?.focus;
    if (!name) return;
    return canvas.tokens.placeables.find(t => t.visible && !t.document.hidden &&
      t.actor?.getFlag('linshe','managed') === 'investigator:' + name && !t.actor.system.outOfAction);
  }
  directCamera() {
    if (!this.direction || this.last === this.direction.id) return;
    this.last = this.direction.id;
    Hooks.callAll('linsheStoryDirection', { ...this.direction });
    const token = this.focus();
    if (token && game.preferences['linshe.storyCamera'] === true && canvas.environment.cycle) {
      void canvas.focusPoint(token.displayCenter, { duration: 650 });
    }
  }
  get lantern() { return this.keeperSet && this.grade && ['amber','moon','alarm'].includes(this.grade.light); }
  get animated() { return Boolean(this.lantern || this.type || this.set || this.backdrop && game.preferences['linshe.storyAtmosphere'] !== false || canvas.scene?.getFlag('linshe', 'animateBackdrop')); }
  paint(ctx, scene, seconds) {
    if (!this.animated && !this.grade && !canvas.sceneEffects.iso.frame) return;
    const { width, height } = scene;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.clip();
    ctx.save();
    Hooks.callAll('linsheDrawAtmosphere', ctx, scene, seconds);
    ctx.restore();
    const clips = this.#suppressionClips(scene);
    if (this.ridge && game.preferences['linshe.storyAtmosphere'] !== false) {
      paintRidge(ctx, this.ridge, width, height, seconds, this.grade?.weather || scene.weather, true, clips);
    }
    if (this.art && game.preferences['linshe.storyAtmosphere'] !== false) paintSet(ctx, this.art, width, height, seconds, true);
    const focus = this.lantern ? { x:width*(this.grade.x ?? .7), y:height*(this.grade.y ?? .19) } : this.focus()?.displayCenter;
    const replaced = canvas.sceneEffects.iso.paintWeather(ctx, this.type, clips);
    paintAtmosphere(ctx, width, height, seconds, replaced ? '' : this.type, this.grade?.light, focus, this.set, true, clips);
    if (this.lantern) {
      const t = seconds ?? 0, scale = Math.min(width,height);
      ctx.translate(focus.x,focus.y);
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = { amber:'#ffda88', moon:'#94eaff', alarm:'#ff5339' }[this.grade.light];
      ctx.globalAlpha = this.grade.light === 'alarm' ? .16+.12*Math.sin(t*3) : .09+.02*Math.sin(t*1.7);
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(-.24*scale,.53*scale);
      ctx.lineTo(.21*scale,.53*scale);
      ctx.filter = 'blur(18px)';
      ctx.fill();
      ctx.filter = 'none';
      for (let i=1;i<=52;i++) {
        const p = (i*.618+t*(.025+i%5*.006))%1;
        ctx.globalAlpha = .55*Math.sin(Math.PI*p)**2;
        ctx.beginPath();
        ctx.arc(scale*(Math.sin(i*72)*(.04+p*.15)+.018*Math.cos(t+i)),scale*p*.54,scale*(.0008+i%4*.00044),0,2*Math.PI);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}

// This is a color grade, never a light source. It must not reveal anything
// through fog, change a vision test or modify a saved lamp or weather setting.
export function paintAtmosphere(ctx, width, height, seconds, type, light, focus, set, map = false, clips = []) {
    ctx.save();
    const palette = {
      moon: ['#081b4e52', '#80dbff65'], amber: ['#4e200938', '#ffb05d80'], alarm: ['#49051b52', '#ff3b297c'],
    };
    const colors = Object.hasOwn(palette, light) ? palette[light] : null;
    if (colors) {
      ctx.fillStyle = colors[0];
      ctx.fillRect(0, 0, width, height);
      const x = focus?.x ?? width * .7, y = focus?.y ?? height * .19;
      const radius = Math.max(width, height) * (focus ? .34 : .7);
      const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, colors[1]);
      g.addColorStop(1, colors[1].slice(0, 7) + '00');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    }
    if (Object.hasOwn(conditions, type) && type) {
      for (const clip of clips) ctx.clip(clip);
      const t = seconds ?? 0;
      const rain = type === 'rain', mist = type === 'mist', fire = type === 'embers';
      if (set === 'carriage' && (rain || type === 'snow')) {
        const cover = Math.max(width / 1600, height / 1000);
        const sx = map ? width / 1600 : cover, sy = map ? height / 1000 : cover;
        ctx.beginPath();
        for (const x of [60,580,1100]) ctx.roundRect(width / 2 + (x - 800) * sx, height / 2 - 397 * sy, 440 * sx, 192 * sy, 20 * sy);
        ctx.clip();
      }
      const count = Math.min(1400, Math.ceil(width * height / (rain ? 2800 : fire ? 15000 : 6500)));
      ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = '#c6e8ff';
      ctx.fillStyle = fire ? '#ffe199' : '#f4fbff';
      for (let i = 1; i <= (mist ? 14 : count); i++) {
        const z = .35 + fraction(i + 757) * .65;
        const phase = i * 1.31 + t * z;
        const vx = rain ? -132 : mist ? 26 : fire ? 7 : 13;
        const vy = rain ? 610 : mist ? 2 : fire ? -22 : 49;
        const x = wrap(fraction(i) * width + vx * z * t + (rain ? 0 : Math.sin(phase) * 24), width + 60) - 30;
        const y = wrap(fraction(i + 211) * height + vy * z * t, height + 60) - 30;
        if (rain) {
          ctx.globalAlpha = .34 * z;
          ctx.lineWidth = 1.4 * z;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - 6 * z, y + 28 * z);
          ctx.stroke();
        } else if (fire || mist) {
          const r = mist ? Math.max(width, height) * .38 : 13 * z;
          const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
          glow.addColorStop(0, mist ? '#b8d6ee' : '#fffbc8');
          if (fire) glow.addColorStop(.19, '#ffc55275');
          glow.addColorStop(1, mist ? '#bbd7ff00' : '#ffc55200');
          ctx.fillStyle = glow;
          ctx.globalAlpha = (mist ? .12 : .9) * (.6 + .4 * Math.sin(phase * 1.8));
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        } else {
          ctx.globalAlpha = z * .8;
          ctx.beginPath();
          ctx.arc(x, y, 3 * z, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
}
