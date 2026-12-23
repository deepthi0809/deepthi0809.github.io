// Food and object pictures (100 x 100 canvas space). See art.js for how pictures are used.

import { TAU, ellipse, circle, roundRect, poly, lin, rad, stroke, eyes, smile, cheeks, shine, starPath } from './art-kit.js';

function drawCupcake(ctx) {
  // wrapper
  poly(ctx, [22, 60, 78, 60, 69, 95, 31, 95], '#f48fb1');
  ctx.save(); poly(ctx, [22, 60, 78, 60, 69, 95, 31, 95]); ctx.clip();
  for (let x = 26; x < 80; x += 8) { ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x + (50 - x) * 0.2, 95); stroke(ctx, 'rgba(255,255,255,.35)', 2.4); }
  ctx.restore();
  eyes(ctx, 42, 58, 74, 2.6);
  smile(ctx, 50, 81, 4.5, '#7a2a4a', 1.7);
  cheeks(ctx, 36, 64, 80, 3.6);
  // frosting swirl
  ellipse(ctx, 50, 58, 32, 9, 0, '#fff4fb');
  ellipse(ctx, 50, 48, 26, 10, 0, '#ffe3f1');
  ellipse(ctx, 50, 38, 19, 9, 0, '#fff4fb');
  ellipse(ctx, 50, 30, 11, 7, 0, '#ffe3f1');
  // sprinkles
  const sp = [[34, 52, '#7ad3c9', 0.5], [46, 44, '#ffd166', -0.6], [62, 50, '#8b7cf6', 0.3], [56, 36, '#7ad3c9', 1], [40, 38, '#f472b6', -0.2], [68, 58, '#ffd166', 0.8], [28, 58, '#8b7cf6', -0.8]];
  for (const [x, y, c, r] of sp) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); roundRect(ctx, -3, -1, 6, 2, 1, c); ctx.restore(); }
  // cherry
  ctx.beginPath(); ctx.moveTo(52, 18); ctx.quadraticCurveTo(54, 10, 61, 7); stroke(ctx, '#5f9d5b', 1.8);
  circle(ctx, 51, 21, 6.5, '#e64560');
  circle(ctx, 49, 19, 1.8, 'rgba(255,255,255,.7)');
}

function drawIceCream(ctx) {
  // cone
  poly(ctx, [30, 54, 70, 54, 50, 97], '#e8b06a');
  ctx.save(); poly(ctx, [30, 54, 70, 54, 50, 97]); ctx.clip();
  ctx.beginPath();
  for (let k = -40; k < 80; k += 7) { ctx.moveTo(k, 54); ctx.lineTo(k + 40, 97); ctx.moveTo(k + 40, 54); ctx.lineTo(k, 97); }
  stroke(ctx, 'rgba(160,100,40,.4)', 1.3);
  ctx.restore();
  // bottom scoop with drips
  circle(ctx, 50, 50, 20, '#f9a8c8');
  for (const [x, h] of [[37, 10], [47, 14], [60, 9]]) roundRect(ctx, x - 3, 52, 6, h, 3, '#f9a8c8');
  // top scoop
  circle(ctx, 50, 29, 16, '#fff2d6');
  ellipse(ctx, 50, 43, 16, 4, 0, '#fff2d6');
  shine(ctx, 43, 21, 5, 2.6, -0.5);
  // sprinkles and cherry
  for (const [x, y, c] of [[42, 30, '#8b7cf6'], [55, 25, '#7ad3c9'], [58, 34, '#f472b6'], [46, 37, '#ffd166']]) circle(ctx, x, y, 1.6, c);
  circle(ctx, 50, 11, 5.5, '#e64560');
  ctx.beginPath(); ctx.moveTo(50, 7); ctx.quadraticCurveTo(52, 2, 57, 2); stroke(ctx, '#5f9d5b', 1.6);
  eyes(ctx, 43, 57, 50, 2.5);
  smile(ctx, 50, 57, 4, '#7a2a4a', 1.6);
  cheeks(ctx, 37, 63, 56, 3.4);
}

function strawberryPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(50, 95);
  ctx.bezierCurveTo(30, 88, 10, 62, 12, 42);
  ctx.bezierCurveTo(14, 28, 30, 24, 50, 26);
  ctx.bezierCurveTo(70, 24, 86, 28, 88, 42);
  ctx.bezierCurveTo(90, 62, 70, 88, 50, 95);
  ctx.closePath();
}

function drawStrawberry(ctx) {
  strawberryPath(ctx);
  ctx.fillStyle = lin(ctx, 20, 26, 80, 95, ['#ff7a8a', '#f0435c', '#d42f4c']); ctx.fill();
  ctx.save(); strawberryPath(ctx); ctx.clip();
  for (let y = 38; y < 92; y += 9) for (let x = 14 + (y % 18 ? 4.5 : 0); x < 90; x += 9) ellipse(ctx, x, y, 1.1, 1.8, 0, '#ffe08a');
  ctx.restore();
  // leaves
  for (let i = 0; i < 6; i++) {
    ctx.save(); ctx.translate(50, 26); ctx.rotate(-Math.PI / 2 + (i - 2.5) * 0.48);
    ellipse(ctx, 0, 11, 4.5, 11, 0, i % 2 ? '#5fbb78' : '#4fae69');
    ctx.restore();
  }
  roundRect(ctx, 47.5, 6, 5, 16, 2.5, '#4f9a5c');
  shine(ctx, 28, 44, 7, 4, -0.7);
  eyes(ctx, 40, 60, 56, 3);
  smile(ctx, 50, 65, 5, '#6b1a2a', 1.9);
  cheeks(ctx, 32, 68, 64, 4);
}

function drawApple(ctx) {
  ctx.beginPath();
  ctx.moveTo(50, 28);
  ctx.bezierCurveTo(36, 18, 10, 24, 10, 52);
  ctx.bezierCurveTo(10, 76, 28, 96, 42, 94);
  ctx.quadraticCurveTo(50, 92, 58, 94);
  ctx.bezierCurveTo(72, 96, 90, 76, 90, 52);
  ctx.bezierCurveTo(90, 24, 64, 18, 50, 28);
  ctx.closePath();
  ctx.fillStyle = rad(ctx, 36, 42, 60, ['#ff8a80', '#ef4b4b', '#c93636']); ctx.fill();
  // stem and leaf
  ctx.beginPath(); ctx.moveTo(50, 30); ctx.quadraticCurveTo(48, 16, 54, 6); stroke(ctx, '#7a5236', 3.4);
  ctx.save(); ctx.translate(62, 14); ctx.rotate(-0.5);
  ellipse(ctx, 0, 0, 12, 6, 0, '#6cc283');
  ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); stroke(ctx, 'rgba(255,255,255,.45)', 1);
  ctx.restore();
  shine(ctx, 26, 42, 6, 11, 0.35);
  eyes(ctx, 40, 60, 58, 3);
  smile(ctx, 50, 67, 5, '#6b1a1a', 1.9);
  cheeks(ctx, 32, 68, 66, 4);
}

function drawTeapot(ctx) {
  const body = '#7cc8c0', dark = '#5fb0a8';
  // spout
  ctx.beginPath(); ctx.moveTo(26, 60); ctx.quadraticCurveTo(14, 58, 8, 40); ctx.lineTo(15, 38); ctx.quadraticCurveTo(20, 50, 30, 50); ctx.closePath();
  ctx.fillStyle = body; ctx.fill();
  // handle
  ctx.beginPath(); ctx.moveTo(74, 48); ctx.bezierCurveTo(94, 44, 96, 72, 74, 76); stroke(ctx, dark, 7);
  // body
  ellipse(ctx, 50, 64, 30, 26, 0, body);
  ctx.save(); ellipse(ctx, 50, 64, 30, 26); ctx.clip();
  roundRect(ctx, 18, 80, 64, 6, 0, dark);
  ctx.restore();
  roundRect(ctx, 32, 86, 36, 7, 3.5, dark);
  // lid
  ellipse(ctx, 50, 40, 20, 6, 0, dark);
  ctx.beginPath(); ctx.ellipse(50, 39, 15, 10, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = body; ctx.fill();
  circle(ctx, 50, 27, 4.5, '#f9a8c8');
  // little flowers
  for (const [x, y] of [[30, 64], [70, 66]]) {
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5; circle(ctx, x + Math.cos(a) * 3, y + Math.sin(a) * 3, 2.4, '#fff'); }
    circle(ctx, x, y, 1.8, '#ffd166');
  }
  shine(ctx, 36, 50, 8, 3.5, -0.4);
  eyes(ctx, 43, 57, 62, 2.6);
  smile(ctx, 50, 69, 4.5, '#2a5a55', 1.7);
  cheeks(ctx, 38, 62, 69, 3.4);
  // steam
  ctx.beginPath(); ctx.moveTo(10, 32); ctx.quadraticCurveTo(6, 26, 11, 20); ctx.quadraticCurveTo(16, 14, 12, 8); stroke(ctx, 'rgba(255,255,255,.95)', 2.8);
}

