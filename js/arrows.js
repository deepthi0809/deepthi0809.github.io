// Step 1: the arrow board. Tap an arrow: if its way out is clear it slides out
// (the body follows its own path like a snake), otherwise it bumps the first
// arrow in its way, turns red and costs a heart.

import { DIRS, rayCells } from './generator.js';
import { BOARD_PAD, panel } from './jigsaw.js';

const COLORS = ['#7d5ba6', '#d6729b', '#4f9a93', '#d98f45', '#6577c9'];
const RED = '#e5484d';
const REVEAL_TIME = 0.28;

export class ArrowGame {
  constructor({ grid, mask, arrows, empty, hooks }) {
    this.grid = grid;
    this.mask = mask;
    this.hooks = hooks;
    this.occ = new Int16Array(grid * grid).fill(-1);
    this.revealed = new Uint8Array(grid * grid);
    this.fades = new Map(); // cell -> seconds since reveal
    this.arrows = arrows.map(a => {
      const head = a.cells[a.cells.length - 1];
      const ray = rayCells(grid, head, a.dir);
      // the full route: body, then the exit ray, then far enough to leave the board
      const pts = a.cells.map(i => [(i % grid) + 0.5, Math.floor(i / grid) + 0.5]);
      const { dr, dc } = DIRS[a.dir];
      const [hx, hy] = pts[pts.length - 1];
      for (let s = 1; s <= ray.length + a.cells.length + 5; s++) pts.push([hx + dc * s, hy + dr * s]);
      for (const c of a.cells) this.occ[c] = a.id;
      return {
        id: a.id, cells: a.cells, dir: a.dir, n: a.cells.length, pts, rayLen: ray.length,
        color: COLORS[a.id % COLORS.length], state: 'idle', red: false, s: 0, v: 0, t: 0, shake: 0,
      };
    });
    for (const c of empty) this.revealed[c] = 1;
    this.total = this.arrows.length;
    this.cleared = 0;
    this.flash = 0;
    this.hintId = -1; this.hintT = 0;
    this.locked = false;
    this.doneFired = false;
  }

