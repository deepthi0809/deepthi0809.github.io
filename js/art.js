// Original illustrations, drawn entirely in code on a 100 x 100 canvas space.
// Each shape paints only inside its own silhouette; the silhouette used for the
// arrow grid is sampled from the alpha channel of that drawing.

import { TAU, ellipse, circle, roundRect, poly, lin, rad, stroke, eyes, smile, cheeks, shine, heartPath, starPath, archPath, pine } from './art-kit.js';
import { ANIMALS } from './art-animals.js';
import { THINGS } from './art-things.js';
import { PEOPLE } from './art-people.js';
import { SCENES } from './art-scenes.js';

// ---------------------------------------------------------------- shapes


function drawHeart(ctx) {
  heartPath(ctx);
  ctx.fillStyle = lin(ctx, 20, 10, 80, 90, ['#ff9fbf', '#f2577f', '#d93a68']);
  ctx.fill();
  ctx.save(); heartPath(ctx); ctx.clip();
  // little hearts pattern
  ctx.globalAlpha = 0.18;
  for (let y = 16; y < 90; y += 14) for (let x = 10 + (y % 28 ? 7 : 0); x < 95; x += 14) circle(ctx, x, y, 2.2, '#fff');
  ctx.globalAlpha = 1;
  ctx.restore();
  shine(ctx, 26, 28, 10, 6, -0.7);
  circle(ctx, 40, 20, 2.4, 'rgba(255,255,255,.7)');
  eyes(ctx, 39, 61, 46, 3.4);
  smile(ctx, 50, 56, 6, '#5a1f33', 2.2);
  cheeks(ctx, 31, 69, 55, 5);
}

function drawTeddy(ctx) {
  const fur = '#c99568', dark = '#a8724c', light = '#f3dbbf';
  // ears
  circle(ctx, 27, 19, 11.5, fur); circle(ctx, 73, 19, 11.5, fur);
  circle(ctx, 27, 19, 6, light); circle(ctx, 73, 19, 6, light);
  // feet & arms
  ellipse(ctx, 34, 90, 11.5, 7.5, 0, dark); ellipse(ctx, 66, 90, 11.5, 7.5, 0, dark);
  ellipse(ctx, 25, 66, 9, 14, 0.5, dark); ellipse(ctx, 75, 66, 9, 14, -0.5, dark);
  // body
  ellipse(ctx, 50, 72, 24, 21, 0, fur);
  ellipse(ctx, 50, 75, 14, 12, 0, light);
  // paw pads
  ellipse(ctx, 34, 91, 5, 3.4, 0, light); ellipse(ctx, 66, 91, 5, 3.4, 0, light);
  // head
  circle(ctx, 50, 36, 24, fur);
  shine(ctx, 38, 24, 8, 4.5, -0.6);
  ellipse(ctx, 50, 44, 10.5, 8, 0, light);
  ellipse(ctx, 50, 40.5, 4, 3, 0, '#4a2f25');
  ctx.beginPath(); ctx.moveTo(50, 43); ctx.lineTo(50, 46);
  ctx.moveTo(46, 47.5); ctx.quadraticCurveTo(50, 50, 54, 47.5);
  stroke(ctx, '#4a2f25', 1.6);
  eyes(ctx, 40.5, 59.5, 32, 2.8);
  cheeks(ctx, 33, 67, 41, 4);
  // bow tie
  poly(ctx, [50, 58, 39, 52, 39, 64], '#ef7aa1');
  poly(ctx, [50, 58, 61, 52, 61, 64], '#ef7aa1');
  circle(ctx, 50, 58, 3.2, '#d95b86');
  // heart patch
  ctx.save(); ctx.translate(58, 76); ctx.scale(0.09, 0.09); ctx.translate(-50, -50); heartPath(ctx); ctx.restore();
  ctx.fillStyle = '#f39ab7'; ctx.fill();
}

