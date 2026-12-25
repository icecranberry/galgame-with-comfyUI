// Keep the visual position separate from the grip-adjusted map position (end).
// Only end is used for waypoints, collisions and movement.
export class TokenDrag {
  waypoints = [];
  constructor(token, pointer, start) {
    this.token = token;
    this.pointer = pointer;
    this.start = start;
    this.origin = this.end = this.position = token.displayCenter;
  }

  target(point) {
    return { x: this.origin.x + (point.x - this.start.x), y: this.origin.y + (point.y - this.start.y) };
  }

  moved(scale) {
    return this.waypoints.length > 0 || Math.hypot(this.end.x - this.origin.x, this.end.y - this.origin.y) * scale > 4;
  }

  move(point, scale, frameMs, animate) {
    const now = performance.now();
    const next = this.target(point);
    const dx = next.x - this.end.x, dy = next.y - this.end.y;
    const gap = this.lastInput == null ? 0 : now - this.lastInput;
    const forward = gap > 0 && this.dx * dx + this.dy * dy > 0;
    this.dx = dx;
    this.dy = dy;
    this.lastInput = now;
    this.end = next;
    // Dense input, reversals and the first event after a pause track exactly.
    // For sparse input fill the spare frames, never extrapolate past the cursor.
    // The displayed position trails the latest sample by at most 12 CSS pixels.
    if (animate && forward && gap > Math.max(12, frameMs * 1.45) && gap < 120) {
      const tail = Math.min(.45, 12 / (Math.hypot(dx, dy) * scale));
      this.tween = { from: { x: next.x - dx * tail, y: next.y - dy * tail },
        to: next, start: now, duration: Math.min(34, gap * .85) };
    } else {
      this.tween = null;
      this.position = next;
    }
  }

  drop(destination, scale, animate) {
    this.dropped = true;
    // Finish a sparse sample from the displayed point, unless pointerup
    // delivered a new, distant location without a preceding pointermove.
    const delta = Math.hypot(this.position.x - this.end.x, this.position.y - this.end.y) * scale;
    const from = delta <= 12 ? this.position : this.end;
    const distance = Math.hypot(destination.x - from.x, destination.y - from.y) * scale;
    this.tween = animate && distance > .5
      ? { from, to: destination, start: performance.now(), duration: Math.min(110, 64 + distance * .6) }
      : null;
    this.position = this.tween ? from : destination;
  }

  advance(now, animate) {
    if (!this.tween) return;
    const { from, to, start, duration } = this.tween;
    const t = animate ? Math.clamp((now - start) / duration, 0, 1) : 1;
    const weight = this.dropped ? 1 - (1 - t) ** 3 : t;
    this.position = { x: from.x + (to.x - from.x) * weight, y: from.y + (to.y - from.y) * weight };
    if (t === 1) this.tween = null;
  }
}

// One transient browser-composited layer for the pointer and any drops still
// awaiting a save. The map (including fog, light and sound) stays authoritative.
export class TokenDragLayer {
  pieces = new Map();
  constructor(app, camera, draw) {
    this.app = app;
    this.camera = camera;
    this.draw = draw;
    this.surface = document.createElement('canvas');
    this.surface.className = 'scene-surface token-drag';
    this.surface.setAttribute('aria-hidden', 'true');
    this.context = this.surface.getContext('2d');
  }

  track(op) {
    this.dirty = true;
    if (this.pieces.get(op.token) === op) return;
    if (!this.pieces.size) {
      this.previousLimit = this.app.ticker.maxFPS;
      this.app.view.after(this.surface);
    }
    this.app.ticker.maxFPS = 0;
    this.pieces.set(op.token, op);
    canvas.requestPaint();
  }

  remove(op) {
    if (this.pieces.get(op.token) !== op) return;
    this.pieces.delete(op.token);
    this.dirty = true;
    if (!this.pieces.size) {
      this.app.ticker.maxFPS = this.previousLimit;
      this.surface.remove();
      this.surface.width = 0;
    }
    canvas.requestPaint();
  }

  update(now, animate) {
    if (!this.pieces.size) return;
    let active = false;
    for (const op of this.pieces.values()) {
      if (op.tween) {
        op.advance(now, animate);
        this.dirty = true;
      }
      if (op.token.destroyed || !op.token.visible || (op.saved && !op.tween)) this.remove(op);
      else if (!op.dropped || op.tween) active = true;
    }
    // A slow save should not leave an idle table at the display's full rate.
    if (!active && this.pieces.size) this.app.ticker.maxFPS = this.previousLimit;
  }

  paint() {
    if (!this.dirty || !this.pieces.size) return;
    this.dirty = false;
    const { surface, context, camera, app } = this;
    const ratio = app.renderer.resolution;
    if (surface.width !== app.view.width) surface.width = app.view.width;
    if (surface.height !== app.view.height) surface.height = app.view.height;
    context.resetTransform();
    context.clearRect(0, 0, surface.width, surface.height);
    context.setTransform(ratio * camera.scale, 0, 0, ratio * camera.scale, ratio * camera.x, ratio * camera.y);
    for (const op of this.pieces.values()) this.draw(context, op);
  }
}
