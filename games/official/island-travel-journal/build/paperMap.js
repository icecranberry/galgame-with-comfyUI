// Portable relief map for a device that can't keep a WebGL context.
import { ringPositions, periods } from './MiniTourScene.js';

const palette = [
  { desk:'#e8d6b3', water:'#82cfc4', deep:'#4ca3a0', grass:'#c4d8ac', text:'#28514b' },
  { desk:'#eae0c4', water:'#86dace', deep:'#459fa2', grass:'#c2dfaf', text:'#28514b' },
  { desk:'#e9b48a', water:'#91c2b3', deep:'#678f98', grass:'#c5bd93', text:'#403e3b' },
  { desk:'#4b595c', water:'#567c8a', deep:'#334f66', grass:'#839b84', text:'#253d41' },
];
const tilePaint = { landmark:'#dc876b', supply:'#9cbf94', weather:'#8ec1c0', shop:'#dfc08c', encounter:'#eee5c4' };
const pips = [[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function rounded(x,y,w,h,r) {
  const shape=new Path2D();
  // Use the same path for clipping, the edge highlight and the raised sides.
  shape.moveTo(x+r,y); shape.arcTo(x+w,y,x+w,y+h,r); shape.arcTo(x+w,y+h,x,y+h,r);
  shape.arcTo(x,y+h,x,y,r); shape.arcTo(x,y,x+w,y,r); shape.closePath();
  return shape;
}
function islandShore() {
  const path=new Path2D();
  for(let step=0;step<=160;step++){
    const a=step*Math.PI/80, u=Math.cos(a),v=Math.sin(a);
    const indent=1+.036*Math.sin(7*a+.3)+.021*Math.cos(13*a);
    const x=Math.sign(u)*Math.abs(u)**.66*6.16*indent;
    const z=Math.sign(v)*Math.abs(v)**.69*3.9*indent;
    if(step)path.lineTo(x,z);else path.moveTo(x,z);
  }
  path.closePath();return path;
}
function disk(ctx,x,y,r,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
}
function drawRelief(g,shore,slot,grass){
  const green=g.createLinearGradient(-5,-3.5,5.5,4.3);
  green.addColorStop(0,['#a4bf9b','#adcca0','#b6b18a','#6a8680'][slot]);
  green.addColorStop(.48,grass);green.addColorStop(1,['#b3c898','#b8cea2','#cab58c','#78938b'][slot]);
  g.fillStyle=green;g.fill(shore);g.save();g.clip(shore);
  // Recessed footpaths lead inland from the real pier, baths and lighthouse.
  const trail=new Path2D('M -4.84 1.4 Q -3.9 1.1 -2.8 2.1 T -.86 1.18 Q .24 .35 2.72 1.9 M -.86 1.18 Q .05 -.7 2.54 -1.65 T 4.0 -1.48 M .02 -.1 Q -.74 -1.8 -2.78 -2.05');
  g.lineCap='round';g.strokeStyle=slot===3?'#8d9c87':'#a1b791';g.lineWidth=.118;g.stroke(trail);
  g.strokeStyle=slot===3?'#a9b49d':'#e6dfbf';g.lineWidth=.078;g.stroke(trail);
  // Carved terraces and short tufts appear only in the clear ground between exhibits.
  const spots=[[-3.94,-.42,.85],[-1.24,-1.78,.72],[2.04,.42,1.07],[-1.30,2.77,.61],[.88,-2.50,.82],[3.53,1.20,.60]];
  for(const [x,y,r] of spots){
    const shade=g.createRadialGradient(x-.12,y-.14,0,x,y,r);
    shade.addColorStop(0,slot===3?'#a0ab8e51':'#e2deb665');shade.addColorStop(1,'#adbda100');
    g.fillStyle=shade;g.fillRect(x-r,y-r,r*2,r*2);
    g.beginPath();g.ellipse(x,y,r*.83,r*.47,-.22,.34,3.7);g.strokeStyle=slot===3?'#4d74726e':'#8dac855e';g.lineWidth=.023;g.stroke();
    g.strokeStyle=slot===3?'#53716b':'#779a74';g.lineWidth=.026;
    for(let i=0;i<7;i++){
      const px=x+Math.sin(i*5.48)*r*.60,py=y+Math.cos(i*2.52)*r*.31;
      g.beginPath();g.moveTo(px-.045,py-.071);g.lineTo(px,py);g.lineTo(px+.037,py-.096);g.stroke();
    }
  }
  g.restore();
}
function beads(ctx,index,position,tile,theme,fontSize){
  const {x,z}=position;
  const shape=rounded(x-.34,z-.22,.68,.44,.115);
  ctx.fillStyle='#7d846c';ctx.save();ctx.translate(.012,.043);ctx.fill(shape);ctx.restore();
  ctx.fillStyle=tilePaint[tile.type]||'#efe8d7';ctx.fill(shape);
  ctx.lineWidth=.017;ctx.strokeStyle='#fbf6da';ctx.stroke(shape);
  ctx.fillStyle=theme.text;ctx.textBaseline='middle';ctx.textAlign='center';
  ctx.font='bold '+fontSize+'px Georgia,serif';ctx.fillText(String(index+1).padStart(2,'0'),x,z+.018);
}

export class PaperMap {
  constructor(host,tiles) {
    this.host=host;this.tiles=tiles;this.positions=ringPositions();this.index=0;this.slot=0;
    this.view={zoom:1,x:0,z:0};
    this.shore=islandShore();this.pending=new Map();this.art=[];
    this.canvas=document.createElement('canvas');this.canvas.setAttribute('aria-label','海岛采集册二十四站浅滩地图');
    this.canvas.style.cssText='width:100%;height:100%;display:block';host.append(this.canvas);
    this.charms=this.image('./assets/ui/tidepool/tide-charms.webp');
    this.sand=this.image('./assets/ui/tidepool/sandbar-floor.webp');
    this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(host);this.draw();
  }
  image(url){
    const image=new Image();image.crossOrigin='anonymous';image.onload=()=>this.draw();image.src=url;this.art.push(image);return image;
  }
  paint(canvas,index,slot,photo=false){
    const w=canvas.width,h=canvas.height,g=canvas.getContext('2d');
    const scale=Math.min(w/16.0,h/11.40),theme=palette[slot];
    const desk=g.createLinearGradient(0,0,w,h);
    desk.addColorStop(0,theme.desk);desk.addColorStop(1,['#dbbd90','#d9c49c','#c28d68','#414a51'][slot]);
    g.fillStyle=desk;g.fillRect(0,0,w,h);
    g.strokeStyle=slot===3?'#c7d7c214':'#92785220';g.lineWidth=Math.max(.6,w/1700);g.beginPath();
    for(let i=-2;i<h/(scale*.27)+1;i++){
      const y=i*scale*.27;g.moveTo(0,y);g.bezierCurveTo(w*.37,y+.08*h,w*.60,y-.03*h,w,y+.07*h);
    }
    g.stroke();g.save();g.translate(w*.5,h*.49);g.scale(scale,scale);
    const subject=photo?this.positions[index]:null;
    const zoom=subject?1.63:this.view.zoom;
    g.scale(zoom,zoom);g.translate(subject?-subject.x*.56:-this.view.x,subject?-subject.z*.5:-this.view.z);
    const box=rounded(-7.44,-5.0,14.88,10.0,.56),pool=rounded(-7.24,-4.80,14.48,9.60,.43);
    g.fillStyle='#445c5542';g.save();g.translate(.10,.25);g.fill(box);g.restore();
    g.fillStyle='#b6996f';g.save();g.translate(0,.14);g.fill(box);g.restore();
    g.fillStyle='#ecd5a9';g.fill(box);g.strokeStyle='#f9e6c6';g.lineWidth=.045;g.stroke(box);
    g.save();g.clip(pool);g.fillStyle=theme.deep;g.fill(pool);
    if(this.sand.naturalWidth){
      g.globalAlpha=slot===3 ? .19 : .44;
      for(let y=-5;y<5;y+=3.7)for(let x=-7.5;x<7.5;x+=3.7)g.drawImage(this.sand,x,y,3.71,3.71);
      g.globalAlpha=1;
    }
    const shallows=g.createRadialGradient(-1.1,-1.1,.65,0,0,7.7);
    shallows.addColorStop(0,theme.water+'e6');shallows.addColorStop(.80,theme.water+'93');shallows.addColorStop(1,theme.deep+'28');
    g.fillStyle=shallows;g.fill(pool);
    g.strokeStyle=slot===3?'#c2e7d52a':'#f0ffe387';g.lineWidth=.024;g.beginPath();
    for(let row=0;row<13;row++)for(let col=0;col<7;col++){
      const x=-8+col*2.31+Math.sin(row*1.9)*.7,y=-5.20+row*.82+Math.sin(col*2+row)*.14;
      g.moveTo(x,y);g.bezierCurveTo(x+.19,y+.14,x+.52,y+.12,x+1.12,y-.08);
    }
    g.stroke();g.strokeStyle=slot===3?'#81b3ac':'#b1e3cf';g.lineWidth=.61;g.stroke(this.shore);
    g.strokeStyle=slot===3?'#bfd4bb':'#f3f0d4';g.lineWidth=.33;g.stroke(this.shore);
    g.strokeStyle=slot===3?'#9fa995':'#ddd0a8';g.lineWidth=.22;g.stroke(this.shore);
    drawRelief(g,this.shore,slot,theme.grass);
    g.restore();
    g.beginPath();this.positions.forEach((p,i)=>i?g.lineTo(p.x,p.z):g.moveTo(p.x,p.z));g.closePath();
    g.strokeStyle='#93a58b';g.lineWidth=.14;g.stroke();g.strokeStyle='#faf3d6';g.lineWidth=.08;g.stroke();
    const dpr=canvas.clientWidth ? w/canvas.clientWidth : 1;
    this.positions.forEach((p,i)=>{
      const tile=this.tiles[i];beads(g,i,p,tile,theme,Math.max(.245,7*dpr/scale));
      if(tile.type!=='landmark')return;
      const x=p.x*.66,z=p.z*.60,cell=(i-2)/4;
      if(this.charms.naturalWidth && Number.isInteger(cell)){
        const sw=this.charms.naturalWidth/3,sh=this.charms.naturalHeight/2;
        const shadow=g.createRadialGradient(x,z+.32,.03,x,z+.32,.70);
        shadow.addColorStop(0,'#395d4f56');shadow.addColorStop(1,'#395d4f00');
        g.save();g.translate(0,(z+.32)*.60);g.scale(1,.40);
        g.fillStyle=shadow;g.fillRect(x-.70,z-.38,1.4,1.4);g.restore();
        g.drawImage(this.charms,cell%3*sw,Math.floor(cell/3)*sh,sw,sh,x-.86,z-1.00,1.72,1.72);
      }
      g.textAlign='center';g.textBaseline='middle';g.font='600 '+Math.max(.24,8*dpr/scale)+'px SimSun,serif';
      const width=g.measureText(tile.name).width+.21;
      const tag=rounded(x-width/2,z+.59,width,.34,.083);
      g.fillStyle=slot===3?'#d0d6c1':'#f1e9cf';g.fill(tag);
      g.strokeStyle='#99ad8d';g.lineWidth=.016;g.stroke(tag);
      g.fillStyle=theme.text;g.fillText(tile.name,x,z+.76);
    });
    const plate=rounded(-1.02,-.40,2.04,.53,.15);
    g.fillStyle=slot===3?'#bbcec4':'#e1e6d2';g.fill(plate);g.strokeStyle='#9aad92';g.lineWidth=.024;g.stroke(plate);
    disk(g,-.87,-.14,.034,'#a69268');disk(g,.87,-.14,.034,'#a69268');
    g.textAlign='center';g.textBaseline='middle';g.font='600 .30px SimSun,serif';g.fillStyle=theme.text;g.fillText('环岛周游',0,-.14);
    const current=this.positions[index];g.translate(current.x,current.z-.29);
    disk(g,.015,.013,.35,'#54716b');disk(g,0,-.04,.32,'#f6edcd');disk(g,0,-.04,.26,'#cd7159');
    if(this.avatar?.naturalWidth){
      const a=this.avatar,source=Math.min(a.naturalWidth,a.naturalHeight);
      g.save();g.beginPath();g.arc(0,-.04,.254,0,2*Math.PI);g.clip();
      g.drawImage(a,(a.naturalWidth-source)/2,(a.naturalHeight-source)*.20,source,source,-.254,-.294,.508,.508);g.restore();
    }
    g.restore();
    if(!photo && this.dice?.length)this.drawDice(g,w,h);
    if(photo){
      const bar=rounded(w*.045,h*.824,w*.47,h*.115,h*.016);g.fillStyle='#edf4eae9';g.fill(bar);
      g.fillStyle='#254d49';g.textAlign='left';g.textBaseline='middle';g.font='bold '+Math.round(h*.051)+'px SimSun,serif';
      g.fillText(this.tiles[index].name,w*.074,h*.88,w*.39);
    }
  }
  drawDice(g,w,h){
    const size=Math.min(w*.15,h*.22);
    this.dice.forEach((face,i)=>{
      g.save();g.translate(w*.5+(i-(this.dice.length-1)/2)*size*1.25,h*.53);g.rotate(i ? .08 : -.08);
      const body=rounded(-size*.5,-size*.5,size,size,size*.12);
      g.fillStyle='#886a4c';g.save();g.translate(0,size*.06);g.fill(body);g.restore();
      g.fillStyle='#ecce9c';g.fill(body);g.strokeStyle='#fff2ce';g.lineWidth=size*.017;g.stroke(body);
      for(const n of pips[face]||[])disk(g,(n%3-1)*size*.25,(Math.floor(n/3)-1)*size*.25,size*.065,face===1?'#c36951':'#4e554a');
      g.restore();
    });
  }
  draw(){
    if(this.dead)return;
    const dpr=Math.min(1.6,window.devicePixelRatio||1),w=Math.max(1,Math.round(this.host.clientWidth*dpr)),h=Math.max(1,Math.round(this.host.clientHeight*dpr));
    if(this.canvas.width!==w || this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;}
    this.paint(this.canvas,this.index,this.slot);
  }
  setPawn(index){this.index=index;this.draw();}
  setInspection(index){
    const p=index==null?null:this.positions[index], end={zoom:p?1.63:1,x:p?p.x*.56:0,z:p?p.z*.5:0};
    cancelAnimationFrame(this.panFrame);
    if(reducedMotion()){this.view=end;this.draw();return;}
    const start={...this.view}, at=performance.now();
    if(start.zoom===end.zoom && start.x===end.x && start.z===end.z)return;
    const move=now=>{
      if(this.dead)return;
      const t=Math.min(1,(now-at)/300),ease=t*t*(3-2*t);
      this.view={zoom:start.zoom+(end.zoom-start.zoom)*ease,x:start.x+(end.x-start.x)*ease,z:start.z+(end.z-start.z)*ease};
      this.draw();if(t<1)this.panFrame=requestAnimationFrame(move);
    };
    this.panFrame=requestAnimationFrame(move);
  }
  setPeriod(slot){this.slot=Math.max(0,periods.indexOf(slot));this.draw();}
  setCompanion(name,avatar){
    if(avatar===this.avatarUrl)return;
    if(this.avatar){this.avatar.onload=null;this.art=this.art.filter(a=>a!==this.avatar);}
    this.avatarUrl=avatar;this.avatar=avatar?this.image(avatar):null;this.draw();
  }
  showFilm(){} // Photos remain available through the accessible film strip and album.
  pause(ms){
    if(this.dead||reducedMotion())return Promise.resolve();
    return new Promise(resolve=>{const timer=setTimeout(()=>{this.pending.delete(timer);resolve();},ms);this.pending.set(timer,resolve);});
  }
  async playDice(plan){this.dice=plan.values;this.draw();await this.pause(650);this.dice=null;this.draw();}
  async walk(from,steps){
    if(reducedMotion()){this.setPawn((from+steps)%24);return;}
    for(let i=1;i<=steps && !this.dead;i++){this.setPawn((from+i)%24);await this.pause(75);}
  }
  captureAt(photo){const c=document.createElement('canvas');c.width=800;c.height=566;this.paint(c,photo.tile,Math.max(0,periods.indexOf(photo.slot)),true);return c.toDataURL('image/jpeg',.86);}
  dispose(){
    this.dead=true;cancelAnimationFrame(this.panFrame);
    for(const [timer,resolve] of this.pending){clearTimeout(timer);resolve();}
    this.pending.clear();for(const image of this.art)image.onload=null;this.art.length=0;
    this.observer.disconnect();this.canvas.remove();
  }
}
