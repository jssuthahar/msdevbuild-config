/**
 * The simulation engine: lesson JSON + the learner's build choices + active toggles → a timeline
 * of hops with latency, cost and meter values. Pure (no DOM), so it is easy to test and reuse.
 */
import type { SimLesson, SimEffect, Sound, Tone } from './schema';

/** Build choices, keyed "service.field". */
export type BuildState = Record<string, string | number | boolean>;

export interface StepResult {
  i: number;
  from: string;
  to: string;
  label: string;
  ms: number;
  cost: number;
  values: Record<string, number>;
  note: string;
  state: 'ok' | 'fail' | 'reroute' | 'skip' | 'dup' | 'slow';
  tone?: Tone;
  sound?: Sound;
  message?: string;
  status?: number;
}

export interface Timeline {
  steps: StepResult[];
  totals: { ms: number; cost: number; values: Record<string, number> };
  status: number;
  outcome: 'ok' | 'fail' | 'warn';
  effects: { toggle: string; label: string; tone: Tone; message: string; fixed: boolean }[];
}

export function defaultBuild(s: SimLesson): BuildState {
  const b: BuildState = {};
  for (const step of s.build) for (const f of step.fields) b[`${step.service}.${f.key}`] = f.default;
  return b;
}

/** Which effect a toggle has with this build: the guarded (fixed) one when the build has the fix. */
export function effectFor(s: SimLesson, toggleId: string, build: BuildState): { effect: SimEffect; fixed: boolean } {
  const t = s.toggles.find((x) => x.id === toggleId)!;
  if (t.guard && String(build[t.guard.field]) === String(t.guard.equals)) return { effect: t.guard.effect, fixed: true };
  return { effect: t.effect, fixed: false };
}

export function run(s: SimLesson, build: BuildState, active: string[]): Timeline {
  const steps: StepResult[] = s.run.hops.map((h, i) => ({
    i, from: h.from, to: h.to, label: h.label, ms: h.ms, cost: h.cost ?? 0, values: { ...(h.values ?? {}) }, note: h.note, state: 'ok',
  }));
  let status = 200;
  const effects: Timeline['effects'] = [];
  for (const id of active) {
    const t = s.toggles.find((x) => x.id === id);
    if (!t) continue;
    const { effect: e, fixed } = effectFor(s, id, build);
    effects.push({ toggle: id, label: t.label, tone: e.tone, message: e.message, fixed });
    const at = steps[e.at];
    if (!at || at.state === 'skip') continue;
    const mark = (st: StepResult, state: StepResult['state']) => Object.assign(st, { state, tone: e.tone, sound: e.sound, message: e.message });
    switch (e.type) {
      case 'block':
        mark(at, 'fail'); at.status = e.status; status = e.status ?? 500;
        steps.slice(e.at + 1).forEach((x) => { x.state = 'skip'; });
        break;
      case 'reroute':
        mark(at, 'reroute'); if (e.rerouteTo) at.to = e.rerouteTo; at.ms += e.addMs ?? 0;
        // Later hops that started from the failed service now start from the stand-in.
        if (e.rerouteTo) steps.slice(e.at + 1).forEach((x) => { if (x.from === s.run.hops[e.at].to) x.from = e.rerouteTo!; });
        break;
      case 'slow':
        mark(at, 'slow'); at.ms += e.addMs ?? 0;
        break;
      case 'skip':
        mark(at, 'ok'); at.ms += e.addMs ?? 0;
        (e.skip ?? []).forEach((k) => { steps[k].state = 'skip'; });
        break;
      case 'duplicate':
        mark(at, 'dup'); at.cost *= 2;
        break;
    }
  }
  const live = steps.filter((x) => x.state !== 'skip');
  const values: Record<string, number> = {};
  for (const x of live) for (const [k, v] of Object.entries(x.values)) values[k] = (values[k] ?? 0) + v;
  const failed = steps.some((x) => x.state === 'fail');
  const warn = steps.some((x) => x.state === 'dup' || (x.state !== 'ok' && x.state !== 'skip' && (x.tone === 'amber' || x.tone === 'red')));
  return {
    steps,
    totals: { ms: live.reduce((n, x) => n + x.ms, 0), cost: live.reduce((n, x) => n + x.cost, 0), values },
    status: failed ? status : 200,
    outcome: failed ? 'fail' : warn ? 'warn' : 'ok',
    effects,
  };
}
