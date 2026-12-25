export const gridTypes = { GRIDLESS: 0, SQUARE: 1, HEXODDR: 2, HEXEVENR: 3, HEXODDQ: 4, HEXEVENQ: 5 };
export const templateTypes = { circle: '圆形', cone: '锥形', ray: '直线', rect: '矩形' };

export class BaseGrid {
  constructor({ type = 1, size = 80, distance = 1.5, units = '' } = {}) {
    this.type = type;
    this.size = Math.max(10, Number(size) || 80);
    this.distance = Math.max(.001, Number(distance) || 1.5);
    this.units = units;
  }
  get isGridless() { return this.type === 0; }
  get isSquare() { return this.type === 1; }
  get isHexagonal() { return this.type >= 2; }
  get columns() { return this.type >= 4; }
  get sizeX() { return this.isHexagonal && this.columns ? 2 * this.size / Math.sqrt(3) : this.size; }
  get sizeY() { return this.isHexagonal && !this.columns ? 2 * this.size / Math.sqrt(3) : this.size; }
  getTopLeftPoint({ i, j, x, y }) {
    if (i == null) return this.isGridless ? { x, y } : this.getTopLeftPoint(this.getOffset({ x, y }));
    if (!this.isHexagonal) return { x: j * this.size, y: i * this.size };
    const shift = (((this.columns ? j : i) + (this.type % 2)) & 1) * .5;
    return this.columns ? { x: j * this.sizeX * .75, y: (i + shift) * this.size } :
      { x: (j + shift) * this.size, y: i * this.sizeY * .75 };
  }
  getCenterPoint(point) {
    if (this.isGridless && point.x != null) return { x: point.x, y: point.y };
    const corner = this.getTopLeftPoint(point);
    return { x: corner.x + this.sizeX / 2, y: corner.y + this.sizeY / 2 };
  }
  getOffset({ x, y }) {
    if (!this.isHexagonal) return { i: Math.floor(y / this.size), j: Math.floor(x / this.size) };
    const row = Math.floor(y / (this.sizeY * (this.columns ? 1 : .75)));
    const column = Math.floor(x / (this.sizeX * (this.columns ? .75 : 1)));
    let best = Infinity, result;
    for (let i = row - 1; i <= row + 1; i++) {
      for (let j = column - 1; j <= column + 1; j++) {
        const center = this.getCenterPoint({ i, j });
        const distance = Math.hypot(center.x - x, center.y - y);
        if (distance < best) { best = distance; result = { i, j }; }
      }
    }
    return result;
  }
  getSnappedPoint({ x, y }) {
    if (this.isGridless) return { x, y };
    if (this.isHexagonal) return this.getTopLeftPoint({ x: x + this.sizeX / 2, y: y + this.sizeY / 2 });
    return { x: Math.round(x / this.size) * this.size, y: Math.round(y / this.size) * this.size };
  }
  measurePath(points) {
    let distance = 0;
    const segments = [];
    for (let index = 1; index < points.length; index++) {
      const a = points[index - 1], b = points[index];
      const pixels = Math.hypot(b.x - a.x, b.y - a.y);
      const length = pixels * this.distance / this.size;
      segments.push({ distance: length, cost: length, pixels });
      distance += length;
    }
    return { distance, cost: distance, segments };
  }
  draw(context, width, height, scale, lightPaper = false) {
    if (this.isGridless || this.size * scale < 3) return;
    context.save();
    context.beginPath();
    context.rect(0, 0, width, height);
    context.clip();
    context.beginPath();
    if (this.isSquare) {
      for (let x = 0; x <= width; x += this.size) { context.moveTo(x, 0); context.lineTo(x, height); }
      for (let y = 0; y <= height; y += this.size) { context.moveTo(0, y); context.lineTo(width, y); }
    } else {
      // Only build paths for cells in view, even for very large imported scenes.
      const inverse = context.getTransform().inverse();
      const start = inverse.transformPoint({ x: 0, y: 0 });
      const end = inverse.transformPoint({ x: context.canvas.width, y: context.canvas.height });
      const first = this.getOffset(start), last = this.getOffset(end);
      const radius = this.size / Math.sqrt(3);
      for (let i = first.i - 2; i <= last.i + 2; i++) {
        for (let j = first.j - 2; j <= last.j + 2; j++) {
          const center = this.getCenterPoint({ i, j });
          for (let side = 0; side < 4; side++) {
            const angle = (side + (this.columns ? 0 : .5)) * Math.PI / 3;
            const x = center.x + radius * Math.cos(angle), y = center.y + radius * Math.sin(angle);
            if (side) context.lineTo(x, y);
            else context.moveTo(x, y);
          }
        }
      }
    }
    context.lineWidth = 1 / scale;
    context.strokeStyle = lightPaper ? '#35363138' : '#fffef63d';
    context.stroke();
    context.restore();
  }
}

export function templateData(type, start, end, grid) {
  return { t: type, x: start.x, y: start.y, user: game.userId, width: grid.distance, angle: 60,
    distance: grid.measurePath([start, end]).distance,
    direction: Math.atan2(end.y - start.y, end.x - start.x) * 180 / Math.PI, fillColor: '#efb75b' };
}

// Use the same local path for targeting and display, including rotated rays.
function templatePath(data, grid) {
  const length = data.distance * grid.size / grid.distance;
  const context = new Path2D();
  if (!(length > 0)) return context;
  const radians = (data.direction || 0) * Math.PI / 180;
  if (data.t === 'circle') context.arc(0, 0, length, 0, Math.PI * 2);
  else if (data.t === 'rect') context.rect(0, 0, length * Math.cos(radians), length * Math.sin(radians));
  else if (data.t === 'cone') {
    const half = (data.angle || 60) * Math.PI / 360;
    context.moveTo(0, 0);
    context.arc(0, 0, length, radians - half, radians + half);
    context.closePath();
  } else if (data.t === 'ray') {
    const width = (data.width || grid.distance) * grid.size / grid.distance;
    context.rect(0, -width / 2, length, width);
  }
  return context;
}

export function templateTest(data, grid) {
  const path = templatePath(data,grid);
  const ctx = document.createElement('canvas').getContext('2d');
  const angle = data.t === 'ray' ? (data.direction || 0)*Math.PI/180 : 0;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  return point => {
    const dx = point.x-data.x, dy = point.y-data.y;
    return ctx.isPointInPath(path,dx*cos+dy*sin,dy*cos-dx*sin);
  };
}

export function drawTemplate(context, data, grid, scale) {
  const path = templatePath(data,grid);
  context.save();
  context.translate(data.x,data.y);
  if (data.t === 'ray') context.rotate((data.direction || 0)*Math.PI/180);
  context.fillStyle = data.fillColor || '#efb75b';
  context.globalAlpha = .3;
  context.fill(path);
  context.globalAlpha = .95;
  context.strokeStyle = data.borderColor || context.fillStyle;
  context.lineWidth = 2 / scale;
  context.stroke(path);
  context.restore();
}
