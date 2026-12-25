import { fract, glow, pool, seed, star, tau } from '../../effect-primitives.js';
import { bell, reflection } from '../../isometric.js';
import { paintProps } from '../../model-scenery.js';

// Paths and fixtures follow the 2880 × 1800 paintings. The board, regions,
// actors and quest events still live in the original 1600 × 1000 scene.
const harbor = new Path2D('M0 0H252L0 128Z M2314 0H2880V1800H1340L1712 1613L1825 1669L2000 1465L2597 1170L2597 1044L2405 950V634L2477 598V565L2527 540L2507 517L2527 496L2477 424L2737 294V259L2692 237L2355 405V336L2314 315L2305 319L2114 253L2120 198L1957 123L2072 122Z M2050 766L2098 766L2258 682V870Z');
const yard = new Path2D('M315 1362L804 1089L1059 1242L1518 991L1330 850L1512 703L1858 887L2050 884L2320 1093L1862 1329L1480 1140L1178 1300L1140 1477L790 1660Z M686 755L960 622L1240 786L942 903Z M1609 552L1870 422L2040 556L1825 658Z');
const sea = new Path2D('M0 0H872V311L715 382L573 436L555 339L193 473V817L0 922Z M1912 0H2880V1800H2065V1406L2728 1072V969L2594 895L2552 876V464L2298 343L2197 409L1912 325Z M0 1051L370 1220L290 1290L0 1448Z M179 1800L846 1460L855 1610L1252 1798Z');
const cracks = new Path2D('M1536 675L1598 659L1621 661L1699 621L1690 607L1744 592L1767 568L1817 568L1885 536L1880 520L1933 503 M1699 621L1725 624L1748 614L1803 622 M1767 568L1753 547L1734 544L1719 528 M1885 536L1927 542L1943 531');
yard.addPath(harbor);
const posts = [[1533,643],[1857,419],[2114,785],[2250,854],[1786,1329],[1990,1223]];
const lanterns = [[721,778],[1440,467],[2375,662],[973,1262],[484,1032],[1409,1503],[1943,1324]];
const amber = '#ffac48', ice = '#66f5ff';

function pathAt(path,w,h) {
  const result = new Path2D();
  result.addPath(path, new DOMMatrix().scale(w/2880,h/1800));
  return result;
}

function lamp(c,x,y,r,power,color=amber) {
  if (power<=0) return;
  glow(c,x,y,r,color,power*.74);
  glow(c,x,y,r*.32,color,power);
  pool(c,x,y,r*.36,r*.05,'#fff3b6',power*.83);
  star(c,x,y,r*.095,'#fffee4',Math.min(1,power*1.4));
}

// Rebuild only the slivers of quay and water uncovered by moving the baked
// hoist and ferry. Never sample the composited canvas (fog, tokens, UI).
const mooring = new Path2D('M1890 1540L2015 1478L2110 1425V1359L2079 1343V1327L2260 1237V1200L2304 1195V1211L2336 1195V1190L2389 1170L2438 1194V1196L2588 1273V1295L2563 1309L2648 1369V1424L2102 1708L1893 1703Z');
function prepareWharf(c,f) {
  c.scale(f.w/2880,f.h/1800);
  c.globalAlpha=f.mix;
  c.fillStyle='#bfcaca';
  c.fillRect(2698,313,12,244);
  c.fillRect(2679,546,54,66);
  c.clip(mooring);
  c.fillRect(1800,1100,880,620);
  c.fillStyle='#928f87';
  c.beginPath();
  c.moveTo(1840,1110); c.lineTo(2597,1090); c.lineTo(2597,1170); c.lineTo(1840,1548);
  c.fill();
}

const fixtures = [
  {kind:'windows',x:745,y:338,width:402,height:50,count:8,pair:40,slope:-.5},
  {kind:'windows',x:333,y:751,width:376,height:47,count:8,pair:39,slope:-.5},
  {kind:'windows',x:503,y:1372,width:336,height:47,count:8,pair:35,slope:-.5},
  {kind:'crane',x:2135,y:237,width:610,height:862,boomOnly:true},
  {kind:'flag',x:547,y:291,width:102,height:148},
  {kind:'flag',x:2026,y:642,width:92,height:136},
  {kind:'ferry',x:1895,y:1176,width:746,height:515,onDeck:dock},
];

