// Progress + settings, saved only on this device (localStorage).
// Every access is wrapped in try/catch: storage can be disabled or full.
//
// Stars are kept compactly as a string with one character per level ('0'..'3'),
// so even a million finished levels is only ~1 MB.

const KEY = 'arrow-escape:v1';

const defaults = () => ({ stars: '', settings: { sound: true, vibration: true } });

let state = load();
let starSum = sum(state.stars);

function sum(s) { let n = 0; for (let i = 0; i < s.length; i++) n += s.charCodeAt(i) - 48; return n; }

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    const data = JSON.parse(raw) || {};
    const d = defaults();
    let stars = d.stars;
    if (typeof data.stars === 'string' && /^[0-3]*$/.test(data.stars)) stars = data.stars;
    else if (data.stars && typeof data.stars === 'object') {
      // older save format: { "1": 3, "2": 1, ... }
      const arr = [];
      for (const [k, v] of Object.entries(data.stars)) {
        const id = parseInt(k, 10), n = Math.max(0, Math.min(3, v | 0));
        if (id >= 1 && id <= 1_000_000) arr[id - 1] = n;
      }
      stars = Array.from(arr, v => String(v || 0)).join('');
    }
    return { stars, settings: { ...d.settings, ...data.settings } };
  } catch {
    return defaults();
  }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage unavailable: keep in memory */ }
}

export function getStars(levelId) { return (state.stars.charCodeAt(levelId - 1) - 48) || 0; }

/** Keeps the best result. Returns true if it improved. */
export function recordStars(levelId, stars) {
  const old = getStars(levelId);
  if (stars <= old) return false;
  let s = state.stars;
  if (s.length < levelId) s = s.padEnd(levelId, '0');
  state.stars = s.slice(0, levelId - 1) + stars + s.slice(levelId);
  starSum += stars - old;
  save();
  return true;
}

export function totalStars() { return starSum; }

/** Highest playable level: one past the last completed level, in order. */
export function highestUnlocked(levelCount) {
  const gap = state.stars.indexOf('0');
  const done = gap < 0 ? state.stars.length : gap;
  return Math.min(done + 1, levelCount);
}

export function getSetting(name) { return state.settings[name]; }
export function setSetting(name, value) { state.settings[name] = value; save(); }

export function resetProgress() {
  state = { ...defaults(), settings: state.settings };
  starSum = 0;
  save();
}
