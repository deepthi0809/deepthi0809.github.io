// Cartoon people (100 x 100 canvas space). See art.js for how pictures are used.
// Each is a friendly bust: shoulders at the bottom, a round face, and one thing they love.

import { TAU, ellipse, circle, roundRect, poly, lin, rad, stroke, eyes, smile, cheeks, shine, starPath, heartPath, cloud, face, SKIN } from './art-kit.js';

const HX = 50, HY = 50, HR = 19;   // where the head sits

function shoulders(ctx, color, y = 72) { roundRect(ctx, 15, y, 70, 104 - y, 18, color); }
function neck(ctx, skin) { roundRect(ctx, 43, 62, 14, 12, 4, skin[1]); }

function drawAstronaut(ctx) {
  // suit
  shoulders(ctx, '#f4f6fb', 70);
  roundRect(ctx, 36, 80, 28, 14, 4, '#d6dbeb');
  for (const [x, c] of [[42, '#ef6f6c'], [50, '#ffd166'], [58, '#7ad3c9']]) circle(ctx, x, 87, 2.6, c);
  roundRect(ctx, 22, 80, 9, 9, 2, '#8b7cf6');
  // helmet
  circle(ctx, HX, 45, 31, '#f4f6fb');
  ctx.beginPath(); ctx.arc(HX, 45, 31, 0, TAU); stroke(ctx, '#d6dbeb', 2.4);
  ctx.beginPath(); ctx.moveTo(66, 18); ctx.lineTo(74, 8); stroke(ctx, '#c9cfdb', 2); circle(ctx, 74, 7, 3, '#ef6f6c');
  // visor with a face inside
  ellipse(ctx, HX, 48, 23, 21, 0, '#2f3b66');
  ctx.save(); ellipse(ctx, HX, 48, 23, 21); ctx.clip();
  face(ctx, HX, 52, 15, SKIN.tan, { ears: false });
  ellipse(ctx, HX, 36, 17, 7, 0, '#3a2a24');
  ellipse(ctx, 38, 36, 9, 14, -0.6, 'rgba(255,255,255,.22)');
  ctx.restore();
  // stars around
  for (const [x, y, r] of [[12, 16, 5], [90, 30, 4], [10, 56, 3]]) { starPath(ctx, x, y, r, r * 0.45); ctx.fillStyle = '#ffd166'; ctx.fill(); }
}

function drawGardener(ctx) {
  const skin = SKIN.brown, hair = '#2f2420';
  // curly hair behind
  for (const [x, y, r] of [[30, 52, 9], [70, 52, 9], [33, 62, 7], [67, 62, 7], [38, 40, 10], [62, 40, 10]]) circle(ctx, x, y, r, hair);
  shoulders(ctx, '#7cc08b');
  // overall bib
  roundRect(ctx, 34, 78, 32, 26, 4, '#5b8fd9');
  circle(ctx, 38, 82, 1.8, '#ffd166'); circle(ctx, 62, 82, 1.8, '#ffd166');
  neck(ctx, skin);
  face(ctx, HX, HY, HR, skin);
  // straw hat
  ellipse(ctx, HX, 34, 34, 8.5, 0, '#f2cf7d');
  ellipse(ctx, HX, 27, 18, 12, 0, '#f2cf7d');
  roundRect(ctx, 32, 28, 36, 5, 2.5, '#f472b6');
  for (let i = 0; i < 5; i++) { const a = i * TAU / 5; circle(ctx, 66 + Math.cos(a) * 3, 27 + Math.sin(a) * 3, 2.3, '#fff'); }
  circle(ctx, 66, 27, 1.8, '#ffd166');
  // watering can
  roundRect(ctx, 66, 76, 22, 18, 4, '#7ad3c9');
  ctx.beginPath(); ctx.moveTo(68, 78); ctx.quadraticCurveTo(77, 66, 86, 78); stroke(ctx, '#5fb0a8', 2.6);
  ctx.beginPath(); ctx.moveTo(86, 84); ctx.lineTo(96, 72); stroke(ctx, '#7ad3c9', 3.4);
  ellipse(ctx, 96.5, 71, 3, 2, -0.8, '#5fb0a8');
  for (const [x, y] of [[92, 62], [97, 60], [95, 66]]) circle(ctx, x, y, 1.2, '#8fd3f4');
  circle(ctx, 68, 86, 4.5, skin[0]);
}