function drawUmbrella(ctx) {
  // handle
  ctx.beginPath(); ctx.moveTo(50, 48); ctx.lineTo(50, 84); ctx.arc(43, 84, 7, 0, Math.PI); stroke(ctx, '#8a6a9c', 4.2);
  // canopy
  ctx.beginPath(); ctx.moveTo(6, 52); ctx.bezierCurveTo(6, 22, 28, 8, 50, 8); ctx.bezierCurveTo(72, 8, 94, 22, 94, 52);
  for (let i = 4; i >= 0; i--) { const x1 = 6 + (i + 1) * 17.6, x0 = 6 + i * 17.6; ctx.quadraticCurveTo((x0 + x1) / 2, 44, x0, 52); }
  ctx.closePath();
  ctx.fillStyle = '#8b7cf6'; ctx.fill();
  ctx.save(); ctx.clip();
  const cols = ['#f472b6', '#ffd166', '#7ad3c9'];
  for (let i = 0; i < 3; i++) {
    const x = 18 + i * 32;
    ctx.beginPath(); ctx.moveTo(50, 8); ctx.quadraticCurveTo(x - 6, 26, x - 8, 56); ctx.lineTo(x + 8, 56); ctx.quadraticCurveTo(x + 6, 26, 50, 8); ctx.closePath();
    ctx.fillStyle = cols[i]; ctx.fill();
  }
  ctx.restore();
  circle(ctx, 50, 7, 3, '#8a6a9c');
  shine(ctx, 26, 26, 7, 3.5, -0.7);
  eyes(ctx, 43, 57, 32, 2.6);
  smile(ctx, 50, 39, 4.5, '#5a2a6a', 1.7);
  // raindrops
  for (const [x, y] of [[16, 70], [26, 84], [78, 68], [86, 84], [70, 92]]) {
    ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.quadraticCurveTo(x + 3.4, y, x, y + 2.6); ctx.quadraticCurveTo(x - 3.4, y, x, y - 5); ctx.fillStyle = '#8fd3f4'; ctx.fill();
  }
}

function drawCrown(ctx) {
  // points
  poly(ctx, [10, 78, 8, 30, 30, 52, 50, 18, 70, 52, 92, 30, 90, 78], '#ffc53d');
  ctx.save(); poly(ctx, [10, 78, 8, 30, 30, 52, 50, 18, 70, 52, 92, 30, 90, 78]); ctx.clip();
  poly(ctx, [10, 78, 8, 30, 30, 52, 50, 18, 50, 78], 'rgba(255,255,255,.18)');
  ctx.restore();
  for (const [x, y] of [[8, 28], [50, 15], [92, 28]]) { circle(ctx, x, y, 6.5, '#ffe680'); circle(ctx, x - 1.6, y - 1.6, 2, 'rgba(255,255,255,.8)'); }
  // band
  roundRect(ctx, 8, 72, 84, 20, 6, '#f5a524');
  roundRect(ctx, 8, 72, 84, 5, 2.5, 'rgba(255,255,255,.3)');
  // jewels
  ellipse(ctx, 50, 82, 7, 6, 0, '#e64560'); ellipse(ctx, 48, 80, 2, 1.5, 0, 'rgba(255,255,255,.7)');
  for (const [x, c] of [[26, '#7ad3c9'], [74, '#8b7cf6']]) { circle(ctx, x, 82, 5, c); circle(ctx, x - 1.5, 80.5, 1.5, 'rgba(255,255,255,.7)'); }
  eyes(ctx, 41, 59, 54, 2.8);
  smile(ctx, 50, 62, 4.5, '#7a4a05', 1.8);
  cheeks(ctx, 34, 66, 61, 3.6);
}

