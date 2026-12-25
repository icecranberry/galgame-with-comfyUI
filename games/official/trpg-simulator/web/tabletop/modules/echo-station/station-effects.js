import { glow } from '../../scene-effects.js';

const hall = 'echoPlatform0001';
const tau = 2*Math.PI;
const warm = '#ffb155', blue = '#75d9ff';
const dust = i => (Math.sin(371*i+32)*2451 % 1 + 1) % 1;
const sceneryRegions = new Set(['ticketRoom','radioRoom']);
const desks = {ticket:{x:272,y:397},radio:{x:1270,y:394},brief:{x:800,y:503}};
let progress, selected, visitor, frame;

Hooks.on('linsheSceneEffects', (scene, style) => {
  if (scene.id !== hall) return;
  Object.assign(style, {enabled:true, sceneryRegions});
  // Refresh only from the rendered revision, never from an in-flight roll.
  const found = scene.getFlag('echo-station','discovered') || [];
  progress = { ticket:found.includes('ticket'), radio:found.includes('radio'), posted:found.includes('brief') };
});
Hooks.on('canvasTearDown', () => { progress = selected = visitor = frame = null; });

export function aimAt(site, token) {
  selected = site?.key;
  visitor = token;
}

export function discovery(scene, key, success) {
  if (canvas.scene !== scene) return;
  const fx = canvas.sceneEffects;
  fx.play(key === 'radio' ? 'echo' : 'reveal',desks[key],
    {color:key === 'radio' ? blue : warm, strength:success ? 1 : .65});
  if (progress?.ticket && progress.radio) fx.play('focus',desks.brief,{color:'#ffcc77',duration:1700});
}

// A small, continuous hand-off between sites. Lamps receive brightness
// multipliers only; walls, ranges, token vision and collision never change.
Hooks.on('linsheDrawBackdrop', (ctx, scene, seconds) => {
  if (scene.id !== hall || !progress) return;
  const fx = canvas.sceneEffects;
  const time = fx.muted || !fx.strength ? null : seconds;
  const t = time ?? 0;
  const active = !canvas.visibility.active && game.user.isGM && !progress.posted;
  const token = active && visitor?.visible && !visitor.document.hidden ? visitor.displayCenter : null;
  const ready = progress.ticket && progress.radio && !progress.posted;
  const delta = frame && time != null ? 1-Math.exp(-5.6*Math.max(0,t-frame.t)) : 1;
  const blend = (name,to) => (frame?.[name] ?? to)*(1-delta) + to*delta;
  const level = key => {
    if (progress[key]) return .23;
    const note = scene.notes.get(key);
    const distance = note && token ? Math.hypot(token.x-note.x,token.y-note.y) : Infinity;
    const near = Math.max(0,Math.min(1,(300-distance)/155));
    return Math.max(active && selected === key ? .87 : .48, .48+.52*near);
  };
  const ticket = blend('ticket',level('ticket'));
  const radio = blend('radio',level('radio'));
  const mail = blend('mail',ready ? 1 : progress.posted ? .08 : progress.ticket || progress.radio ? .32 : .11);
  const beat = time == null || progress.radio ? 0 : Math.exp(-((t%13)*4)) * Math.sin(t*31);
  const flicker = time == null || progress.ticket ? 0 : .04*Math.sin(t*7)+.028*Math.sin(t*12)-.18*Math.pow(Math.max(0,Math.cos(t*1.7)),24);
  const strength = fx.muted ? 0 : fx.strength;
  const power = .5+.65*strength;
  const filament = ticket*(1+flicker);
  frame = {t, ticket, radio, mail, ready, beat, strength, filament, time};
  fx.light('lamp1',.14+filament*.78*power);
  fx.light('lamp2',.11+radio*(.69+.12*beat)*power);
  fx.light('lamp3',.16+mail*(.65+.06*Math.sin(t*2.3))*power);
  fx.light('lamp5',.06); // replace hard cone with feathered window light
});

