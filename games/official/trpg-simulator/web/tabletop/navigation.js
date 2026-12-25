import { blocks, intersection } from './vision.js';

const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
function separation(p,a,b) {
  const dx = b.x-a.x, dy = b.y-a.y;
  const t = Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy || 1)));
  return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);
}

// Use circular footprints so sliding alongside an obstacle is allowed, but
// clipping the end of a wall or squeezing between occupied squares is not.
export function traversal(token) {
  const { scene, tokens } = canvas;
  const radius = Math.min(token.w,token.h)/2;
  const walls = scene.walls.filter(w => blocks(w,'move')).map(w => ({
    w, a:{ x:w.c[0], y:w.c[1] }, b:{ x:w.c[2], y:w.c[3] },
  }));
  const occupied = tokens.placeables.filter(t => t !== token && t.visible && !t.document.hidden)
    .map(t => ({ ...t.center, gap:radius+Math.min(t.w,t.h)/2 }));
  return (from,to) => {
    if (to.x < token.w/2 || to.y < token.h/2 || to.x > scene.width-token.w/2 || to.y > scene.height-token.h/2) return false;
    if (canvas.visibility.active) {
      const steps = Math.ceil(distance(from,to)/(canvas.grid.size*.5));
      for (let i=1;i<=steps;i++) {
        if (!canvas.visibility.testVisibility({ x:from.x+(to.x-from.x)*i/steps,y:from.y+(to.y-from.y)*i/steps })) return false;
      }
    }
    for (const p of occupied) if (separation(p,from,to) < p.gap-.001) return false;
    for (const { w,a,b } of walls) {
      if (Math.min(from.x,to.x)-radius > Math.max(a.x,b.x) || Math.max(from.x,to.x)+radius < Math.min(a.x,b.x) ||
          Math.min(from.y,to.y)-radius > Math.max(a.y,b.y) || Math.max(from.y,to.y)+radius < Math.min(a.y,b.y)) continue;
      if (intersection(from,to,w)<1 || Math.min(separation(a,from,to),separation(b,from,to),
        separation(from,a,b),separation(to,a,b)) < radius-.001) return false;
    }
    return true;
  };
}

// Binary min heap. A stale candidate can be discarded when popped.
function push(queue,node) {
  let i = queue.length;
  while (i>0) {
    const parent = (i-1)>>1;
    if (queue[parent].f <= node.f) break;
    queue[i] = queue[parent];
    i = parent;
  }
  queue[i] = node;
}
function pop(queue) {
  const head = queue[0], end = queue.pop();
  if (queue.length) {
    let i = 0;
    while (i*2+1 < queue.length) {
      let next = i*2+1;
      if (queue[next+1]?.f < queue[next].f) next++;
      if (queue[next].f >= end.f) break;
      queue[i] = queue[next];
      i = next;
    }
    queue[i] = end;
  }
  return head;
}

export function neighbours(node,grid,token) {
  const points = [];
  const step = grid.isGridless ? grid.size/2 : grid.size;
  const offset = grid.getOffset({ x:node.x-token.w/2+grid.sizeX/2, y:node.y-token.h/2+grid.sizeY/2 });
  for (let i=-1;i<=1;i++) for (let j=-1;j<=1;j++) {
    if (grid.isGridless) {
      if (i || j) points.push({ x:node.x+j*step,y:node.y+i*step });
      continue;
    }
    const corner = grid.getTopLeftPoint({ i:offset.i+i,j:offset.j+j });
    const point = { x:corner.x+token.w/2,y:corner.y+token.h/2 };
    const d = distance(node,point);
    if (d>.001 && (!grid.isHexagonal || d<=step+.001)) points.push(point);
  }
  return points;
}

export function approachPath(token,site,sites,{reach=canvas.grid.size*2,compact=true,accept}={}) {
  const grid = canvas.grid, clear = traversal(token);
  const start = { ...token.center,g:0,f:0 };
  const queue = [start], best = new Map();
  const key = p => Math.round(p.x*1000)+','+Math.round(p.y*1000);
  best.set(key(start),0);
  const until = performance.now()+80;
  for (let n=0;queue.length && n<4096;n++) {
    if (n%32===0 && performance.now()>until) break;
    const node = pop(queue);
    if (node.g > best.get(key(node))) continue;
    if ((accept ? accept(node) : distance(node,site)<=reach && !token.checkCollision(site,{ origin:node,type:'sight' }) &&
        !token.checkCollision(site,{ origin:node })) &&
        (node===start || !sites.some(s => distance(node,s)<Math.min(token.w,token.h)*.85))) {
      const points = [];
      for (let p=node;p;p=p.parent) points.unshift({ x:p.x,y:p.y });
      // Collapse straight runs without skipping turns or region crossings.
      for (let i=points.length-2;compact && i>0;i--) {
        if (separation(points[i],points[i-1],points[i+1])<.001 && clear(points[i-1],points[i+1])) points.splice(i,1);
      }
      if (points.length>101) return;
      return { points, distance:grid.measurePath(points).distance };
    }
    for (const next of neighbours(node,grid,token)) {
      const g = node.g+distance(node,next), id = key(next);
      if ((best.get(id) ?? Infinity)<=g+.0001 || !clear(node,next)) continue;
      best.set(id,g);
      push(queue,{ ...next,parent:node,g,f:g+Math.max(0,distance(next,site)-reach) });
    }
  }
}

// Recheck each segment after the preceding move has been saved. Another
// player can move into the route or close a door during the animation.
export async function followApproach(token, points, active) {
  while (points.length > 1) {
    const [from, to] = points;
    if (game.paused || canvas.scene !== token.document.parent || !active() || !token.visible ||
        token.destroyed || Math.hypot(token.center.x-from.x, token.center.y-from.y) > .01 ||
        !traversal(token)(from,to)) throw new Error('路线已变化，移动停止。');
    if (!await token.document.move({ x:to.x-token.w/2, y:to.y-token.h/2 }, { intermediateStep:points.length>2 })) throw new Error('移动已停止。');
    points.shift();
  }
}

export function paintPath(ctx,points,scale,seconds) {
  ctx.save();
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.beginPath();
  for (const p of points) ctx.lineTo(p.x,p.y);
  ctx.strokeStyle = '#072637d9';
  ctx.lineWidth = 8/scale;
  ctx.stroke();
  ctx.strokeStyle = '#69faeb';
  ctx.shadowBlur = 9;
  ctx.shadowColor = '#30c8ff';
  ctx.lineWidth = 2.5/scale;
  ctx.setLineDash([9/scale,6/scale]);
  ctx.lineDashOffset = -(seconds ?? 0)*28/scale;
  ctx.stroke();
  ctx.setLineDash([]);
  for (const p of points.slice(1)) {
    ctx.beginPath();
    ctx.arc(p.x,p.y,(p===points.at(-1) ? 10+2*Math.sin((seconds ?? 0)*4) : 4)/scale,0,2*Math.PI);
    ctx.fillStyle = '#143345';
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