  layout(size, dpr, scrambled) {
    this.size = size; this.dpr = dpr;
    this.pad = size * BOARD_PAD;
    this.cs = (size - this.pad * 2) / this.grid;
    this.scrambled = scrambled;
    const layer = document.createElement('canvas');
    layer.width = Math.round(size * dpr); layer.height = layer.width;
    const ctx = layer.getContext('2d');
    ctx.scale(dpr, dpr);
    panel(ctx, size);
    const r = Math.max(1, this.cs * 0.09);
    for (let i = 0; i < this.grid * this.grid; i++) {
      const x = this.pad + ((i % this.grid) + 0.5) * this.cs, y = this.pad + (Math.floor(i / this.grid) + 0.5) * this.cs;
      ctx.fillStyle = this.mask[i] ? 'rgba(141,112,173,.5)' : 'rgba(141,112,173,.17)';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.layer = layer;
    for (let i = 0; i < this.revealed.length; i++) if (this.revealed[i] && !this.fades.has(i)) this.blitCell(ctx, i);
  }

  cellRect(i) {
    const d = this.dpr, c = i % this.grid, r = Math.floor(i / this.grid);
    const x0 = Math.round((this.pad + c * this.cs) * d), y0 = Math.round((this.pad + r * this.cs) * d);
    const x1 = Math.round((this.pad + (c + 1) * this.cs) * d), y1 = Math.round((this.pad + (r + 1) * this.cs) * d);
    return [x0, y0, x1 - x0, y1 - y0];
  }
  /** Copy one cell of the scrambled jigsaw (ctx must be in device pixels). */
  blitCell(ctx, i) {
    const [x, y, w, h] = this.cellRect(i);
    ctx.drawImage(this.scrambled, x, y, w, h, x, y, w, h);
  }

  // ------------------------------------------------------------ input
  arrowAt(x, y) {
    const gx = (x - this.pad) / this.cs, gy = (y - this.pad) / this.cs;
    const c0 = Math.floor(gx), r0 = Math.floor(gy);
    let best = -1, bestD = 0.85;
    for (let r = r0 - 1; r <= r0 + 1; r++) for (let c = c0 - 1; c <= c0 + 1; c++) {
      if (r < 0 || c < 0 || r >= this.grid || c >= this.grid) continue;
      const id = this.occ[r * this.grid + c];
      if (id < 0) continue;
      const d = Math.hypot(gx - (c + 0.5), gy - (r + 0.5));
      if (d < bestD) { bestD = d; best = id; }
    }
    return best;
  }

  /** First blocking cell index along the arrow's exit ray, or -1 if clear. */
  blockerDistance(a) {
    const ray = rayCells(this.grid, a.cells[a.n - 1], a.dir);
    for (let k = 0; k < ray.length; k++) if (this.occ[ray[k]] !== -1) return k;
    return -1;
  }

  tap(x, y) {
    if (this.locked) return;
    const id = this.arrowAt(x, y);
    if (id < 0) return;
    const a = this.arrows[id];
    if (a.state !== 'idle') return;
    if (this.hintId === id) { this.hintId = -1; this.hintT = 0; }
    const k = this.blockerDistance(a);
    if (k < 0) {
      a.state = 'exiting'; a.s = 0; a.v = 13;
      for (const c of a.cells) { this.occ[c] = -1; this.revealed[c] = 1; this.fades.set(c, 0); }
      this.cleared++;
      this.hooks.onExit(this.cleared, this.total);
    } else {
      const ray = rayCells(this.grid, a.cells[a.n - 1], a.dir);
      a.state = 'bumping'; a.t = 0; a.dist = k + 0.38;
      a.fwd = Math.max(0.08, a.dist / 24); a.back = 0.18; a.hit = false;
      a.blocker = this.occ[ray[k]];
    }
    this.hooks.requestDraw();
  }

  hint() {
    const free = this.arrows.find(a => a.state === 'idle' && this.blockerDistance(a) < 0);
    if (!free) return false;
    this.hintId = free.id; this.hintT = 3;
    this.hooks.requestDraw();
    return true;
  }

  // ------------------------------------------------------------ frame
  update(dt) {
    let busy = false;
    if (this.flash > 0) { this.flash = Math.max(0, this.flash - dt); busy = true; }
    if (this.hintT > 0) { this.hintT = Math.max(0, this.hintT - dt); if (!this.hintT) this.hintId = -1; busy = true; }
    if (this.fades.size) {
      const ctx = this.layer.getContext('2d');
      for (const [c, t] of this.fades) {
        if (t + dt >= REVEAL_TIME) { this.fades.delete(c); this.blitCell(ctx, c); }
        else this.fades.set(c, t + dt);
      }
      busy = true;
    }
    for (const a of this.arrows) {
      if (a.shake > 0) { a.shake = Math.max(0, a.shake - dt); busy = true; }
      if (a.state === 'exiting') {
        a.v += 95 * dt; a.s += a.v * dt; busy = true;
        if (a.s > a.n - 1 + a.rayLen + 4) a.state = 'gone';
      } else if (a.state === 'bumping') {
        a.t += dt; busy = true;
        if (a.t < a.fwd) a.s = a.dist * easeIn(a.t / a.fwd);
        else {
          if (!a.hit) {
            a.hit = true; a.red = true; this.flash = 0.4;
            if (a.blocker >= 0) this.arrows[a.blocker].shake = 0.3;
            this.hooks.onBump();
          }
          const u = (a.t - a.fwd) / a.back;
          a.s = a.dist * (1 - easeOut(Math.min(1, u)));
          if (u >= 1) { a.s = 0; a.state = 'idle'; }
        }
      }
    }
    if (!busy && !this.doneFired && this.cleared === this.total) {
      this.doneFired = true;
      this.hooks.onCleared();
    }
    return busy || (!this.doneFired && this.cleared === this.total);
  }

  draw(ctx) {
    const { size, pad, cs } = this;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(this.layer, 0, 0, size, size);
    if (this.fades.size) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (const [c, t] of this.fades) { ctx.globalAlpha = t / REVEAL_TIME; this.blitCell(ctx, c); }
      ctx.restore();
    }
    ctx.save();
    ctx.translate(pad, pad);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const lw = Math.max(2, cs * 0.2);

    // batch the resting arrows by colour: 2 draw calls per colour
    const batches = new Map();
    const special = [];
    for (const a of this.arrows) {
      if (a.state === 'gone') continue;
      if (a.state === 'idle' && !a.red && !a.shake && a.id !== this.hintId) {
        let b = batches.get(a.color);
        if (!b) batches.set(a.color, b = { line: new Path2D(), head: new Path2D() });
        this.trace(b.line, b.head, a, 0, a.n - 1, 0, 0);
      } else special.push(a);
    }
    ctx.lineWidth = lw;
    for (const [color, b] of batches) {
      ctx.strokeStyle = color; ctx.fillStyle = color;
      ctx.stroke(b.line); ctx.fill(b.head);
    }
    for (const a of special) {
      const line = new Path2D(), head = new Path2D();
      const sx = a.shake ? Math.sin(a.shake * 70) * cs * 0.12 * (a.shake / 0.3) : 0;
      this.trace(line, head, a, a.s, a.s + a.n - 1, sx, 0);
      if (a.id === this.hintId) {
        const pulse = 0.5 + 0.5 * Math.sin(this.hintT * 8);
        ctx.strokeStyle = `rgba(255,200,60,${0.45 + 0.4 * pulse})`; ctx.lineWidth = lw * 2.6;
        ctx.stroke(line);
        ctx.fillStyle = ctx.strokeStyle; ctx.fill(head);
        ctx.lineWidth = lw;
      }
      let alpha = 1;
      if (a.state === 'exiting') alpha = Math.max(0, Math.min(1, (a.n - 1 + a.rayLen + 4 - a.s) / 2.5));
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = ctx.fillStyle = a.red ? RED : a.color;
      ctx.stroke(line); ctx.fill(head);
      ctx.globalAlpha = 1;
    }
    ctx.restore();

    if (this.flash > 0) {
      ctx.fillStyle = `rgba(229,72,77,${(this.flash / 0.4) * 0.28})`;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(0, 0, size, size, size * 0.05) : ctx.rect(0, 0, size, size);
      ctx.fill();
    }
  }

