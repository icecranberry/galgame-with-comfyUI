import { Hooks } from './core.js';
import { ease, fract, glow, seed, tau } from './effect-primitives.js';
import { IsometricEffects, paintBell } from './isometric.js';
import { paintProps, regionProps } from './model-scenery.js';
export { glow };

// Public map presentation only. No timers, document writes, or independent
// rendering loop. Ambient art and one-shots share the board's scene clock.
export const atmospheres = ['沿用剧本', '暖灯与浮尘', '月光与薄雾', '林间落叶', '关闭场景特效', '等距沙盘 · 夜色', '等距沙盘 · 晨光'];
export const finishes = ['沿用场景', '纸片飞散', '水波回响', '聚光揭示', '无', '铃光 · 两短一长'];
export const effectSettings = [
  ['fxStrength','特效强度',70,0,100,''],
  ['fxRadius','行动特效半径',2.4,.5,8,' 格'],
  ['fxDuration','任务演出时长',1200,200,4000,' 毫秒'],
];
const accents = ['#ffe7aa', '#ffd18b', '#83ddff', '#ebbd74', null, '#84eaff', '#ffce80'];
const clamp = (v, fallback, min, max) => Number.isFinite(v) ? Math.max(min, Math.min(v, max)) : fallback;
function atmosphere(ctx, scene, mode, color, strength, t) {
  const { width, height } = scene;
  const unit = canvas.grid.size;
  ctx.globalCompositeOperation = 'screen';
  if (mode === 2) {
    // Low, drifting banks. Let the weather layer supply any heavier fog.
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.translate(width * (seed(i) + .08 * Math.sin(i+t*.1)), height * (.25 + seed(i+9)*.7));
      ctx.scale(1, .31);
      glow(ctx, 0, 0, Math.min(width*.46, unit*8), color, strength*.105);
      ctx.restore();
    }
    return;
  }
  const leaves = mode === 3;
  const count = Math.min(leaves ? 24 : 68, Math.ceil(width*height/(unit*unit)*.26));
  ctx.fillStyle = color;
  for (let i=0; i<count; i++) {
    const depth = .45 + .55 * seed(i+81);
    const phase = fract(seed(i) + t*depth*(leaves ? .078 : .023));
    const angle = t*depth + i*3.4;
    const x = width*fract(seed(i+141) + phase*(leaves ? .38 : .06)) + unit*.22*Math.sin(angle);
    const y = height*(leaves ? phase : 1-phase);
    ctx.globalAlpha = strength * Math.sin(phase*Math.PI) * depth * (.48+.22*Math.cos(angle));
    ctx.beginPath();
    ctx.ellipse(x,y,unit*depth*(leaves ? .085 : .022),unit*depth*(leaves ? .03 : .022),angle,0,tau);
    if (leaves) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = i%2 ? '#b96c2d' : color;
    }
    ctx.fill();
  }
}

function threshold(ctx, cue, p) {
  const { length, angle, distance, color, strength, clip } = cue;
  if (clip) ctx.clip(clip);
  ctx.translate(cue.x, cue.y);
  ctx.rotate(angle);
  const reach = distance * (1-(1-p)**4);
  const span = length * (.04+.46*ease(Math.min(1,p*2.3)));
  const g = ctx.createLinearGradient(0,0,reach,0);
  g.addColorStop(0,color);
  g.addColorStop(1,color+'00');
  ctx.fillStyle = g;
  ctx.globalAlpha = strength*.42*Math.sin(Math.PI*Math.sqrt(p));
  ctx.beginPath();
  ctx.moveTo(0,-span);
  ctx.lineTo(reach,-span*1.8);
  ctx.lineTo(reach,span*1.8);
  ctx.lineTo(0,span);
  ctx.fill();
}

