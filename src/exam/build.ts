/**
 * Build-time only (node:crypto): turns an ExamSpec into the SealedPaper the
 * browser downloads. Use from a site's paper.json endpoint, never client code.
 */
import { createHash } from 'node:crypto';
import type { ExamSpec, ExamQuestion } from './types';
import { slotInput, xorText, type Card, type SealedPaper, type SealedQuestion } from './sealed';

const sha = (s: string) => createHash('sha256').update(s).digest('hex');
const hash = (qid: string, slot: string, value: string) => sha(slotInput(qid, slot, value)).slice(0, 24);
/** Opaque id: says nothing about the authored position. */
const cid = (qid: string, kind: string, n: number) => sha(`${qid}:${kind}:${n}`).slice(0, 6);

/** Deterministic shuffle so builds are stable and the authored order (correct first) never survives. */
function shuffle<T>(items: T[], seed: string): T[] {
  const a = [...items];
  for (let n = a.length - 1; n > 0; n--) {
    const j = parseInt(sha(`${seed}:${n}`).slice(0, 8), 16) % (n + 1);
    [a[n], a[j]] = [a[j], a[n]];
  }
  // A shuffle that happens to leave everything in place would leak the answer to ordering questions.
  if (a.length > 1 && a.every((x, n) => x === items[n])) a.push(a.shift()!);
  return a;
}

function seal(q: ExamQuestion): SealedQuestion {
  const base = { i: q.id, t: q.type, m: q.module, l: q.lesson, d: q.difficulty, k: q.marks ?? 1, s: q.secs ?? 60, o: q.objective, p: q.prompt, c: q.code, x: xorText(q.why, q.id) };
  const h: Record<string, string> = {};
  switch (q.type) {
    case 'multi': {
      const cards = q.options.map((text, n) => ({ id: cid(q.id, 'o', n), text, n }));
      cards.forEach((c) => (h[c.id] = hash(q.id, c.id, q.answer.includes(c.n) ? '1' : '0')));
      return { ...base, opts: shuffle(cards, q.id).map(({ id, text }) => ({ id, text })), h };
    }
    case 'order': {
      const cards = q.items.map((text, n) => ({ id: cid(q.id, 'i', n), text }));
      cards.forEach((c, n) => (h[String(n)] = hash(q.id, String(n), c.id)));
      return { ...base, opts: shuffle(cards, q.id), h };
    }
    case 'match': {
      const left: Card[] = q.pairs.map(([text], n) => ({ id: cid(q.id, 'l', n), text }));
      const right: Card[] = [...q.pairs.map(([, text], n) => ({ id: cid(q.id, 'r', n), text })), ...(q.extra ?? []).map((text, n) => ({ id: cid(q.id, 'x', n), text }))];
      left.forEach((l, n) => (h[l.id] = hash(q.id, l.id, right[n].id)));
      return { ...base, left: shuffle(left, q.id + 'L'), opts: shuffle(right, q.id + 'R'), h };
    }
    case 'error':
      h.a = hash(q.id, 'a', String(q.line));
      return { ...base, h };
    default: {
      const cards = q.options.map((text, n) => ({ id: cid(q.id, 'o', n), text }));
      h.a = hash(q.id, 'a', cards[q.answer].id);
      return { ...base, opts: shuffle(cards, q.id), h };
    }
  }
}

export function sealPaper(spec: ExamSpec, modules: Record<string, string>, lessons: Record<string, string>): SealedPaper {
  const questions = spec.bank.map(seal);
  return {
    course: spec.course,
    title: spec.title,
    version: sha(JSON.stringify(spec.bank)).slice(0, 10),
    modes: spec.modes,
    blueprint: spec.blueprint,
    modules,
    lessons,
    questions,
  };
}