  /** Add the part of the arrow's route between arc positions a..b to the paths. */
  trace(line, head, arrow, a, b, ox, oy) {
    const cs = this.cs, pts = arrow.pts;
    const at = (t) => {
      const i = Math.max(0, Math.min(Math.floor(t), pts.length - 2)), f = t - i;
      return [(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f) * cs + ox, (pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f) * cs + oy];
    };
    const segDir = (t) => {
      const i = Math.max(0, Math.min(Math.floor(t), pts.length - 2));
      return [pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]];
    };
    const [tx, ty] = segDir(a);
    const p0 = at(a);
    line.moveTo(p0[0] - tx * cs * 0.28, p0[1] - ty * cs * 0.28);
    line.lineTo(p0[0], p0[1]);
    for (let i = Math.floor(a) + 1; i <= b; i++) line.lineTo(pts[i][0] * cs + ox, pts[i][1] * cs + oy);
    const pe = at(b);
    line.lineTo(pe[0], pe[1]);
    const [dx, dy] = segDir(b);
    const tip = cs * 0.4, back = cs * 0.1, half = cs * 0.3;
    head.moveTo(pe[0] + dx * tip, pe[1] + dy * tip);
    head.lineTo(pe[0] - dx * back - dy * half, pe[1] - dy * back + dx * half);
    head.lineTo(pe[0] - dx * back + dy * half, pe[1] - dy * back - dx * half);
    head.closePath();
  }
}

const easeIn = (t) => t * t;
const easeOut = (t) => 1 - (1 - t) * (1 - t);
