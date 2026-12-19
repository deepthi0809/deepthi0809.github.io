// Sound effects synthesised with the Web Audio API (no audio files) + haptics.

let ctx = null;
let master = null;
let noise = null;
let soundOn = true;
let vibrateOn = true;

export function setSoundEnabled(on) { soundOn = on; }
export function setVibrationEnabled(on) { vibrateOn = on; }

/** Must be called from a user gesture (browsers only allow audio after one). */
export function unlockAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);
    const len = ctx.sampleRate * 0.6;
    noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
}

// Pause audio when the app is hidden so it never plays in the background.
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend(); else ctx.resume();
});

function ready() { return soundOn && ctx && ctx.state === 'running'; }

function tone({ type = 'sine', freq, to, start = 0, dur = 0.15, vol = 0.3, attack = 0.005 }) {
  const t = ctx.currentTime + start;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}

function noiseBurst({ start = 0, dur = 0.2, vol = 0.3, filter = 'bandpass', f0 = 800, f1 = 3000, q = 1.2 }) {
  const t = ctx.currentTime + start;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const bp = ctx.createBiquadFilter();
  bp.type = filter; bp.Q.value = q;
  bp.frequency.setValueAtTime(f0, t);
  bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp).connect(g).connect(master);
  src.start(t, Math.random() * 0.3); src.stop(t + dur + 0.05);
}

export function buzz(pattern) {
  if (!vibrateOn || !navigator.vibrate) return;
  try { navigator.vibrate(pattern); } catch { /* not allowed: ignore */ }
}

export const sfx = {
  swoosh() {
    buzz(12);
    if (!ready()) return;
    noiseBurst({ dur: 0.26, vol: 0.32, f0: 600, f1: 3800, q: 0.9 });
  },
  thud() {
    buzz([45, 35, 45]);
    if (!ready()) return;
    tone({ type: 'sine', freq: 150, to: 45, dur: 0.28, vol: 0.7 });
    noiseBurst({ dur: 0.09, vol: 0.25, filter: 'lowpass', f0: 900, f1: 200, q: 0.7 });
  },
  click() {
    buzz(8);
    if (!ready()) return;
    tone({ type: 'triangle', freq: 1150, to: 700, dur: 0.06, vol: 0.22 });
  },
  pick() {
    buzz(5);
    if (!ready()) return;
    tone({ type: 'triangle', freq: 700, to: 900, dur: 0.05, vol: 0.12 });
  },
  chime() {
    buzz(20);
    if (!ready()) return;
    tone({ freq: 1318.5, dur: 0.5, vol: 0.18 });
    tone({ freq: 1975.5, start: 0.07, dur: 0.6, vol: 0.14 });
    tone({ freq: 2637, start: 0.07, dur: 0.35, vol: 0.05 });
  },
  fanfare() {
    buzz([30, 60, 30, 60, 90]);
    if (!ready()) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => tone({ type: 'triangle', freq: f, start: i * 0.11, dur: 0.22, vol: 0.25 }));
    [523.25, 659.25, 783.99, 1046.5].forEach(f => tone({ type: 'triangle', freq: f, start: 0.48, dur: 0.9, vol: 0.13 }));
    tone({ type: 'sine', freq: 2093, start: 0.48, dur: 0.9, vol: 0.06 });
  },
  lose() {
    buzz([80, 60, 120]);
    if (!ready()) return;
    [392, 349.23, 293.66].forEach((f, i) => tone({ type: 'triangle', freq: f, start: i * 0.16, dur: 0.3, vol: 0.2 }));
  },
};
