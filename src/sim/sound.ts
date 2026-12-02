/**
 * SoundFx for simulations: tiny sounds made with the Web Audio API (no files, works offline).
 * Muted by default; the learner's choice is saved. Always silent in Calm mode (Nimbus setting
 * `msdb-nimbus-calm`) or when the system asks for reduced motion.
 */
import type { Sound } from './schema';

const KEY = 'msdb-sim-sound';
let ctx: AudioContext | null = null;

export const soundOn = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
export function setSound(on: boolean) { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* private mode */ } }
const calm = () => {
  try { if (localStorage.getItem('msdb-nimbus-calm') === '1') return true; } catch { /* ignore */ }
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
};

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = .08, to?: number) {
  const o = ctx!.createOscillator(), g = ctx!.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, start);
  if (to) o.frequency.exponentialRampToValueAtTime(to, start + dur);
  g.gain.setValueAtTime(0, start); g.gain.linearRampToValueAtTime(gain, start + .01); g.gain.exponentialRampToValueAtTime(.0001, start + dur);
  o.connect(g).connect(ctx!.destination); o.start(start); o.stop(start + dur + .02);
}

/** Play a sound (no-op when muted or calm). `progress` takes 0..1. */
export function play(s: Sound, progress = 0) {
  if (!soundOn() || calm()) return;
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    const t = ctx.currentTime;
    switch (s) {
      case 'click': tone(900, t, .05, 'square', .03); break;
      case 'progress': tone(400 + progress * 500, t, .08, 'triangle', .04); break;
      case 'success': tone(523, t, .12); tone(659, t + .1, .12); tone(784, t + .2, .22); break;
      case 'error': tone(220, t, .18, 'sawtooth', .05); tone(165, t + .16, .28, 'sawtooth', .05); break;
      case 'whoosh': tone(1200, t, .35, 'sine', .05, 180); break;
      case 'coin': tone(988, t, .08, 'square', .04); tone(1319, t + .08, .25, 'square', .04); break;
    }
  } catch { /* audio not available */ }
}
