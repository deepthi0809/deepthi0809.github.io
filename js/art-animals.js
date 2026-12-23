// Animal pictures (100 x 100 canvas space). See art.js for how pictures are used.

import { TAU, ellipse, circle, roundRect, poly, lin, rad, stroke, eyes, smile, cheeks, shine } from './art-kit.js';

function drawOwl(ctx) {
  const body = '#a77b5a', dark = '#8a6146', belly = '#f3dfc4';
  // branch
  roundRect(ctx, 6, 87, 88, 8, 4, '#9a6b45');
  ellipse(ctx, 86, 84, 7, 3.5, -0.5, '#7cc08b');
  // ear tufts and body
  poly(ctx, [22, 30, 24, 8, 40, 22], dark);
  poly(ctx, [78, 30, 76, 8, 60, 22], dark);
  ellipse(ctx, 50, 56, 31, 35, 0, body);
  // wings
  ellipse(ctx, 21, 62, 10, 21, 0.15, dark);
  ellipse(ctx, 79, 62, 10, 21, -0.15, dark);
  // belly with feather marks
  ellipse(ctx, 50, 68, 19, 21, 0, belly);
  ctx.beginPath();
  for (const [x, y] of [[44, 60], [56, 60], [50, 68], [42, 75], [58, 75], [50, 82]]) { ctx.moveTo(x - 3, y - 2); ctx.quadraticCurveTo(x, y + 2, x + 3, y - 2); }
  stroke(ctx, 'rgba(138,97,70,.55)', 1.3);
  // eyes
  for (const x of [37, 63]) {
    circle(ctx, x, 40, 12, '#fff3e0');
    circle(ctx, x, 40, 8.5, '#f6b44a');
    circle(ctx, x, 40, 5.2, '#2f2438');
    circle(ctx, x - 2, 37.8, 1.9, '#fff');
  }
  poly(ctx, [46, 49, 54, 49, 50, 57], '#f08c3a');
  // feet
  for (const x of [41, 59]) for (const d of [-3, 0, 3]) circle(ctx, x + d, 88, 2.2, '#f08c3a');
  shine(ctx, 36, 24, 6, 3, -0.4);
}

function drawRabbit(ctx) {
  const fur = '#f4f1f8', shade = '#e2dcea', pink = '#f7b3c6';
  // ears
  ellipse(ctx, 37, 24, 8, 21, -0.18, fur); ellipse(ctx, 63, 24, 8, 21, 0.18, fur);
  ellipse(ctx, 37, 25, 4, 15, -0.18, pink); ellipse(ctx, 63, 25, 4, 15, 0.18, pink);
  // body and feet
  ellipse(ctx, 50, 81, 25, 17, 0, fur);
  ellipse(ctx, 33, 94, 9, 5, 0, shade); ellipse(ctx, 67, 94, 9, 5, 0, shade);
  // carrot in the paws
  ctx.save(); ctx.translate(64, 77); ctx.rotate(0.5);
  poly(ctx, [-4.5, -9, 4.5, -9, 0, 14], '#f6913f');
  ctx.beginPath(); ctx.moveTo(-3, -2); ctx.lineTo(1, -2); ctx.moveTo(-1.5, 4); ctx.lineTo(1.5, 4); stroke(ctx, '#d9702a', 1);
  ellipse(ctx, -2, -12, 2, 5, -0.3, '#6cc283'); ellipse(ctx, 2, -12, 2, 5, 0.3, '#5fbb78');
  ctx.restore();
  ellipse(ctx, 58, 76, 5.5, 4, 0, shade); ellipse(ctx, 70, 80, 5.5, 4, 0, shade);
  // head
  ellipse(ctx, 50, 54, 24, 21, 0, fur);
  shine(ctx, 38, 44, 6, 3, -0.5);
  eyes(ctx, 41, 59, 52, 3);
  ellipse(ctx, 50, 59, 3, 2.2, 0, pink);
  ctx.beginPath(); ctx.moveTo(50, 61); ctx.quadraticCurveTo(47, 65, 44, 63); ctx.moveTo(50, 61); ctx.quadraticCurveTo(53, 65, 56, 63); stroke(ctx, '#8a6a7a', 1.3);
  roundRect(ctx, 47.8, 63.2, 4.4, 4, 1, '#fff');
  cheeks(ctx, 35, 65, 60, 4.2);
}

