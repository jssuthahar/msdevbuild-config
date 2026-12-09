/**
 * Support & referral prompt, browser side: where the learner's choice is kept
 * and how the copies are kept in step. The rules are in ./support-core.
 *
 * Three copies, merged on every read (merge only ever adds a decision):
 *   1. Cookie `msdb_support` on .msdevbuild.com: the shared source of truth for
 *      anonymous visitors, so azure., www. and blog. see the same choice.
 *      400 days (the browser maximum), refreshed on every write.
 *   2. localStorage `msdb-support`: a per-site cache. Keeps the choice on
 *      localhost/previews (no shared cookie there) and if cookies are cleared.
 *   3. Firestore `supportPrefs/{uid}` for signed-in learners: follows them to
 *      other devices. Owner-only; the rules refuse turning a completion back
 *      into not_shown (msdevbuild-admin firebase/firestore.rules).
 *
 * Multiple tabs: a 90-second cookie lock `msdb_support_open` lets one tab show
 * the prompt at a time, across subdomains; other tabs re-read the cookie when
 * they get focus and close their copy if a choice was made elsewhere.
 */
import { FIRESTORE_REST, FIREBASE } from './firebase';
import {
  complete, decodePrompt, dismissLesson, emptyPrompt, encodePrompt, fromStored, mergePrompts, samePrompt,
  type SupportAction, type SupportPrompt,
} from './support-core';

export * from './support-core';

const COOKIE = 'msdb_support';
const LOCK = 'msdb_support_open';
const CACHE = 'msdb-support';
const COLLECTION = 'supportPrefs';

const sharedHost = () => /(^|\.)msdevbuild\.com$/.test(location.hostname) && location.protocol === 'https:';
const cookieAttrs = () => (sharedHost() ? '; Domain=msdevbuild.com; Secure' : '') + '; Path=/; SameSite=Lax';

function readCookie(name: string): string | null {
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}
function writeCookie(name: string, value: string, maxAgeSec: number) {
  document.cookie = `${name}=${encodeURIComponent(value)}${cookieAttrs()}; Max-Age=${maxAgeSec}`;
}

function readCache(): SupportPrompt {
  try { return decodePrompt(localStorage.getItem(CACHE)); } catch { return emptyPrompt(); }
}

/** The learner's state on this device: cookie merged with the cache. */
export function readSupportPrompt(): SupportPrompt {
  return mergePrompts(decodePrompt(readCookie(COOKIE)), readCache());
}

/** Merge `p` into what is stored (never replaces a completion) and write every local copy. */
function persistLocal(p: SupportPrompt): SupportPrompt {
  const merged = mergePrompts(readSupportPrompt(), p);
  const v = encodePrompt(merged);
  writeCookie(COOKIE, v, 400 * 86400);
  try { localStorage.setItem(CACHE, v); } catch { /* blocked: the cookie still holds it */ }
  return merged;
}

/* --------------------------------------------------------- account copy */

type Account = { user(): { uid: string } | null; idToken(): Promise<string | null> };
const account = () => (window as unknown as { msdbAccount?: Account }).msdbAccount;

const docUrl = (uid: string) => `${FIRESTORE_REST}/${COLLECTION}/${uid}`;

async function readRemote(uid: string, token: string): Promise<SupportPrompt | null> {
  const r = await fetch(docUrl(uid), { headers: { Authorization: `Bearer ${token}` } });
  if (r.status === 404) return emptyPrompt();
  if (!r.ok) return null;
  const f = (await r.json())?.fields ?? {};
  const s = (k: string) => f[k]?.stringValue;
  return fromStored({ status: s('status'), completedAction: s('completedAction'), completedAt: s('completedAt'), dismissed: s('dismissed') });
}

async function writeRemote(uid: string, token: string, p: SupportPrompt) {
  const fields: Record<string, { stringValue: string }> = {
    status: { stringValue: p.status },
    completedAction: { stringValue: p.completedAction ?? '' },
    completedAt: { stringValue: p.completedAt ?? '' },
    dismissed: { stringValue: p.dismissedLessons.join('.') },
  };
  await fetch(`${FIRESTORE_REST}:commit`, {
    method: 'POST',
    keepalive: true,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ writes: [{
      update: { name: `projects/${FIREBASE.projectId}/databases/(default)/documents/${COLLECTION}/${uid}`, fields },
      updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
    }] }),
  });
}

/** Firestore only on the live sites (the same rule as the rest of the shared package). */
const remoteAllowed = () => {
  try { return /(^|\.)msdevbuild\.com$/.test(location.hostname) || localStorage.getItem('msdb-live-preview') === '1'; } catch { return false; }
};

let syncing: Promise<SupportPrompt> | null = null;

/**
 * Signed in? Merge the account copy with this device both ways. Resolves to the
 * merged state (or the local one when signed out, offline or refused).
 */
export function syncSupportPrompt(): Promise<SupportPrompt> {
  return (syncing ??= (async () => {
    const local = readSupportPrompt();
    const a = account();
    const u = a?.user();
    if (!u || !remoteAllowed()) return local;
    try {
      const token = await a!.idToken();
      if (!token) return local;
      const remote = await readRemote(u.uid, token);
      if (!remote) return local;
      const merged = mergePrompts(local, remote);
      if (!samePrompt(merged, local)) persistLocal(merged);
      if (!samePrompt(merged, remote)) await writeRemote(u.uid, token, merged);
      return merged;
    } catch { return local; }
  })().finally(() => { syncing = null; }));
}

function saveEverywhere(p: SupportPrompt): SupportPrompt {
  const merged = persistLocal(p);
  // Push to the account in the background; a failure is fixed by the next sync.
  void syncSupportPrompt();
  return merged;
}

/** Coffee or LinkedIn clicked: never show again, anywhere. */
export function recordSupportAction(action: SupportAction): SupportPrompt {
  return saveEverywhere(complete(readSupportPrompt(), action));
}

/** "Maybe later" / close on this lesson. */
export function recordLessonDismissed(lessonId: string): SupportPrompt {
  return saveEverywhere(dismissLesson(readSupportPrompt(), lessonId));
}

/**
 * The explicit reset (the only way back after a completion): clears this
 * device and, when signed in, the account copy.
 */
export async function resetSupportPrompt() {
  writeCookie(COOKIE, '', 0);
  try { localStorage.removeItem(CACHE); } catch { /* blocked */ }
  const a = account();
  const u = a?.user();
  const token = u && remoteAllowed() ? await a!.idToken().catch(() => null) : null;
  if (u && token) await fetch(docUrl(u.uid), { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
}

/* ------------------------------------------------------ one tab at a time */

const TAB = Math.random().toString(36).slice(2, 10);
const LOCK_SEC = 90;

/** True if this tab may show the prompt now (and takes the lock). */
export function claimPromptLock(): boolean {
  const cur = readCookie(LOCK);
  if (cur && cur !== TAB) return false;
  writeCookie(LOCK, TAB, LOCK_SEC);
  const now = readCookie(LOCK);
  return now === TAB || now === null; // null: cookies blocked, show anyway
}
export function renewPromptLock() { if (readCookie(LOCK) === TAB) writeCookie(LOCK, TAB, LOCK_SEC); }
export function releasePromptLock() { if (readCookie(LOCK) === TAB) writeCookie(LOCK, '', 0); }

