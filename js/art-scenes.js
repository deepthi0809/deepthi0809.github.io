// Scenic views (100 x 100 canvas space), each painted inside a frame.
// The frame's outline is what the arrows fill in step 1. See art.js for how pictures are used.

import {
  TAU, ellipse, circle, roundRect, poly, lin, rad, stroke, starPath, pine,
  circleFrame, ovalFrame, squareFrame, hexFrame, wideFrame, scene, sky, cloud, hill,
} from './art-kit.js';

function sun(ctx, x, y, r, core = '#fff4c8', glow = 'rgba(255,244,200,') {
  circle(ctx, x, y, r * 2.2, rad(ctx, x, y, r * 2.2, [glow + '.9)', glow + '0)']));
  circle(ctx, x, y, r, core);
}

function drawBeach(ctx) {
  scene(ctx, circleFrame, () => {
    sky(ctx, ['#ffb59a', '#ffd3a8', '#ffe9c4'], 0, 60);
    sun(ctx, 58, 52, 11, '#fff0b8', 'rgba(255,220,160,');
    cloud(ctx, 26, 24, 1.1, 'rgba(255,255,255,.8)'); cloud(ctx, 76, 18, 0.8, 'rgba(255,255,255,.8)');
    // sea
    ctx.fillStyle = lin(ctx, 0, 56, 0, 80, ['#6fb9d9', '#4f9fc8']); ctx.fillRect(0, 56, 100, 26);
    ctx.globalAlpha = 0.6;
    for (const [y, w] of [[60, 12], [64, 8], [68, 5]]) roundRect(ctx, 58 - w, y, w * 2, 1.4, 0.7, '#fff0b8');
    ctx.globalAlpha = 1;
    // sand and foam
    ctx.beginPath(); ctx.moveTo(0, 80); ctx.quadraticCurveTo(30, 72, 60, 78); ctx.quadraticCurveTo(80, 82, 100, 76); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath();
    ctx.fillStyle = '#f7dba7'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 80); ctx.quadraticCurveTo(30, 72, 60, 78); ctx.quadraticCurveTo(80, 82, 100, 76); stroke(ctx, '#ffffff', 2);
    // palm tree
    ctx.beginPath(); ctx.moveTo(24, 92); ctx.quadraticCurveTo(22, 60, 32, 36); stroke(ctx, '#a8703f', 4.5);
    for (const [a, l] of [[-2.6, 20], [-2.0, 18], [-0.9, 20], [-0.3, 18], [0.5, 15]]) {
      ctx.save(); ctx.translate(32, 36); ctx.rotate(a);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(l * 0.5, -6, l, 2); ctx.quadraticCurveTo(l * 0.5, -1, 0, 0); ctx.closePath();
      ctx.fillStyle = '#4fae69'; ctx.fill(); ctx.restore();
    }
    circle(ctx, 31, 39, 2.4, '#7a5236'); circle(ctx, 34.5, 39.5, 2.4, '#7a5236');
    // beach umbrella, ball and starfish
    ctx.beginPath(); ctx.moveTo(72, 92); ctx.lineTo(70, 74); stroke(ctx, '#ffffff', 1.6);
    ctx.beginPath(); ctx.moveTo(58, 76); ctx.quadraticCurveTo(68, 62, 82, 72); ctx.closePath(); ctx.fillStyle = '#ef6f6c'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(66, 70); ctx.quadraticCurveTo(70, 66, 74, 69); ctx.lineTo(70, 74); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
    circle(ctx, 48, 88, 4.5, '#ffd166'); ctx.beginPath(); ctx.arc(48, 88, 4.5, -1, 1); stroke(ctx, '#5b8fd9', 2);
    starPath(ctx, 84, 90, 4.5, 2); ctx.fillStyle = '#f48fb1'; ctx.fill();
  });
}