function drawWhale(ctx) {
  // water spout
  ctx.beginPath(); ctx.moveTo(40, 32); ctx.quadraticCurveTo(39, 20, 30, 13); ctx.moveTo(40, 32); ctx.quadraticCurveTo(41, 18, 50, 12);
  stroke(ctx, '#8fd3f4', 3.2);
  for (const [x, y, r] of [[28, 11, 3.4], [40, 9, 3], [52, 10, 3.4], [34, 18, 2.2], [47, 17, 2.2]]) circle(ctx, x, y, r, '#8fd3f4');
  // tail
  ctx.beginPath(); ctx.moveTo(76, 62); ctx.quadraticCurveTo(86, 50, 84, 36); ctx.quadraticCurveTo(92, 40, 97, 32); ctx.quadraticCurveTo(98, 46, 90, 52); ctx.quadraticCurveTo(96, 58, 96, 66); ctx.quadraticCurveTo(88, 60, 80, 70); ctx.closePath();
  ctx.fillStyle = '#5b8fd9'; ctx.fill();
  // body
  ctx.beginPath(); ctx.moveTo(6, 64); ctx.bezierCurveTo(6, 40, 26, 30, 46, 30); ctx.bezierCurveTo(70, 30, 84, 50, 84, 66); ctx.bezierCurveTo(84, 82, 64, 90, 44, 90); ctx.bezierCurveTo(22, 90, 6, 82, 6, 64); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, 30, 0, 90, ['#7fb0ef', '#5b8fd9']); ctx.fill();
  // belly
  ctx.save(); ctx.clip();
  ellipse(ctx, 40, 92, 38, 18, 0, '#e8f2ff');
  ctx.beginPath(); for (let x = 16; x < 70; x += 7) { ctx.moveTo(x, 80); ctx.lineTo(x + 2, 92); } stroke(ctx, 'rgba(91,143,217,.3)', 1.2);
  ctx.restore();
  // fin
  ellipse(ctx, 48, 76, 9, 5, 0.6, '#4a7cc6');
  shine(ctx, 28, 42, 9, 4, -0.35);
  eyes(ctx, 22, 36, 60, 2.8);
  smile(ctx, 29, 68, 5, '#2f4a7a', 1.8);
  cheeks(ctx, 16, 42, 67, 3.8);
}

function drawTurtle(ctx) {
  // legs and tail
  for (const [x, rot] of [[26, 0.4], [70, -0.4]]) ellipse(ctx, x, 80, 8, 6, rot, '#8fcf7a');
  poly(ctx, [12, 72, 4, 78, 14, 78], '#8fcf7a');
  // head
  ellipse(ctx, 84, 62, 12, 11, 0, '#9bd886');
  eyes(ctx, 81, 89, 59, 2.2);
  smile(ctx, 85.5, 65, 3.5, '#3c6b2f', 1.4);
  ellipse(ctx, 80, 66, 2.6, 1.8, 0, 'rgba(255,120,150,.35)');
  // shell
  ctx.beginPath(); ctx.moveTo(10, 76); ctx.bezierCurveTo(10, 40, 30, 26, 44, 26); ctx.bezierCurveTo(60, 26, 78, 40, 78, 76); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, 26, 0, 76, ['#5fbb78', '#3f9a5c']); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.globalAlpha = 0.9;
  const hex = (cx, cy, r, f) => { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.85); } ctx.closePath(); ctx.fillStyle = f; ctx.fill(); };
  hex(44, 48, 10, '#8fd39b'); hex(26, 60, 8, '#7cc68c'); hex(62, 60, 8, '#7cc68c'); hex(44, 68, 7, '#7cc68c'); hex(30, 42, 6, '#7cc68c'); hex(58, 40, 6, '#7cc68c');
  ctx.globalAlpha = 1;
  ctx.restore();
  roundRect(ctx, 7, 72, 74, 7, 3.5, '#d8b46a');
  shine(ctx, 32, 36, 7, 3.5, -0.5);
}