function drawGuitar(ctx) {
  ctx.save(); ctx.translate(50, 50); ctx.rotate(0.62); ctx.translate(-50, -50);
  // neck and head
  roundRect(ctx, 44.5, 2, 11, 48, 2.5, '#8a5a3a');
  roundRect(ctx, 43, -6, 14, 14, 4, '#6b4430');
  for (const y of [-2, 3]) { circle(ctx, 41, y, 2, '#e6e9f0'); circle(ctx, 59, y, 2, '#e6e9f0'); }
  ctx.beginPath(); for (const y of [16, 24, 32, 40]) { ctx.moveTo(44.5, y); ctx.lineTo(55.5, y); } stroke(ctx, '#cfa77a', 0.9);
  // body
  circle(ctx, 50, 78, 22, '#f2a65a'); circle(ctx, 50, 54, 16, '#f2a65a');
  ellipse(ctx, 50, 68, 12, 8, 0, '#f2a65a');
  ctx.save(); circle(ctx, 50, 78, 22); ctx.clip(); ellipse(ctx, 44, 72, 18, 14, 0, 'rgba(255,255,255,.12)'); ctx.restore();
  circle(ctx, 50, 62, 7, '#5a3a2e');
  roundRect(ctx, 40, 82, 20, 5, 2, '#6b4430');
  ctx.beginPath(); for (const x of [47, 49, 51, 53]) { ctx.moveTo(x, 2); ctx.lineTo(x, 84); } stroke(ctx, 'rgba(255,255,255,.8)', 0.6);
  ctx.restore();
  // musical notes
  for (const [x, y, s] of [[18, 26, 1], [30, 12, 0.8]]) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ellipse(ctx, 0, 8, 4.2, 3.2, -0.4, '#8b7cf6');
    ctx.beginPath(); ctx.moveTo(3.6, 7); ctx.lineTo(3.6, -6); ctx.quadraticCurveTo(7, -3, 9, -6); stroke(ctx, '#8b7cf6', 1.8);
    ctx.restore();
  }
}

function drawRocket(ctx) {
  ctx.save(); ctx.translate(50, 50); ctx.rotate(0.5); ctx.translate(-50, -50);
  // flame
  ctx.beginPath(); ctx.moveTo(40, 80); ctx.quadraticCurveTo(38, 92, 50, 104); ctx.quadraticCurveTo(62, 92, 60, 80); ctx.closePath(); ctx.fillStyle = '#ffb35c'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(44, 80); ctx.quadraticCurveTo(44, 90, 50, 97); ctx.quadraticCurveTo(56, 90, 56, 80); ctx.closePath(); ctx.fillStyle = '#ffe680'; ctx.fill();
  // fins
  poly(ctx, [34, 58, 20, 78, 22, 86, 36, 78], '#ef6f6c');
  poly(ctx, [66, 58, 80, 78, 78, 86, 64, 78], '#ef6f6c');
  // body
  ctx.beginPath(); ctx.moveTo(50, 2); ctx.bezierCurveTo(70, 16, 70, 50, 64, 82); ctx.lineTo(36, 82); ctx.bezierCurveTo(30, 50, 30, 16, 50, 2); ctx.closePath();
  ctx.fillStyle = lin(ctx, 32, 0, 68, 0, ['#ffffff', '#eef0f8', '#d6dbeb']); ctx.fill();
  ctx.save(); ctx.clip(); poly(ctx, [30, 0, 70, 0, 70, 20, 30, 20], '#ef6f6c'); roundRect(ctx, 30, 70, 40, 14, 0, '#8b7cf6'); ctx.restore();
  // window with a face
  circle(ctx, 50, 40, 11, '#8b7cf6'); circle(ctx, 50, 40, 8.5, '#bfe9f5');
  eyes(ctx, 46.5, 53.5, 39, 1.7);
  smile(ctx, 50, 43.5, 2.6, '#2f4a7a', 1.3);
  ellipse(ctx, 44, 35, 3, 1.6, -0.6, 'rgba(255,255,255,.75)');
  ctx.restore();
  // stars
  for (const [x, y, r] of [[16, 18, 5], [86, 60, 4], [24, 50, 3]]) { starPath(ctx, x, y, r, r * 0.45); ctx.fillStyle = '#ffd166'; ctx.fill(); }
}

