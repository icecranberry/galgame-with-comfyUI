// A transient instrument for completed public percentile checks. It reads the
// system result, never evaluates dice and is not replayed on world restore.
const tau = Math.PI * 2;
const degrees = value => tau * value / 100 - Math.PI / 2;
let active;
export function showChapter(episode) {
  if (document.hidden) return;
  active?.remove();
  const map = document.querySelector('#map');
  const banner = active = document.createElement('canvas');
  banner.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:8';
  banner.setAttribute('aria-hidden','true');
  map.append(banner);
  const width = map.clientWidth, height = map.clientHeight;
  const ratio = Math.min(devicePixelRatio,2);
  banner.width = width*ratio;
  banner.height = height*ratio;
  const ctx = banner.getContext('2d');
  ctx.scale(ratio,ratio);
  ctx.translate(width/2,height/2);
  const count = episode.found.length, risk = episode.danger;
  const end = episode.state !== '调查中';
  const accent = risk===3 ? '#ff855b' : count===3 ? '#83ffe2' : '#ffdc99';
  const headline = end ? episode.state : count+risk ? '调查进展' : '案件开启';
  const start = performance.now();
  const span = Math.min(width*.44,410);
  function frame(now) {
    const moving = canvas.environment.cycle;
    const t = moving ? (now-start)/1000 : 1;
    if (!banner.isConnected || t>4.2 || document.hidden) return banner.remove();
    ctx.clearRect(-width/2,-height/2,width,height);
    ctx.save();
    ctx.globalAlpha = Math.min(1,t*3,(4.2-t)*1.8);
    const shade = ctx.createLinearGradient(0,-190,0,190);
    for (const p of [0,.3,.7,1]) shade.addColorStop(p,p===0 || p===1 ? '#05101c00' : '#05101cef');
    ctx.fillStyle = shade;
    ctx.fillRect(-width/2,-190,width,380);
    ctx.shadowColor = accent;
    ctx.shadowBlur = 10;
    ctx.fillStyle = accent;
    for (let i=0;i<86;i++) {
      const p = (t*.14+i*.618)%1;
      const x = span*Math.sin(i*61.2+t*.046);
      const y = (p-.5)*330;
      if (Math.abs(y)<87) continue;
      ctx.save();
      ctx.globalAlpha *= Math.sin(p*Math.PI)*.82;
      ctx.fillRect(x,y,1+i%3,1+i%3);
      ctx.restore();
    }
    const length = span*(1-Math.exp(-4*t));
    const stripe = ctx.createLinearGradient(-span,0,span,0);
    stripe.addColorStop(0,accent+'00');
    stripe.addColorStop(.5,accent);
    stripe.addColorStop(1,accent+'00');
    ctx.strokeStyle = stripe;
    for (const sign of [-1,1]) {
      ctx.beginPath();
      ctx.moveTo(-length,sign*86);
      ctx.lineTo(length,sign*86);
      ctx.stroke();
      ctx.save();
      ctx.translate(0,sign*86);
      ctx.rotate(Math.PI/4+t*.42);
      ctx.strokeStyle = accent;
      ctx.strokeRect(-7,-7,14,14);
      ctx.fillRect(-3,-3,6,6);
      ctx.restore();
    }
    ctx.textAlign = 'center';
    ctx.font = 'bold 18px system-ui';
    ctx.fillText([...headline].join('　'),0,-48,span*1.7);
    ctx.fillStyle = '#fff4dd';
    ctx.font = 'bold 39px Georgia,"SimSun",serif';
    ctx.fillText(episode.title,0,14+10*Math.exp(-t*4),span*1.8);
    ctx.shadowBlur = 4;
    ctx.fillStyle = accent;
    ctx.font = '16px system-ui';
    ctx.fillText('线索　'+'◆'.repeat(count)+'◇'.repeat(3-count)+'　　 危机　'+'◆'.repeat(risk)+'◇'.repeat(3-risk),0,56,span*1.8);
    ctx.restore();
    if (moving) requestAnimationFrame(frame);
    else setTimeout(()=>banner.remove(),2200);
  }
  frame(start);
}
export function showPercentile({ total, threshold, grade, success, actor, label }) {
  if (document.hidden || !Number.isFinite(total) || !Number.isFinite(threshold)) return;
  active?.remove();
  const dial = active = document.createElement('canvas');
  dial.className = 'percentile';
  dial.setAttribute('aria-hidden','true');
  document.querySelector('#map').append(dial);
  const ratio = Math.min(window.devicePixelRatio,2);
  dial.width = dial.height = 440 * ratio;
  const c = dial.getContext('2d');
  c.scale(ratio,ratio);
  c.translate(220,220);
  const tint = success ? '#71ffdc' : '#ff996e';
  const gold = '#ffdc9c';
  function arc(radius,start,end,color,width) {
    c.beginPath();
    c.arc(0,0,radius,start,end);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function text(value,y,size,color,max=220) {
    c.font = '600 '+size+'px Georgia, "Microsoft YaHei", sans-serif';
    c.fillStyle = color;
    c.textAlign = 'center';
    c.fillText(value,0,y,max);
  }
  const start = performance.now();
  const shade = c.createRadialGradient(0,0,32,0,0,211);
  shade.addColorStop(0,'#0d162bfc');
  shade.addColorStop(.58,'#071928f5');
  shade.addColorStop(.75,'#092033b0');
  shade.addColorStop(1,'#05162100');
  function draw(now) {
    if (!dial.isConnected) return;
    const t = (now-start)/1000;
    if (t >= 3.6 || document.hidden) { dial.remove(); return; }
    const moving = canvas.environment.cycle;
    const progress = moving ? Math.min(1,t/.9) : 1;
    const ease = 1-(1-progress)**3;
    const impact = moving ? Math.max(0,1-Math.abs(t-.91)*2) : 0;
    dial.style.opacity = moving ? Math.min(1,t*6,(3.6-t)*2.4) : 1;
    c.clearRect(-220,-220,440,440);
    c.save();
    c.scale(.83+ease*.17,.83+ease*.17);
    c.fillStyle = shade;
    c.fillRect(-220,-220,440,440);
    arc(141,0,tau,'#e5be7770',1);
    arc(115,0,tau,'#ffe4a94a',1);
    arc(134,0,tau,'#d88b7245',5);
    arc(134,degrees(0),degrees(Math.clamp(threshold,0,100)*ease),'#4deac6aa',5);
    for(let i=0;i<100;i++) {
      c.save();
      c.rotate(i*tau/100);
      c.fillStyle = i%5 ? '#93cace70' : gold;
      c.fillRect(-.7,-130,1.4,i%5 ? 4 : 10);
      if (!(i%10)) {
        c.translate(0,-153);
        c.rotate(-i*tau/100);
        text(String(i || 100),4,11,gold);
      }
      c.restore();
    }
    const angle = degrees((100+total)*ease);
    c.shadowColor = tint;
    c.shadowBlur = 13+20*impact;
    arc(139,angle-.022,angle+.022,tint,21);
    arc(139,angle-.45,angle,tint+'a6',2);
    if (progress === 1) {
      for (let i=0;i<34 && moving;i++) {
        const p = ((t-.9)*.6+i*.137)%1;
        const a = i*2.4+p*.2;
        c.fillStyle = i%3 ? tint : gold;
        c.globalAlpha = Math.sin(Math.PI*p);
        c.fillRect(Math.cos(a)*(145+p*64),Math.sin(a)*(145+p*64),2,2);
      }
      c.globalAlpha = 1;
      text(String(total).padStart(2,'0'),17,66,tint);
      text(grade,54,20,tint);
    } else text('D100',13,35,gold);
    c.shadowBlur = 0;
    text(actor,-69,15,'#f0e3ce',147);
    text(label,-43,19,gold,174);
    text('目标值  '+threshold,84,13,'#b7ccd5');
    c.restore();
    if (moving) requestAnimationFrame(draw);
    else setTimeout(() => dial.remove(),1800);
  }
  requestAnimationFrame(draw);
}