function drawPenguin(ctx) {
  const navy = '#34405e';
  // feet
  ellipse(ctx, 40, 93, 8, 4, 0, '#f6a03c'); ellipse(ctx, 60, 93, 8, 4, 0, '#f6a03c');
  // flippers
  ellipse(ctx, 22, 60, 7, 18, 0.35, navy); ellipse(ctx, 78, 60, 7, 18, -0.35, navy);
  // body
  ellipse(ctx, 50, 54, 28, 39, 0, navy);
  ellipse(ctx, 50, 64, 19, 27, 0, '#fdfcff');
  // face mask
  ctx.beginPath(); ctx.moveTo(50, 33); ctx.bezierCurveTo(44, 24, 30, 28, 32, 42); ctx.bezierCurveTo(33, 50, 42, 52, 50, 52); ctx.bezierCurveTo(58, 52, 67, 50, 68, 42); ctx.bezierCurveTo(70, 28, 56, 24, 50, 33); ctx.closePath();
  ctx.fillStyle = '#fdfcff'; ctx.fill();
  eyes(ctx, 42, 58, 40, 2.7);
  poly(ctx, [45.5, 45, 54.5, 45, 50, 51], '#f6a03c');
  cheeks(ctx, 37, 63, 47, 3.6);
  shine(ctx, 38, 22, 6, 3, -0.5);
  // scarf
  roundRect(ctx, 26, 55, 48, 8, 4, '#ef6f6c');
  roundRect(ctx, 56, 58, 8, 18, 3, '#e35a5a');
  ctx.beginPath(); for (const x of [34, 42, 50]) { ctx.moveTo(x, 55.5); ctx.lineTo(x, 62.5); } stroke(ctx, 'rgba(255,255,255,.45)', 1.6);
}

function drawDuck(ctx) {
  const yel = '#ffd95a', deep = '#f6c23e';
  // tail
  poly(ctx, [80, 60, 96, 46, 90, 66], deep);
  // body
  ellipse(ctx, 56, 70, 36, 22, 0, yel);
  // head
  circle(ctx, 34, 38, 19, yel);
  // little hair curl
  ctx.beginPath(); ctx.moveTo(34, 20); ctx.quadraticCurveTo(30, 12, 37, 12); stroke(ctx, deep, 2.6);
  // beak
  ellipse(ctx, 15, 44, 10, 5, 0.1, '#f6913f');
  ellipse(ctx, 16, 47.5, 8, 3, 0.1, '#e9792c');
  eyes(ctx, 28, 41, 36, 2.6);
  ellipse(ctx, 28, 45, 3.6, 2.4, 0, 'rgba(255,120,150,.4)');
  // wing
  ctx.beginPath(); ctx.moveTo(44, 64); ctx.bezierCurveTo(54, 54, 74, 56, 78, 66); ctx.bezierCurveTo(70, 80, 52, 80, 44, 64); ctx.closePath();
  ctx.fillStyle = deep; ctx.fill();
  ctx.beginPath(); ctx.moveTo(56, 68); ctx.quadraticCurveTo(64, 64, 72, 67); stroke(ctx, 'rgba(255,255,255,.45)', 1.4);
  shine(ctx, 26, 27, 5, 2.6, -0.5);
  // water ripples
  ctx.globalAlpha = 0.9;
  roundRect(ctx, 18, 88, 74, 6, 3, '#8fd3f4');
  roundRect(ctx, 28, 93, 52, 4, 2, '#b8e4f8');
  ctx.globalAlpha = 1;
}

function drawSnail(ctx) {
  // body
  ctx.beginPath(); ctx.moveTo(92, 90); ctx.lineTo(28, 90); ctx.bezierCurveTo(16, 90, 12, 80, 14, 66); ctx.bezierCurveTo(15, 52, 30, 50, 32, 64); ctx.lineTo(34, 80); ctx.lineTo(86, 80); ctx.quadraticCurveTo(96, 84, 92, 90); ctx.closePath();
  ctx.fillStyle = '#c8e68a'; ctx.fill();
  roundRect(ctx, 30, 86, 60, 4, 2, '#a9d36b');
  // eye stalks
  ctx.beginPath(); ctx.moveTo(19, 56); ctx.lineTo(14, 42); ctx.moveTo(27, 56); ctx.lineTo(30, 42); stroke(ctx, '#a9d36b', 2.6);
  circle(ctx, 14, 41, 4.4, '#fff'); circle(ctx, 30, 41, 4.4, '#fff');
  circle(ctx, 14.6, 41.6, 2.3, '#2f2438'); circle(ctx, 30.6, 41.6, 2.3, '#2f2438');
  smile(ctx, 22, 69, 3.5, '#5b7a2a', 1.5);
  ellipse(ctx, 16.5, 66, 2.6, 1.7, 0, 'rgba(255,120,150,.4)');
  // shell
  circle(ctx, 60, 54, 28, rad(ctx, 54, 48, 32, ['#ffc7a8', '#f48fb1', '#d96a9a']));
  ctx.beginPath();
  for (let t = 0; t < 4.2 * Math.PI; t += 0.08) { const r = 2 + t * 1.85; ctx.lineTo(60 + Math.cos(t) * r, 54 + Math.sin(t) * r); }
  stroke(ctx, 'rgba(255,255,255,.7)', 3.2);
  shine(ctx, 48, 36, 7, 3.5, -0.6);
}