function drawFlower(ctx) {
  // stem & leaves
  roundRect(ctx, 45.5, 48, 9, 47, 4.5, lin(ctx, 0, 48, 0, 95, ['#6cc283', '#3f9a5c']));
  ellipse(ctx, 33, 76, 15, 7, -0.55, '#5fbb78');
  ellipse(ctx, 67, 84, 15, 7, 0.55, '#4fae69');
  ctx.beginPath(); ctx.moveTo(22, 82); ctx.quadraticCurveTo(33, 74, 45, 72); stroke(ctx, 'rgba(255,255,255,.4)', 1.2);
  ctx.beginPath(); ctx.moveTo(78, 90); ctx.quadraticCurveTo(67, 82, 55, 80); stroke(ctx, 'rgba(255,255,255,.4)', 1.2);
  // petals
  const cx = 50, cy = 36;
  for (let i = 0; i < 8; i++) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * TAU / 8);
    ellipse(ctx, 0, -18, 10.5, 15, 0, i % 2 ? '#c48ef0' : '#b47be6');
    ellipse(ctx, 0, -21, 4, 7, 0, 'rgba(255,255,255,.25)');
    ctx.restore();
  }
  circle(ctx, cx, cy, 13, rad(ctx, 46, 32, 14, ['#ffe58a', '#f8c13f']));
  for (let i = 0; i < 10; i++) {
    const a = i * TAU / 10;
    circle(ctx, cx + Math.cos(a) * 9, cy + Math.sin(a) * 9, 1.1, 'rgba(190,120,20,.45)');
  }
  eyes(ctx, 45.5, 54.5, 34, 2);
  smile(ctx, 50, 40, 3.5, '#6b3d12', 1.5);
}


function drawStar(ctx) {
  starPath(ctx, 50, 54, 44, 20);
  ctx.fillStyle = lin(ctx, 20, 10, 80, 95, ['#ffe680', '#ffc53d', '#f5a524']);
  ctx.fill();
  ctx.lineJoin = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = '#ffcf4a'; ctx.stroke();
  starPath(ctx, 50, 54, 30, 13.5);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill();
  shine(ctx, 40, 32, 5, 3, -0.6);
  eyes(ctx, 42, 58, 54, 3);
  smile(ctx, 50, 63, 5, '#7a4a05', 2);
  cheeks(ctx, 35, 65, 62, 4);
}

function drawCat(ctx) {
  const fur = '#f5a961', dark = '#de8441', pink = '#f7a6bb';
  // ears
  poly(ctx, [13, 46, 17, 6, 46, 27], fur);
  poly(ctx, [87, 46, 83, 6, 54, 27], fur);
  poly(ctx, [20, 37, 21, 15, 37, 28], pink);
  poly(ctx, [80, 37, 79, 15, 63, 28], pink);
  // head
  ellipse(ctx, 50, 58, 39, 32, 0, fur);
  ctx.save(); ellipse(ctx, 50, 58, 39, 32); ctx.clip();
  // forehead stripes
  for (const [x, w] of [[44, 3], [50, 3.4], [56, 3]]) roundRect(ctx, x - w / 2, 24, w, 14, w / 2, dark);
  roundRect(ctx, 8, 52, 12, 3, 1.5, dark); roundRect(ctx, 10, 60, 10, 3, 1.5, dark);
  roundRect(ctx, 80, 52, 12, 3, 1.5, dark); roundRect(ctx, 80, 60, 10, 3, 1.5, dark);
  ellipse(ctx, 50, 75, 20, 15, 0, '#fff1df');
  ctx.restore();
  // eyes
  for (const x of [35, 65]) {
    ellipse(ctx, x, 54, 7, 8.5, 0, '#fff');
    ellipse(ctx, x, 55, 5.5, 7.2, 0, '#7ccf8a');
    ellipse(ctx, x, 55, 2.2, 6, 0, '#2f2438');
    circle(ctx, x - 2, 51.5, 1.6, '#fff');
  }
  poly(ctx, [45.5, 66, 54.5, 66, 50, 71], pink);
  ctx.beginPath(); ctx.moveTo(50, 71); ctx.quadraticCurveTo(46, 76, 42, 73);
  ctx.moveTo(50, 71); ctx.quadraticCurveTo(54, 76, 58, 73);
  stroke(ctx, '#7a4a2a', 1.6);
  ctx.beginPath();
  ctx.moveTo(22, 68); ctx.lineTo(38, 70); ctx.moveTo(22, 76); ctx.lineTo(38, 74);
  ctx.moveTo(78, 68); ctx.lineTo(62, 70); ctx.moveTo(78, 76); ctx.lineTo(62, 74);
  stroke(ctx, 'rgba(122,74,42,.55)', 1.2);
  cheeks(ctx, 26, 74, 64, 4.5);
}

