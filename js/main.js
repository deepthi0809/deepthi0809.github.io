// App entry: level lifecycle, render loop, input, history (Android back), settings, updates.

import { createRng, subSeed } from './rng.js';
import { sampleSilhouette, SHAPES } from './art.js';
import { generateArrows, generateJigsaw } from './generator.js';
import { ArrowGame } from './arrows.js';
import { Jigsaw } from './jigsaw.js';
import { getLevel, DIFFICULTIES, LEVEL_COUNT, CHAPTER_COUNT, chapterOf, chapterRange } from './levels.js';
import { sfx, unlockAudio, setSoundEnabled, setVibrationEnabled } from './audio.js';
import * as store from './storage.js';
import * as ui from './ui.js';

const APP_VERSION = '1.1.0';
const MAX_HEARTS = 3;
const HINTS_PER_LEVEL = 3;

const canvas = ui.$('board');
const ctx = canvas.getContext('2d');

let level = null;       // current level (from getLevel)
let phase = 'none';     // 'arrows' | 'jigsaw' | 'won' | 'lost' | 'none'
let arrowGame = null;
let jigsaw = null;
let hearts = MAX_HEARTS;
let hints = HINTS_PER_LEVEL;
let boardSize = 0, boardDpr = 0;

// ------------------------------------------------------------ settings
function applySettings() {
  const sound = store.getSetting('sound'), vib = store.getSetting('vibration');
  setSoundEnabled(sound);
  setVibrationEnabled(vib);
  ui.setSwitch('set-sound', sound);
  ui.setSwitch('set-vibration', vib);
  const mute = ui.$('btn-mute');
  mute.classList.toggle('muted', !sound);
  mute.setAttribute('aria-pressed', String(!sound));
  mute.setAttribute('aria-label', sound ? 'Sound on' : 'Sound off');
}

// ------------------------------------------------------------ level map
let mapChapter = 1;

/** Draw one chapter (50 levels) of the map and scroll to a level in it. */
function refreshMap(scrollToId, chapter) {
  const unlocked = store.highestUnlocked(LEVEL_COUNT);
  const target = scrollToId || unlocked;
  mapChapter = Math.max(1, Math.min(CHAPTER_COUNT, chapter || chapterOf(target)));
  const range = chapterRange(mapChapter);
  const levels = [];
  for (let id = range[0]; id <= range[1]; id++) levels.push(getLevel(id));
  ui.$('star-total').textContent = store.totalStars().toLocaleString();
  ui.setChapterBar(mapChapter, CHAPTER_COUNT, range, chapterOf(unlocked));
  ui.renderMap(levels, { starsOf: store.getStars, unlocked, onPick: openLevel });
  requestAnimationFrame(() => ui.scrollMapTo(chapterOf(target) === mapChapter ? target : 0));
}

function showMap(playedId) {
  leaveLevel();
  ui.showScreen('map');
  // just finished the level before your newest one? show the newest one instead
  const unlocked = store.highestUnlocked(LEVEL_COUNT);
  refreshMap(playedId && playedId === unlocked - 1 ? unlocked : playedId);
}

// ------------------------------------------------------------ level lifecycle
const maskCache = new Map();
function maskFor(shape, grid, mirror) {
  const key = shape + grid + (mirror ? 'm' : '');
  if (!maskCache.has(key)) maskCache.set(key, sampleSilhouette(shape, grid, mirror));
  return maskCache.get(key);
}

/**
 * The arrow board for a level. If a board leaves too many cells without arrows
 * (those show the picture from the start), try a few more fixed seeds and keep
 * the best, so the result is still the same every time.
 */
function buildBoard(lvl, mask, diff) {
  let best = null;
  for (let k = 0; k < 6; k++) {
    const board = generateArrows(mask, diff.grid, createRng(subSeed(lvl.seed, k ? 1 + k * 7919 : 1)), diff);
    if (!best || board.empty.length < best.empty.length) best = board;
    if (best.empty.length <= 4) break;
  }
  return best;
}

function openLevel(id) {
  history.pushState({ screen: 'game', level: id }, '');
  startLevel(id);
}

