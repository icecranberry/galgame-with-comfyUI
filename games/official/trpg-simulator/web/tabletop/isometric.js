import { ease, fract, glow, pool, seed, star, tau } from './effect-primitives.js';
import { regionGeometry } from './region-geometry.js';
import { paintProps } from './model-scenery.js';

const unit = x => Math.max(0, Math.min(1, x));
const beat = (p, start, span) => Math.sin(Math.PI * unit((p-start)/span)) ** 2;
export const bell = p => beat(p,0,.17) + beat(p,.24,.17) + beat(p,.49,.51);

export function paintBell(c, cue, p) {
  const { x,y,radius:r,color,strength } = cue;
  pool(c,x,y,r,r*.52,color,strength*bell(p)*.64);
  for (const begin of [0,.24,.49]) {
    const q = unit((p-begin)*1.95);
    if (!q || q === 1) continue;
    const a = r*(.12+.88*(1-(1-q)**2));
    c.beginPath();
    c.ellipse(x,y,a,a*.48,0,0,tau);
    c.strokeStyle = color;
    c.lineWidth = 2.3/canvas.scenePosition.scale;
    c.globalAlpha = strength*(1-q)**1.4;
    c.stroke();
  }
}

// The grade is applied to the painted scenery, never to the UI, tokens or
// visibility buffer. Multiplication preserves the model's steps and bevels.
function grade(c, w, h, strength, day) {
  const shade = c.createLinearGradient(w*.75,0,w*.28,h);
  shade.addColorStop(0,'#537fa9');
  shade.addColorStop(.52,'#304e74');
  shade.addColorStop(1,'#102038');
  c.globalCompositeOperation = 'multiply';
  c.globalAlpha = (1-(1-strength)**2) * (1-day);
  c.fillStyle = shade;
  c.fillRect(0,0,w,h);
  if (day) {
    const dawn = c.createLinearGradient(w,h*.8,w*.08,h*.18);
    dawn.addColorStop(0,'#fff4ce');
    dawn.addColorStop(.43,'#fec19e');
    dawn.addColorStop(1,'#697aa2');
    c.globalAlpha = strength*day;
    c.fillStyle = dawn;
    c.fillRect(0,0,w,h);
  }
  const edge = c.createRadialGradient(.56*w,.5*h,.19*h,.56*w,.5*h,.64*Math.max(w,h));
  edge.addColorStop(0,'#0b173000');
  edge.addColorStop(1,'#020922');
  c.fillStyle = edge;
  c.globalAlpha = strength*(.8-.5*day);
  c.fillRect(0,0,w,h);
  c.globalCompositeOperation = 'screen';
  c.globalAlpha = strength*.62*(1-day);
  c.fillStyle = '#04142c';
  c.fillRect(0,0,w,h);
  if (day) {
    const sky = c.createLinearGradient(w,h,w*.35,h*.1);
    sky.addColorStop(0,'#ffbc5c');
    sky.addColorStop(.54,'#ff975036');
    sky.addColorStop(1,'#ffa27200');
    c.globalAlpha = strength*day*.74;
    c.fillStyle = sky;
    c.fillRect(0,0,w,h);
  }
}

// Short staggered strokes scatter a lamp's reflection along the water.
export function reflection(c, x, y, length, color, power, t) {
  if (power <= .005) return;
  pool(c,x,y+length*.28,length*.24,length*.63,color,power*.29);
  c.fillStyle = color;
  for (let i=0; i<20; i++) {
    const a = i/20;
    const wave = Math.sin(t*2.8+i*2.4+x);
    const w = (.06+.14*seed(i+4))*(1-a*.68)*length;
    c.globalAlpha = power*(.72+.24*wave)*(1-a);
    c.fillRect(x+length*(.05*wave+(seed(i+30)-.5)*a*.3)-w*.5,y+a*length, w, length*(.006+.02*seed(i+7)));
  }
}