function drawCabin(ctx) {
  scene(ctx, squareFrame, () => {
    sky(ctx, ['#3b4a86', '#6a6fb5', '#b7a7dd'], 0, 70);
    for (const [x, y, r] of [[20, 16, 1.6], [40, 10, 1.1], [62, 20, 1.3], [84, 14, 1.6], [30, 30, 1], [74, 34, 1]]) circle(ctx, x, y, r, '#fff7d6');
    // moon
    circle(ctx, 76, 22, 8, '#fff4c8'); circle(ctx, 80, 19, 7, '#5a62a8');
    // snowy hills and pines
    ctx.beginPath(); ctx.moveTo(0, 62); ctx.quadraticCurveTo(30, 48, 56, 60); ctx.quadraticCurveTo(78, 52, 100, 58); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath();
    ctx.fillStyle = '#dfe7f7'; ctx.fill();
    pine(ctx, 14, 72, 28, '#3f7d6a'); pine(ctx, 86, 70, 26, '#3f7d6a'); pine(ctx, 76, 74, 18, '#4b8f78');
    for (const [x, y, h] of [[14, 72, 28], [86, 70, 26]]) poly(ctx, [x, y - h * 0.99, x + 3, y - h * 0.84, x - 3, y - h * 0.84], '#ffffff');
    // cabin
    roundRect(ctx, 32, 58, 36, 26, 2, '#b5764f');
    ctx.beginPath(); for (let y = 63; y < 84; y += 5) { ctx.moveTo(32, y); ctx.lineTo(68, y); } stroke(ctx, 'rgba(90,50,30,.35)', 1.2);
    poly(ctx, [26, 60, 50, 40, 74, 60], '#8a5a3a');
    ctx.beginPath(); ctx.moveTo(25, 61); ctx.quadraticCurveTo(38, 44, 50, 39); ctx.quadraticCurveTo(62, 44, 75, 61); ctx.quadraticCurveTo(70, 56, 64, 58); ctx.quadraticCurveTo(50, 52, 36, 58); ctx.quadraticCurveTo(30, 56, 25, 61); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill();
    roundRect(ctx, 58, 40, 6, 12, 1, '#8a5a3a'); roundRect(ctx, 57, 38, 8, 3, 1.5, '#ffffff');
    for (const [x, y, r] of [[62, 33, 2.4], [65, 27, 3], [62, 20, 3.4]]) circle(ctx, x, y, r, 'rgba(255,255,255,.55)');
    // glowing window and door
    roundRect(ctx, 37, 66, 10, 9, 1.5, '#ffd36b'); circle(ctx, 42, 70, 8, rad(ctx, 42, 70, 8, ['rgba(255,220,120,.45)', 'rgba(255,220,120,0)']));
    ctx.beginPath(); ctx.moveTo(42, 66); ctx.lineTo(42, 75); ctx.moveTo(37, 70.5); ctx.lineTo(47, 70.5); stroke(ctx, '#b5764f', 1.2);
    roundRect(ctx, 53, 68, 10, 16, 1.5, '#6b4430'); circle(ctx, 60.5, 76, 0.9, '#ffd36b');
    // snow ground in front
    ctx.beginPath(); ctx.moveTo(0, 86); ctx.quadraticCurveTo(50, 80, 100, 88); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath(); ctx.fillStyle = '#f4f7fd'; ctx.fill();
    // snowfall
    for (const [x, y] of [[10, 40], [24, 52], [46, 30], [88, 46], [94, 82], [8, 90], [30, 92]]) circle(ctx, x, y, 1.2, '#ffffff');
  });
}

function cactus(ctx, x, y, h, fill) {
  roundRect(ctx, x - 4, y - h, 8, h, 4, fill);
  roundRect(ctx, x - 12, y - h * 0.62, 5, h * 0.32, 2.5, fill); roundRect(ctx, x - 12, y - h * 0.36, 10, 5, 2.5, fill);
  roundRect(ctx, x + 7, y - h * 0.8, 5, h * 0.36, 2.5, fill); roundRect(ctx, x + 2, y - h * 0.5, 10, 5, 2.5, fill);
}

function drawDesert(ctx) {
  scene(ctx, hexFrame, () => {
    sky(ctx, ['#ffc78f', '#ffe0a8', '#fff1cc'], 0, 64);
    sun(ctx, 64, 30, 10, '#fff3b0', 'rgba(255,236,170,');
    // mesas
    poly(ctx, [0, 64, 6, 46, 30, 46, 36, 64], '#e59a6a');
    poly(ctx, [62, 64, 70, 40, 90, 40, 100, 64], '#e08a5e');
    roundRect(ctx, 6, 50, 24, 2, 1, 'rgba(255,255,255,.25)'); roundRect(ctx, 70, 46, 20, 2, 1, 'rgba(255,255,255,.25)');
    // dunes
    ctx.beginPath(); ctx.moveTo(0, 70); ctx.quadraticCurveTo(30, 56, 64, 68); ctx.quadraticCurveTo(84, 74, 100, 66); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath();
    ctx.fillStyle = '#f4c58a'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 86); ctx.quadraticCurveTo(40, 72, 100, 84); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath();
    ctx.fillStyle = '#efb574'; ctx.fill();
    cactus(ctx, 30, 88, 34, '#5fae74');
    cactus(ctx, 76, 82, 22, '#6cbc80');
    circle(ctx, 30, 53, 3, '#f472b6'); circle(ctx, 30, 53, 1.2, '#ffd166');
    // a little lizard track and pebbles
    for (const [x, y, r] of [[52, 90, 2], [58, 92, 1.4], [14, 92, 1.6]]) ellipse(ctx, x, y, r * 1.4, r, 0, '#d99a5c');
    // birds
    ctx.beginPath(); for (const [x, y] of [[24, 24], [34, 18]]) { ctx.moveTo(x - 4, y); ctx.quadraticCurveTo(x - 2, y - 3, x, y); ctx.quadraticCurveTo(x + 2, y - 3, x + 4, y); } stroke(ctx, '#8a5a3a', 1.3);
  });
}

