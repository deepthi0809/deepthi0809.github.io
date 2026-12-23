// Step 2: the swap jigsaw. Tap two pieces, or drag one onto another, to swap them.
// Pieces are pre-rendered once per size into small canvases, so a frame is just
// n*n drawImage calls (cheap enough for 60fps on mid-range phones).

import { renderPicture } from './art.js';

/** Fraction of the board canvas kept as a margin around the grid / picture. */
export const BOARD_PAD = 0.072;

const TAB = [
  [0.41, 0, 0.43, 0.05, 0.40, 0.10],
  [0.36, 0.17, 0.42, 0.22, 0.50, 0.22],
  [0.58, 0.22, 0.64, 0.17, 0.60, 0.10],
  [0.57, 0.05, 0.59, 0, 0.63, 0],
];

function edgeTo(p, ax, ay, bx, by, e) {
  if (!e) { p.lineTo(bx, by); return; }
  const dx = bx - ax, dy = by - ay, nx = dy, ny = -dx;
  const s = e.s * e.size, o = e.off;
  const X = (u, v) => ax + dx * (u + o) + nx * v * s;
  const Y = (u, v) => ay + dy * (u + o) + ny * v * s;
  p.lineTo(X(0.37, 0), Y(0.37, 0));
  for (const b of TAB) p.bezierCurveTo(X(b[0], b[1]), Y(b[0], b[1]), X(b[2], b[3]), Y(b[2], b[3]), X(b[4], b[5]), Y(b[4], b[5]));
  p.lineTo(bx, by);
}

/**
 * The four edges of piece k, each as { s: outward sign, off, size } or null (flat).
 * Edge data says s=+1 when the knob points down/right. The outline is walked
 * clockwise, so bottom and left are walked backwards: their knob offset is negated.
 */
function pieceEdges(spec, k) {
  const { n, h, v } = spec;
  const r = Math.floor(k / n), c = k % n;
  const E = (e, sign, rev) => ({ s: e.s * sign, off: rev ? -e.off : e.off, size: e.size });
  return {
    top: r === 0 ? null : E(h[r - 1][c], -1, false),
    right: c === n - 1 ? null : E(v[r][c], 1, false),
    bottom: r === n - 1 ? null : E(h[r][c], 1, true),
    left: c === 0 ? null : E(v[r][c - 1], -1, true),
  };
}

function piecePath(spec, k, P) {
  const e = pieceEdges(spec, k);
  const p = new Path2D();
  p.moveTo(0, 0);
  edgeTo(p, 0, 0, P, 0, e.top);
  edgeTo(p, P, 0, P, P, e.right);
  edgeTo(p, P, P, 0, P, e.bottom);
  edgeTo(p, 0, P, 0, 0, e.left);
  p.closePath();
  return p;
}

export class Jigsaw {
  constructor(spec, level, hooks) {
    this.spec = spec;
    this.n = spec.n;
    this.shapeId = level.shape;
    this.look = level.look;
    this.hooks = hooks;
    this.slots = spec.slots.slice();          // slots[pos] = piece id
    this.locked = new Uint8Array(this.n * this.n);
    this.views = [];                          // per piece: current draw position
    this.flashes = new Map();                 // piece -> time left
    this.selected = -1;
    this.drag = null;
    this.hintT = 0; this.hintPiece = -1;
    this.introT = 0;
    this.solvedT = -1;
    this.active = false;
  }

  get lockedCount() { let n = 0; for (const l of this.locked) n += l; return n; }

  layout(size, dpr) {
    this.size = size; this.dpr = dpr;
    this.pad = size * BOARD_PAD;
    this.inner = size - this.pad * 2;
    this.P = this.inner / this.n;
    const P = this.P, m = Math.ceil(P * 0.27);
    this.m = m;
    this.picture = renderPicture(this.shapeId, this.inner * dpr, this.look);
    this.paths = [];
    this.pieces = [];
    for (let k = 0; k < this.n * this.n; k++) {
      const path = piecePath(this.spec, k, P);
      this.paths.push(path);
      const c = document.createElement('canvas');
      c.width = Math.ceil((P + m * 2) * dpr); c.height = c.width;
      const ctx = c.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.translate(m, m);
      ctx.save();
      ctx.clip(path);
      const r = Math.floor(k / this.n), col = k % this.n;
      ctx.drawImage(this.picture, -col * P, -r * P, this.inner, this.inner);
      ctx.restore();
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(70,45,95,.38)'; ctx.lineWidth = 2.2; ctx.stroke(path);
      ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 1.1; ctx.stroke(path);
      this.pieces.push(c);
    }
    // snap every view to its slot
    this.views = [];
    for (let pos = 0; pos < this.slots.length; pos++) {
      const k = this.slots[pos];
      this.views[k] = { ...this.slotXY(pos) };
    }
  }