function tracks(c,t,still) {
  c.save();
  c.beginPath();
  c.rect(0,0,1600,149);
  c.clip();
  const head = t%13*420-750;
  if (!still && head > -320 && head < 3440) {
    const streak = c.createLinearGradient(head-1750,0,head+240,0);
    streak.addColorStop(0,'#30689c00');
    streak.addColorStop(.84,'#468abd66');
    streak.addColorStop(.88,'#cffbffea');
    streak.addColorStop(1,'#85ddff00');
    c.fillStyle = streak;
    for (const y of [23,86]) {
      c.fillRect(head-1750,y,1990,4);
      c.fillRect(head-1750,y+9,1990,1);
    }
    for (let i=0;i<19;i++) {
      const x=head-i*80-Math.floor(i/5)*52;
      if (x < -110 || x > 1890) continue;
      c.fillStyle = '#1c425a';
      c.globalAlpha = .78;
      c.fillRect(x-75,33,80,51);
      const alpha = .48+.4*dust(i);
      glow(c,x-26,59,i ? 94 : 216,blue,i ? .28 : .76);
      c.globalAlpha = alpha;
      c.fillStyle = i ? '#96d8ec' : '#fffbdf';
      c.fillRect(x-60,44,49,30);
      c.fillStyle = '#1a4561';
      c.fillRect(x-60,50,49,2);
      c.fillRect(x-37,44,2,30);
      if (i === 3 || i === 12) {
        c.fillStyle = '#102c40';
        c.beginPath();
        c.arc(x-26,60,5,0,tau);
        c.ellipse(x-26,74,10,10,0,Math.PI,tau);
        c.fill();
      }
      c.fillStyle = '#90e3ff';
      c.globalAlpha = .15;
      c.fillRect(x-142,54,93,16);
      c.fillRect(x-87,99,59,4);
    }
    glow(c,head-30,56,154,'#c2f7ff',.85);
  }
  c.strokeStyle = '#b8e5ff';
  for (let layer=0; layer<3; layer++) {
    const depth = .38+.31*layer;
    c.globalAlpha = .12+depth*.25;
    c.lineWidth = depth*1.65;
    c.beginPath();
    for (let i=layer; i<174; i+=3) {
      const x = (i*743.9-t*depth*148%1640+1640)%1640;
      const y = (i*277.34+t*depth*496)%175-24;
      c.moveTo(x,y);
      c.lineTo(x-6*depth,y+24*depth);
    }
    c.stroke();
  }
  c.restore();
  if (still) return;
  // The passing windows skim wet tiles on the far side of the benches.
  const lift = Math.max(0, Math.min(1,(head+240)/480,(3590-head)/480));
  if (!lift) return;
  c.save();
  c.globalCompositeOperation = 'screen';
  c.beginPath();
  c.rect(493,249,614,367);
  c.clip();
  c.transform(1,0,-.23,1,70,0);
  const fade = c.createLinearGradient(0,250,0,615);
  fade.addColorStop(0,'#86e3ff'); fade.addColorStop(1,'#477ec600');
  c.fillStyle = fade;
  for (let i=0;i<19;i++) {
    const x=head-i*80-Math.floor(i/5)*52;
    if (x<420 || x>1270) continue;
    c.globalAlpha = lift*(i ? .105 : .23);
    c.fillRect(x-60,250,50,365);
  }
  c.restore();
}

function moonlight(c,t) {
  c.save();
  c.globalCompositeOperation = 'screen';
  c.translate(800,785);
  c.scale(1,.64);
  glow(c,0,0,413,'#7bc9e2',.28);
  c.restore();
  c.save();
  const beam = c.createLinearGradient(0,474,0,870);
  beam.addColorStop(0,'#71b6d000'); beam.addColorStop(1,'#aceaee');
  c.fillStyle = beam;
  c.transform(1,0,-.27,1,232,0);
  for (let i=0;i<3;i++) {
    c.globalAlpha = .11;
    c.fillRect(642+i*94,474,82,394);
  }
  c.fillStyle='#f7ffff';
  for (let i=0;i<28;i++) {
    c.globalAlpha=.24+.22*Math.sin(t*1.5+i);
    c.fillRect(648+dust(i)*246+Math.sin(i+t*.83)*10,535+dust(i+30)*293+Math.cos(i+t)*10,2.5,2.5);
  }
  c.restore();
  for (const token of canvas.tokens.placeables) {
    if (!token.visible || token.document.hidden) continue;
    const {x,y} = token.displayCenter;
    if (y<555 || x<510 || x>1130) continue;
    c.save();
    c.translate(x+8,y-25);
    c.rotate(.27); c.scale(.6,1);
    glow(c,0,0,68,'#000612',.64);
    c.restore();
  }
}