function drawButterfly(ctx) {
  const wing = (x, y, rx, ry, rot, c1, c2) => {
    ellipse(ctx, x, y, rx, ry, rot);
    ctx.fillStyle = rad(ctx, 50, 50, 48, [c1, c2]); ctx.fill();
  };
  wing(29, 33, 23, 20, -0.45, '#ffd3e8', '#f472b6');
  wing(71, 33, 23, 20, 0.45, '#ffd3e8', '#f472b6');
  wing(33, 68, 17, 17, 0.35, '#e0d4ff', '#8b7cf6');
  wing(67, 68, 17, 17, -0.35, '#e0d4ff', '#8b7cf6');
  // spots
  circle(ctx, 24, 30, 7, 'rgba(255,255,255,.55)'); circle(ctx, 76, 30, 7, 'rgba(255,255,255,.55)');
  circle(ctx, 24, 30, 3.5, '#fbbf24'); circle(ctx, 76, 30, 3.5, '#fbbf24');
  circle(ctx, 33, 72, 5, 'rgba(255,255,255,.5)'); circle(ctx, 67, 72, 5, 'rgba(255,255,255,.5)');
  circle(ctx, 38, 44, 2.5, 'rgba(255,255,255,.6)'); circle(ctx, 62, 44, 2.5, 'rgba(255,255,255,.6)');
  // body
  ctx.beginPath(); ctx.moveTo(48, 20); ctx.quadraticCurveTo(42, 8, 36, 7);
  ctx.moveTo(52, 20); ctx.quadraticCurveTo(58, 8, 64, 7);
  stroke(ctx, '#4b3a5c', 1.8);
  circle(ctx, 36, 7, 2.4, '#4b3a5c'); circle(ctx, 64, 7, 2.4, '#4b3a5c');
  ellipse(ctx, 50, 56, 5.5, 30, 0, '#5b4870');
  circle(ctx, 50, 24, 7.5, '#5b4870');
  eyes(ctx, 47.2, 52.8, 23.5, 1.5);
  for (let y = 40; y < 84; y += 7) { ctx.beginPath(); ctx.moveTo(45.5, y); ctx.lineTo(54.5, y); stroke(ctx, 'rgba(255,255,255,.25)', 1); }
}