  slotXY(pos) {
    return { x: this.pad + (pos % this.n) * this.P, y: this.pad + Math.floor(pos / this.n) * this.P };
  }
  slotAt(x, y) {
    const c = Math.floor((x - this.pad) / this.P), r = Math.floor((y - this.pad) / this.P);
    return c < 0 || r < 0 || c >= this.n || r >= this.n ? -1 : r * this.n + c;
  }

  /** The shuffled jigsaw as one bitmap, used as the "hidden picture" under the arrows. */
  renderScrambled() {
    const c = document.createElement('canvas');
    c.width = Math.round(this.size * this.dpr); c.height = c.width;
    const ctx = c.getContext('2d');
    ctx.scale(this.dpr, this.dpr);
    this.drawPieces(ctx, false);
    return c;
  }

  start() { this.active = true; this.introT = 0.45; this.hooks.requestDraw(); }

  // ------------------------------------------------------------ input
  pointerDown(x, y) {
    if (!this.active || this.solvedT >= 0) return;
    const pos = this.slotAt(x, y);
    if (pos < 0 || this.locked[pos]) { this.drag = null; return; }
    this.drag = { pos, piece: this.slots[pos], x0: x, y0: y, dx: 0, dy: 0, moving: false };
  }

  pointerMove(x, y) {
    const d = this.drag;
    if (!d) return;
    d.dx = x - d.x0; d.dy = y - d.y0;
    if (!d.moving && Math.hypot(d.dx, d.dy) > Math.max(8, this.P * 0.12)) {
      d.moving = true;
      this.selected = -1;
      this.hooks.onPick();
    }
    if (d.moving) {
      const home = this.slotXY(d.pos);
      this.views[d.piece] = { x: home.x + d.dx, y: home.y + d.dy };
      this.hooks.requestDraw();
    }
  }

  pointerUp(x, y) {
    const d = this.drag;
    this.drag = null;
    if (!d || !this.active || this.solvedT >= 0) return;
    if (d.moving) {
      const target = this.slotAt(x, y);
      if (target >= 0 && target !== d.pos && !this.locked[target]) this.swap(d.pos, target);
      else this.hooks.requestDraw(); // view eases back to its slot
      return;
    }
    // a tap
    if (this.selected < 0) { this.selected = d.pos; this.hooks.onPick(); }
    else if (this.selected === d.pos) this.selected = -1;
    else { const a = this.selected; this.selected = -1; this.swap(a, d.pos); }
    this.hooks.requestDraw();
  }

  pointerCancel() {
    this.drag = null; this.hooks.requestDraw();
  }

  swap(a, b) {
    [this.slots[a], this.slots[b]] = [this.slots[b], this.slots[a]];
    this.hintT = 0;
    let newly = 0;
    for (const pos of [a, b]) {
      if (this.slots[pos] === pos && !this.locked[pos]) {
        this.locked[pos] = 1; newly++;
        this.flashes.set(pos, 0.7);
      }
    }
    this.hooks.onSwap(newly);
    if (this.lockedCount === this.slots.length) {
      this.solvedT = 0;
      this.selected = -1;
      this.hooks.onSolved();
    }
    this.hooks.requestDraw();
  }

  hint() {
    const pos = this.slots.findIndex((p, i) => p !== i);
    if (pos < 0) return false;
    const piece = this.slots[pos];
    this.selected = pos;
    this.hintPiece = piece;
    this.hintT = 2.4;
    this.hooks.requestDraw();
    return true;
  }