function drawWaterfall(ctx) {
  scene(ctx, ovalFrame, () => {
    sky(ctx, ['#a8dcf7', '#d9f0fb'], 0, 40);
    cloud(ctx, 36, 14, 0.9); cloud(ctx, 66, 20, 0.7);
    // cliffs
    poly(ctx, [0, 24, 30, 22, 40, 30, 40, 100, 0, 100], '#8c8fb8');
    poly(ctx, [100, 20, 66, 22, 58, 30, 58, 100, 100, 100], '#9a9dc4');
    // greenery on top of the cliffs
    ellipse(ctx, 18, 24, 20, 6, 0, '#5fae74'); ellipse(ctx, 82, 22, 22, 6, 0, '#5fae74');
    for (const [x, y, r] of [[8, 30, 7], [20, 34, 6], [90, 30, 7], [78, 34, 5.5]]) circle(ctx, x, y, r, '#4f9e66');
    // the falls
    ctx.fillStyle = lin(ctx, 0, 26, 0, 76, ['#e9f8ff', '#b8e4f8']); ctx.fillRect(40, 26, 18, 52);
    ctx.beginPath(); for (const x of [43, 47.5, 52, 56]) { ctx.moveTo(x, 28); ctx.lineTo(x, 74); } stroke(ctx, 'rgba(255,255,255,.9)', 1.2);
    // pool
    ctx.fillStyle = lin(ctx, 0, 72, 0, 100, ['#7ec8e3', '#4f9fc8']); ctx.fillRect(0, 74, 100, 26);
    for (const [x, y, r] of [[42, 76, 5], [49, 74, 6], [56, 76, 5]]) circle(ctx, x, y, r, '#ffffff');
    ctx.globalAlpha = 0.5; for (const [x, y, w] of [[18, 84, 10], [64, 88, 12], [30, 94, 8]]) roundRect(ctx, x, y, w, 1.2, 0.6, '#fff'); ctx.globalAlpha = 1;
    // rainbow in the mist
    ctx.save(); ctx.globalAlpha = 0.5;
    [['#ff9aa8', 15], ['#ffd27a', 13], ['#a7e3a0', 11], ['#9cc7f5', 9]].forEach(([c, r]) => { ctx.beginPath(); ctx.arc(49, 76, r, Math.PI * 1.05, Math.PI * 1.95); stroke(ctx, c, 2); });
    ctx.restore();
    // ferns and stones in front
    for (const [x, y, r] of [[10, 96, 9], [90, 96, 10]]) ellipse(ctx, x, y, r, r * 0.6, 0, '#7a7fa8');
    for (const [x, s] of [[18, 1], [82, -1]]) for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.translate(x, 96); ctx.rotate(s * (-0.9 + i * 0.4)); ellipse(ctx, 0, -9, 2.8, 9, 0, '#5fae74'); ctx.restore();
    }
  });
}