function drawFox(ctx) {
  const orange = '#f58b4c', deep = '#e06f33', cream = '#fff4e6';
  // tail
  ctx.beginPath(); ctx.moveTo(62, 86); ctx.bezierCurveTo(86, 88, 98, 70, 94, 52); ctx.bezierCurveTo(90, 40, 80, 44, 82, 56); ctx.bezierCurveTo(84, 70, 74, 76, 60, 76); ctx.closePath();
  ctx.fillStyle = orange; ctx.fill();
  ctx.beginPath(); ctx.moveTo(94, 52); ctx.bezierCurveTo(90, 40, 80, 44, 82, 56); ctx.bezierCurveTo(86, 54, 92, 56, 94, 52); ctx.closePath(); ctx.fillStyle = cream; ctx.fill();
  // body
  ellipse(ctx, 48, 76, 22, 20, 0, orange);
  ellipse(ctx, 48, 80, 12, 15, 0, cream);
  ellipse(ctx, 38, 94, 7, 4, 0, deep); ellipse(ctx, 58, 94, 7, 4, 0, deep);
  // ears
  poly(ctx, [24, 40, 26, 8, 44, 26], orange); poly(ctx, [72, 40, 70, 8, 52, 26], orange);
  poly(ctx, [29, 32, 29.5, 16, 39, 26], '#5a3a2e'); poly(ctx, [67, 32, 66.5, 16, 57, 26], '#5a3a2e');
  // head
  ctx.beginPath(); ctx.moveTo(48, 62); ctx.bezierCurveTo(36, 60, 20, 50, 20, 38); ctx.bezierCurveTo(20, 24, 34, 20, 48, 20); ctx.bezierCurveTo(62, 20, 76, 24, 76, 38); ctx.bezierCurveTo(76, 50, 60, 60, 48, 62); ctx.closePath();
  ctx.fillStyle = orange; ctx.fill();
  ctx.beginPath(); ctx.moveTo(48, 62); ctx.bezierCurveTo(40, 60, 24, 52, 22, 42); ctx.quadraticCurveTo(36, 44, 48, 54); ctx.quadraticCurveTo(60, 44, 74, 42); ctx.bezierCurveTo(72, 52, 56, 60, 48, 62); ctx.closePath();
  ctx.fillStyle = cream; ctx.fill();
  eyes(ctx, 38, 58, 38, 2.8);
  ellipse(ctx, 48, 55, 3.6, 2.6, 0, '#3a2a2a');
  cheeks(ctx, 31, 65, 46, 3.6);
  shine(ctx, 34, 26, 6, 3, -0.4);
}

function drawElephant(ctx) {
  const grey = '#a9b6d3', dark = '#8e9cbd', pink = '#f5b5c8';
  // body and legs
  ellipse(ctx, 52, 80, 26, 15, 0, '#bcc7df');
  roundRect(ctx, 32, 80, 11, 15, 5, dark); roundRect(ctx, 61, 80, 11, 15, 5, dark);
  // ears
  ellipse(ctx, 22, 44, 19, 23, -0.2, dark); ellipse(ctx, 78, 44, 19, 23, 0.2, dark);
  ellipse(ctx, 23, 45, 12, 16, -0.2, pink); ellipse(ctx, 77, 45, 12, 16, 0.2, pink);
  // head
  circle(ctx, 50, 42, 23, grey);
  // trunk
  ctx.beginPath(); ctx.moveTo(44, 52); ctx.bezierCurveTo(42, 70, 46, 82, 58, 82); ctx.bezierCurveTo(64, 82, 66, 76, 64, 72); ctx.bezierCurveTo(60, 76, 54, 74, 54, 66); ctx.lineTo(56, 52); ctx.closePath();
  ctx.fillStyle = grey; ctx.fill(); stroke(ctx, dark, 1.8);
  ctx.beginPath(); for (const y of [60, 66, 72]) { ctx.moveTo(45, y); ctx.lineTo(53, y - 1); } stroke(ctx, 'rgba(110,125,160,.45)', 1.2);
  // tusks
  poly(ctx, [40, 56, 44, 56, 38, 64], '#fffaf0'); poly(ctx, [60, 56, 56, 56, 62, 64], '#fffaf0');
  eyes(ctx, 41, 59, 40, 2.8);
  cheeks(ctx, 34, 66, 49, 4);
  shine(ctx, 40, 26, 7, 3.5, -0.4);
}