function drawKiteFlyer(ctx) {
  const skin = SKIN.light, hair = '#e0a05a';
  // kite and string
  ctx.beginPath(); ctx.moveTo(74, 84); ctx.quadraticCurveTo(70, 50, 80, 26); stroke(ctx, 'rgba(120,100,140,.6)', 0.9);
  ctx.beginPath(); ctx.moveTo(80, 26); ctx.quadraticCurveTo(76, 40, 86, 48); ctx.quadraticCurveTo(94, 56, 90, 66); stroke(ctx, '#8b7cf6', 1.2);
  for (const [x, y] of [[84, 46], [91, 58]]) { poly(ctx, [x - 3, y - 2, x + 3, y + 2, x + 3, y - 2, x - 3, y + 2], '#f472b6'); }
  poly(ctx, [80, 2, 94, 14, 80, 28, 68, 14], '#ef6f6c');
  poly(ctx, [80, 2, 94, 14, 80, 14], '#ffd166'); poly(ctx, [68, 14, 80, 28, 80, 14], '#ffd166');
  // pigtails
  circle(ctx, 27, 50, 8.5, hair); circle(ctx, 73, 50, 8.5, hair);
  circle(ctx, 31, 44, 3, '#f472b6'); circle(ctx, 69, 44, 3, '#f472b6');
  circle(ctx, HX, 46, 21, hair);
  shoulders(ctx, '#ffd166');
  ctx.beginPath(); ctx.moveTo(40, 72); ctx.quadraticCurveTo(50, 80, 60, 72); stroke(ctx, '#f6c23e', 2.6);
  neck(ctx, skin);
  face(ctx, HX, 51, HR, skin);
  // fringe
  ctx.save(); circle(ctx, HX, 51, HR); ctx.clip();
  ellipse(ctx, 42, 32, 16, 9, 0.35, hair); ellipse(ctx, 60, 33, 13, 8, -0.4, hair);
  ctx.restore();
  // hand holding the string
  circle(ctx, 74, 86, 5, skin[0]);
}

function drawPainter(ctx) {
  const skin = SKIN.dark, hair = '#1f1a1a';
  // striped shirt
  shoulders(ctx, '#ffffff');
  ctx.save(); roundRect(ctx, 15, 72, 70, 32, 18); ctx.clip();
  for (let y = 76; y < 100; y += 7) roundRect(ctx, 0, y, 100, 3.2, 0, '#5b6fc7');
  ctx.restore();
  neck(ctx, skin);
  ellipse(ctx, HX, 40, 20, 12, 0, hair);
  face(ctx, HX, HY, HR, skin);
  // beard
  ctx.save(); circle(ctx, HX, HY, HR); ctx.clip();
  ctx.beginPath(); ctx.moveTo(31, 52); ctx.quadraticCurveTo(50, 80, 69, 52); ctx.lineTo(69, 72); ctx.lineTo(31, 72); ctx.closePath(); ctx.fillStyle = hair; ctx.fill();
  ctx.restore();
  ellipse(ctx, HX, 59, 6, 3, 0, skin[0]);
  ctx.beginPath(); ctx.arc(HX, 57.5, 3.2, 0.15 * Math.PI, 0.85 * Math.PI); stroke(ctx, '#f5c2b0', 1.5);
  // beret
  ellipse(ctx, 48, 33, 22, 8.5, -0.12, '#ef6f6c');
  ellipse(ctx, 46, 30, 18, 8, -0.12, '#ef6f6c');
  circle(ctx, 48, 22, 2.6, '#d9534f');
  // palette
  ctx.beginPath(); ctx.ellipse(24, 86, 18, 12, -0.2, 0, TAU); ctx.fillStyle = '#e8b06a'; ctx.fill();
  circle(ctx, 30, 90, 3, '#f5e6d0');
  for (const [x, y, c] of [[14, 82, '#ef6f6c'], [21, 78, '#ffd166'], [29, 79, '#7ad3c9'], [17, 90, '#8b7cf6']]) circle(ctx, x, y, 3, c);
  // brush
  ctx.beginPath(); ctx.moveTo(74, 92); ctx.lineTo(90, 62); stroke(ctx, '#8a5a3a', 2.8);
  ellipse(ctx, 91.5, 58.5, 2.4, 4.5, 0.5, '#5b8fd9');
  circle(ctx, 76, 88, 5, skin[0]);
}