function drawHouse(ctx) {
  // chimney
  roundRect(ctx, 66, 14, 11, 24, 1.5, '#b76a5a');
  roundRect(ctx, 64, 11, 15, 6, 1.5, '#9c5446');
  // walls
  roundRect(ctx, 17, 44, 66, 50, 3, lin(ctx, 0, 44, 0, 94, ['#fff3dc', '#f7dfb8']));
  // roof
  ctx.beginPath(); ctx.moveTo(6, 52); ctx.lineTo(50, 10); ctx.lineTo(94, 52); ctx.lineTo(86, 56); ctx.lineTo(50, 22); ctx.lineTo(14, 56); ctx.closePath();
  ctx.fillStyle = '#ef6f6c'; ctx.fill();
  ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = '#ef6f6c'; ctx.stroke();
  poly(ctx, [50, 22, 83, 53, 17, 53], '#f9978f');
  // round attic window
  circle(ctx, 50, 38, 6.5, '#ffffff'); circle(ctx, 50, 38, 5, '#8fd3f4');
  ctx.beginPath(); ctx.moveTo(50, 33); ctx.lineTo(50, 43); ctx.moveTo(45, 38); ctx.lineTo(55, 38); stroke(ctx, '#fff', 1.2);
  // windows
  for (const x of [24, 62]) {
    roundRect(ctx, x, 60, 14, 13, 2, '#fff'); roundRect(ctx, x + 1.5, 61.5, 11, 10, 1.2, '#8fd3f4');
    ctx.beginPath(); ctx.moveTo(x + 7, 61.5); ctx.lineTo(x + 7, 71.5); ctx.moveTo(x + 1.5, 66.5); ctx.lineTo(x + 12.5, 66.5); stroke(ctx, '#fff', 1.2);
    roundRect(ctx, x - 1, 73, 16, 4, 1.5, '#7cc08b');
    circle(ctx, x + 3, 73, 2, '#f472b6'); circle(ctx, x + 8, 72.5, 2, '#fbbf24'); circle(ctx, x + 12, 73, 2, '#f472b6');
  }
  // door
  ctx.beginPath(); ctx.moveTo(43, 94); ctx.lineTo(43, 72); ctx.arc(50, 72, 7, Math.PI, 0); ctx.lineTo(57, 94); ctx.closePath();
  ctx.fillStyle = '#8d70ad'; ctx.fill();
  circle(ctx, 54, 84, 1.3, '#fbd38d');
  // heart on door
  ctx.save(); ctx.translate(50, 74); ctx.scale(0.06, 0.06); ctx.translate(-50, -50); heartPath(ctx); ctx.restore();
  ctx.fillStyle = '#f9a8c8'; ctx.fill();
}

function drawFish(ctx) {
  // tail
  ctx.beginPath(); ctx.moveTo(66, 50); ctx.quadraticCurveTo(84, 30, 96, 20); ctx.quadraticCurveTo(88, 50, 96, 80); ctx.quadraticCurveTo(84, 70, 66, 50); ctx.closePath();
  ctx.fillStyle = lin(ctx, 66, 0, 96, 0, ['#ff9f5a', '#ffcf6b']); ctx.fill();
  // fins
  ctx.beginPath(); ctx.moveTo(30, 30); ctx.quadraticCurveTo(44, 10, 62, 22); ctx.lineTo(58, 32); ctx.closePath(); ctx.fillStyle = '#ffb35c'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(38, 70); ctx.quadraticCurveTo(46, 86, 58, 80); ctx.lineTo(54, 68); ctx.closePath(); ctx.fillStyle = '#ffb35c'; ctx.fill();
  // body
  ellipse(ctx, 42, 50, 34, 25, 0);
  ctx.fillStyle = lin(ctx, 10, 30, 76, 74, ['#ffd27a', '#ff9348', '#f9733d']); ctx.fill();
  ctx.save(); ellipse(ctx, 42, 50, 34, 25); ctx.clip();
  // stripes
  for (const x of [38, 54]) {
    ctx.beginPath(); ctx.moveTo(x, 20); ctx.quadraticCurveTo(x - 7, 50, x, 80); ctx.lineTo(x + 6, 80); ctx.quadraticCurveTo(x - 1, 50, x + 6, 20); ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
  }
  // scales
  ctx.globalAlpha = 0.25;
  for (let y = 36; y <= 66; y += 8) for (let x = 60; x < 78; x += 7) { ctx.beginPath(); ctx.arc(x, y, 4, -0.6 * Math.PI, 0.6 * Math.PI); stroke(ctx, '#b3461d', 1.2); }
  ctx.globalAlpha = 1;
  ctx.restore();
  shine(ctx, 26, 37, 9, 4, -0.4);
  // face
  circle(ctx, 22, 46, 6.5, '#fff'); circle(ctx, 21, 46, 4.2, '#2f2438'); circle(ctx, 19.5, 44.3, 1.6, '#fff');
  ctx.beginPath(); ctx.arc(14, 58, 3.5, -0.3 * Math.PI, 0.5 * Math.PI); stroke(ctx, '#8a3214', 1.8);
  ellipse(ctx, 26, 58, 3.5, 2.3, 0, 'rgba(255,90,120,.4)');
}

