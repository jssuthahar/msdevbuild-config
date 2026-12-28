/**
 * MSDEVBUILD exam engine (browser side), shared by every exam.
 *
 * - Blueprint selection: every module gets its share, unseen questions first,
 *   difficulties mixed, then the whole paper and every option list shuffled.
 * - The attempt (questions, option order, answers, deadline, integrity log) is
 *   saved to localStorage after every change with a checksum, so a refresh,
 *   closed tab or sign-out resumes the same attempt with the same deadline.
 *   An edited attempt fails the checksum and is submitted as it stands.
 * - Timing is deadline-based (Date.now() against a fixed end time), never a
 *   counter, so time keeps running while the tab is closed.
 * - Grading resolves each hashed answer slot only after submission.
 *
 * On its own this is browser-only: it deters casual copying and
 * accidental resets. It cannot stop someone who clears site data or reads the
 * paper in dev tools, and the clock is the device clock. With ExamOptions.signed a server chooses
 * the questions, keeps the time and marks the answers with this same code (msdevbuild-admin
 * api/src/exam-engine.js, generated from this file: npm run exam:engine there after a change).
 */
import { SEAL_SALT, slotInput, xorText, type SealedPaper, type SealedQuestion } from './sealed';

export type ModeKey = 'cert' | 'practice';
export type Answer = string | string[] | Record<string, string> | number;
export interface ExamEvent { t: number; e: string; d?: string }

export interface Attempt {
  v: 1;
  id: string;
  course: string;
  mode: ModeKey;
  uid: string;
  name: string;
  /** The server's session, when it chose the questions and will mark this attempt. */
  session?: string;
  paper: string;
  startedAt: number;
  deadline: number;
  qs: string[];
  /** Display order of options/items/right cards, per question. */
  orders: Record<string, string[]>;
  index: number;
  answers: Record<string, Answer>;
  events: ExamEvent[];
  status: 'active' | 'submitted';
  submittedAt?: number;
  auto?: boolean;
}

export interface QuestionResult { id: string; earned: number; marks: number; correct: boolean; truth: Answer }
export interface Result {
  attempt: string;
  mode: ModeKey;
  score: number;
  max: number;
  pct: number;
  passed: boolean;
  secs: number;
  at: string;
  auto: boolean;
  byModule: Record<string, { earned: number; max: number }>;
  /** Set when the server marked this attempt: its session, for the signed certificate. */
  session?: string;
  questions: QuestionResult[];
}

/* ---------------------------------------------------------------- helpers */

const shuffle = <T,>(a: T[]) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