  // ------------------------------------------------------------ frame
  update(dt) {
    let busy = false;
    if (this.introT > 0) { this.introT = Math.max(0, this.introT - dt); busy = true; }
    if (this.hintT > 0) { this.hintT = Math.max(0, this.hintT - dt); busy = true; }
    for (const [k, t] of this.flashes) {
      if (t - dt <= 0) this.flashes.delete(k); else this.flashes.set(k, t - dt);
      busy = true;
    }
    if (this.solvedT >= 0 && this.solvedT < 1) { this.solvedT = Math.min(1, this.solvedT + dt * 1.4); busy = true; }
    const ease = 1 - Math.exp(-dt * 20);
    for (let pos = 0; pos < this.slots.length; pos++) {
      const k = this.slots[pos];
      if (this.drag && this.drag.moving && this.drag.piece === k) continue;
      const v = this.views[k], t = this.slotXY(pos);
      if (!v) continue;
      const ex = t.x - v.x, ey = t.y - v.y;
      if (Math.abs(ex) + Math.abs(ey) < 0.3) { v.x = t.x; v.y = t.y; continue; }
      v.x += ex * ease; v.y += ey * ease; busy = true;
    }
    return busy;
  }

  drawPieces(ctx, live) {
    const m = this.m, P = this.P, size = P + m * 2;
    const order = [];
    for (let pos = 0; pos < this.slots.length; pos++) order.push(pos);
    if (live) {
      // locked underneath, the moving/selected piece on top
      const top = this.drag && this.drag.moving ? this.drag.pos : this.selected;
      order.sort((a, b) => (this.locked[b] - this.locked[a]) || ((a === top) - (b === top)));
    }
    for (const pos of order) {
      const k = this.slots[pos];
      const v = live ? this.views[k] : this.slotXY(pos);
      const lifted = live && ((this.drag && this.drag.moving && this.drag.piece === k) || pos === this.selected);
      if (lifted) {
        ctx.save();
        const s = this.drag && this.drag.moving ? 1.1 : 1.05;
        ctx.translate(v.x + P / 2, v.y + P / 2); ctx.scale(s, s); ctx.translate(-P / 2, -P / 2);
        ctx.shadowColor = 'rgba(60,30,90,.35)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
        ctx.drawImage(this.pieces[k], -m, -m, size, size);
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 3; ctx.stroke(this.paths[k]);
        ctx.restore();
      } else {
        ctx.drawImage(this.pieces[k], v.x - m, v.y - m, size, size);
      }
    }
  }

  draw(ctx) {
    const { size, pad, inner } = this;
    ctx.clearRect(0, 0, size, size);
    panel(ctx, size);
    // faint slot grid
    ctx.strokeStyle = 'rgba(141,112,173,.16)'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= this.n; i++) {
      ctx.moveTo(pad + i * this.P, pad); ctx.lineTo(pad + i * this.P, pad + inner);
      ctx.moveTo(pad, pad + i * this.P); ctx.lineTo(pad + inner, pad + i * this.P);
    }
    ctx.stroke();

    const intro = this.introT > 0 ? 1 - this.introT / 0.45 : 1;
    ctx.globalAlpha = intro;
    this.drawPieces(ctx, true);
    ctx.globalAlpha = 1;

    // green flash on newly locked pieces
    for (const [pos, t] of this.flashes) {
      const { x, y } = this.slotXY(pos);
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = `rgba(70,200,120,${(t / 0.7) * 0.55})`; ctx.fill(this.paths[pos]);
      ctx.strokeStyle = `rgba(40,170,95,${t / 0.7})`; ctx.lineWidth = 3; ctx.stroke(this.paths[pos]);
      ctx.restore();
    }
    // hint: pulse the target slot
    if (this.hintT > 0 && this.hintPiece >= 0) {
      const { x, y } = this.slotXY(this.hintPiece);
      const a = 0.5 + 0.5 * Math.sin(this.hintT * 9);
      ctx.save(); ctx.translate(x, y);
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = `rgba(255,190,40,${0.4 + a * 0.6})`; ctx.lineWidth = 3; ctx.stroke(this.paths[this.hintPiece]);
      ctx.restore();
    }
    // solved: the whole picture fades in over the pieces
    if (this.solvedT >= 0) {
      ctx.globalAlpha = this.solvedT;
      ctx.drawImage(this.picture, pad, pad, inner, inner);
      ctx.globalAlpha = 1;
    }
  }
}

/** Rounded board background shared by both steps. */
export function panel(ctx, size) {
  const r = size * 0.05;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(1, 1, size - 2, size - 2, r) : ctx.rect(1, 1, size - 2, size - 2);
  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#fbf7fd'); g.addColorStop(1, '#efe8f8');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#e6dced'; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}