function drawBalloon(ctx) {
  // ropes
  ctx.beginPath();
  ctx.moveTo(30, 66); ctx.lineTo(41, 82); ctx.moveTo(70, 66); ctx.lineTo(59, 82);
  ctx.moveTo(43, 70); ctx.lineTo(46, 82); ctx.moveTo(57, 70); ctx.lineTo(54, 82);
  stroke(ctx, '#8c6b4f', 1.6);
  // basket
  roundRect(ctx, 38, 80, 24, 15, 3, '#c98d55');
  ctx.beginPath(); for (let x = 43; x < 60; x += 5) { ctx.moveTo(x, 81); ctx.lineTo(x, 94); } ctx.moveTo(38, 87.5); ctx.lineTo(62, 87.5);
  stroke(ctx, 'rgba(110,64,30,.45)', 1.1);
  roundRect(ctx, 36, 78, 28, 5, 2.5, '#a8703f');
  // envelope
  const env = () => {
    ctx.beginPath();
    ctx.moveTo(40, 72);
    ctx.bezierCurveTo(26, 62, 13, 50, 13, 37);
    ctx.bezierCurveTo(13, 16, 30, 4, 50, 4);
    ctx.bezierCurveTo(70, 4, 87, 16, 87, 37);
    ctx.bezierCurveTo(87, 50, 74, 62, 60, 72);
    ctx.closePath();
  };
  env(); ctx.fillStyle = '#ff7b8f'; ctx.fill();
  ctx.save(); env(); ctx.clip();
  const cols = ['#ffd166', '#7ad3c9', '#ffd166'];
  [[-24, 0], [0, 1], [24, 2]].forEach(([dx, ci]) => {
    ctx.beginPath();
    ctx.moveTo(50 + dx * 0.25 - 4, 72); ctx.quadraticCurveTo(50 + dx * 1.15 - 8, 30, 50 + dx * 0.5 - 6, 2);
    ctx.lineTo(50 + dx * 0.5 + 6, 2); ctx.quadraticCurveTo(50 + dx * 1.15 + 8, 30, 50 + dx * 0.25 + 4, 72); ctx.closePath();
    ctx.fillStyle = cols[ci]; ctx.fill();
  });
  roundRect(ctx, 0, 60, 100, 4, 0, 'rgba(255,255,255,.55)');
  ctx.restore();
  shine(ctx, 28, 24, 6, 10, 0.5);
  eyes(ctx, 43, 57, 38, 2.6);
  smile(ctx, 50, 46, 4.5, '#5a1f33', 1.8);
  cheeks(ctx, 36, 64, 45, 3.8);
}

// ---------------------------------------------------------------- scenes
// A scene is a little landscape painted inside a frame; the frame is its silhouette.


