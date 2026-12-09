/**
 * Support & referral prompt: the rules, with no browser or network code, so
 * they can be unit-tested with plain Node (tests/support-core.test.ts).
 * The browser half is src/support.ts; the popup is
 * components/SupportReferralPopup.astro.
 *
 * Business rules (owner's brief, Dec 2026):
 *   - Clicking "Buy me a coffee" or "Share on LinkedIn" is a global, permanent
 *     choice: the prompt never shows again on any MSDEVBUILD site.
 *   - "Maybe later" (or ×, or Esc) hides it for that lesson only.
 *   - A lesson dismissal never overwrites a global completion, and merging two
 *     copies of the state (cookie, cache, account) can only add, never undo.
 *   - Only an explicit reset (resetSupportPrompt) clears it.
 */

export type SupportStatus = 'not_shown' | 'support_completed' | 'referral_completed';
export type SupportAction = 'coffee' | 'linkedin';

export interface SupportPrompt {
  status: SupportStatus;
  completedAction: SupportAction | null;
  /** Short hashes of lesson ids (lessonKey), most recent last. */
  dismissedLessons: string[];
  /** ISO time of the first completion, or null. */
  completedAt: string | null;
}

/** Enough for every lesson a learner is likely to dismiss, small enough for a cookie (~1.6 KB). */
export const MAX_DISMISSED = 200;

export const emptyPrompt = (): SupportPrompt => ({ status: 'not_shown', completedAction: null, dismissedLessons: [], completedAt: null });

export const isCompleted = (p: SupportPrompt) => p.status !== 'not_shown';

/**
 * A lesson id ("AZ-900/cloud-concepts") as a short, stable key: FNV-1a 32-bit
 * in base 36 (at most 7 characters). Keeps the shared cookie small and the
 * stored list free of anything readable.
 */
export function lessonKey(lessonId: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < lessonId.length; i++) {
    h ^= lessonId.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

const KEY_RE = /^[0-9a-z]{1,7}$/;
const ACTION_OF: Record<SupportStatus, SupportAction | null> = { not_shown: null, support_completed: 'coffee', referral_completed: 'linkedin' };

/** Show the prompt on this lesson? */
export function shouldShow(p: SupportPrompt, lessonId: string): boolean {
  if (!lessonId || isCompleted(p)) return false;
  return !p.dismissedLessons.includes(lessonKey(lessonId));
}

/** "Maybe later" / close on this lesson. A completed state is returned unchanged. */
export function dismissLesson(p: SupportPrompt, lessonId: string): SupportPrompt {
  if (isCompleted(p) || !lessonId) return p;
  const k = lessonKey(lessonId);
  const list = [...p.dismissedLessons.filter((x) => x !== k), k].slice(-MAX_DISMISSED);
  return { ...p, dismissedLessons: list };
}

/** Coffee or LinkedIn clicked. The first completion wins and is never replaced. */
export function complete(p: SupportPrompt, action: SupportAction, now = new Date()): SupportPrompt {
  if (isCompleted(p)) return p;
  return {
    status: action === 'coffee' ? 'support_completed' : 'referral_completed',
    completedAction: action,
    dismissedLessons: p.dismissedLessons,
    completedAt: now.toISOString(),
  };
}

/**
 * Combine two copies (cookie + cache, or browser + account). Completion beats
 * not_shown; between two completions the earlier one is kept; dismissed lessons
 * are united. So merge never loses a decision, whichever copy is newer.
 */
export function mergePrompts(a: SupportPrompt, b: SupportPrompt): SupportPrompt {
  let done: SupportPrompt | null = null;
  if (isCompleted(a) && isCompleted(b)) done = (b.completedAt ?? '') < (a.completedAt ?? '') && b.completedAt ? b : a;
  else if (isCompleted(a)) done = a;
  else if (isCompleted(b)) done = b;
  const seen = new Set<string>();
  const list: string[] = [];
  for (const k of [...a.dismissedLessons, ...b.dismissedLessons]) if (!seen.has(k)) { seen.add(k); list.push(k); }
  return {
    status: done?.status ?? 'not_shown',
    completedAction: done ? done.completedAction ?? ACTION_OF[done.status] : null,
    completedAt: done?.completedAt ?? null,
    dismissedLessons: list.slice(-MAX_DISMISSED),
  };
}

export const samePrompt = (a: SupportPrompt, b: SupportPrompt) =>
  a.status === b.status && a.completedAt === b.completedAt && a.completedAction === b.completedAction && a.dismissedLessons.join('.') === b.dismissedLessons.join('.');

/* ------------------------------------------------------ cookie encoding */

const CODE: Record<SupportStatus, string> = { not_shown: 'n', support_completed: 's', referral_completed: 'r' };
const STATUS_OF: Record<string, SupportStatus> = { n: 'not_shown', s: 'support_completed', r: 'referral_completed' };

/** Cookie-safe form: "1~<n|s|r>~<completedAt seconds, base36>~<key.key.key>". */
export function encodePrompt(p: SupportPrompt): string {
  const t = p.completedAt ? Math.floor(Date.parse(p.completedAt) / 1000).toString(36) : '';
  return ['1', CODE[p.status], t, p.dismissedLessons.join('.')].join('~');
}

/** Anything unreadable (old format, tampering) reads as an empty state. */
export function decodePrompt(raw: string | null | undefined): SupportPrompt {
  const [v, s, t, d] = String(raw ?? '').split('~');
  if (v !== '1' || !STATUS_OF[s]) return emptyPrompt();
  const status = STATUS_OF[s];
  const sec = t ? parseInt(t, 36) : NaN;
  const done = status !== 'not_shown';
  return {
    status,
    completedAction: ACTION_OF[status],
    completedAt: done ? (Number.isFinite(sec) ? new Date(sec * 1000).toISOString() : new Date(0).toISOString()) : null,
    dismissedLessons: (d ? d.split('.') : []).filter((k) => KEY_RE.test(k)).slice(-MAX_DISMISSED),
  };
}

/** Read the account copy (Firestore fields, already unwrapped to plain values). */
export function fromStored(x: { status?: unknown; completedAction?: unknown; completedAt?: unknown; dismissed?: unknown } | null | undefined): SupportPrompt {
  const status = (typeof x?.status === 'string' && x.status in CODE ? x.status : 'not_shown') as SupportStatus;
  const done = status !== 'not_shown';
  return {
    status,
    completedAction: done ? ACTION_OF[status] : null,
    completedAt: done ? (typeof x?.completedAt === 'string' && x.completedAt ? x.completedAt : new Date(0).toISOString()) : null,
    dismissedLessons: (typeof x?.dismissed === 'string' && x.dismissed ? x.dismissed.split('.') : []).filter((k) => KEY_RE.test(k)).slice(-MAX_DISMISSED),
  };
}
