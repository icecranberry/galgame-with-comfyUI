// Local light-space drawing, shared by the editor, scene sources and spell impacts.
// The caller owns clipping to walls and the scene, as well as the blend mode.
const tau = Math.PI * 2;
export const lightStyles = {
  '': '常亮', torch: '烛火', pulse: '脉动', sunburst: '星芒', vortex: '旋涡', wave: '涟漪',
  ghost: '幽光', starlight: '星尘', hexa: '六角穹顶',
};

export function glow(ctx, x, y, radius, color, strength) {
  if (radius <= 0 || strength <= 0) return;
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, '#fffefa');
  light.addColorStop(.09, color);
  light.addColorStop(.38, color + '6a');
  light.addColorStop(1, color + '00');
  ctx.globalAlpha = Math.min(1, strength);
  ctx.fillStyle = light;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function ghost(ctx, color, time, amount) {
  const veil = ctx.createLinearGradient(0, .32, 0, -.76);
  veil.addColorStop(0, color + '00');
  veil.addColorStop(.28, '#ffffff');
  veil.addColorStop(.55, color + 'aa');
  veil.addColorStop(1, color + '00');
  for (let i = -2; i <= 2; i++) {
    const phase = time * .86 + i * 2.3;
    const x = i * .21 + .1 * Math.sin(phase);
    const y = .05 + .19 * Math.cos(phase * 1.3);
    const sway = .26 * Math.sin(phase - 1.4);
    const tip = x + .18 * Math.cos(phase - 2.7);
    const light = amount * (.74 + .24 * Math.cos(phase));
    glow(ctx, x, y, .28, color, light);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - .23, y - .2, x + sway, -.48, tip, -.76);
    ctx.bezierCurveTo(x + sway + .27, -.48, x - .05, y - .25, x, y);
    ctx.fillStyle = ctx.strokeStyle = veil;
    ctx.globalAlpha = light * .64;
    ctx.fill();
    ctx.lineWidth = .009;
    ctx.stroke();
  }
}

// Stable positions keep the same constellations when paused, zoomed or reversed.
const stars = Array.from({ length: 27 }, (_, i) => {
  const angle = i * 2.399963; // Golden angle
  const radius = Math.sqrt((i + 1) / 27) * .85;
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, phase: angle * 2, speed: 1 + i % 5 * .23 };
});

function starlight(ctx, color, time, amount) {
  ctx.rotate(time * .045);
  for (const { x, y, phase, speed } of stars) {
    const peak = (.5 + .5 * Math.sin(time * speed + phase)) ** 3;
    const size = .016 + peak * .094;
    if (peak > .25) glow(ctx, x, y, size * 1.3, color, amount * (peak - .25));
    ctx.fillStyle = '#f5fcff';
    ctx.globalAlpha = amount * (.34 + peak * .66);
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.quadraticCurveTo(x + size * .04, y - size * .06, x + size * .67, y);
    ctx.quadraticCurveTo(x + size * .04, y + size * .06, x, y + size);
    ctx.quadraticCurveTo(x - size * .04, y + size * .06, x - size * .67, y);
    ctx.quadraticCurveTo(x - size * .04, y - size * .06, x, y - size);
    ctx.fill();
  }
}

// Project the lattice once. Each cell contributes three edges, sharing the
// other half with its neighbours. Only the light moving across it is animated.
function buildDome() {
  const path = new Path2D();
  const size = .16;
  for (let column = -5; column <= 5; column++) {
    for (let row = -5; row <= 5; row++) {
      const cx = column * size * 1.5;
      const cy = (row + column % 2 * .5) * size * Math.sqrt(3);
      if (cx * cx + cy * cy > 1.4) continue;
      for (let i = 0; i <= 3; i++) {
        const x = cx + size * Math.cos(i * tau / 6);
        const y = cy + size * Math.sin(i * tau / 6);
        const scale = Math.max(1, 1.4 - .4 * (x * x + y * y));
        if (i === 0) path.moveTo(x * scale, y * scale);
        else path.lineTo(x * scale, y * scale);
      }
    }
  }
  return path;
}

let dome;
function hexa(ctx, color, time, amount) {
  dome ??= buildDome();
  const pulse = .5 + .35 * Math.sin(time * 1.35);
  const energy = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  energy.addColorStop(0, color + '00');
  energy.addColorStop(pulse - .14, color + '58');
  energy.addColorStop(pulse, '#ffffff');
  energy.addColorStop(pulse + .14, color + '70');
  energy.addColorStop(1, color + '00');
  ctx.strokeStyle = energy;
  ctx.globalAlpha = amount * .22;
  ctx.lineWidth = .042;
  ctx.stroke(dome);
  ctx.globalAlpha = amount;
  ctx.lineWidth = .01;
  ctx.stroke(dome);
}