function steps(c,f) {
  const { signal }=f.channels;
  const piece = canvas.tokens.get(game.linshe.manualToken);
  const pos = piece?.visible && !piece.document.hidden && !canvas.visibility.active && piece.displayCenter;
  const near = pos ? Math.max(0,1-Math.hypot(pos.x/f.w-.6375,pos.y/f.h-.33)*5) : 0;
  const p = f.strength*(1-f.day*.9)*(.19*near + signal*(.68+near*.32));
  if (!p) return;
  pool(c,1740,589,264,108,ice,p*.56);
  pool(c,1517,647,71,136,ice,p*.34);
  pool(c,1850,690,96,160,ice,p*.37);
  c.save();
  c.strokeStyle = ice;
  c.lineCap = 'round';
  for (const [width,alpha] of [[21,.07],[9,.17],[3.4,.86]]) {
    c.lineWidth=width;
    c.globalAlpha=p*alpha;
    c.stroke(cracks);
  }
  // Each tread catches a separate thin line of light.
  for (let i=0;i<6;i++) {
    const x=1523+19*i,y=682-20*i;
    c.globalAlpha=p*(.38+.1*Math.sin(f.t*2+i));
    c.lineWidth=2.4;
    c.beginPath(); c.moveTo(x,y); c.lineTo(x+186,y+93); c.stroke();
  }
  c.restore();
  for (let i=0;i<28;i++) {
    const k=seed(i), a=fract(seed(i+34)+f.t*(.14+.22*k));
    const x=1563+350*k+Math.sin(f.t+i)*13,y=682-k*168-a*(88+65*k);
    star(c,x,y,2.6+seed(i+7)*4.3,'#b2fbff',p*Math.sin(a*Math.PI));
  }
  const cue = canvas.sceneEffects.cues.find(cue=>cue.kind==='bell');
  const pulse = cue ? bell((f.t*1000-cue.start)/cue.duration) : bell(fract(f.t/8)*4);
  lamp(c,1767,568,95,p*(.27+.65*pulse),ice);
}

function dock(c,f) {
  const { strength:s,t,channels:{arrival,passage},day }=f;
  c.translate(-1895,-1176);
  c.globalCompositeOperation='screen';
  // The berth clears as the ferry arrives. All eight lights ride the deck.
  if (arrival<1) pool(c,2281,1479,553,302,'#b7daed',s*(1-arrival)*.48);
  if (!arrival) return;
  const a=s*arrival*(1-day*.94);
  pool(c,2092,1321,324,127,amber,a*.3);
  for (let i=0;i<8;i++) {
    const on = i===7 ? passage : Math.min(1,Math.max(0,arrival*2-i/7));
    const x=2524-i*48, y=1272+i*24;
    const cy=y-12-passage*(38+8*Math.sin(t+i));
    lamp(c,x,cy,52,a*on*(.92+.08*Math.sin(t*2+i)),i===7 ? ice : amber);
    c.globalAlpha=a*on;
    c.fillStyle=i===7 ? '#d9ffff' : '#ffe399';
    c.fillRect(x-4,cy-6,8,12);
    if (i<6) reflection(c,x+65,y+254,124,amber,a*on,t);
  }
  for (let i=0;i<4;i++) {
    const x=2310+i*62;
    c.fillStyle='#ffcf75';
    c.globalAlpha=a;
    c.beginPath();
    c.moveTo(x,1431-i*31); c.lineTo(x+47,1407-i*31); c.lineTo(x+47,1442-i*31); c.lineTo(x,1466-i*31); c.fill();
  }
  lamp(c,2385,1194,115,a*(1-passage));
}

function wharf(c,f) {
  const {strength:s,t,day} = f;
  c.scale(f.w/2880,f.h/1800);
  const night = s*(1-day);
  paintProps(c,fixtures,f);
  for (const [i,[x,y]] of posts.entries()) {
    const power = s*Math.min(1, Math.max(0,1.13+i*.13-day*2.14))*(.95+.05*Math.cos(t*1.8+i));
    pool(c,x+5,y+50,127,56,amber,power*.52);
    lamp(c,x,y,92,power);
    pool(c,x,y+84,12,34,'#ffd573',power*.42);
  }
  lamp(c,2705,257,72,night,'#ff6240');
  lamp(c,2314,353,88,night);
  steps(c,f);
  if (day) {
    const sunrise = c.createLinearGradient(2750,1450,1190,525);
    sunrise.addColorStop(0,'#ffdc8c');
    sunrise.addColorStop(.52,'#ffb36183');
    sunrise.addColorStop(1,'#ffc57000');
    c.fillStyle=sunrise;
    c.globalAlpha=.66*day*s;
    for (const x of [1480,1780,2230,2340,2720]) {
      c.beginPath();
      c.moveTo(x,1800); c.lineTo(x+96,1800);
      c.lineTo(x-1204,381); c.lineTo(x-1530,381);
      c.fill();
    }
  }
}

