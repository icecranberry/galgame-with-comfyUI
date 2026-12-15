import { BaseGrid } from './grid.js';
import { intersection } from './vision.js';

export function tokenPosition(token) {
  const { x = 0, y = 0, width = 1, height = 1, elevation = 0, level = null } = token;
  return { x, y, width, height, elevation, level };
}

export function tokenCenter(position, scene) {
  const grid = new BaseGrid(scene.grid);
  return { x: position.x + position.width * grid.sizeX / 2, y: position.y + position.height * grid.sizeY / 2,
    elevation: position.elevation, level: position.level };
}

function geometry(shape) {
  const { type, x, y, width, height, radiusX, radiusY, points } = shape;
  const angle = (shape.rotation || 0) * Math.PI / 180;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  if (type === 'ellipse') {
    if (!(radiusX > 0 && radiusY > 0)) return;
    const local = p => ({ x: ((p.x - x) * cos + (p.y - y) * sin) / radiusX,
      y: (-(p.x - x) * sin + (p.y - y) * cos) / radiusY });
    return {
      center: { x, y },
      contains(point) {
        const p = local(point);
        return p.x * p.x + p.y * p.y <= 1;
      },
      cuts(start, end, split) {
        const a = local(start), b = local(end);
        const dx = b.x - a.x, dy = b.y - a.y;
        const length = dx * dx + dy * dy, dot = a.x * dx + a.y * dy;
        const disc = dot * dot - length * (a.x * a.x + a.y * a.y - 1);
        if (!length || disc < -Number.EPSILON * 8 * (1 + dot * dot)) return;
        // Split tangencies as well. Otherwise a segment whose midpoint
        // touches the ellipse can be mistaken for an entire interval inside.
        if (Math.abs(disc) <= Number.EPSILON * 8 * (1 + dot * dot)) return split(-dot / length);
        split((-dot - Math.sqrt(disc)) / length);
        split((-dot + Math.sqrt(disc)) / length);
      },
      draw(path, winding = 1) {
        path.moveTo(x + radiusX * cos, y + radiusX * sin);
        path.ellipse(x, y, radiusX, radiusY, angle, 0, winding * 2 * Math.PI, winding < 0);
      },
    };
  }
  const vertices = [];
  if (type === 'rectangle') {
    const cx = x + width / 2, cy = y + height / 2;
    for (const [u, v] of [[-1,-1], [1,-1], [1,1], [-1,1]]) {
      vertices.push({ x: cx + (u * width * cos - v * height * sin) / 2, y: cy + (u * width * sin + v * height * cos) / 2 });
    }
  } else if (type === 'polygon' && Array.isArray(points)) {
    for (let i = 0; i < points.length - 1; i += 2) vertices.push({ x: points[i], y: points[i + 1] });
  }
  if (vertices.length < 3) return;
  const edges = vertices.map((a, index) => {
    const b = vertices[(index + 1) % vertices.length];
    return { c: [a.x, a.y, b.x, b.y] };
  });
  return {
    center: { x: vertices.reduce((s, p) => s + p.x, 0) / vertices.length, y: vertices.reduce((s, p) => s + p.y, 0) / vertices.length },
    contains(point) {
      let inside = false;
      for (const { c: [x1, y1, x2, y2] } of edges) {
        if ((y1 > point.y) !== (y2 > point.y) && point.x < x1 + (point.y - y1) * (x2 - x1) / (y2 - y1)) inside = !inside;
      }
      return inside;
    },
    cuts(start, end, split) { for (const edge of edges) split(intersection(start, end, edge)); },
    draw(path, winding) {
      let outline = vertices;
      if (winding) {
        const area = edges.reduce((sum, { c: [x1,y1,x2,y2] }) => sum + x1 * y2 - x2 * y1, 0);
        if (winding * area < 0) outline = [...vertices].reverse();
      }
      path.moveTo(outline[0].x, outline[0].y);
      for (const point of outline.slice(1)) path.lineTo(point.x, point.y);
      path.closePath();
    },
  };
}

// Use identical outlines for the map renderer, containment and swept paths.
// Overlapping positive shapes are a union. Holes subtract from the union.
export function regionGeometry(region) {
  const outer = [], holes = [];
  for (const shape of region.shapes || []) {
    const part = geometry(shape);
    if (part) (shape.hole ? holes : outer).push(part);
  }
  const parts = [...outer, ...holes];
  const bottom = region.elevation?.bottom ?? -Infinity, top = region.elevation?.top ?? Infinity;
  const contains = point => (point.elevation == null || (point.elevation >= bottom && point.elevation <= top)) &&
    outer.some(part => part.contains(point)) && !holes.some(part => part.contains(point));
  return {
    contains,
    center: outer.map(part => part.center).find(contains),
    path() {
      const path = new Path2D();
      for (const part of parts) part.draw(path);
      return path;
    },
    // Intersect one inverse clip per outer shape. Nonzero winding is zero
    // only under that roof (+1 -1), and positive in any of its holes.
    exteriorClips(width, height) {
      const base = new Path2D();
      base.rect(0, 0, width, height);
      for (const hole of holes) hole.draw(base, 1);
      return outer.map(part => {
        const path = new Path2D(base);
        part.draw(path, -1);
        return path;
      });
    },
    transitions(start, end) {
      const splits = new Set([0, 1]);
      const split = t => { if (t > 0 && t < 1) splits.add(t); };
      for (const part of parts) part.cuts(start, end, split);
      const dz = end.elevation - start.elevation;
      if (dz) for (const z of [bottom, top]) split((z - start.elevation) / dz);
      const stops = [...splits].sort((a,b) => a-b);
      const changes = [];
      let inside = contains(start);
      const test = (t, point) => {
        const now = contains(point);
        if (inside !== now) changes.push({ t, enter: now });
        inside = now;
      };
      for (let i = 1; i < stops.length; i++) {
        const a = stops[i - 1], b = stops[i];
        if (b - a < 1e-9) continue;
        const t = (a + b) / 2;
        test(a, { x: start.x + (end.x - start.x) * t, y: start.y + (end.y - start.y) * t, elevation: start.elevation + dz * t });
      }
      test(1, end);
      return changes;
    },
  };
}
