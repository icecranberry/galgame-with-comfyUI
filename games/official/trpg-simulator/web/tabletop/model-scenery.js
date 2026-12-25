import { ease, fract, pool, seed, tau } from './effect-primitives.js';

// Scenery lives in world coordinates. The same scene clock drives wind, swell
// and occupancy, with local delays so two adjacent fixtures never run in sync.
export const propKinds = {
  crane:'吊机轻摆', ferry:'渡船浮动', flag:'迎风旗帜', windows:'窗灯明灭', facade:'窗灯明灭 · 等距斜排',
};

export function regionProps(scene) {
  const props = [];
  for (const region of scene.regions) {
    const flags = region.flags?.linshe;
    if (region.hidden || !Object.hasOwn(propKinds, flags?.fxProp)) continue;
    for (const shape of region.shapes || []) {
      if (shape.type !== 'rectangle' || shape.hole) continue;
      props.push({ ...shape, kind:flags.fxProp, flip:flags.fxFlip, region:region.id });
    }
  }
  return props;
}

function polygon(c, color, ...xy) {
  c.fillStyle = color;
  c.beginPath();
  for (let i=0; i<xy.length; i+=2) c.lineTo(xy[i],xy[i+1]);
  c.closePath();
  c.fill();
}

function cable(c, color, width, ...xy) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  for (let i=0; i<xy.length; i+=2) c.lineTo(xy[i],xy[i+1]);
  c.stroke();
}

// Objects sit above the water pass so reflections never cross the hull.
// Interpolate their materials through the same night / sunrise transition.
function materials(d) {
  const tint = (r,g,b,x,y,z) => `rgb(${r+(x-r)*d} ${g+(y-g)*d} ${b+(z-b)*d})`;
  return {
    top:tint(87,122,154,255,242,206), face:tint(59,91,121,210,185,149),
    side:tint(41,71,99,149,134,113), edge:tint(26,46,69,102,99,92),
    black:tint(9,24,43,46,50,55), gold:tint(228,155,87,255,189,91),
    red:tint(179,77,42,240,93,28), rust:tint(108,49,36,167,68,24),
  };
}

// The hoist hangs from a trolley on a fixed boom. Preserve the rope length
// through each arc, with a much slower secondary oscillation in gusts.
function crane(c, m, {t,wind,motion}, phase, prop) {
  if (!prop.boomOnly) {
    polygon(c,m.black,52,746,166,687,345,753,345,785,202,858,52,782);
    polygon(c,m.edge,52,746,190,676,345,753,202,819);
    polygon(c,m.side,185,366,270,332,270,736,185,778);
    polygon(c,m.face,130,372,185,392,185,778,130,750);
    for(let i=0;i<7;i++) cable(c,m.edge,4,130,395+i*50,185,470+i*50,130,495+i*50);
    polygon(c,m.red,46,338,201,312,341,318,341,361,198,432,46,365);
    polygon(c,m.gold,46,338,193,268,341,318,198,390);
    polygon(c,m.face,106,224,209,255,209,373,106,322);
    polygon(c,m.side,209,255,310,206,310,322,209,373);
    polygon(c,m.top,106,224,208,182,310,206,209,255);
    polygon(c,m.black,219,267,299,228,299,271,219,311);
    polygon(c,m.red,89,234,601,22,601,57,131,292);
    polygon(c,m.gold,89,234,557,0,601,22,131,258);
    polygon(c,m.edge,0,264,76,302,76,387,0,349);
    polygon(c,m.black,76,302,179,251,179,335,76,387);
    polygon(c,m.side,0,264,103,213,179,251,76,302);
    cable(c,m.black,5,74,262,192,121,553,22);
    cable(c,m.rust,17,192,121,192,210);
  }
  const x=566+motion*7*Math.sin(.63*t+phase), y=55-(x-566)*.5;
  const angle=wind*(.083*Math.sin(1.68*t+phase)+.022*Math.sin(.81*t+2*phase));
  const length=257;
  const dx=Math.sin(angle)*length, dy=Math.cos(angle)*length;
  c.translate(x,y);
  polygon(c,m.black,-14,1,-14,-13,14,-27,14,-9);
  cable(c,m.gold,4,-10,-9,10,-19);
  cable(c,m.black,5,0,-4,dx,dy);
  cable(c,m.top,1.2,2,0,dx+2,dy);
  c.translate(dx,dy);
  c.rotate(-angle*.44);
  polygon(c,m.gold,-23,12,0,0,23,12,0,23);
  polygon(c,m.red,-23,12,0,23,0,59,-23,47);
  polygon(c,m.rust,0,23,23,12,23,47,0,59);
  cable(c,m.gold,5,-22,27,0,38,22,27);
}