function paintCue(ctx, cue, p, scene) {
  const { x,y,color,strength,radius:r,kind } = cue;
  const light = strength * Math.sin(p*Math.PI);
  ctx.globalCompositeOperation = 'screen';
  if (kind === 'bell') return paintBell(ctx, cue, p);
  if (kind === 'door') return threshold(ctx, cue, p);
  if (kind === 'focus') {
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createRadialGradient(x,y,r*.35,x,y,r*2.4);
    g.addColorStop(0,'#07112400');
    g.addColorStop(1,'#030915');
    ctx.fillStyle = g;
    ctx.globalAlpha = .57*light;
    ctx.fillRect(0,0,scene.width,scene.height);
    ctx.globalCompositeOperation = 'screen';
    glow(ctx,x,y,r,color,.48*light);
    return;
  }
  glow(ctx,x,y,r*(.45+.55*p),color,.38*light);
  ctx.translate(x,y);
  if (kind === 'echo' || kind === 'step') {
    for (let i=0; i<(kind === 'step' ? 1 : 3); i++) {
      const q = (p-i*.14)/(1-i*.14);
      if (q <= 0) break;
      const radius = r*(1-(1-q)**2);
      const width = Math.max(1.5/canvas.scenePosition.scale, r*.014)*(1-q*.65);
      const opacity = strength*(1-q)**1.6;
      ctx.beginPath();
      ctx.ellipse(0,0,radius,radius*(kind === 'step' ? .6 : .82),0,0,tau);
      // A dark meniscus keeps the wave legible on unpainted paper maps.
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = '#153e53';
      ctx.globalAlpha = opacity*.54;
      ctx.lineWidth = width*2.5;
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.globalAlpha = opacity;
      ctx.lineWidth = width;
      ctx.stroke();
    }
    return;
  }
  ctx.fillStyle = color;
  for (let i=0; i<21; i++) {
    const a = i*2.4;
    const d = r*(.25+.75*seed(i))*(1-(1-p)**3);
    ctx.save();
    ctx.translate(Math.sin(a)*d,Math.cos(a)*d*.78 + r*p*(p-.75));
    ctx.rotate(a+p*6);
    ctx.globalAlpha = light*(.46+.54*seed(i+40));
    ctx.fillRect(-r*.03,-r*.012,r*.06,r*.026*Math.cos(a+10*p));
    ctx.restore();
  }
}