function startLevel(id) {
  level = getLevel(id);
  const diff = DIFFICULTIES[level.difficulty];
  const mask = maskFor(level.shape, diff.grid, level.look.mirror);
  const { arrows, empty } = buildBoard(level, mask, diff);
  const spec = generateJigsaw(diff.pieces, createRng(subSeed(level.seed, 2)));

  hearts = MAX_HEARTS;
  hints = HINTS_PER_LEVEL;
  phase = 'arrows';

  arrowGame = new ArrowGame({
    grid: diff.grid, mask, arrows, empty,
    hooks: {
      requestDraw: kick,
      onExit(done, total) {
        sfx.swoosh();
        ui.setProgress('Step 1 · Clear the arrows', done, total);
      },
      onBump() {
        sfx.thud();
        hearts = Math.max(0, hearts - 1);
        ui.setHearts(hearts, true);
        if (hearts === 0) { ui.setTip('Out of hearts!'); loseLevel(); }
        else ui.setTip(hearts === 1 ? 'Careful: one heart left!' : 'Blocked! Clear the arrows in its way first.');
      },
      onCleared() {
        phase = 'jigsaw';
        jigsaw.start();
        sfx.chime();
        updateJigsawProgress();
        ui.setTip('Tap two pieces to swap them, or drag one onto another.');
      },
    },
  });

  jigsaw = new Jigsaw(spec, level, {
    requestDraw: kick,
    onPick() { sfx.pick(); },
    onSwap(newlyLocked) {
      if (newlyLocked) sfx.chime(); else sfx.click();
      updateJigsawProgress();
    },
    onSolved() { winLevel(); },
  });

  ui.hideWinSheet();
  ui.$('lvl-title').textContent = `Level ${level.id.toLocaleString()}`;
  ui.$('lvl-sub').textContent = `${SHAPES[level.shape].name} · ${diff.label}`;
  ui.setHearts(hearts);
  ui.setHints(hints);
  ui.setProgress('Step 1 · Clear the arrows', 0, arrowGame.total);
  ui.setTip('Tap an arrow whose way out is clear.');
  ui.showScreen('game');
  boardSize = 0; // force a fresh layout
  layoutBoard();
}

function leaveLevel() {
  phase = 'none';
  arrowGame = jigsaw = null;
  level = null;
}

function updateJigsawProgress() {
  ui.setProgress('Step 2 · Fix the picture', jigsaw.lockedCount, jigsaw.slots.length);
}

function winLevel() {
  phase = 'won';
  const stars = Math.max(1, hearts);
  store.recordStars(level.id, stars);
  ui.setProgress('Picture complete', jigsaw.slots.length, jigsaw.slots.length);
  ui.setTip('');
  setTimeout(() => { sfx.fanfare(); ui.confetti(); }, 250);
  const id = level.id;
  setTimeout(() => { if (level && level.id === id) ui.showWinSheet(stars, id < LEVEL_COUNT); }, 900);
}

async function loseLevel() {
  phase = 'lost';
  arrowGame.locked = true;
  const id = level.id;
  await wait(650);
  if (!level || level.id !== id) return;
  sfx.lose();
  const retry = await ui.dialog({ title: 'Out of hearts', text: 'That arrow was blocked one time too many. Try this picture again?', ok: 'Retry', cancel: 'Map' });
  if (!level || level.id !== id) return;
  if (retry) startLevel(id); else history.back();
}

const wait = (ms) => new Promise(r => setTimeout(r, ms));

// ------------------------------------------------------------ board sizing (devicePixelRatio, capped at 3)
function layoutBoard() {
  if (!arrowGame) return;
  const wrap = ui.$('board-wrap');
  const size = Math.floor(Math.min(wrap.clientWidth, wrap.clientHeight, 620));
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  if (size <= 0 || (size === boardSize && dpr === boardDpr)) return;
  boardSize = size; boardDpr = dpr;
  canvas.style.width = canvas.style.height = size + 'px';
  canvas.width = canvas.height = Math.round(size * dpr);
  jigsaw.layout(size, dpr);
  arrowGame.layout(size, dpr, jigsaw.renderScrambled());
  canvasRect = null;
  kick();
}

let resizeQueued = false;
new ResizeObserver(() => {
  if (resizeQueued) return;
  resizeQueued = true;
  requestAnimationFrame(() => { resizeQueued = false; layoutBoard(); });
}).observe(ui.$('board-wrap'));
window.addEventListener('resize', () => requestAnimationFrame(layoutBoard)); // dpr changes (zoom, screen move)

// ------------------------------------------------------------ render loop (only runs while something moves)
let raf = 0, last = 0, dirty = false;
function kick() {
  dirty = true;
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
}
function frame(now) {
  raf = 0;
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); // rAF time can precede kick()
  last = now;
  const active = phase === 'arrows' || (phase === 'lost' && arrowGame) ? arrowGame : jigsaw;
  if (!active || !boardSize) return;
  const busy = active.update(dt);
  if (busy || dirty) {
    dirty = false;
    ctx.setTransform(boardDpr, 0, 0, boardDpr, 0, 0);
    // after onCleared the jigsaw takes over mid-frame
    (phase === 'arrows' || phase === 'lost' ? arrowGame : jigsaw).draw(ctx);
  }
  if ((busy || dirty) && !raf) raf = requestAnimationFrame(frame);
}

