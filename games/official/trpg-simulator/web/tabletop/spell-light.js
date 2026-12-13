import { cast, glow, radiance } from './radiance.js';

const tau = Math.PI * 2;
function arc(ctx, r, start=0, end=tau) {
  ctx.beginPath();
  ctx.arc(0,0,r,start,end);
  ctx.stroke();
}

function reticle(ctx,r,scale,time,color) {
  ctx.save();
  ctx.strokeStyle = ctx.shadowColor = color;
  ctx.shadowBlur = 6;
  ctx.lineWidth = 1.5/scale;
  arc(ctx,r);
  ctx.rotate(time*.34);
  for (let i=0;i<12;i++) {
    ctx.rotate(tau/12);
    arc(ctx,r*.92,0,.34);
    ctx.beginPath();
    ctx.moveTo(r*.94,0);
    ctx.lineTo(r*.99,0);
    ctx.stroke();
  }
  ctx.rotate(-time*.83);
  ctx.lineWidth = 1/scale;
  ctx.globalAlpha *= .55;
  for (let i=0;i<2;i++) {
    ctx.rotate(tau/6);
    ctx.beginPath();
    for (let j=0;j<=3;j++) ctx.lineTo(r*.86*Math.cos(j*tau/3),r*.86*Math.sin(j*tau/3));
    ctx.stroke();
  }
  ctx.restore();
}

// Deterministic particle paths keep replay independent of dice and frame rate.
function burst(ctx,r,scale,u,color) {
  const fade = (1-u)**1.5;
  const wave = 1-(1-u)**5;
  glow(ctx,0,0,r*(.25+wave*1.22),color,fade);
  ctx.strokeStyle = color;
  ctx.lineWidth = (1+5*fade)/scale;
  ctx.globalAlpha = fade*.8;
  arc(ctx,r*wave);
  radiance(ctx,'sunburst',color,r*wave,u*3,fade*.76);
  for (let i=1;i<=96;i++) {
    const v = (i*37%97)/97;
    const t = u*(1+(i*23%91)/85);
    if (t>=1) continue;
    const angle = i*2.39996 + .45*t;
    const d = r*(.25+.75*v)*(1-(1-t)**3);
    const x = Math.cos(angle), y = Math.sin(angle);
    const drift = r*t*t*(.32-v*.6);
    ctx.globalAlpha = (1-t)**1.4;
    ctx.strokeStyle = i%4 ? color : '#fff4bd';
    ctx.lineWidth = (.8+2*v)/scale;
    ctx.beginPath();
    ctx.moveTo(x*d,y*d+drift);
    const tail = d*(.69+.28*t);
    ctx.lineTo(x*tail,y*tail+drift*.94);
    ctx.stroke();
  }
}

export function drawSpell(ctx,scale,s,elapsed,motion) {
  const {origin,point,radius,color,kind} = s;
  const aiming = elapsed == null;
  const time = motion ? performance.now()/1000 : 0;
  ctx.save();
  if (aiming) {
    ctx.strokeStyle = s.error ? '#ff5252' : color;
    ctx.setLineDash([6/scale,5/scale]);
    ctx.lineDashOffset = -time*20/scale;
    ctx.lineWidth = 2/scale;
    ctx.beginPath();
    ctx.moveTo(origin.x,origin.y);
    ctx.lineTo(point.x,point.y);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (motion && elapsed<510) {
    ctx.globalCompositeOperation = 'lighter';
    cast(ctx,origin,point,scale,kind,color,elapsed/510);
  }
  ctx.translate(point.x,point.y);
  if (aiming || !motion) {
    const tint = s.error ? '#ff5252' : color;
    ctx.fillStyle = tint+'24';
    ctx.beginPath();
    ctx.arc(0,0,radius,0,tau);
    ctx.fill();
    reticle(ctx,radius,scale,time,tint);
    if (aiming) {
      ctx.scale(1/scale,1/scale);
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#131723';
      ctx.fillStyle = '#fff7dc';
      const text = s.error || s.targets.length+' 个目标 · '+s.formula;
      ctx.strokeText(text,0,-24);
      ctx.fillText(text,0,-24);
    }
  } else {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.max(0,1-elapsed/1100);
    reticle(ctx,radius,scale,elapsed/220,color);
    if (elapsed>=510) burst(ctx,radius,scale,(elapsed-510)/1390,color);
  }
  ctx.restore();
}
