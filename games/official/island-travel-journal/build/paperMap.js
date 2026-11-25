// WebGL may be unavailable on older phones or after graphics-context loss.
// The paper route uses the same coordinates, dice simulation and saved stops.
import { ringPositions, periods } from './MiniTourScene.js';

const colors={landmark:'#D94E3B',supply:'#668655',weather:'#458d9a',shop:'#ad743c',encounter:'#a28d67'};
export class PaperMap {
  constructor(host,tiles) {
    this.host=host;this.tiles=tiles;this.positions=ringPositions();this.index=0;this.slot=0;
    this.canvas=document.createElement('canvas');this.canvas.setAttribute('aria-label','环岛旅行路线图');
    this.canvas.style.cssText='width:100%;height:100%;display:block;object-fit:cover';host.append(this.canvas);
    this.stamps=new Image();this.stamps.crossOrigin='anonymous';this.stamps.onload=()=>this.draw();this.stamps.src='./assets/ui/stamp-icons-sheet.png';
    this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(host);this.draw();
  }
  paint(c,index,slot,close=false) {
    const g=c.getContext('2d'),w=c.width,h=c.height,scale=Math.min(w/16,h/11);
    const point=(p)=>[w/2+p.x*scale,h/2+p.z*scale];
    g.fillStyle=['#eff0de','#e8e8d1','#f3dbc0','#40545b'][slot]||'#eff0de';g.fillRect(0,0,w,h);
    g.save();
    if(this.inspection!=null && !close){
      const [x,y]=point(this.positions[this.inspection]);
      g.translate(w*.5,h*.5);g.scale(1.45,1.45);g.translate(-w*.25-x*.5,-h*.25-y*.5);
    }
    g.strokeStyle=slot===3?'#bcb79425':'#73968a2c';g.lineWidth=.7;g.beginPath();
    const gap=Math.max(16,scale*.63);
    for(let x=gap*.35;x<w;x+=gap){g.moveTo(x,0);g.lineTo(x,h);}
    for(let y=gap*.35;y<h;y+=gap){g.moveTo(0,y);g.lineTo(w,y);}g.stroke();
    g.save();g.translate(w/2,h/2);g.scale(scale,scale);
    g.fillStyle='#75b5b5';g.strokeStyle='#98714d';g.lineWidth=.18;
    g.beginPath();
    if (g.roundRect) g.roundRect(-7.5,-5.15,15,10.3,.55);
    else g.rect(-7.5,-5.15,15,10.3);
    g.fill();g.stroke();
    g.fillStyle='#adbf8d';g.strokeStyle='#e8d5b5';g.lineWidth=.32;g.beginPath();
    for(let j=0;j<=120;j++) {const a=j/120*Math.PI*2,r=1+.045*Math.sin(a*7)+.025*Math.cos(a*5);const x=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.64*6.25*r,y=Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.68*4.15*r;if(j)g.lineTo(x,y);else g.moveTo(x,y);}
    g.closePath();g.fill();g.stroke();
    g.strokeStyle='#f7ebc9';g.lineWidth=.25;g.beginPath();
    this.positions.forEach((p,i)=>i?g.lineTo(p.x,p.z):g.moveTo(p.x,p.z));g.closePath();g.stroke();
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#35574d';g.font='bold .31px serif';g.fillText('环 岛 周 游',0,-.22);
    g.font='.19px serif';g.fillText('M I N I   T O U R',0,.27);
    g.restore();
    for(const [i,p] of this.positions.entries()) {
      const [x,y]=point(p),tile=this.tiles[i];
      g.fillStyle=colors[tile.type];g.beginPath();g.arc(x,y,.29*scale,0,Math.PI*2);g.fill();
      g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff4da';g.font=`bold ${.25*scale}px serif`;g.fillText(String(i+1),x,y);
      if(tile.type==='landmark') {
        const ax=w/2+p.x*.65*scale,ay=h/2+p.z*.65*scale;
        if(this.stamps.naturalWidth){
          const sw=this.stamps.width/3, cell=tile.stampIndex,sh=this.stamps.height/2;
          g.drawImage(this.stamps,(cell%3)*sw,Math.floor(cell/3)*sh,sw,sh,ax-.53*scale,ay-.73*scale,1.06*scale,1.45*scale);
        }
        g.fillStyle='#34473c';g.font=`bold ${.24*scale}px serif`;g.fillText(tile.name,ax,ay+.62*scale);
      }
    }
    const [x,y]=point(this.positions[index]);
    g.lineWidth=.065*scale;g.strokeStyle='#D94E3B';g.beginPath();g.arc(x,y,.39*scale,0,Math.PI*2);g.stroke();
    g.restore();
    if(close){g.textAlign='left';g.fillStyle='#fbf6ec';g.fillRect(w*.06,h*.80,w*.73,h*.15);g.fillStyle='#2c6e73';g.font=`bold ${h*.06}px serif`;g.fillText(this.tiles[index].name,w*.10,h*.875);}
  }
  draw() {
    if(this.dead)return;
    this.canvas.width=Math.max(320,this.host.clientWidth);this.canvas.height=Math.max(240,this.host.clientHeight);
    this.paint(this.canvas,this.index,this.slot);
  }
  setPawn(i){this.index=i;this.draw();}
  setInspection(i){this.inspection=i;this.draw();}
  setPeriod(slot){this.slot=Math.max(0,periods.indexOf(slot));this.draw();}
  setCompanion(){} showFilm(){} async playDice(){}
  async walk(from,steps){this.setPawn((from+steps)%24);}
  captureAt(p){const c=document.createElement('canvas');c.width=800;c.height=566;this.paint(c,p.tile,Math.max(0,periods.indexOf(p.slot)),true);return c.toDataURL('image/jpeg',.86);}
  dispose(){this.dead=true;this.stamps.onload=null;this.observer.disconnect();this.canvas.remove();}
}