function drawSailboat(ctx) {
  // sails
  poly(ctx, [52, 8, 52, 66, 86, 66], '#ffffff');
  poly(ctx, [48, 16, 48, 66, 18, 66], '#ffd166');
  ctx.beginPath(); ctx.moveTo(52, 30); ctx.lineTo(66, 48); stroke(ctx, 'rgba(160,170,200,.35)', 1.4);
  roundRect(ctx, 48, 6, 4, 64, 2, '#8a5a3a');
  poly(ctx, [52, 6, 64, 10, 52, 14], '#ef6f6c');
  // hull
  ctx.beginPath(); ctx.moveTo(8, 68); ctx.lineTo(92, 68); ctx.quadraticCurveTo(84, 86, 72, 86); ctx.lineTo(28, 86); ctx.quadraticCurveTo(16, 86, 8, 68); ctx.closePath();
  ctx.fillStyle = '#ef6f6c'; ctx.fill();
  roundRect(ctx, 14, 72, 72, 4, 2, 'rgba(255,255,255,.75)');
  for (const x of [34, 50, 66]) { circle(ctx, x, 80, 2.6, '#fff'); circle(ctx, x, 80, 1.6, '#8fd3f4'); }
  // waves
  ctx.beginPath(); ctx.moveTo(2, 92);
  for (let x = 2; x < 98; x += 12) ctx.quadraticCurveTo(x + 6, 84, x + 12, 92);
  ctx.lineTo(98, 98); ctx.lineTo(2, 98); ctx.closePath();
  ctx.fillStyle = '#5aa9d3'; ctx.fill();
}

export const THINGS = {
  cupcake:    { name: 'Cupcake',    tint: true,  bg: ['#fff7ec', '#f6dfc6'], dots: '#eac9a6', draw: drawCupcake },
  icecream:   { name: 'Ice Cream',  tint: true,  bg: ['#f1edff', '#d9d0fb'], dots: '#c4b8f5', draw: drawIceCream },
  strawberry: { name: 'Strawberry', tint: false, bg: ['#effbf3', '#cfeedc'], dots: '#ace0c1', draw: drawStrawberry },
  apple:      { name: 'Apple',      tint: false, bg: ['#fffbe8', '#fbeab0'], dots: '#f1d77c', draw: drawApple },
  teapot:     { name: 'Teapot',     tint: true,  bg: ['#fff0f5', '#fbd3e2'], dots: '#f7b8cf', draw: drawTeapot },
  umbrella:   { name: 'Umbrella',   tint: true,  bg: ['#eef8ff', '#cde6fb'], dots: '#a9d2f3', draw: drawUmbrella },
  crown:      { name: 'Crown',      tint: false, bg: ['#f6f1ff', '#ddd2f7'], dots: '#c7b8ef', draw: drawCrown },
  guitar:     { name: 'Guitar',     tint: false, bg: ['#fff1ec', '#fbd2c4'], dots: '#f3ad99', draw: drawGuitar },
  rocket:     { name: 'Rocket',     tint: true,  bg: ['#eef1ff', '#cdd5fb'], dots: '#aab6f2', draw: drawRocket },
  sailboat:   { name: 'Sailboat',   tint: true,  bg: ['#e9fbff', '#bfe9f5'], dots: '#97d8ea', draw: drawSailboat },
};