function counter(c,f) {
  const { t,ticket,filament,radio,beat } = f;
  c.save();
  c.globalCompositeOperation='screen';
  glow(c,376,390,103,warm,.64*filament);
  glow(c,269,397,66,'#ffdb9f',.44*ticket);
  glow(c,1271,390,95,blue,.38*radio);
  c.restore();
  // The pencil-thin crease lifts where the punched ticket is caught.
  c.save();
  c.translate(235,382); c.rotate(-.192);
  c.fillStyle = '#fff1bf';
  const bend = progress.ticket ? 0 : 4 + 10*ticket*(.5+.5*Math.sin(4*t))**4;
  c.beginPath(); c.moveTo(72-bend,46); c.lineTo(72,46-bend); c.lineTo(72-bend-3,42-bend); c.fill();
  c.restore();
  c.save();
  c.fillStyle = '#fff6cd';
  for (let i=0; i<16; i++) {
    c.globalAlpha = ticket*(.4+.34*Math.sin(i+t*2));
    c.fillRect(196+dust(i)*212+8*Math.sin(i+t),320+dust(i+4)*158+13*Math.sin(t*.8+i),2.6,2.6);
  }
  c.restore();
  // A narrow tuning needle skips once per train. No room-sized sonar rings.
  c.fillStyle = '#defcff';
  c.fillRect(1287+(progress.radio ? 0 : radio*(5*Math.sin(t*2)+beat*20)),375,3,17);
  c.fillStyle = '#8ae9ff';
  for (let i=0;i<7;i++) {
    const h = progress.radio ? 1 : 2+radio*Math.abs(Math.sin(7*t+4*i)+beat)*9;
    c.fillRect(1229+i*4,394-h,2,2*h);
  }
  for (const [x,color,on] of [[376,warm,filament],[1416,blue,radio]]) {
    c.save();
    c.translate(x,390);
    c.beginPath(); c.arc(0,0,21,0,tau);
    c.fillStyle='#172426'; c.globalAlpha=.8; c.fill();
    c.strokeStyle='#bc965f'; c.lineWidth=2; c.stroke();
    c.globalCompositeOperation='screen';
    glow(c,0,0,34,color,.98*on);
    c.strokeStyle='#fff2c4'; c.globalAlpha=.3+.7*on;
    c.beginPath(); c.moveTo(-12,7); c.lineTo(-6,-4);
    c.lineTo(0,2); c.lineTo(6,-4); c.lineTo(12,7); c.stroke();
    c.restore();
  }
}

function letter(c,{mail,t,ready}) {
  c.save();
  c.translate(800,503);
  c.globalCompositeOperation='screen';
  c.scale(1,.45);
  glow(c,0,0,86,'#ff9a41',mail*.79);
  c.scale(1,1/.45);
  c.fillStyle='#ffefbf';
  c.globalAlpha = mail;
  c.fillRect(-29,-3,58,6);
  if (ready) {
    for (let i=0; i<12; i++) {
      const p = (t*.26+dust(i))%1;
      const a = 2.4*i+1.35*p;
      c.save();
      c.translate(Math.cos(a)*(114*(1-p)+16),Math.sin(a)*(82*(1-p)+14));
      c.rotate(a+4*p);
      c.globalAlpha = Math.sin(p*Math.PI)*.88*mail;
      c.fillRect(-4,-2,8,4*Math.cos(t*3+i));
      c.restore();
    }
  }
  c.restore();
}

Hooks.on('linsheDrawAtmosphere', (c,scene) => {
  if (scene.id !== hall || !frame?.strength) return;
  tracks(c,frame.t,frame.time == null);
  moonlight(c,frame.t);
  counter(c,frame);
  letter(c,frame);
});