// ------------------------------------------------------------ input
let canvasRect = null;
function boardPoint(e) {
  if (!canvasRect) canvasRect = canvas.getBoundingClientRect();
  return { x: e.clientX - canvasRect.left, y: e.clientY - canvasRect.top };
}
canvas.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary) return;
  canvasRect = canvas.getBoundingClientRect();
  const p = boardPoint(e);
  if (phase === 'arrows') arrowGame.tap(p.x, p.y);
  else if (phase === 'jigsaw') {
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    jigsaw.pointerDown(p.x, p.y);
  }
});
canvas.addEventListener('pointermove', (e) => {
  if (!e.isPrimary || phase !== 'jigsaw') return;
  const p = boardPoint(e);
  jigsaw.pointerMove(p.x, p.y);
});
canvas.addEventListener('pointerup', (e) => {
  if (!e.isPrimary || phase !== 'jigsaw') return;
  const p = boardPoint(e);
  jigsaw.pointerUp(p.x, p.y);
});
canvas.addEventListener('pointercancel', () => { if (phase === 'jigsaw') jigsaw.pointerCancel(); });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('pointerdown', unlockAudio, { passive: true });

// ------------------------------------------------------------ buttons
ui.$('btn-hint').onclick = () => {
  if (hints <= 0) return;
  const ok = phase === 'arrows' ? arrowGame.hint() : phase === 'jigsaw' ? jigsaw.hint() : false;
  if (ok) { hints--; ui.setHints(hints); sfx.pick(); }
};
ui.$('btn-restart').onclick = () => { if (level) startLevel(level.id); };
ui.$('btn-back').onclick = () => history.back();
ui.$('btn-win-map').onclick = () => history.back();
ui.$('btn-next').onclick = () => {
  const next = level.id + 1;
  history.replaceState({ screen: 'game', level: next }, '');
  startLevel(next);
};
ui.$('ch-prev').onclick = () => { refreshMap(0, mapChapter - 1); sfx.click(); };
ui.$('ch-next').onclick = () => { refreshMap(0, mapChapter + 1); sfx.click(); };
ui.$('ch-jump').onclick = () => { refreshMap(); sfx.click(); };
ui.$('btn-settings').onclick = () => { history.pushState({ screen: 'settings' }, ''); ui.showScreen('settings'); };
ui.$('btn-settings-back').onclick = () => history.back();
ui.$('btn-mute').onclick = () => { store.setSetting('sound', !store.getSetting('sound')); applySettings(); sfx.click(); };
ui.$('set-sound').onclick = () => { store.setSetting('sound', !store.getSetting('sound')); applySettings(); sfx.click(); };
ui.$('set-vibration').onclick = () => { store.setSetting('vibration', !store.getSetting('vibration')); applySettings(); sfx.click(); };
ui.$('set-reset').onclick = async () => {
  const yes = await ui.dialog({
    title: 'Reset progress?', text: 'All stars will be cleared and levels locked again. This cannot be undone.',
    ok: 'Reset', cancel: 'Cancel', danger: true,
  });
  if (yes) { store.resetProgress(); refreshMap(1); ui.toast('Progress reset', null); setTimeout(() => { ui.$('toast').hidden = true; }, 2000); }
};
ui.$('app-version').textContent = 'Version ' + APP_VERSION;

// ------------------------------------------------------------ history: Android back goes level -> map, not out of the app
window.addEventListener('popstate', (e) => {
  ui.dismissDialog();
  const st = e.state || { screen: 'map' };
  if (st.screen === 'game' && st.level && st.level <= store.highestUnlocked(LEVEL_COUNT)) startLevel(st.level);
  else if (st.screen === 'settings') { leaveLevel(); ui.showScreen('settings'); }
  else showMap(level ? level.id : undefined);
});

// ------------------------------------------------------------ service worker + "update available" toast
function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('sw.js');
      let userAccepted = false;
      const offer = (worker) => ui.toast('Update available, tap to refresh', () => {
        userAccepted = true;
        worker.postMessage({ type: 'SKIP_WAITING' });
      });
      if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w);
        });
      });
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (userAccepted) location.reload();
      });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    } catch (err) {
      console.warn('Service worker registration failed', err);
    }
  });
}

// ------------------------------------------------------------ boot
applySettings();
history.replaceState({ screen: 'map' }, '');
showMap();
registerServiceWorker();

// handy for testing from the browser console
window.__game = { getLevel, store, startLevel: openLevel, get arrowGame() { return arrowGame; }, get jigsaw() { return jigsaw; }, get phase() { return phase; } };