function water(c, mask, f) {
  const { w,h,unit:u,t,strength:s,flow,day,channels,profile } = f;
  c.save();
  c.clip(mask,'evenodd');
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#05233d';
  c.globalAlpha = s*(.86-.61*day);
  c.fillRect(0,0,w,h);
  c.globalCompositeOperation = 'screen';
  const color = day > .75 ? '#ffe4ac' : '#8ceaff';
  const power = s*(.68+.32*(channels.signal || 0));
  const direction = 1-2*(channels.reverse || 0);
  for (let i=0; i<220; i++) {
    const x = fract(seed(i)+flow*(.006+.012*seed(i+21)))*w;
    const y = (seed(i+99)+.002*Math.sin(t+i))*h;
    const flicker = (.5+.5*Math.cos(t*1.5+i))**2;
    c.fillStyle = color;
    c.globalAlpha = power*(.16+.43*flicker);
    c.fillRect(x,y,u*(.035+.21*seed(i+7)),u*.014);
    if (i%4 === 0 && flicker > .1) {
      const r=u*(.027+.055*flicker);
      star(c,x,y,r,color,power*flicker);
      for (let j=1;j<=4;j++) {
        c.globalAlpha = power*flicker*(5-j)*.12;
        c.fillRect(x-direction*(r+u*.08*j),y,u*.05,u*.018);
      }
    }
  }
  for (const [x,y,len,tint] of profile.reflections || [])
    reflection(c,x,y,len,tint,s*(1-day*.8),t);
  // A map drawn in the editor uses its real, active light documents.
  if (!profile.reflections) for (const source of canvas.effects.lightSources) {
    if (source.object?.document?.documentName !== 'AmbientLight') continue;
    c.save();
    c.clip(source.shape);
    reflection(c,source.x,source.y,Math.min(source.radius,u*2),source.color,s*source.alpha,t);
    c.restore();
  }
  c.restore();
}

function weather(c, f, rain, mist) {
  const { w,h,unit:u,t,strength:s,channels } = f;
  c.globalCompositeOperation = 'screen';
  if (mist) {
    for (let i=0;i<8;i++) {
      const side = i%2 ? 1 : -1;
      const x = (seed(i+8)+.055*Math.sin(t*.17+i)+side*.22*(channels.arrival||0))*w;
      pool(c,x,h*(.04+seed(i+21)*.93),Math.min(w*.42,7*u),u*(.48+.7*seed(i+3)),'#add9ff',mist*s*.2);
    }
  }
  if (!rain) return;
  const count = Math.min(380,Math.ceil(w*h/(u*u)*1.7));
  c.strokeStyle='#bdeaff';
  for (let layer=1;layer<=3;layer++) {
    const depth=.35+layer*.22;
    c.lineWidth=u*(.005+.009*depth);
    c.globalAlpha=rain*s*(.15+layer*.075);
    c.beginPath();
    for (let i=layer;i<=count;i+=3) {
      const x=fract(seed(i+391)-t*u*depth*1.32/w)*w;
      const y=fract(seed(i+42)+t*u*depth*6.4/h)*h;
      c.moveTo(x,y);
      c.lineTo(x-u*.063*depth,y+u*.3*depth);
    }
    c.stroke();
  }
  if (f.profile.wet) c.clip(f.profile.wet);
  c.lineWidth=u*.011;
  for (let i=0; i<Math.ceil(count*.36);i++) {
    const cycle=t*1.4+seed(i);
    const k=i+Math.floor(cycle)*71, p=fract(cycle);
    const r=u*(.025+.135*p);
    c.beginPath();
    c.ellipse(seed(k+11)*w,seed(k+53)*h,r,r*.37,0,0,tau);
    c.globalAlpha=rain*s*(1-p)**2*.65;
    c.stroke();
  }
}