function court(c,f) {
  const {strength:s,t,channels:{signal,watch}}=f;
  c.scale(f.w/2880,f.h/1800);
  for (const [i,[x,y]] of lanterns.entries()) {
    const lit = signal * (.5+.5*Math.cos(t*1.5-i*.9));
    lamp(c,x,y,148,s*.8*(1-lit),amber);
    lamp(c,x,y,148,s*lit,ice);
    pool(c,x,y+164,149,61,amber,s*.41);
  }
  c.translate(1930,679);
  pool(c,0,0,463,270,ice,s*(.18+.27*signal));
  c.save();
  c.scale(1,.49);
  for (let i=0;i<3;i++) {
    const r=175+68*i;
    c.rotate((i===1 ? .27 : -.19)*t+i);
    c.strokeStyle=ice;
    c.globalAlpha=s*(.4+.45*signal);
    c.lineWidth=2.6;
    c.beginPath(); c.arc(0,0,r,.25,5.56); c.stroke();
    lamp(c,r,0,48,s,ice);
  }
  c.restore();
  for (let i=0; i<7 && signal;i++) {
    const a=i*tau/7-t*.22;
    const x=Math.cos(a)*404,y=Math.sin(a)*199-(20+24*Math.cos(t+i))*signal;
    lamp(c,x,y,55,signal*s,ice);
  }
  if (watch) {
    const beam=c.createLinearGradient(0,0,0,-660);
    beam.addColorStop(0,'#ffdb8c'); beam.addColorStop(1,'#64e7ff00');
    c.fillStyle=beam; c.globalAlpha=s*watch*.76;
    c.beginPath(); c.moveTo(-26,0); c.lineTo(-119,-660); c.lineTo(119,-660); c.lineTo(26,0); c.fill();
    lamp(c,0,-18,165,s*watch);
  }
}

export function modelProfile(scene,place) {
  const river = place==='river';
  if (!canvas.modelMaps.has(scene.background?.src)) return;
  const active = name => Number(scene.lights.get(name)?.hidden===false);
  const signal = active(river?'signal':'nova');
  const row = game.preferences['linshe.quests']?.['scene:'+scene.id]?.history?.at(-1);
  const ending = row?.choice?.ending;
  const passage = Number(ending==='第八盏灯');
  const dawn = active('sunrise');
  const arrival = Number(river && (dawn || signal && (!row || row.choice && (!row.travel || row.travel==='done'))));
  const day = dawn * (passage ? 0 : row?.choices ? .27 : 1);
  const {width:w,height:h}=scene;
  return {
    modelOnly:true, haze:true, drizzle:river,
    water:pathAt(river?harbor:sea,w,h),
    wet:river?pathAt(yard,w,h):null,
    reflections:river ? [[.946*w,.387*h,h*.153,amber],[.92*w,.656*h,h*.22,amber],[.613*w,.939*h,h*.089,amber],[.88*w,.317*h,h*.16,ice]] : [],
    channels:{ signal, reverse:signal, arrival, day, clear:dawn, passage, watch:Number(ending==='星河守夜人') },
    lamps:{signal:.08,sunrise:.14,nova:.09},
    cues:{listen:'bell',ferry:'echo',orbits:'bell'},
    prepare:river?prepareWharf:null,
    paint:river?wharf:court,
  };
}

// Pull back only when the party chooses the berth. The regular pan controller
// owns interruption by gestures, scene changes and reduced motion.
function frameBerth(scene, arriving) {
  if (scene!==canvas.scene || !canvas.sceneEffects.iso.frame || !canvas.showingModel ||
      scene.getFlag('night-watch','place')!=='river' || !canvas.environment.cycle ||
      game.linshe.authoring || canvas.visibility.active) return;
  const {width:w,height:h}=canvas.app.screen;
  const scale=Math.max(w/scene.width,h/scene.height);
  const wide=w/h>1;
  const x=arriving ? (wide ? .735 : .7) : wide ? .55 : .61;
  void canvas.animatePan({x:x*scene.width,y:(arriving ? .72 : .59)*scene.height,
    scale:arriving ? Math.max(scale, Math.min(w/670,h/530)) : scale,duration:840});
}
Hooks.on('linsheQuestChoice',(scene,id,choice)=>{
  if (id==='listen' && !choice.scene && !choice.end) frameBerth(scene,false);
});
Hooks.on('linsheQuestPulse',(scene,id)=>{
  if (id==='ferry') frameBerth(scene,true);
});
