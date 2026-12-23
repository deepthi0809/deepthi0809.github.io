// Everything DOM: screens, level map, header widgets, dialogs, toast, confetti.

import { shapeThumb, SHAPES } from './art.js';
import { DIFFICULTIES } from './levels.js';

export const $ = (id) => document.getElementById(id);
const svg = (name, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

// ------------------------------------------------------------ screens
export function showScreen(name) {
  for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== 'screen-' + name;
}

// ------------------------------------------------------------ level map
const ROW = 104;      // px between levels
const TIER_GAP = 80;  // extra space for a "Medium" / "Hard" label

/** Labels shown above a level on the map (only the opening levels have them). */
const TIER_LABELS = { 1: ['easy', 'Easy'], 11: ['medium', 'Medium'], 21: ['hard', 'Hard'], 31: ['mix', 'Endless mix'] };

/** Draws one chapter of the map: `levels` is that chapter's list of level objects. */
export function renderMap(levels, { starsOf, unlocked, onPick }) {
  const map = $('map');
  const pts = [];
  const tiers = [];
  let y = 60;
  levels.forEach((lvl, i) => {
    const t = TIER_LABELS[lvl.id];
    if (t) {
      y += i ? TIER_GAP : 50;
      tiers.push({ cls: t[0], label: t[1], y: y - 66 });
    } else if (i === 0) y += 50;
    pts.push({ x: 50 + Math.sin((lvl.id - 1) * 0.85) * 27, y });
    y += ROW;
  });
  const height = y + 10;
  map.style.height = height + 'px';

  // road: smooth curve through the nodes (x in %, y in px)
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
    d += ` C ${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
  }
  let html = `<svg class="map-path" viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true">
    <path class="road" d="${d}"/><path class="road-dash" d="${d}"/></svg>`;
  for (const t of tiers) html += `<div class="tier ${t.cls}" style="top:${t.y}px">${t.label}</div>`;
  levels.forEach((lvl, i) => {
    const p = pts[i];
    const stars = starsOf(lvl.id);
    const open = lvl.id <= unlocked;
    const cls = !open ? 'locked' : stars ? 'done' : 'current';
    const label = `Level ${lvl.id}, ${SHAPES[lvl.shape].name}, ${DIFFICULTIES[lvl.difficulty].label}` +
      (!open ? ', locked' : stars ? `, ${stars} of 3 stars` : '');
    html += `<button class="node ${cls}" type="button" data-level="${lvl.id}" style="left:${p.x}%;top:${p.y}px" aria-label="${label}"${open ? '' : ' aria-disabled="true"'}>`;
    html += open ? `<img alt="" src="${shapeThumb(lvl.shape, lvl.look)}" draggable="false">` : svg('lock');
    html += `<span class="num${lvl.id >= 10000 ? ' long' : ''}">${lvl.id.toLocaleString()}</span><span class="diff ${lvl.difficulty}" aria-hidden="true"></span>`;
    if (open && stars) html += `<span class="stars">${[1, 2, 3].map(n => svg('star', n <= stars ? 'on' : '')).join('')}</span>`;
    html += '</button>';
  });
  map.innerHTML = html;
  map.onclick = (e) => {
    const node = e.target.closest('.node');
    if (!node || node.classList.contains('locked')) return;
    onPick(Number(node.dataset.level));
  };
}

export function setChapterBar(ch, chapterCount, [first, last], currentCh) {
  $('ch-title').textContent = `Chapter ${ch.toLocaleString()}`;
  $('ch-range').textContent = `Levels ${first.toLocaleString()}–${last.toLocaleString()}`;
  $('ch-prev').disabled = ch <= 1;
  $('ch-next').disabled = ch >= chapterCount;
  $('ch-jump').hidden = ch === currentCh;
}

export function scrollMapTo(levelId, smooth = false) {
  const node = document.querySelector(`.node[data-level="${levelId}"]`);
  const scroller = $('map-scroll');
  if (!node) { scroller.scrollTo({ top: 0 }); return; }
  const top = node.offsetTop - scroller.clientHeight / 2;
  scroller.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
}

// ------------------------------------------------------------ game header
export function setHearts(n, hit = false) {
  const el = $('hearts');
  el.innerHTML = [0, 1, 2].map(i => svg('heart', i < n ? '' : 'lost')).join('');
  el.setAttribute('aria-label', `${n} hearts left`);
  if (hit) { el.classList.remove('ouch'); void el.offsetWidth; el.classList.add('ouch'); }
}

export function setProgress(label, done, total) {
  $('step-label').textContent = label;
  $('step-count').textContent = `${done} / ${total}`;
  const bar = $('progress-bar');
  bar.style.width = (total ? (done / total) * 100 : 0) + '%';
  bar.classList.toggle('done', done === total && total > 0);
}

export function setTip(text) { $('tip').textContent = text; }
export function setHints(n) { $('hint-count').textContent = n; $('btn-hint').disabled = n <= 0; }

export function showWinSheet(stars, hasNext) {
  $('win-stars').innerHTML = [1, 2, 3].map(n => svg('star', n <= stars ? 'on' : '')).join('');
  $('win-title').textContent = hasNext ? 'Picture complete!' : 'You finished every level!';
  $('btn-next').hidden = !hasNext;
  $('game-actions').hidden = true;
  $('win-sheet').hidden = false;
}
export function hideWinSheet() { $('win-sheet').hidden = true; $('game-actions').hidden = false; }

export function setSwitch(id, on) { $(id).setAttribute('aria-checked', String(on)); }

// ------------------------------------------------------------ dialog (in-app, never window.confirm)
let closeDialog = null;
export function dialog({ title, text, ok = 'OK', cancel = 'Cancel', danger = false }) {
  if (closeDialog) closeDialog(false);
  $('dialog-title').textContent = title;
  $('dialog-text').textContent = text;
  const okBtn = $('dialog-ok'), cancelBtn = $('dialog-cancel');
  okBtn.textContent = ok;
  okBtn.classList.toggle('danger', danger);
  cancelBtn.textContent = cancel || '';
  cancelBtn.hidden = !cancel;
  $('dialog').hidden = false;
  okBtn.focus({ preventScroll: true });
  return new Promise(resolve => {
    closeDialog = (result) => {
      closeDialog = null;
      $('dialog').hidden = true;
      okBtn.onclick = cancelBtn.onclick = null;
      resolve(result);
    };
    okBtn.onclick = () => closeDialog(true);
    cancelBtn.onclick = () => closeDialog(false);
  });
}
export function dismissDialog() { if (closeDialog) { closeDialog(false); return true; } return false; }

// ------------------------------------------------------------ toast
export function toast(text, onTap) {
  const t = $('toast');
  t.textContent = text;
  t.hidden = false;
  t.onclick = () => { t.hidden = true; if (onTap) onTap(); };
}

// ------------------------------------------------------------ confetti
let confettiRaf = 0;
export function confetti() {
  const c = $('confetti');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth, h = window.innerHeight;
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  const ctx = c.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colors = ['#f06b8f', '#f4c242', '#8d70ad', '#6fcf97', '#6aa8f0', '#ff9f5a'];
  const parts = Array.from({ length: 130 }, () => ({
    x: w / 2 + (Math.random() - 0.5) * w * 0.3, y: h * 0.45,
    vx: (Math.random() - 0.5) * 9, vy: -Math.random() * 13 - 5,
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
    s: 6 + Math.random() * 6, c: colors[Math.floor(Math.random() * colors.length)],
  }));
  cancelAnimationFrame(confettiRaf);
  let last = performance.now(), age = 0;
  const step = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000) * 60; last = now; age += dt / 60;
    ctx.clearRect(0, 0, w, h);
    let alive = 0;
    for (const p of parts) {
      p.vy += 0.32 * dt; p.vx *= 0.99; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      if (p.y > h + 20) continue;
      alive++;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, Math.min(1, 3.2 - age));
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    }
    if (alive && age < 3.2) confettiRaf = requestAnimationFrame(step);
    else ctx.clearRect(0, 0, w, h);
  };
  confettiRaf = requestAnimationFrame(step);
}