function drawDoctor(ctx) {
  const skin = SKIN.tan, hair = '#3b2a20';
  // bun and hair
  circle(ctx, HX, 26, 9.5, hair);
  circle(ctx, HX, 47, 21, hair);
  // coat with shirt
  shoulders(ctx, '#ffffff');
  poly(ctx, [38, 72, 62, 72, 50, 92], '#8fc3f0');
  ctx.beginPath(); ctx.moveTo(38, 72); ctx.lineTo(50, 92); ctx.lineTo(62, 72); stroke(ctx, '#e3e7ef', 2);
  neck(ctx, skin);
  face(ctx, HX, HY, HR, skin);
  ctx.save(); circle(ctx, HX, HY, HR); ctx.clip();
  ellipse(ctx, HX, 33, 22, 10, 0, hair);
  ctx.restore();
  // stethoscope
  ctx.beginPath(); ctx.moveTo(36, 72); ctx.quadraticCurveTo(32, 90, 44, 92); ctx.moveTo(64, 72); ctx.quadraticCurveTo(68, 84, 62, 88); stroke(ctx, '#6b7a99', 2.4);
  circle(ctx, 62, 90, 4, '#c9cfdb'); circle(ctx, 62, 90, 2.2, '#6b7a99');
  // badge
  roundRect(ctx, 22, 84, 11, 11, 2, '#fff');
  roundRect(ctx, 26, 85.5, 3, 8, 1, '#ef6f6c'); roundRect(ctx, 23.5, 88, 8, 3, 1, '#ef6f6c');
  // heart
  ctx.save(); ctx.translate(82, 24); ctx.scale(0.14, 0.14); ctx.translate(-50, -50);
  heartPath(ctx);
  ctx.restore(); ctx.fillStyle = '#f472b6'; ctx.fill();
}