// Profiles are provided by the scenario at sync time. Only current public
// artwork and the last committed state participate. A restore starts settled.
export class IsometricEffects {
  clear() {
    this.profile = this.frame = this.from = this.target = null;
    this.waterId = this.tick = null;
    this.flow = 0;
  }
  sync(scene, mode, profile) {
    const explicit = mode === 5 || mode === 6;
    if (!explicit && (mode !== 0 || !profile)) return this.clear();
    const id = scene.getFlag('linshe','fxWater');
    const region = id && scene.regions.get(id);
    this.waterId = region?.id;
    this.profile = profile || {};
    this.explicit = explicit;
    this.water = region ? regionGeometry(region).path() : this.profile.water;
    const next = { ...profile?.channels, day: mode === 6 ? 1 : mode === 5 ? 0 : profile?.channels?.day || 0 };
    const now = canvas.environment.seconds;
    if (!this.target || now == null || game.linshe.authoring) {
      this.from = this.target = next;
      this.start = 0;
    } else if (Object.keys(next).some(key=>next[key] !== this.target[key])) {
      this.from = this.sample(now);
      this.start = now;
      this.target = next;
    }
  }
  sample(time) {
    if (time == null || this.from === this.target) return this.target;
    const u = time-this.start;
    const values = {};
    let settled = true;
    for (const [key,v] of Object.entries(this.target)) {
      const p = unit(u/(key === 'day' ? 3.4 : key === 'signal' ? .6 : 1.65));
      const start = this.from[key] ?? v;
      values[key] = start+(v-start)*ease(p);
      if (p<1 && start!==v) settled=false;
    }
    if (settled) this.from=this.target;
    return values;
  }
  paint(c, scene, seconds, strength, modelMix) {
    let profile = this.profile;
    this.frame = null;
    if (!profile) return;
    if (profile.modelOnly) {
      if (this.explicit && !modelMix) profile = {};
      else strength *= modelMix;
    }
    if (!strength) return;
    const channels = this.sample(seconds);
    const day = channels.day;
    const w = scene.width, h = scene.height, u = canvas.grid.size;
    const dt = seconds == null || this.tick == null ? 0 : Math.min(.1,seconds-this.tick);
    this.tick = seconds;
    this.flow += dt*(1-2*(channels.reverse || 0));
    const f = this.frame = { w,h,unit:u,profile,t:seconds ?? 0,still:seconds == null,
      mix:profile.modelOnly ? modelMix : 1,strength,day,channels,flow:this.flow };
    c.save();
    c.beginPath();
    c.rect(0,0,w,h);
    c.clip();
    if (profile.prepare) {
      c.save();
      profile.prepare(c,f);
      c.restore();
    }
    grade(c,w,h,strength,day);
    if (this.water && (this.waterId || profile.water)) water(c,this.water,f);
    paintProps(c,profile.props,f);
    if (profile.paint) {
      c.save();
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'screen';
      profile.paint(c,f);
      c.restore();
    }
    c.restore();
  }
  paintWeather(c, type, clips) {
    if (!this.frame) return false;
    const { profile, day } = this.frame;
    const clearing = type === 'embers' && profile.drizzle && profile.channels?.clear === 1;
    const rain = type === 'rain' ? 1 : type === 'mist' && profile.drizzle ? .6 :
      clearing ? 1-this.frame.channels.clear : 0;
    const mist = type === 'mist' ? 1 : profile.haze ? .76 : 0;
    if (rain || mist) {
      c.save();
      for (const clip of clips) c.clip(clip);
      weather(c,this.frame,rain*(1-day),mist*(1-day));
      c.restore();
    }
    return type === 'rain' || type === 'mist' || clearing;
  }
}