export function radiance(ctx, type, color, r, time, amount) {
  if (!amount || !r) return;
  ctx.save();
  ctx.scale(r, r);
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  if (type === 'ghost') ghost(ctx, color, time, amount);
  else if (type === 'starlight') starlight(ctx, color, time, amount);
  else if (type === 'hexa') hexa(ctx, color, time, amount);
  else if (type === 'wave') {
    for (let i = 0; i < 4; i++) {
      const u = ((time * .29 + i / 4) % 1 + 1) % 1;
      const radius = .04 + u * .95;
      ctx.globalAlpha = amount * Math.sin(u * Math.PI) * (1 - u);
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, tau);
      ctx.lineWidth = .024;
      ctx.stroke();
      ctx.lineWidth = .006;
      ctx.beginPath();
      ctx.arc(0, 0, radius - .033, 0, tau);
      ctx.stroke();
    }
  } else if (type === 'sunburst') {
    const beam = ctx.createLinearGradient(0, 0, 1, 0);
    beam.addColorStop(0, '#ffffff');
    beam.addColorStop(.23, color + 'b4');
    beam.addColorStop(1, color + '00');
    ctx.fillStyle = beam;
    ctx.rotate(time * .11);
    for (let i = 0; i < 24; i++) {
      ctx.rotate(tau / 24);
      const w = .014 + (i % 3) * .039;
      ctx.globalAlpha = amount * (.41 + .29 * Math.sin(i * 2.8 + time * .9));
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(1, -w);
      ctx.lineTo(1, w);
      ctx.fill();
    }
  } else if (type === 'vortex') {
    ctx.rotate(-time * .68);
    for (let i = 0; i < 7; i++) {
      ctx.rotate(tau / 7);
      ctx.beginPath();
      ctx.moveTo(.04, 0);
      ctx.bezierCurveTo(.18, .09, .61, -.05, .52, -.74);
      ctx.bezierCurveTo(.56, -.19, .14, -.08, .04, 0);
      ctx.fillStyle = color;
      ctx.globalAlpha = amount * (.23 + .09 * Math.sin(time * 2 + i));
      ctx.fill();
      ctx.lineWidth = .006;
      ctx.stroke();
      const u = ((time * .36 + i * .38) % 1 + 1) % 1;
      const v = 1 - u;
      glow(ctx, .04*v**3 + .54*v*v*u + 1.83*v*u*u + .52*u**3,
        .27*v*v*u - .15*v*u*u - .74*u**3, .057, color, amount * Math.sin(u * Math.PI));
    }
  }
  ctx.restore();
}

// Draw the path in screen pixels to retain fine detail at any zoom level.
export function cast(ctx, origin, dest, scale, kind, color, t) {
  const dx = (dest.x - origin.x) * scale, dy = (dest.y - origin.y) * scale;
  const length = Math.hypot(dx, dy);
  if (length < 1) return;
  ctx.save();
  ctx.translate(origin.x, origin.y);
  ctx.scale(1 / scale, 1 / scale);
  ctx.rotate(Math.atan2(dy, dx));
  ctx.lineJoin = ctx.lineCap = 'round';
  const fade = Math.min(1, (1 - t) * 3);
  if (kind === 'storm') {
    // Hold each branching path for several frames. No RNG is consumed by drawing.
    let seed = (Math.floor(t*5)+1)*374761393 ^ Math.round(dx*31+dy*79);
    const noise = () => {
      seed ^= seed<<13;
      seed ^= seed>>>17;
      seed ^= seed<<5;
      return (seed>>>0)/4294967296;
    };
    const bolt = new Path2D(), forks = new Path2D();
    function arc(path,x,y,u,v,depth,strength) {
      if (!depth) return path.lineTo(u,v);
      const mx = (x+u)/2 + (noise()-.5)*strength*.32;
      const my = (y+v)/2 + (noise()-.5)*strength;
      arc(path,x,y,mx,my,depth-1,strength*.62);
      if (path===bolt && depth>1 && noise()<.31) {
        const span = Math.min(length*.14,24+noise()*65);
        const endY = my+(noise()<.5 ? -1 : 1)*span;
        forks.moveTo(mx,my);
        arc(forks,mx,my,mx+span*.73,endY,3,span*.56);
      }
      arc(path,mx,my,u,v,depth-1,strength*.62);
    }
    bolt.moveTo(0,0);
    arc(bolt,0,0,length,0,Math.min(6,Math.max(2,Math.ceil(Math.log2(length/13)))),Math.min(94,length*.21));
    for (const [width,alpha] of [[23,.055],[11,.14],[5,.42],[1.8,1]]) {
      ctx.strokeStyle = width<2 ? '#ffffff' : color;
      ctx.lineWidth = width;
      ctx.globalAlpha = alpha*fade;
      ctx.stroke(bolt);
      ctx.lineWidth = width*.47;
      ctx.globalAlpha *= .54;
      ctx.stroke(forks);
    }
  } else {
    const head = Math.min(1, t * 1.45);
    const height = Math.min(58, length * .22);
    for (let i = 22; i >= 0; i--) {
      const u = head - i * .018;
      if (u < 0) continue;
      const x = length * u, y = -height * Math.sin(u * Math.PI);
      const weight = (1 - i / 23) * fade;
      glow(ctx, x, y, (kind === 'fire' ? 29 : 17) * weight, color, .62 * weight);
      ctx.globalAlpha = weight;
      ctx.fillStyle = i === 0 ? '#ffffff' : color;
      if (kind === 'frost') {
        ctx.beginPath();
        ctx.moveTo(x + 12, y);
        ctx.lineTo(x - 8, y - 4 * weight);
        ctx.lineTo(x - 8, y + 4 * weight);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(x, y + Math.sin(u * 42 + t * 9) * i * .67, 3.1 * weight, 0, tau);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}