function drawFirefighter(ctx) {
  const skin = SKIN.light;
  // coat
  shoulders(ctx, '#e8a33c');
  roundRect(ctx, 15, 86, 70, 5, 0, '#ffe680');
  roundRect(ctx, 15, 91, 70, 2.5, 0, '#e6e9f0');
  roundRect(ctx, 48, 72, 4, 32, 1, '#c9862a');
  neck(ctx, skin);
  face(ctx, HX, 52, HR, skin);
  ellipse(ctx, 40, 40, 7, 4, 0.3, '#c0703a'); ellipse(ctx, 60, 40, 7, 4, -0.3, '#c0703a');
  // helmet
  ellipse(ctx, HX, 39, 33, 7, 0, '#d94545');
  ctx.beginPath(); ctx.ellipse(HX, 37, 22, 20, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#ef5350'; ctx.fill();
  roundRect(ctx, 47.5, 17, 5, 20, 2.5, '#d94545');
  // badge
  poly(ctx, [50, 22, 57, 25, 56, 33, 50, 36, 44, 33, 43, 25], '#ffd166');
  starPath(ctx, 50, 29, 3.6, 1.6); ctx.fillStyle = '#e8a33c'; ctx.fill();
  shine(ctx, 38, 25, 5, 2.5, -0.6);
  // little hose nozzle and water
  roundRect(ctx, 70, 76, 14, 6, 3, '#6b7a99');
  for (const [x, y, r] of [[88, 74, 2.4], [92, 68, 2], [95, 62, 1.6], [90, 64, 1.3]]) circle(ctx, x, y, r, '#8fd3f4');
  circle(ctx, 70, 80, 5, skin[0]);
}

function drawBookworm(ctx) {
  const skin = SKIN.dark, hair = '#1f1a1a';
  // puffy hair
  for (const [x, y, r] of [[HX, 36, 18], [34, 42, 12], [66, 42, 12], [40, 30, 11], [60, 30, 11]]) circle(ctx, x, y, r, hair);
  shoulders(ctx, '#8b7cf6', 70);
  neck(ctx, skin);
  face(ctx, HX, 48, 18, skin);
  // round glasses
  ctx.beginPath(); ctx.arc(43, 48, 5.5, 0, TAU); ctx.moveTo(62.5, 48); ctx.arc(57, 48, 5.5, 0, TAU); ctx.moveTo(48.5, 48); ctx.lineTo(51.5, 48); stroke(ctx, '#3a2f2a', 1.5);
  // open book
  poly(ctx, [10, 66, 50, 74, 50, 98, 10, 90], '#5b8fd9');
  poly(ctx, [90, 66, 50, 74, 50, 98, 90, 90], '#5b8fd9');
  poly(ctx, [13, 66, 50, 72, 50, 94, 13, 87], '#ffffff');
  poly(ctx, [87, 66, 50, 72, 50, 94, 87, 87], '#f7f5ff');
  ctx.beginPath();
  for (const y of [74, 79, 84]) { ctx.moveTo(18, y - 4); ctx.lineTo(44, y); ctx.moveTo(82, y - 4); ctx.lineTo(56, y); }
  stroke(ctx, '#d6dbeb', 1.4);
  ctx.save(); ctx.translate(30, 84); ctx.scale(0.08, 0.08); ctx.translate(-50, -50);
  heartPath(ctx);
  ctx.restore(); ctx.fillStyle = '#f472b6'; ctx.fill();
  // hands
  circle(ctx, 12, 78, 5, skin[0]); circle(ctx, 88, 78, 5, skin[0]);
}

function drawPilot(ctx) {
  const skin = SKIN.light;
  // scarf trailing in the wind
  ctx.beginPath(); ctx.moveTo(58, 70); ctx.quadraticCurveTo(78, 66, 94, 56); ctx.lineTo(96, 64); ctx.quadraticCurveTo(80, 74, 62, 78); ctx.closePath();
  ctx.fillStyle = '#ffffff'; ctx.fill(); stroke(ctx, '#e3e7ef', 1);
  // jacket
  shoulders(ctx, '#a8703f');
  ellipse(ctx, 50, 74, 22, 6, 0, '#e9d7bd');
  roundRect(ctx, 48.5, 78, 3, 26, 1, '#8a5a3a');
  neck(ctx, skin);
  ellipse(ctx, 50, 72, 12, 5, 0, '#ffffff');
  // ear flaps and cap
  ellipse(ctx, 32, 52, 6, 10, 0, '#8a5a3a'); ellipse(ctx, 68, 52, 6, 10, 0, '#8a5a3a');
  face(ctx, HX, HY, HR, skin, { ears: false });
  ctx.beginPath(); ctx.arc(HX, HY, HR + 1, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); ctx.fillStyle = '#8a5a3a'; ctx.fill();
  // goggles on the forehead
  roundRect(ctx, 30, 36, 40, 4, 2, '#5a3a2e');
  for (const x of [41, 59]) { circle(ctx, x, 37, 7, '#c9cfdb'); circle(ctx, x, 37, 5, '#8fd3f4'); ellipse(ctx, x - 1.6, 35.4, 2, 1.2, -0.5, 'rgba(255,255,255,.8)'); }
  // clouds
  cloud(ctx, 18, 18, 1.1); cloud(ctx, 84, 30, 0.8);
}

function drawScientist(ctx) {
  const skin = SKIN.brown, hair = '#2a1f1c';
  // afro
  circle(ctx, HX, 42, 26, hair);
  // lab coat
  shoulders(ctx, '#ffffff');
  poly(ctx, [40, 72, 60, 72, 50, 86], '#7ad3c9');
  ctx.beginPath(); ctx.moveTo(40, 72); ctx.lineTo(50, 86); ctx.lineTo(60, 72); ctx.moveTo(50, 86); ctx.lineTo(50, 104); stroke(ctx, '#e3e7ef', 1.8);
  roundRect(ctx, 23, 84, 10, 8, 2, '#e3e7ef');
  ctx.beginPath(); ctx.moveTo(26, 84); ctx.lineTo(26, 80); stroke(ctx, '#5b8fd9', 1.6);
  neck(ctx, skin);
  face(ctx, HX, HY + 2, HR - 1, skin);
  // safety goggles
  roundRect(ctx, 32, 46, 36, 4, 2, '#7ad3c9');
  for (const x of [43, 57]) { ctx.globalAlpha = 0.45; roundRect(ctx, x - 7, 45, 14, 10, 4, '#bfe9f5'); ctx.globalAlpha = 1; roundRect(ctx, x - 7, 45, 14, 10, 4); stroke(ctx, '#5fb0a8', 1.6); }
  // flask
  ctx.save(); ctx.translate(78, 78);
  ctx.beginPath(); ctx.moveTo(-3, -16); ctx.lineTo(3, -16); ctx.lineTo(3, -6); ctx.lineTo(11, 10); ctx.quadraticCurveTo(12, 14, 8, 14); ctx.lineTo(-8, 14); ctx.quadraticCurveTo(-12, 14, -11, 10); ctx.lineTo(-3, -6); ctx.closePath();
  ctx.fillStyle = 'rgba(230,245,255,.95)'; ctx.fill(); stroke(ctx, '#a6d4f2', 1.4);
  poly(ctx, [-7, 3, 7, 3, 11, 10, 8, 14, -8, 14, -11, 10], '#8fdc7a');
  for (const [x, y, r] of [[-2, 8, 1.6], [3, 6, 1.1], [1, -10, 1.4], [5, -20, 2], [-3, -24, 1.4]]) circle(ctx, x, y, r, '#c8f0b8');
  ctx.restore();
  circle(ctx, 69, 88, 5, skin[0]);
}

function drawSnowKid(ctx) {
  const skin = SKIN.tan;
  // puffy jacket
  shoulders(ctx, '#5b8fd9', 70);
  ctx.beginPath(); for (const y of [80, 90]) { ctx.moveTo(18, y); ctx.lineTo(82, y); } stroke(ctx, 'rgba(255,255,255,.3)', 1.6);
  // scarf
  roundRect(ctx, 32, 64, 36, 10, 5, '#ef6f6c');
  roundRect(ctx, 58, 68, 9, 22, 3, '#ef6f6c');
  ctx.beginPath(); for (const x of [38, 45, 52]) { ctx.moveTo(x, 64.5); ctx.lineTo(x, 73.5); } ctx.moveTo(58, 78); ctx.lineTo(67, 78); stroke(ctx, '#fff', 1.8);
  face(ctx, HX, 48, 18, skin);
  // beanie with pompom
  ctx.beginPath(); ctx.arc(HX, 46, 20, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#ffd166'; ctx.fill();
  roundRect(ctx, 28, 38, 44, 8, 4, '#f6b93b');
  circle(ctx, HX, 22, 6.5, '#ffffff');
  ctx.beginPath(); for (const x of [38, 46, 54, 62]) { ctx.moveTo(x, 30); ctx.lineTo(x, 37); } stroke(ctx, 'rgba(255,255,255,.4)', 1.4);
  // mittens with a snowball
  circle(ctx, 24, 86, 6.5, '#ef6f6c'); circle(ctx, 76, 86, 6.5, '#ef6f6c');
  circle(ctx, 24, 76, 7, '#ffffff'); ctx.beginPath(); ctx.arc(24, 76, 7, 0, TAU); stroke(ctx, '#d6dbeb', 1.2);
  // snowflakes
  for (const [x, y, r] of [[12, 16, 4], [86, 22, 5], [90, 50, 3.5]]) {
    ctx.beginPath(); for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    stroke(ctx, '#a6d4f2', 1.6);
  }
}

// people keep their natural colours (no hue shifts)
export const PEOPLE = {
  astronaut:   { name: 'Astronaut',   tint: false, bg: ['#eef1ff', '#cdd5fb'], dots: '#aab6f2', draw: drawAstronaut },
  gardener:    { name: 'Gardener',    tint: false, bg: ['#f7fff0', '#e2f5cf'], dots: '#c7e8a8', draw: drawGardener },
  kiteflyer:   { name: 'Kite Flyer',  tint: false, bg: ['#eef8ff', '#cde6fb'], dots: '#a9d2f3', draw: drawKiteFlyer },
  painter:     { name: 'Painter',     tint: false, bg: ['#fffbe8', '#fbeab0'], dots: '#f1d77c', draw: drawPainter },
  doctor:      { name: 'Doctor',      tint: false, bg: ['#effbf3', '#cfeedc'], dots: '#ace0c1', draw: drawDoctor },
  firefighter: { name: 'Firefighter', tint: false, bg: ['#fff1ec', '#fbd2c4'], dots: '#f3ad99', draw: drawFirefighter },
  bookworm:    { name: 'Bookworm',    tint: false, bg: ['#fff0f5', '#fbd3e2'], dots: '#f7b8cf', draw: drawBookworm },
  pilot:       { name: 'Pilot',       tint: false, bg: ['#e9fbff', '#bfe9f5'], dots: '#97d8ea', draw: drawPilot },
  scientist:   { name: 'Scientist',   tint: false, bg: ['#f6f1ff', '#ddd2f7'], dots: '#c7b8ef', draw: drawScientist },
  snowkid:     { name: 'Snow Day',    tint: false, bg: ['#f3fbff', '#d6ecfa'], dots: '#b8daf2', draw: drawSnowKid },
};