function drawCamp(ctx) {
  scene(ctx, wideFrame, () => {
    sky(ctx, ['#26305e', '#4a4f8f', '#8a7cc2'], 14, 74);
    for (let i = 0; i < 26; i++) { const x = (i * 37) % 96 + 2, y = 18 + (i * 53) % 40; circle(ctx, x, y, i % 4 ? 0.8 : 1.4, '#fff7d6'); }
    // moon
    circle(ctx, 22, 32, 8, '#fff4c8'); circle(ctx, 19, 30, 1.6, 'rgba(220,210,170,.6)'); circle(ctx, 25, 35, 1.2, 'rgba(220,210,170,.6)');
    // hills
    ctx.beginPath(); ctx.moveTo(0, 66); ctx.quadraticCurveTo(26, 54, 52, 64); ctx.quadraticCurveTo(76, 56, 100, 62); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath();
    ctx.fillStyle = '#3d5a6e'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 74); ctx.quadraticCurveTo(50, 64, 100, 74); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath();
    ctx.fillStyle = '#4c7a6a'; ctx.fill();
    pine(ctx, 88, 76, 22, '#2f5a4a'); pine(ctx, 80, 78, 16, '#36654f'); pine(ctx, 10, 76, 18, '#2f5a4a');
    // tent
    poly(ctx, [30, 80, 44, 56, 58, 80], '#f6a03c');
    poly(ctx, [44, 56, 58, 80, 66, 80, 52, 58], '#e08a2c');
    poly(ctx, [39, 80, 44, 68, 49, 80], '#ffe1a8');
    roundRect(ctx, 43, 52, 2, 6, 1, '#8a5a3a'); poly(ctx, [45, 52, 51, 54, 45, 56], '#ef6f6c');
    // campfire
    circle(ctx, 72, 80, 10, rad(ctx, 72, 80, 10, ['rgba(255,190,90,.55)', 'rgba(255,190,90,0)']));
    ctx.beginPath(); ctx.moveTo(66, 84); ctx.lineTo(78, 80); ctx.moveTo(66, 80); ctx.lineTo(78, 84); stroke(ctx, '#8a5a3a', 2.4);
    ctx.beginPath(); ctx.moveTo(68, 81); ctx.quadraticCurveTo(68, 74, 72, 70); ctx.quadraticCurveTo(76, 74, 76, 81); ctx.closePath(); ctx.fillStyle = '#ffb35c'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(70, 81); ctx.quadraticCurveTo(70, 77, 72, 74); ctx.quadraticCurveTo(74, 77, 74, 81); ctx.closePath(); ctx.fillStyle = '#ffe680'; ctx.fill();
  });
}

function drawTulips(ctx) {
  scene(ctx, circleFrame, () => {
    sky(ctx, ['#9fd3f7', '#e3f3fc'], 0, 56);
    cloud(ctx, 24, 22, 1); cloud(ctx, 70, 14, 0.7);
    // far fields
    ctx.beginPath(); ctx.moveTo(0, 58); ctx.quadraticCurveTo(50, 50, 100, 58); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath(); ctx.fillStyle = '#9fd18a'; ctx.fill();
    // windmill
    poly(ctx, [62, 60, 66, 30, 74, 30, 78, 60], '#f4ede4');
    poly(ctx, [64, 32, 70, 24, 76, 32], '#ef6f6c');
    roundRect(ctx, 67.5, 50, 5, 10, 2, '#8a5a3a');
    ctx.save(); ctx.translate(70, 33); ctx.rotate(0.35);
    for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); roundRect(ctx, -2, -22, 4.5, 20, 1, '#fffaf0'); ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, -22); stroke(ctx, '#c9b8a6', 0.9); }
    circle(ctx, 0, 0, 2.2, '#8a5a3a');
    ctx.restore();
    // tulip rows getting closer
    const rows = [['#ef6f6c', 62, 1.3, 6], ['#ffd166', 70, 1.7, 8], ['#f48fb1', 80, 2.2, 10], ['#b47be6', 92, 2.8, 13]];
    for (const [c, y, r, gap] of rows) {
      roundRect(ctx, 0, y - r * 0.6, 100, r * 2.4, r, '#6cbc80');
      for (let x = (y % 2) * gap / 2; x < 104; x += gap) {
        ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r, y + r * 0.3); ctx.quadraticCurveTo(x, y + r * 1.4, x + r, y + r * 0.3); ctx.lineTo(x + r, y - r); ctx.lineTo(x + r * 0.4, y - r * 0.4); ctx.lineTo(x, y - r * 1.1); ctx.lineTo(x - r * 0.4, y - r * 0.4); ctx.closePath();
        ctx.fillStyle = c; ctx.fill();
      }
    }
  });
}

