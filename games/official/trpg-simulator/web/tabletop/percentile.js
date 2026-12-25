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