function drawBee(ctx) {
  // wings
  ctx.globalAlpha = 0.75;
  ellipse(ctx, 38, 26, 13, 17, -0.5, '#d9f0ff'); ellipse(ctx, 62, 26, 13, 17, 0.5, '#d9f0ff');
  ctx.globalAlpha = 1;
  ellipse(ctx, 38, 26, 13, 17, -0.5); stroke(ctx, '#a6d4f2', 1.4);
  ellipse(ctx, 62, 26, 13, 17, 0.5); stroke(ctx, '#a6d4f2', 1.4);
  // stinger
  poly(ctx, [86, 58, 97, 62, 86, 66], '#3a2f2a');
  // body with stripes
  ellipse(ctx, 52, 62, 36, 27, 0, '#ffd34d');
  ctx.save(); ellipse(ctx, 52, 62, 36, 27); ctx.clip();
  for (const x of [52, 66, 80]) roundRect(ctx, x - 4, 30, 8, 70, 3, '#3a2f2a');
  ctx.restore();
  shine(ctx, 36, 46, 9, 4, -0.3);
  // antennae
  ctx.beginPath(); ctx.moveTo(26, 42); ctx.quadraticCurveTo(18, 30, 14, 30); ctx.moveTo(34, 40); ctx.quadraticCurveTo(32, 28, 28, 24); stroke(ctx, '#3a2f2a', 1.8);
  circle(ctx, 14, 30, 2.6, '#3a2f2a'); circle(ctx, 28, 24, 2.6, '#3a2f2a');
  eyes(ctx, 24, 38, 58, 2.8);
  smile(ctx, 31, 66, 4.5, '#6b4a12', 1.6);
  cheeks(ctx, 19, 43, 66, 3.6);
}

// tint: allow hue shifts on later chapters (no: natural colours matter)
export const ANIMALS = {
  owl:      { name: 'Owl',      tint: false, bg: ['#f6f1ff', '#ddd2f7'], dots: '#c7b8ef', draw: drawOwl },
  rabbit:   { name: 'Bunny',    tint: false, bg: ['#effbf3', '#cfeedc'], dots: '#ace0c1', draw: drawRabbit },
  whale:    { name: 'Whale',    tint: true,  bg: ['#e9fbff', '#bfe9f5'], dots: '#97d8ea', draw: drawWhale },
  turtle:   { name: 'Turtle',   tint: true,  bg: ['#fffbe8', '#fbeab0'], dots: '#f1d77c', draw: drawTurtle },
  penguin:  { name: 'Penguin',  tint: false, bg: ['#eef8ff', '#cde6fb'], dots: '#a9d2f3', draw: drawPenguin },
  duck:     { name: 'Duckling', tint: false, bg: ['#f3fbff', '#d6ecfa'], dots: '#b8daf2', draw: drawDuck },
  snail:    { name: 'Snail',    tint: true,  bg: ['#f7fff0', '#e2f5cf'], dots: '#c7e8a8', draw: drawSnail },
  fox:      { name: 'Fox',      tint: false, bg: ['#f3fbff', '#d9edf8'], dots: '#b4d8ee', draw: drawFox },
  elephant: { name: 'Elephant', tint: false, bg: ['#fff0f5', '#fbd3e2'], dots: '#f7b8cf', draw: drawElephant },
  bee:      { name: 'Bee',      tint: false, bg: ['#f3fbff', '#dcefd0'], dots: '#bfe0a8', draw: drawBee },
};