function drawLake(ctx) {
  ctx.save(); archPath(ctx); ctx.clip();
  // sky and sun
  ctx.fillStyle = lin(ctx, 0, 6, 0, 64, ['#8fcbf5', '#cfe6f7', '#ffe1c4']); ctx.fillRect(0, 0, 100, 100);
  circle(ctx, 63, 40, 16, rad(ctx, 63, 40, 16, ['rgba(255,244,200,.9)', 'rgba(255,244,200,0)']));
  circle(ctx, 63, 40, 7.5, '#fff4c8');
  for (const [x, y, s] of [[30, 22, 1], [72, 16, 0.8]]) {
    ellipse(ctx, x, y, 9 * s, 3.6 * s, 0, 'rgba(255,255,255,.9)');
    ellipse(ctx, x + 5 * s, y - 2.5 * s, 5 * s, 3.4 * s, 0, 'rgba(255,255,255,.9)');
  }
  // far mountains with snow caps
  poly(ctx, [0, 64, 22, 36, 34, 48, 50, 26, 66, 50, 78, 38, 100, 62, 100, 66, 0, 66], '#a497d1');
  poly(ctx, [22, 36, 17.5, 42, 21, 41, 24, 43, 27, 40.5], '#fff');
  poly(ctx, [50, 26, 44, 34, 48, 33, 51, 36, 55, 32.5], '#fff');
  poly(ctx, [78, 38, 74, 43, 77.5, 42.5, 80, 44.5, 82, 42], '#fff');
  // green hills
  ctx.beginPath(); ctx.moveTo(0, 66); ctx.quadraticCurveTo(25, 52, 48, 63); ctx.quadraticCurveTo(70, 54, 100, 64); ctx.lineTo(100, 68); ctx.lineTo(0, 68); ctx.closePath();
  ctx.fillStyle = '#7fb98e'; ctx.fill();
  // lake
  ctx.fillStyle = lin(ctx, 0, 66, 0, 96, ['#8fd3ec', '#5aa9d3', '#4a92c4']); ctx.fillRect(0, 66, 100, 34);
  ctx.globalAlpha = 0.55;
  for (const [y, w] of [[70, 10], [74, 7], [78, 5], [82, 3.5]]) roundRect(ctx, 63 - w, y, w * 2, 1.4, 0.7, '#fff4c8');
  ctx.globalAlpha = 0.5;
  for (const [x, y, w] of [[20, 74, 8], [34, 86, 10], [78, 88, 9], [12, 90, 6]]) roundRect(ctx, x, y, w, 1, 0.5, '#fff');
  ctx.globalAlpha = 1;
  // little sailboat
  poly(ctx, [36, 77, 50, 77, 47, 81, 39, 81], '#ef6f6c');
  poly(ctx, [43, 76, 43, 62, 51, 75], '#fff');
  poly(ctx, [42, 76, 42, 65, 36, 75], '#ffe08a');
  // shore with pines
  ctx.beginPath(); ctx.moveTo(0, 100); ctx.lineTo(0, 84); ctx.quadraticCurveTo(14, 80, 26, 90); ctx.quadraticCurveTo(30, 96, 32, 100); ctx.closePath();
  ctx.fillStyle = '#5fa877'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(100, 100); ctx.lineTo(100, 90); ctx.quadraticCurveTo(86, 88, 76, 100); ctx.closePath(); ctx.fill();
  pine(ctx, 17, 88, 26, '#3f8a5f'); pine(ctx, 25, 92, 20, '#4b9a6a'); pine(ctx, 90, 96, 18, '#3f8a5f');
  ctx.restore();
  archPath(ctx); stroke(ctx, '#fff', 2.6);
}

// ---------------------------------------------------------------- people