function drawLighthouse(ctx) {
  scene(ctx, ovalFrame, () => {
    sky(ctx, ['#8fcbf5', '#d6eefc'], 0, 64);
    cloud(ctx, 26, 30, 0.9); cloud(ctx, 74, 52, 0.7);
    // gulls
    ctx.beginPath(); for (const [x, y] of [[72, 22], [80, 28]]) { ctx.moveTo(x - 4, y); ctx.quadraticCurveTo(x - 2, y - 3, x, y); ctx.quadraticCurveTo(x + 2, y - 3, x + 4, y); } stroke(ctx, '#4a5a7a', 1.2);
    // sea
    ctx.fillStyle = lin(ctx, 0, 64, 0, 100, ['#6fb9d9', '#3f8fc0']); ctx.fillRect(0, 64, 100, 36);
    ctx.globalAlpha = 0.55; for (const [x, y, w] of [[62, 70, 14], [70, 80, 10], [56, 90, 16], [80, 92, 8]]) roundRect(ctx, x, y, w, 1.3, 0.6, '#fff'); ctx.globalAlpha = 1;
    // rocks
    ctx.beginPath(); ctx.moveTo(0, 100); ctx.lineTo(0, 74); ctx.quadraticCurveTo(14, 64, 30, 68); ctx.quadraticCurveTo(46, 66, 54, 80); ctx.quadraticCurveTo(58, 92, 54, 100); ctx.closePath();
    ctx.fillStyle = '#8c8fb8'; ctx.fill();
    ellipse(ctx, 22, 74, 10, 3, -0.1, 'rgba(255,255,255,.2)');
    // tower
    poly(ctx, [24, 70, 28, 30, 40, 30, 44, 70], '#ffffff');
    ctx.save(); poly(ctx, [24, 70, 28, 30, 40, 30, 44, 70]); ctx.clip();
    for (const y of [36, 50, 64]) roundRect(ctx, 20, y, 30, 7, 0, '#ef6f6c');
    ctx.restore();
    roundRect(ctx, 31, 56, 6, 8, 3, '#5a4a6a');
    // lamp room
    roundRect(ctx, 25, 27, 18, 4, 1.5, '#4a4a6a');
    roundRect(ctx, 28, 17, 12, 10, 2, '#ffe680');
    poly(ctx, [26, 18, 34, 9, 42, 18], '#ef6f6c');
    // light beams
    ctx.globalAlpha = 0.35;
    poly(ctx, [40, 20, 100, 6, 100, 26], '#fff4c8');
    poly(ctx, [28, 20, 0, 12, 0, 26], '#fff4c8');
    ctx.globalAlpha = 1;
    // foam on the rocks
    for (const [x, y, r] of [[54, 84, 3], [57, 90, 2.4], [52, 96, 2.8]]) circle(ctx, x, y, r, '#ffffff');
  });
}

function drawBlossom(ctx) {
  scene(ctx, hexFrame, () => {
    sky(ctx, ['#ffe3ef', '#fff4f8'], 0, 60);
    // distant hill
    ctx.beginPath(); ctx.moveTo(0, 64); ctx.quadraticCurveTo(50, 50, 100, 62); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath(); ctx.fillStyle = '#b9dfa8'; ctx.fill();
    // pond
    ellipse(ctx, 50, 86, 46, 12, 0, '#8fd3ec');
    ctx.globalAlpha = 0.5; roundRect(ctx, 30, 84, 14, 1.2, 0.6, '#fff'); roundRect(ctx, 58, 90, 12, 1.2, 0.6, '#fff'); ctx.globalAlpha = 1;
    // arched bridge
    ctx.beginPath(); ctx.moveTo(26, 84); ctx.quadraticCurveTo(50, 60, 74, 84); ctx.lineTo(70, 84); ctx.quadraticCurveTo(50, 66, 30, 84); ctx.closePath();
    ctx.fillStyle = '#ef6f6c'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(28, 80); ctx.quadraticCurveTo(50, 56, 72, 80); stroke(ctx, '#d9534f', 1.6);
    ctx.beginPath(); for (const x of [34, 42, 50, 58, 66]) { const t = (x - 26) / 48, y = 84 - 24 * 4 * t * (1 - t) * 0.5; ctx.moveTo(x, y - 1); ctx.lineTo(x, y - 6); } stroke(ctx, '#d9534f', 1.2);
    // blossom trees
    for (const [x, y, s] of [[18, 52, 1], [84, 48, 0.9]]) {
      ctx.beginPath(); ctx.moveTo(x, y + 30 * s); ctx.quadraticCurveTo(x + 2, y + 14 * s, x, y); stroke(ctx, '#7a5236', 4 * s);
      for (const [dx, dy, r] of [[0, -6, 14], [-12, 2, 10], [12, 2, 10], [-6, -16, 9], [8, -15, 9]]) circle(ctx, x + dx * s, y + dy * s, r * s, '#f9b8d0');
      for (const [dx, dy, r] of [[-4, -8, 7], [6, -2, 6], [-10, 4, 5]]) circle(ctx, x + dx * s, y + dy * s, r * s, '#fcd2e2');
    }
    // falling petals
    for (const [x, y, a] of [[40, 30, 0.4], [54, 40, -0.6], [64, 26, 1], [46, 52, -0.2], [32, 66, 0.8]]) ellipse(ctx, x, y, 2, 1.2, a, '#f48fb1');
  });
}