// The luff stays pinned. Wave phase travels down the cloth, shortening its
// projected length at each fold. The stripe and hem follow the same surface.
function pennant(c, m, {t,wind}, phase) {
  cable(c,m.black,5,99,2,99,149);
  cable(c,m.top,1.6,97,3,97,148);
  c.fillStyle=m.gold;
  c.fillRect(95,0,8,7);
  const cloth=c.createLinearGradient(97,0,1,0);
  const upper=[], lower=[], band=[], hem=[];
  let x=97;
  for (let i=0; i<=16; i++) {
    const u=i/16, a=u*7.8-t*4.4+phase;
    const fold=Math.cos(a);
    if(i) x-=5.9*(1-.21*wind*fold*fold);
    const y=10+u*((1-wind)*15+wind*(11*Math.sin(a)+4*Math.sin(a*.6-t)));
    const h=38-u*9+wind*3*u*Math.sin(a-.5);
    const light=.5+.5*fold*wind;
    cloth.addColorStop((97-x)/96,`rgb(${137+101*light} ${52+60*light} 37)`);
    upper.push(x,y); lower.unshift(x,y+h);
    band.push(x,y+h*.5); hem.unshift(x,y+h*.66);
  }
  polygon(c,cloth,...upper,...lower);
  polygon(c,'#ffdfaecc',...band,...hem);
  cable(c,m.gold,2,...upper);
}

// Local coordinates are shared by the waterline, mast, cabin and any
// scenario-specific lanterns. Only the contact ripples stay on the water.
function ferry(c,m,f,phase,prop) {
  const {t,motion,strength:s,day}=f;
  const wave=t*1.46+phase;
  const heave=motion*(9*Math.sin(wave)+3.2*Math.sin(wave*.57));
  const roll=motion*(.012*Math.cos(wave-.6)+.004*Math.sin(wave*1.37));
  c.save();
  c.translate(373,326);
  c.rotate(-.46);
  pool(c,-7,60,445,106,'#04152c',.54*s);
  c.strokeStyle=day>.5 ? '#ffdaa1' : '#89cfe3';
  for(let i=0;i<5;i++) {
    const p=fract(t*.32+i*.2);
    c.beginPath();
    c.ellipse(-16,60,380+p*93,82+p*47,0,.28+i*.51,1.18+i*.51);
    c.lineWidth=2.5;
    c.globalAlpha=s*.72*Math.sin(p*Math.PI);
    c.stroke();
  }
  c.restore();
  c.translate(373,326+heave);
  c.rotate(roll);
  c.translate(-373,-326);
  polygon(c,m.black,0,374,746,198,746,242,202,515,5,513);
  polygon(c,m.side,0,374,546,100,746,198,202,471,4,469);
  polygon(c,m.face,0,374,546,100,746,198,202,459,4,457);
  polygon(c,m.side,9,374,546,106,733,198,190,453);
  cable(c,m.gold,3,4,472,202,474,745,202);
  polygon(c,m.face,220,154,385,236,385,355,220,272);
  polygon(c,m.side,385,236,662,98,662,217,385,355);
  polygon(c,m.black,231,189,374,260,374,299,231,228);
  c.save();
  c.transform(1,-.5,0,1,415,252);
  for(let i=0;i<4;i++) {
    c.fillStyle=m.black;
    c.fillRect(i*62,0,48,39);
    if(!prop.onDeck) {
      c.fillStyle=m.gold;
      c.globalAlpha=(1-day)*s*(i===2 ? .26 : .86);
      c.fillRect(i*62+2,2,44,35);
      c.globalAlpha=f.mix ?? 1;
    }
  }
  c.restore();
  polygon(c,m.face,190,154,386,252,688,101,688,114,386,265,190,167);
  polygon(c,m.top,190,154,492,3,688,101,386,252);
  polygon(c,m.red,446,23,489,45,489,106,446,85);
  polygon(c,m.rust,489,45,538,21,538,81,489,106);
  polygon(c,m.black,446,23,495,0,538,21,489,45);
  for (const i of [0,1,2]) {
    const x=268+180*i,y=432-90*i;
    cable(c,m.black,11,x,y-12,x,y+8);
    cable(c,m.face,4,x,y-10,x,y-6);
  }
  c.save();
  c.translate(282,-15);
  pennant(c,m,f,phase);
  c.restore();
  prop.onDeck?.(c,f);
}

