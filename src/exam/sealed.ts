/**
 * The sealed exam paper: what the browser downloads.
 *
 * Browser-only exam (no server), so this is obfuscation, not security: a
 * determined person with dev tools can still recover answers. It keeps
 * answers out of page source, out of view-source/grep, and out of the DOM until
 * the attempt is submitted. Answer keys are per-slot SHA-256 hashes; the grader
 * finds the right value for each slot by hashing the candidates.
 */
export const SEAL_SALT = 'msdb·py·exam·v1·7f3c9a';

export type SealedType = 'single' | 'output' | 'complete' | 'scenario' | 'multi' | 'order' | 'match' | 'error';
export interface Card { id: string; text: string }

export interface SealedQuestion {
  /** Question id. */
  i: string;
  t: SealedType;
  /** Module id, lesson slug, difficulty, marks, recommended seconds. */
  m: string;
  l: string;
  d: 1 | 2 | 3;
  k: number;
  s: number;
  /** Learning objective. */
  o: string;
  /** Prompt and optional code. */
  p: string;
  c?: string;
  /** Options (choice/multi), items (order, shuffled), left/right cards (match, right shuffled). */
  opts?: Card[];
  left?: Card[];
  /** Slot → hash of its correct value. Choice/complete/error: slot "a". Multi: slot = option id, value 1/0. Order: slot = position. Match: slot = left id. */
  h: Record<string, string>;
  /** Explanation, XOR-encoded. */
  x: string;
}

export interface SealedPaper {
  course: string;
  title: string;
  /** Short hash of the whole bank: saved with each attempt for appeals. */
  version: string;
  modes: Record<'cert' | 'practice', { label: string; questions: number; minutes: number; pass: number; allowBack: boolean; showCount: boolean; review: 'full' | 'summary'; partial: boolean; certifies: boolean }>;
  blueprint: Record<string, number>;
  modules: Record<string, string>;
  lessons: Record<string, string>;
  questions: SealedQuestion[];
}

export const slotInput = (qid: string, slot: string, value: string) => `${SEAL_SALT}|${qid}|${slot}|${value}`;

/** XOR with a key stream from the salt and question id, then base64. Symmetric. */
export function xorText(text: string, qid: string, decode = false): string {
  const key = new TextEncoder().encode(SEAL_SALT + qid);
  const bytes = decode ? Uint8Array.from(atob(text), (ch) => ch.charCodeAt(0)) : new TextEncoder().encode(text);
  const out = bytes.map((b, n) => b ^ key[n % key.length] ^ (n * 31) & 255);
  if (decode) return new TextDecoder().decode(out);
  let s = '';
  out.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s);
}