function drawRainbow(ctx) {
  scene(ctx, squareFrame, () => {
    sky(ctx, ['#9fd3f7', '#e3f3fc'], 0, 70);
    // rainbow
    ['#ff8a8a', '#ffb86b', '#ffe07a', '#9be08f', '#8fc7f5', '#b49cf0'].forEach((c, i) => { ctx.beginPath(); ctx.arc(50, 74, 44 - i * 4.2, Math.PI, 0); stroke(ctx, c, 4.4); });
    cloud(ctx, 12, 72, 1.3); cloud(ctx, 90, 72, 1.3);
    // rolling hills
    ctx.beginPath(); ctx.moveTo(0, 72); ctx.quadraticCurveTo(24, 60, 50, 70); ctx.quadraticCurveTo(76, 80, 100, 68); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath(); ctx.fillStyle = '#8fcf7a'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 84); ctx.quadraticCurveTo(40, 74, 100, 86); ctx.lineTo(100, 100); ctx.lineTo(0, 100); ctx.closePath(); ctx.fillStyle = '#6cbc80'; ctx.fill();
    // winding river
    ctx.beginPath(); ctx.moveTo(56, 72); ctx.quadraticCurveTo(44, 80, 54, 86); ctx.quadraticCurveTo(66, 92, 50, 100); ctx.lineTo(64, 100); ctx.quadraticCurveTo(76, 92, 62, 85); ctx.quadraticCurveTo(54, 80, 60, 72); ctx.closePath();
    ctx.fillStyle = '#8fd3ec'; ctx.fill();
    // little farmhouse and trees
    roundRect(ctx, 20, 70, 14, 10, 1, '#fff3dc'); poly(ctx, [18, 71, 27, 63, 36, 71], '#ef6f6c'); roundRect(ctx, 25, 74, 4, 6, 1, '#8d70ad');
    for (const [x, y] of [[80, 76], [88, 78]]) { roundRect(ctx, x - 1, y, 2, 6, 1, '#7a5236'); circle(ctx, x, y - 2, 5, '#4fae69'); }
    // flowers in front
    for (const [x, y, c] of [[10, 92, '#f472b6'], [22, 96, '#ffd166'], [78, 94, '#ffffff'], [90, 92, '#f472b6'], [36, 94, '#ffffff']]) circle(ctx, x, y, 1.8, c);
  });
}

// scenes keep their colours (no hue shifts): skies and grass should look natural
export const SCENES = {
  beach:      { name: 'Sunset Beach',  tint: false, bg: ['#fff6ec', '#fde0c8'], dots: '#f6c6a2', draw: drawBeach },
  cabin:      { name: 'Snowy Cabin',   tint: false, bg: ['#eef1ff', '#cdd5fb'], dots: '#aab6f2', draw: drawCabin },
  desert:     { name: 'Desert',        tint: false, bg: ['#fffbe8', '#fbeab0'], dots: '#f1d77c', draw: drawDesert },
  waterfall:  { name: 'Waterfall',     tint: false, bg: ['#effbf3', '#cfeedc'], dots: '#ace0c1', draw: drawWaterfall },
  camp:       { name: 'Starry Camp',   tint: false, bg: ['#f1edff', '#d9d0fb'], dots: '#c4b8f5', draw: drawCamp },
  tulips:     { name: 'Tulip Fields',  tint: false, bg: ['#fff0f5', '#fbd3e2'], dots: '#f7b8cf', draw: drawTulips },
  lighthouse: { name: 'Lighthouse',    tint: false, bg: ['#e9fbff', '#bfe9f5'], dots: '#97d8ea', draw: drawLighthouse },
  blossom:    { name: 'Blossom Park',  tint: false, bg: ['#f7fff0', '#e2f5cf'], dots: '#c7e8a8', draw: drawBlossom },
  rainbow:    { name: 'Rainbow Hills', tint: false, bg: ['#fff7ec', '#f6dfc6'], dots: '#eac9a6', draw: drawRainbow },
};