function drawChef(ctx) {
  const skin = '#f5c7a1', skinDark = '#e7a982';
  // jacket
  roundRect(ctx, 16, 70, 68, 34, 18, '#ffffff');
  ctx.beginPath(); ctx.moveTo(50, 72); ctx.lineTo(50, 100); stroke(ctx, '#e3e7ef', 1.6);
  for (const y of [80, 89]) { circle(ctx, 43, y, 1.8, '#c9cfdb'); circle(ctx, 57, y, 1.8, '#c9cfdb'); }
  // neckerchief
  poly(ctx, [37, 69, 63, 69, 50, 80], '#ef6f6c');
  circle(ctx, 50, 71, 3, '#d9534f');
  // wooden spoon and hand
  ctx.beginPath(); ctx.moveTo(77, 95); ctx.lineTo(87, 64); stroke(ctx, '#c98d55', 3.2);
  ellipse(ctx, 88.5, 59, 4.5, 6.5, 0.3, '#d9a066');
  circle(ctx, 79, 88, 5.5, skin);
  // ears, neck, head
  roundRect(ctx, 43, 62, 14, 10, 4, skinDark);
  circle(ctx, 30, 52, 4.5, skinDark); circle(ctx, 70, 52, 4.5, skinDark);
  circle(ctx, 50, 50, 20.5, skin);
  // hair peeking out under the hat
  ellipse(ctx, 33, 39, 5, 4, -0.5, '#6b4430'); ellipse(ctx, 67, 39, 5, 4, 0.5, '#6b4430');
  // hat
  roundRect(ctx, 30, 30, 40, 10, 3.5, '#f3f5fa');
  circle(ctx, 35, 22, 10, '#ffffff'); circle(ctx, 65, 22, 10, '#ffffff'); circle(ctx, 50, 15, 13, '#ffffff');
  ellipse(ctx, 50, 26, 18, 6, 0, '#ffffff');
  ctx.beginPath(); ctx.moveTo(42, 30); ctx.lineTo(42, 24); ctx.moveTo(58, 30); ctx.lineTo(58, 24); stroke(ctx, '#e3e7ef', 1.4);
  shine(ctx, 44, 10, 5, 2.5, -0.4);
  // face
  eyes(ctx, 42, 58, 49, 2.6);
  ellipse(ctx, 50, 55.5, 2.6, 2, 0, skinDark);
  ellipse(ctx, 45, 59, 5.5, 2.6, 0.25, '#6b4430'); ellipse(ctx, 55, 59, 5.5, 2.6, -0.25, '#6b4430');
  ctx.beginPath(); ctx.arc(50, 61.5, 3.5, 0.15 * Math.PI, 0.85 * Math.PI); stroke(ctx, '#7a3b2e', 1.6);
  cheeks(ctx, 37, 63, 56, 4);
}

// ---------------------------------------------------------------- registry

// tint: the colours may be hue-shifted on later chapters (not for skin, fur or scenes)
export const SHAPES = {
  heart:     { name: 'Heart',     tint: true,  bg: ['#fff0f5', '#fbd3e2'], dots: '#f7b8cf', draw: drawHeart },
  teddy:     { name: 'Teddy',     tint: false, bg: ['#fff7ec', '#f6dfc6'], dots: '#eac9a6', draw: drawTeddy },
  flower:    { name: 'Flower',    tint: true,  bg: ['#f3fbff', '#d6ecfa'], dots: '#b8daf2', draw: drawFlower },
  star:      { name: 'Star',      tint: true,  bg: ['#f1edff', '#d9d0fb'], dots: '#c4b8f5', draw: drawStar },
  cat:       { name: 'Cat',       tint: false, bg: ['#effbf3', '#cfeedc'], dots: '#ace0c1', draw: drawCat },
  butterfly: { name: 'Butterfly', tint: true,  bg: ['#f7fff0', '#e2f5cf'], dots: '#c7e8a8', draw: drawButterfly },
  house:     { name: 'House',     tint: false, bg: ['#eef8ff', '#cde6fb'], dots: '#a9d2f3', draw: drawHouse },
  fish:      { name: 'Fish',      tint: true,  bg: ['#e9fbff', '#bfe9f5'], dots: '#97d8ea', draw: drawFish },
  balloon:   { name: 'Balloon',   tint: true,  bg: ['#f2f6ff', '#d7e3fb'], dots: '#b7c9f2', draw: drawBalloon },
  lake:      { name: 'Mountain Lake', tint: false, bg: ['#fff6ec', '#fde0c8'], dots: '#f6c6a2', draw: drawLake },
  chef:      { name: 'Chef',      tint: false, bg: ['#fff4ef', '#fcd9cc'], dots: '#f4b9a6', draw: drawChef },
  ...ANIMALS,
  ...THINGS,
  ...PEOPLE,
  ...SCENES,
};