// A small compass point at the edge, never a second hit target. Keep clear
// of the map title and action dock on tall, narrow screens.
function edgeBearing(c, x, y, scale, name, color) {
  const view = canvas.scenePosition;
  const {width:w,height:h} = canvas.app.screen;
  const dx = (x-view.x)*scale, dy = (y-view.y)*scale;
  if (Math.abs(dx) < w/2-14 && Math.abs(dy) < h/2-14) return false;
  const left = w>640 ? 84 : 18;
  const margin = Math.min(h*.25, w>640 ? 99 : 153);
  const ratio = Math.min((w/2-(dx<0?left:18))/Math.abs(dx), (h/2-margin)/Math.abs(dy));
  const sx = dx*ratio, sy = dy*ratio;
  c.save();
  c.globalAlpha=1;
  c.translate(sx-dx,sy-dy);
  c.font='600 12px system-ui';
  c.textAlign='center';
  const width = Math.min(112,c.measureText(name).width);
  const ox = Math.clamp(sx, -w/2+left+width/2, w/2-16-width/2)-sx;
  const oy = sy>0 ? -20 : 25;
  c.lineWidth=3.5;
  c.lineJoin='round';
  c.strokeStyle='#0c1a2c';
  c.strokeText(name,ox,oy,width);
  c.fillStyle='#ffedc7';
  c.fillText(name,ox,oy,width);
  c.rotate(Math.atan2(dy,dx));
  glow(c,0,0,21,color,.4);
  c.globalAlpha=1;
  c.beginPath();
  c.moveTo(10,0); c.lineTo(-6,6); c.lineTo(-3,0); c.lineTo(-6,-6); c.closePath();
  c.lineWidth=2;
  c.stroke();
  c.fillStyle=color;
  c.fill();
  c.restore();
  return true;
}

// A bearing only. The actual trigger area, pathfinding and token positions
// stay in scene coordinates. Keep the label and sparks legible at fit zoom.
export function paintDestination(c, region, scale, time, piece) {
  const {x,y}=region.center;
  const radius = Math.max(26, Math.min(78,canvas.grid.size*.78*scale));
  const dx = piece?.visible ? (piece.displayCenter.x-x)*scale : 0;
  const dy = piece?.visible ? (piece.displayCenter.y-y)*scale : 0;
  const d = Math.hypot(dx,dy);
  const contact = piece?.visible && region.testPoint({...piece.displayCenter,elevation:piece.document.elevation});
  const fade = contact ? 0 : unit((d-radius-15)/65);
  const color = '#ffbe65';
  c.save();
  c.translate(x,y);
  c.scale(1/scale,1/scale);
  const n=Math.min(48,Math.ceil(d/16));
  if (fade) for(let i=0;i<n;i++) {
    const p=(i+.5)/n;
    if (d*p<radius*.76 || (1-p)*d<30) continue;
    const light = (.5+.5*Math.cos(p*d*.042+time*4))**5;
    const a=dx*p,b=dy*p;
    glow(c,a,b,8,color,fade*(.3+.5*light));
    star(c,a,b,2+light*2.8,light>.35?'#fff5bb':color,fade*(.7+.3*light));
  }
  if (!contact && edgeBearing(c,x,y,scale,region.name || '',color)) {
    c.restore();
    return;
  }
  c.save();
  c.scale(1,.49);
  glow(c,0,0,radius*1.45,color,.22);
  for (let i=0;i<2;i++) {
    const r = radius*(i ? .73 : 1);
    c.beginPath();
    c.moveTo(0,-r); c.lineTo(r,0); c.lineTo(0,r); c.lineTo(-r,0); c.closePath();
    c.lineWidth = i ? 1.4 : 3;
    c.strokeStyle = i ? '#ffe7a5' : color;
    c.globalAlpha = i ? .32 : .85;
    c.stroke();
    if (i) {
      c.fillStyle = '#ffa439';
      c.globalAlpha = .15;
      c.fill();
    }
  }
  c.restore();
  star(c,0,0,10,'#fff5ca',.92);
  for(const side of [-1,1]) star(c,side*radius,0,5,color,.9);
  if (!contact && region.name) {
    const lift = radius*.49+20;
    const below = dy<0 && Math.abs(dy+lift)<50 && Math.abs(dx)<78;
    c.translate(0,below ? lift : -lift);
    c.font='600 13px system-ui';
    const w = Math.min(144,c.measureText(region.name).width);
    c.beginPath();
    c.roundRect(-w/2-10,-12,w+20,24,3);
    c.fillStyle='#0e2134eb';
    c.fill();
    c.strokeStyle='#ffc576ab';
    c.lineWidth=1;
    c.stroke();
    c.textAlign='center';
    c.fillStyle='#fff4cf';
    c.fillText(region.name,0,4,w);
  }
  c.restore();
}