async function sha(s: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const slotHash = async (qid: string, slot: string, value: string) => (await sha(slotInput(qid, slot, value))).slice(0, 24);

export const explanation = (q: SealedQuestion) => xorText(q.x, q.i, true);
export const codeLines = (q: SealedQuestion) => (q.c ?? '').split('\n').length;

/* ------------------------------------------------------------- selection */

/** Pick question ids for a new attempt following the blueprint. */
export function pickQuestions(paper: SealedPaper, mode: ModeKey, seen: Set<string>): string[] {
  const target = Math.min(paper.modes[mode].questions, paper.questions.length);
  const byModule = new Map<string, SealedQuestion[]>();
  for (const q of paper.questions) byModule.set(q.m, [...(byModule.get(q.m) ?? []), q]);
  const mods = [...byModule.keys()];
  const weight = (m: string) => paper.blueprint[m] ?? 1;
  const total = mods.reduce((s, m) => s + weight(m), 0);

  // Largest-remainder quotas, capped by what each module has.
  const raw = mods.map((m) => ({ m, exact: (weight(m) / total) * target }));
  const quota = new Map(raw.map(({ m, exact }) => [m, Math.min(Math.floor(exact), byModule.get(m)!.length)]));
  let left = target - [...quota.values()].reduce((a, b) => a + b, 0);
  const byRemainder = raw.sort((a, b) => (b.exact % 1) - (a.exact % 1) || weight(b.m) - weight(a.m));
  while (left > 0) {
    let moved = false;
    for (const { m } of byRemainder) {
      if (left > 0 && quota.get(m)! < byModule.get(m)!.length) { quota.set(m, quota.get(m)! + 1); left--; moved = true; }
    }
    if (!moved) break;
  }

  const chosen: string[] = [];
  for (const m of mods) {
    // Unseen first; inside that, alternate difficulties so a module is never all easy.
    const fresh = shuffle(byModule.get(m)!).sort((a, b) => Number(seen.has(a.i)) - Number(seen.has(b.i)));
    const buckets = [1, 2, 3].map((d) => fresh.filter((q) => q.d === d));
    const mixed: SealedQuestion[] = [];
    let d = Math.floor(Math.random() * 3);
    while (mixed.length < fresh.length) { const q = buckets[d % 3].shift(); if (q) mixed.push(q); d++; }
    // Keep unseen ahead of seen after mixing.
    mixed.sort((a, b) => Number(seen.has(a.i)) - Number(seen.has(b.i)));
    chosen.push(...mixed.slice(0, quota.get(m)).map((q) => q.i));
  }
  return shuffle(chosen);
}

export function newAttempt(paper: SealedPaper, mode: ModeKey, user: { uid: string; name: string }, seen: Set<string>, minutes = paper.modes[mode].minutes, server?: { session: string; qs: string[] }): Attempt {
  const qs = server?.qs ?? pickQuestions(paper, mode, seen);
  const byId = new Map(paper.questions.map((q) => [q.i, q]));
  const orders: Record<string, string[]> = {};
  for (const id of qs) {
    const q = byId.get(id)!;
    if (q.opts) orders[id] = shuffle(q.opts.map((o) => o.id));
  }
  const now = Date.now();
  const stamp = now.toString(36).toUpperCase();
  const rand = [...crypto.getRandomValues(new Uint8Array(3))].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return {
    v: 1, id: `${paper.course.toUpperCase()}-${stamp}-${rand}`, course: paper.course, mode, uid: user.uid, name: user.name, ...(server ? { session: server.session } : {}), paper: paper.version,
    startedAt: now, deadline: now + minutes * 60_000, qs, orders, index: 0, answers: {}, events: [{ t: now, e: 'started' }], status: 'active',
  };
}

/* ----------------------------------------------------------- persistence */

const key = (kind: string, uid: string, course: string) => `msdb:exam:${kind}:${uid}:${course}`;

export async function saveAttempt(a: Attempt) {
  const body = JSON.stringify(a);
  const sum = (await sha(SEAL_SALT + body)).slice(0, 32);
  try { localStorage.setItem(key('active', a.uid, a.course), JSON.stringify({ a: body, s: sum })); } catch { /* storage full or blocked */ }
}

/** The saved attempt, and whether its checksum still matches. */
export async function loadAttempt(uid: string, course: string): Promise<{ attempt: Attempt; intact: boolean } | null> {
  try {
    const raw = localStorage.getItem(key('active', uid, course));
    if (!raw) return null;
    const { a, s } = JSON.parse(raw) as { a: string; s: string };
    const attempt = JSON.parse(a) as Attempt;
    const intact = (await sha(SEAL_SALT + a)).slice(0, 32) === s;
    return { attempt, intact };
  } catch { return null; }
}

export function clearAttempt(uid: string, course: string) {
  try { localStorage.removeItem(key('active', uid, course)); } catch { /* blocked */ }
}

export interface HistoryEntry { attempt: Attempt; result: Omit<Result, 'questions'> }
export function history(uid: string, course: string): HistoryEntry[] {
  try { return JSON.parse(localStorage.getItem(key('history', uid, course)) || '[]'); } catch { return []; }
}
export function addHistory(entry: HistoryEntry) {
  const list = [...history(entry.attempt.uid, entry.attempt.course), entry].slice(-20);
  try { localStorage.setItem(key('history', entry.attempt.uid, entry.attempt.course), JSON.stringify(list)); } catch { /* blocked */ }
}

/** Questions used in the last three attempts: avoided where the bank allows. */
export function recentlySeen(uid: string, course: string) {
  return new Set(history(uid, course).slice(-3).flatMap((h) => h.attempt.qs));
}

/* --------------------------------------------------------------- grading */

/** Recover the correct answer from the hashed slots. */
export async function resolve(q: SealedQuestion): Promise<Answer> {
  const find = async (slot: string, candidates: string[]) => {
    for (const c of candidates) if ((await slotHash(q.i, slot, c)) === q.h[slot]) return c;
    return '';
  };
  const ids = (q.opts ?? []).map((o) => o.id);
  switch (q.t) {
    case 'multi': {
      const out: string[] = [];
      for (const id of ids) if ((await find(id, ['1', '0'])) === '1') out.push(id);
      return out;
    }
    case 'order': {
      const out: string[] = [];
      for (let n = 0; n < ids.length; n++) out.push(await find(String(n), ids));
      return out;
    }
    case 'match': {
      const out: Record<string, string> = {};
      for (const l of q.left ?? []) out[l.id] = await find(l.id, ids);
      return out;
    }
    case 'error':
      return Number(await find('a', Array.from({ length: codeLines(q) }, (_, n) => String(n + 1))));
    default:
      return find('a', ids);
  }
}

/** 0..1 of the marks for one answer. */
export function credit(q: SealedQuestion, given: Answer | undefined, truth: Answer, partial: boolean): number {
  if (given === undefined) return 0;
  switch (q.t) {
    case 'multi': {
      const want = new Set(truth as string[]);
      const got = new Set(given as string[]);
      const hits = [...got].filter((x) => want.has(x)).length;
      const wrong = got.size - hits;
      if (hits === want.size && wrong === 0) return 1;
      return partial ? Math.max(0, (hits - wrong) / want.size) : 0;
    }
    case 'order': {
      const t = truth as string[];
      const g = given as string[];
      const right = t.filter((id, n) => g[n] === id).length;
      return right === t.length ? 1 : partial ? right / t.length : 0;
    }
    case 'match': {
      const t = truth as Record<string, string>;
      const g = given as Record<string, string>;
      const keys = Object.keys(t);
      const right = keys.filter((k) => g[k] === t[k]).length;
      return right === keys.length ? 1 : partial ? right / keys.length : 0;
    }
    default:
      return given === truth ? 1 : 0;
  }
}

export async function grade(paper: SealedPaper, a: Attempt): Promise<Result> {
  const mode = paper.modes[a.mode];
  const byId = new Map(paper.questions.map((q) => [q.i, q]));
  const questions: QuestionResult[] = [];
  const byModule: Result['byModule'] = {};
  for (const id of a.qs) {
    const q = byId.get(id);
    if (!q) continue;
    const truth = await resolve(q);
    const c = credit(q, a.answers[id], truth, mode.partial);
    const earned = Math.round(c * q.k * 100) / 100;
    questions.push({ id, earned, marks: q.k, correct: c === 1, truth });
    const m = (byModule[q.m] ??= { earned: 0, max: 0 });
    m.earned += earned;
    m.max += q.k;
  }
  const score = Math.round(questions.reduce((s, r) => s + r.earned, 0) * 100) / 100;
  const max = questions.reduce((s, r) => s + r.marks, 0);
  const pct = max ? Math.round((score / max) * 100) : 0;
  const end = Math.min(a.submittedAt ?? Date.now(), a.deadline);
  return {
    attempt: a.id, mode: a.mode, score, max, pct, passed: pct >= mode.pass,
    secs: Math.max(0, Math.round((end - a.startedAt) / 1000)), at: new Date(a.submittedAt ?? Date.now()).toISOString(), auto: !!a.auto, byModule, questions,
  };
}
