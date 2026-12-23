// Drawing helpers shared by all the pictures (100 x 100 canvas space).

export const TAU = Math.PI * 2;

export function ellipse(ctx, x, y, rx, ry, rot = 0, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function circle(ctx, x, y, r, fill) { ellipse(ctx, x, y, r, r, 0, fill); }
export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function lin(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  return g;
}
export function rad(ctx, x, y, r, stops) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  return g;
}
export function stroke(ctx, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
export function eyes(ctx, x1, x2, y, r) {
  for (const x of [x1, x2]) {
    circle(ctx, x, y, r, '#2f2438');
    circle(ctx, x - r * 0.35, y - r * 0.4, r * 0.38, '#fff');
  }
}
export function smile(ctx, x, y, w, color = '#2f2438', lw = 1.8) {
  ctx.beginPath();
  ctx.arc(x, y - w * 0.4, w, 0.2 * Math.PI, 0.8 * Math.PI);
  stroke(ctx, color, lw);
}
export function cheeks(ctx, x1, x2, y, r) {
  ellipse(ctx, x1, y, r, r * 0.65, 0, 'rgba(255,120,150,.35)');
  ellipse(ctx, x2, y, r, r * 0.65, 0, 'rgba(255,120,150,.35)');
}
export function shine(ctx, x, y, rx, ry, rot) {
  ellipse(ctx, x, y, rx, ry, rot, 'rgba(255,255,255,.45)');
}


export function heartPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(50, 90);
  ctx.bezierCurveTo(20, 68, 5, 50, 5, 33);
  ctx.bezierCurveTo(5, 19, 16, 9, 29, 9);
  ctx.bezierCurveTo(38, 9, 46, 14, 50, 22);
  ctx.bezierCurveTo(54, 14, 62, 9, 71, 9);
  ctx.bezierCurveTo(84, 9, 95, 19, 95, 33);
  ctx.bezierCurveTo(95, 50, 80, 68, 50, 90);
  ctx.closePath();
}

export function starPath(ctx, cx, cy, R, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rr = i % 2 ? r : R;
    ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  ctx.closePath();
}

export function archPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(12, 94); ctx.lineTo(12, 44); ctx.arc(50, 44, 38, Math.PI, 0); ctx.lineTo(88, 94);
  ctx.quadraticCurveTo(88, 96, 86, 96); ctx.lineTo(14, 96); ctx.quadraticCurveTo(12, 96, 12, 94);
  ctx.closePath();
}

export function pine(ctx, x, y, h, fill) {
  roundRect(ctx, x - 1.2, y - h * 0.2, 2.4, h * 0.25, 1, '#7a5a40');
  for (let i = 0; i < 3; i++) {
    const w = h * (0.34 - i * 0.08), top = y - h * (0.55 + i * 0.22), bot = y - h * (0.15 + i * 0.22);
    poly(ctx, [x, top, x + w, bot, x - w, bot], fill);
  }
}

// ---------------------------------------------------------------- scene frames
// A scene is painted inside a frame; the frame's outline is the board silhouette.

export function circleFrame(ctx) { ctx.beginPath(); ctx.arc(50, 50, 42, 0, TAU); ctx.closePath(); }
export function ovalFrame(ctx) { ctx.beginPath(); ctx.ellipse(50, 50, 35, 44, 0, 0, TAU); ctx.closePath(); }
export function squareFrame(ctx) { roundRect(ctx, 11, 11, 78, 78, 15); }
export function hexFrame(ctx) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * TAU / 6; ctx.lineTo(50 + Math.cos(a) * 44, 50 + Math.sin(a) * 44); }
  ctx.closePath();
}
export function wideFrame(ctx) { roundRect(ctx, 5, 19, 90, 62, 14); }

/** Paint a scene clipped to a frame, then give it a white rim. */
export function scene(ctx, frame, paint) {
  ctx.save(); frame(ctx); ctx.clip();
  paint();
  ctx.restore();
  frame(ctx); stroke(ctx, '#fff', 2.6);
}

/** Sky gradient filling the whole square (clip first). */
export function sky(ctx, stops, y0 = 0, y1 = 100) { ctx.fillStyle = lin(ctx, 0, y0, 0, y1, stops); ctx.fillRect(0, 0, 100, 100); }

export function cloud(ctx, x, y, s = 1, fill = 'rgba(255,255,255,.92)') {
  ellipse(ctx, x, y, 9 * s, 3.6 * s, 0, fill);
  ellipse(ctx, x + 4 * s, y - 2.6 * s, 5 * s, 3.6 * s, 0, fill);
  ellipse(ctx, x - 3 * s, y - 1.6 * s, 4 * s, 3 * s, 0, fill);
}

/** A rounded hill from x0 to x1 with its top at y, filled down to 100. */
export function hill(ctx, x0, x1, y, fill) {
  ctx.beginPath(); ctx.moveTo(x0, 100); ctx.quadraticCurveTo((x0 + x1) / 2, y * 2 - 100, x1, 100); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
}

// ---------------------------------------------------------------- people bits

export const SKIN = { light: ['#f8d2b4', '#ebb48f'], tan: ['#e8b089', '#d4936a'], brown: ['#bf8358', '#a66c45'], dark: ['#8d5a3b', '#76482d'] };

/** A round cartoon face with ears; returns nothing, draws at (x, y) radius r. */
export function face(ctx, x, y, r, skin, { ears = true, blush = true } = {}) {
  if (ears) { circle(ctx, x - r * 0.98, y + r * 0.1, r * 0.22, skin[1]); circle(ctx, x + r * 0.98, y + r * 0.1, r * 0.22, skin[1]); }
  circle(ctx, x, y, r, skin[0]);
  eyes(ctx, x - r * 0.38, x + r * 0.38, y, r * 0.13);
  smile(ctx, x, y + r * 0.42, r * 0.22, '#7a3b2e', 1.6);
  if (blush) cheeks(ctx, x - r * 0.62, x + r * 0.62, y + r * 0.3, r * 0.19);
}