// A few rooms are always occupied. The rest stay lit or dark for long
// intervals, with one short fade at each change, never a continuous strobe.
function windows(c,m,f,phase,prop) {
  const {strength,day,t}=f;
  const rise=prop.kind==='facade' ? Math.min(prop.width*.5,prop.height*.74) : 0;
  const h=prop.height-rise;
  const count=Math.clamp(Math.round(prop.count || prop.width/h),1,16);
  const step=prop.width/count;
  c.transform(1,prop.slope ?? -rise/prop.width,0,1,0,rise);
  for(let i=0;i<count;i++) {
    const key=phase+i*11;
    const cycle=fract(t/(15+13*seed(key))+seed(key+3));
    const lit = count>2 && i%4===0 ? 1 : ease(Math.clamp((.28-Math.abs(cycle-.5))*28,0,1));
    const night=1-ease(Math.clamp(day*1.7-seed(key+9)*.7,0,1));
    const power=strength*night*(.05+.95*lit)*(.68+.32*seed(key+8));
    const left=i*step+(i%2)*(prop.pair ? prop.pair-step : 0), w=step*(prop.pair ? .62 : .76);
    if(!prop.pair) {
      c.globalCompositeOperation='source-over';
      c.globalAlpha=f.mix ?? 1;
      c.fillStyle=m.edge;
      c.fillRect(left,0,w,h);
    }
    if(!power) continue;
    const color=i%3===2 ? '#ff933a' : '#ffbf67';
    c.globalCompositeOperation='screen';
    c.globalAlpha=power;
    c.fillStyle=color;
    c.fillRect(left+w*.04,h*.04,w*.92,h*.77);
    c.fillRect(left+w*.04,h*.84,w*.92,h*.12);
    c.fillStyle='#fff4bf';
    c.fillRect(left,h*.86,w,h*.07);
    pool(c,left+w*.5,h*.65,w*2.2,h*1.73,color,power*.52);
  }
}

const models = { crane:[crane,610,862], ferry:[ferry,746,515], flag:[pennant,103,149], windows:[windows], facade:[windows] };

export function paintProps(c, props, frame) {
  if (!props?.length) return;
  const { t, strength, day, still }=frame;
  const motion=still ? 0 : strength;
  const breeze=canvas.weather.type==='rain' ? .99 : frame.profile?.drizzle ? .86 : .73;
  const wind=motion*(breeze+.19*Math.sin(t*.67)+.12*Math.sin(t*1.13))*(1-day*.42);
  const f={ ...frame, motion, wind };
  const m=materials(1-(1-day)*Math.min(1,strength*1.4));
  const view=c.getTransform();
  for(const prop of props) {
    const {kind,x,y,width:w,height:h,flip,rotation}=prop;
    if(!Object.hasOwn(models,kind) || ![x,y,w,h].every(Number.isFinite) || w<=0 || h<=0) continue;
    // Cull before constructing cloth gradients or drawing panes off camera.
    // Include room for rotation, bloom, rigging and the wake.
    const cx=x+w/2, cy=y+h/2, r=Math.hypot(w,h);
    const px=view.a*cx+view.c*cy+view.e, py=view.b*cx+view.d*cy+view.f;
    const rx=r*Math.hypot(view.a,view.c), ry=r*Math.hypot(view.b,view.d);
    if(px+rx<0 || py+ry<0 || px-rx>c.canvas.width || py-ry>c.canvas.height) continue;
    const [paint,tw=w,th=h]=models[kind];
    c.save();
    c.globalCompositeOperation='source-over';
    c.globalAlpha=frame.mix ?? 1;
    c.translate(cx,cy);
    c.rotate((rotation || 0)*Math.PI/180);
    c.scale((flip ? -1 : 1)*w/tw,h/th);
    c.translate(-tw/2,-th/2);
    paint(c,m,f,seed(x*.13+y*.21)*tau,prop);
    c.restore();
  }
}
