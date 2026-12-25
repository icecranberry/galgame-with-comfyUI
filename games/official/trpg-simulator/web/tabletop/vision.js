import { Hooks } from './core.js';

export function intersection(start, end, wall) {
  const [ax, ay, bx, by] = wall.c;
  const dx = end.x - start.x, dy = end.y - start.y;
  const determinant = dx * (by - ay) - dy * (bx - ax);
  if (!determinant) return 1;
  const along = ((ax - start.x) * (by - ay) - (ay - start.y) * (bx - ax)) / determinant;
  const across = ((ax - start.x) * dy - (ay - start.y) * dx) / determinant;
  return along >= 0 && along <= 1 && across >= 0 && across <= 1 ? along : 1;
}

export function blocks(wall, type) {
  return !(wall.door && wall.ds === CONST.WALL_DOOR_STATES.OPEN) && wall[type] !== 0;
}

export function doorCenter(wall) {
  const [x, y, endX, endY] = wall.c;
  return { x: (x + endX) / 2, y: (y + endY) / 2 };
}

export function sightPolygon(point, radius, walls, angle = 360, rotation = 0) {
  const path = new Path2D();
  const start = (rotation + 90 - angle / 2) * Math.PI / 180;
  const span = angle * Math.PI / 180;
  if (angle < 360) path.moveTo(point.x, point.y);
  const steps = Math.ceil(angle / 360 * 128);
  const angles = Array.from({ length: steps + 1 }, (_, step) => start + span * step / steps);
  for (const wall of walls) {
    for (const offset of [0, 2]) {
      const a = Math.atan2(wall.c[offset + 1] - point.y, wall.c[offset] - point.x);
      const relative = ((a - start) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
      if (relative <= span) angles.push(start + Math.max(0, relative - .00001), start + Math.min(span, relative + .00001));
    }
  }
  for (const angle of angles.sort((left, right) => left - right)) {
    const dx = Math.cos(angle) * radius, dy = Math.sin(angle) * radius;
    const end = { x: point.x + dx, y: point.y + dy };
    let ratio = 1;
    for (const wall of walls) ratio = Math.min(ratio, intersection(point, end, wall));
    path.lineTo(point.x + dx * ratio, point.y + dy * ratio);
  }
  path.closePath();
  return path;
}

export class CanvasVisibility {
  constructor() {
    this.preview = false;
    this.explored = {};
    this.mask = document.createElement('canvas');
    this.hitTest = document.createElement('canvas').getContext('2d');
  }
  get active() {
    return this.preview || (!game.user.isGM && canvas.scene?.tokenVision);
  }
  get key() { return canvas.scene.id + ':' + game.userId; }
  reset() {
    return game.commit(() => { delete this.explored[this.key]; });
  }
  refresh() {
    const { scene, grid, tokens } = canvas;
    this.useLighting = Boolean(scene.getFlag('linshe', 'lightVision'));
    canvas.effects.visionSources.clear();
    this.walls = scene.walls.filter(wall => blocks(wall, 'sight'));
    this.sources = [];
    if (this.active) {
      const selection = tokens.controlled.length ? tokens.controlled : tokens.placeables;
      for (const token of selection) {
        if (!token.actor?.isOwner || token.document.sight?.enabled === false || token.document.hidden) continue;
        const range = token.document.sight?.range || scene.getFlag('linshe', 'visionRange') || grid.distance * 6;
        const radius = range / grid.distance * grid.size;
        const origin = token.displayCenter;
        const angle = Math.clamp(Number(token.document.sight?.angle) || 360, 1, 360);
        const path = sightPolygon(origin, radius, this.walls, angle, token.document.rotation || 0);
        const source = { origin, radius, path, angle, object: token, active: true, shape: path, sourceId: token.sourceId };
        this.sources.push(source);
        canvas.effects.visionSources.set(token.sourceId, source);
      }
    }
    this.refreshLighting();
    Hooks.callAll('sightRefresh', this);
  }
  refreshLighting() {
    const { tokens, environment, effects } = canvas;
    const dark = this.useLighting && !environment.globalLightSource.active ? environment.darknessLevel : 0;
    for (const source of this.sources) {
      const { radius } = source;
      const near = Math.min(radius, canvas.grid.size * 1.2);
      source.near = radius - (radius - near) * dark;
    }
    if (this.useLighting) for (const emitter of effects.allSources()) emitter.locate();
    for (const token of tokens.placeables) token.visible = this.testVisibility(token.displayCenter);
    if ([...game.user.targets].some(token => !token.visible)) {
      game.user.updateTokenTargets([...game.user.targets].filter(token => token.visible).map(token => token.id));
    }
  }
  illuminated(point, source, distance) {
    if (!this.useLighting || distance <= canvas.grid.size * .5) return true;
    return !canvas.effects.testInsideDarkness(point) && (distance <= source.near || canvas.effects.testInsideLight(point));
  }
  testVisibility(point, { tolerance = 0 } = {}) {
    if (!this.active) return true;
    return this.sources.some(source => {
      const { origin, radius, path, angle } = source;
      const distance = Math.hypot(point.x - origin.x, point.y - origin.y);
      return distance <= radius + tolerance && (!distance || angle === 360 || this.hitTest.isPointInPath(path, point.x, point.y)) &&
        !this.walls.some(wall => intersection(origin, point, wall) < .99999) && this.illuminated(point, source, distance);
    });
  }
  remember() {
    if (!this.active || canvas.scene.fog?.exploration === false) return;
    const { width, height } = canvas.scene;
    const step = Math.max(10, Math.ceil(Math.max(width, height) / 240));
    const columns = Math.ceil(width / step);
    const visited = new Set(this.explored[this.key]?.cells);
    for (const source of this.sources) {
      const { origin, radius, path } = source;
      const left = Math.max(0, Math.floor((origin.x - radius) / step));
      const top = Math.max(0, Math.floor((origin.y - radius) / step));
      for (let x = left; x * step < Math.min(width, origin.x + radius); x++) {
        for (let y = top; y * step < Math.min(height, origin.y + radius); y++) {
          const point = { x: (x + .5) * step, y: (y + .5) * step };
          if (this.hitTest.isPointInPath(path, point.x, point.y) &&
              this.illuminated(point, source, Math.hypot(point.x - origin.x, point.y - origin.y))) visited.add(y * columns + x);
        }
      }
    }
    this.explored[this.key] = { step, columns, cells: [...visited] };
  }
  paint(context) {
    if (!this.active) return;
    const { width, height } = canvas.scene;
    if (this.mask.width !== context.canvas.width) this.mask.width = context.canvas.width;
    if (this.mask.height !== context.canvas.height) this.mask.height = context.canvas.height;
    const mask = this.mask.getContext('2d');
    mask.resetTransform();
    mask.clearRect(0, 0, this.mask.width, this.mask.height);
    mask.setTransform(context.getTransform());
    mask.fillStyle = '#111d20';
    mask.fillRect(0, 0, width, height);
    mask.globalCompositeOperation = 'destination-out';
    const memory = this.explored[this.key];
    if (memory && canvas.scene.fog?.exploration !== false) {
      mask.globalAlpha = .38;
      const { step, columns } = memory;
      for (const cell of memory.cells) mask.fillRect(cell % columns * step, Math.floor(cell / columns) * step, step, step);
      mask.globalAlpha = 1;
    }
    for (const { origin, radius, path, near } of this.sources) {
      if (near === radius) mask.fill(path);
      else {
        mask.save();
        mask.clip(path);
        mask.beginPath();
        mask.arc(origin.x, origin.y, near, 0, Math.PI * 2);
        mask.fill();
        for (const light of canvas.effects.lightSources) mask.fill(light.shape);
        mask.restore();
      }
    }
    if (this.useLighting && canvas.effects.darknessSources.size) {
      mask.globalCompositeOperation = 'source-over';
      for (const dark of canvas.effects.darknessSources) mask.fill(dark.shape);
      mask.globalCompositeOperation = 'destination-out';
      for (const { path, origin, radius } of this.sources) {
        mask.save();
        mask.clip(path);
        mask.beginPath();
        mask.arc(origin.x, origin.y, Math.min(radius, canvas.grid.size * .5), 0, Math.PI * 2);
        mask.fill();
        mask.restore();
      }
    }
    mask.globalCompositeOperation = 'source-over';
    context.save();
    context.resetTransform();
    context.drawImage(this.mask, 0, 0);
    context.restore();
  }
}
