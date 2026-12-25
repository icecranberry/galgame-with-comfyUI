export const tau = Math.PI * 2;
export const fract = v => v - Math.floor(v);
export const seed = i => fract(917.32 * Math.sin(i * 17.37 + 4.8));
export const ease = t => t * t * (3 - 2 * t);

export function glow(ctx, x, y, radius, color, alpha) {
  if (alpha <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(.46, color + '62');
  g.addColorStop(1, color + '00');
  ctx.globalAlpha = Math.min(1, alpha);
  ctx.fillStyle = g;
  ctx.fillRect(x-radius, y-radius, 2*radius, 2*radius);
}



export function pool(ctx, x, y, rx, ry, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  glow(ctx, 0, 0, rx, color, alpha);
  ctx.restore();
}

export function star(ctx, x, y, r, color, alpha) {
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(x, y-r);
  ctx.lineTo(x+r*.21, y-r*.2);
  ctx.lineTo(x+r, y);
  ctx.lineTo(x+r*.21, y+r*.2);
  ctx.lineTo(x, y+r);
  ctx.lineTo(x-r*.21, y+r*.2);
  ctx.lineTo(x-r, y);
  ctx.lineTo(x-r*.21, y-r*.2);
  ctx.closePath();
  ctx.fill();
}