export class SceneEffects {
  iso = new IsometricEffects();
  props = [];
  cues = [];
  lights = new Map();
  doors = new Map();
  constructor() {
    Hooks.on('canvasTearDown', () => this.clear());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.cues.length = 0;
    });
    Hooks.on('controlToken', (piece, selected) => {
      if (this.enabled && selected && piece.visible && !piece.document.hidden)
        this.play('step',piece.displayCenter,{ radius:1.2, duration:460, strength:.6 });
    });
    Hooks.on('linsheInspectSite', (scene, site) => {
      if (this.enabled && scene === this.scene) this.play('echo',site);
    });
    Hooks.on('moveToken', async (doc, movement, operation) => {
      const piece = doc.object;
      if (!this.enabled || operation?.intermediateStep || !piece?.controlled || doc.hidden || !canvas.environment.cycle) return;
      await piece.movementAnimationPromise;
      if (doc.object === piece && piece.visible && piece.controlled && doc.parent === this.scene)
        this.play('step',piece.displayCenter,{radius:1.35, duration:520, strength:.55});
    });
  }
  clear() {
    this.cues.length = 0;
    this.props = [];
    this.iso.clear();
    this.lights.clear();
    this.doors.clear();
    this.fade = null;
    this.scene = null;
  }
  sync(scene) {
    if (scene !== this.scene) this.clear();
    const previous = this.scene && this.enabled && this.mode;
    this.scene = scene;
    const flags = scene.flags?.linshe || {};
    const mode = this.mode = [1,2,3,4,5,6].includes(flags.fxMode) ? flags.fxMode : 0;
    const style = { enabled:false, color:accents[0] };
    Hooks.callAll('linsheSceneEffects', scene, style);
    this.strength = clamp(flags.fxStrength, 70, 0, 100)/100;
    this.muted = mode === 4 || game.linshe.safeMode || !this.strength;
    this.props = this.muted ? [] : regionProps(scene);
    this.enabled = !this.muted && (mode > 0 || style.enabled || !!style.isometric || this.props.length > 0);
    this.iso.sync(scene, this.muted ? 4 : mode, style.isometric);
    this.sceneryRegions = new Set(style.sceneryRegions);
    if (this.iso.waterId) this.sceneryRegions.add(this.iso.waterId);
    for (const prop of this.props) this.sceneryRegions.add(prop.region);
    this.color = !mode && /^#[\da-f]{6}$/i.test(style.color) ? style.color : accents[mode] || accents[0];
    this.radius = clamp(flags.fxRadius, 2.4, .5, 8);
    this.duration = clamp(flags.fxDuration, 1200, 200, 4000);
    if (previous !== null && (previous || 0) !== mode) {
      this.fade = !this.muted && canvas.environment.cycle ? { previous, start:performance.now() } : null;
    }
    if (this.muted) this.cues.length = 0;
    if (!this.enabled) return this.doors.clear();
    const open = new Map();
    for (const wall of scene.walls) {
      if (wall.door !== 1) continue;
      open.set(wall.id, wall.ds === 1);
      if (wall.ds === 1 && this.doors.get(wall.id) === false) this.openDoor(wall);
    }
    this.doors = open;
  }
  // Call from linsheDrawBackdrop. Suppress the generic animated core for
  // just this frame without changing the light document or sight tests.
  light(id, strength) {
    if (Number.isFinite(strength)) this.lights.set('AmbientLight.'+id, clamp(strength,1,0,1));
  }
  openDoor(wall) {
    const [x1,y1,x2,y2] = wall.c;
    const x=(x1+x2)/2, y=(y1+y2)/2;
    let angle = Math.atan2(x2-x1,y1-y2);
    let nearest = Infinity, lamp;
    for (const source of canvas.effects.lightSources) {
      if (source.object?.document?.documentName !== 'AmbientLight' || !source.contains(x,y)) continue;
      const d = Math.hypot(x-source.x,y-source.y);
      if (d < nearest) { nearest = d; lamp = source; }
    }
    if (lamp && (x-lamp.x)*Math.cos(angle)+(y-lamp.y)*Math.sin(angle)<0) angle += Math.PI;
    const cue = this.play('door',{x,y},{color:lamp?.color,duration:800});
    if (cue) Object.assign(cue, {angle, length:Math.hypot(x1-x2,y1-y2), distance:cue.radius, clip:lamp?.shape, wall});
  }
  play(kind, point, options = {}) {
    if (this.muted || !this.scene || !canvas.environment.cycle || canvas.visibility.active ||
        !['reveal','echo','focus','step','door','bell'].includes(kind) ||
        !Number.isFinite(point?.x) || !Number.isFinite(point.y)) return;
    const { x,y } = point;
    const cue = { kind,x,y,start:performance.now(),
      color: /^#[\da-f]{6}$/i.test(options.color) ? options.color : this.color,
      strength: this.strength * clamp(options.strength,1,0,1),
      radius: canvas.grid.size * clamp(options.radius,this.radius,.5,8),
      duration: clamp(options.duration,this.duration,200,4000) };
    if (this.cues.length >= 12) this.cues.shift();
    this.cues.push(cue);
    canvas.requestPaint();
    return cue;
  }
  get animated() { return !!this.fade || this.cues.length > 0 || this.enabled && (this.mode > 0 || !!this.iso.profile || this.props.length > 0); }
  paintScenery(ctx,scene,seconds,modelMix) {
    this.iso.paint(ctx,scene,seconds,this.strength,modelMix);
    if (!this.props.length) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0,0,scene.width,scene.height);
    ctx.clip();
    paintProps(ctx,this.props,this.iso.frame ?? { strength:this.strength, t:seconds ?? 0, still:seconds == null, day:0 });
    ctx.restore();
  }
  paint(ctx,seconds) {
    if (seconds == null || canvas.visibility.active) this.cues.length = 0;
    const now = performance.now();
    if (seconds == null || this.muted || this.fade && now - this.fade.start >= 300) this.fade = null;
    const ambient = this.enabled && this.mode && this.mode <= 3 && this.strength;
    if (!ambient && !this.cues.length && !this.fade) return;
    const scene = this.scene;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0,0,scene.width,scene.height);
    ctx.clip();
    const mix = this.fade ? ease((now-this.fade.start)/300) : 1;
    const old = this.fade?.previous;
    if (old && old <= 3) atmosphere(ctx,scene,old,accents[old],this.strength*(1-mix),seconds);
    if (ambient) atmosphere(ctx,scene,this.mode,this.color,this.strength*mix,seconds ?? 0);
    for (let i=this.cues.length-1; i>=0; i--) {
      const cue = this.cues[i];
      const p = (now-cue.start)/cue.duration;
      if (p>=1 || cue.kind === 'door' && cue.wall?.ds !== 1) { this.cues.splice(i,1); continue; }
      ctx.save();
      paintCue(ctx,cue,p,scene);
      ctx.restore();
    }
    ctx.restore();
  }
}