/** Extra backgrounds used when a picture comes back in a later chapter. */
export const BACKDROPS = [
  { bg: ['#fff0f5', '#fbd3e2'], dots: '#f7b8cf' },
  { bg: ['#fff7ec', '#f6dfc6'], dots: '#eac9a6' },
  { bg: ['#f3fbff', '#d6ecfa'], dots: '#b8daf2' },
  { bg: ['#f1edff', '#d9d0fb'], dots: '#c4b8f5' },
  { bg: ['#effbf3', '#cfeedc'], dots: '#ace0c1' },
  { bg: ['#fffbe8', '#fbeab0'], dots: '#f1d77c' },
  { bg: ['#e9fbff', '#bfe9f5'], dots: '#97d8ea' },
  { bg: ['#fff1ec', '#fbd2c4'], dots: '#f3ad99' },
];

const PLAIN = { mirror: false, hue: 0, backdrop: -1 };

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  return c;
}

/** Just the illustration on a transparent background (used for thumbnails). */
export function renderShape(shapeId, px, look = PLAIN) {
  const c = makeCanvas(px, px);
  const ctx = c.getContext('2d');
  ctx.scale(px / 100, px / 100);
  if (look.mirror) { ctx.translate(100, 0); ctx.scale(-1, 1); }
  if (look.hue && SHAPES[shapeId].tint) ctx.filter = `hue-rotate(${look.hue}deg)`;
  SHAPES[shapeId].draw(ctx);
  return c;
}

/** The full square picture used for the jigsaw: background + illustration. */
export function renderPicture(shapeId, px, look = PLAIN) {
  const s = look.backdrop >= 0 ? BACKDROPS[look.backdrop] : SHAPES[shapeId];
  const c = makeCanvas(px, px);
  const ctx = c.getContext('2d');
  ctx.scale(px / 100, px / 100);
  ctx.fillStyle = lin(ctx, 0, 0, 100, 100, s.bg);
  ctx.fillRect(0, 0, 100, 100);
  // soft confetti-dot pattern (fixed layout so it is identical every time)
  ctx.fillStyle = s.dots;
  for (let y = 4, row = 0; y < 100; y += 9, row++) {
    for (let x = row % 2 ? 4 : 8.5; x < 100; x += 9) {
      ctx.globalAlpha = 0.35 + ((x * 7 + y * 13) % 10) / 40;
      ctx.beginPath(); ctx.arc(x, y, 0.9 + ((x + y) % 3) * 0.35, 0, TAU); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.save();
  ctx.shadowColor = 'rgba(80,50,100,.22)';
  ctx.shadowBlur = 4 * px / 100;
  ctx.shadowOffsetY = 1.5 * px / 100;
  // draw into a layer first so the shadow follows the whole silhouette
  const layer = renderShape(shapeId, px, look);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(layer, 0, 0);
  ctx.restore();
  return c;
}

/**
 * Sample the silhouette onto a grid x grid board.
 * Returns a Uint8Array where 1 = the cell is inside the shape.
 */
export function sampleSilhouette(shapeId, grid, mirror = false) {
  const sub = 8;
  const px = grid * sub;
  const c = renderShape(shapeId, px, { ...PLAIN, mirror });
  const data = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, px, px).data;
  const mask = new Uint8Array(grid * grid);
  for (let r = 0; r < grid; r++) {
    for (let col = 0; col < grid; col++) {
      let hit = 0;
      for (let y = 0; y < sub; y++) {
        const row = (r * sub + y) * px;
        for (let x = 0; x < sub; x++) if (data[(row + col * sub + x) * 4 + 3] > 110) hit++;
      }
      if (hit / (sub * sub) >= 0.45) mask[r * grid + col] = 1;
    }
  }
  return mask;
}

const thumbCache = new Map();
/** Data-URL thumbnail of a shape, cached (used on the level map). */
export function shapeThumb(shapeId, look = PLAIN, px = 96) {
  const key = `${shapeId}:${px}:${look.mirror}:${look.hue}`;
  if (!thumbCache.has(key)) thumbCache.set(key, renderShape(shapeId, px, look).toDataURL());
  return thumbCache.get(key);
}
