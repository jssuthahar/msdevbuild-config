/**
 * One sign-in for every MSDEVBUILD site, browser side. The api half (and why
 * it is safe) is msdevbuild-admin api/src/sso.js.
 *
 * Two cookies, both on .msdevbuild.com:
 *   msdb_session  HttpOnly Firebase session cookie, set and read only by
 *                 admin.msdevbuild.com/api/sso. No page can see it. It is the
 *                 one sign-in: a site keeps its own Firebase sign-in only
 *                 while this lives (ssoKeep).
 *   msdb_auth     "in" | "out": a hint, so a visitor who never signed in costs
 *                 no api call at all, and a sign-out on one site reaches the
 *                 others on their next page load or tab focus. The api sets it
 *                 too, as Safari keeps a script-written cookie 7 days only.
 *
 * A remembered sign-in is re-checked with the api once a day per site, which
 * also slides the 14-day session while the visitor keeps coming back. So even
 * when the hint is gone, a sign-in never outlives the shared one.
 *
 * Only on the live *.msdevbuild.com hosts; localhost and previews keep plain,
 * per-site sign-in.
 */
const API = 'https://admin.msdevbuild.com/api/sso';
const HINT = 'msdb_auth';
const CHECKED = 'msdb-sso-checked'; // localStorage, per site: "<uid> <ms>"
const DAY = 864e5;

export const ssoAvailable = () => typeof location !== 'undefined' && /(^|\.)msdevbuild\.com$/.test(location.hostname) && location.protocol === 'https:';

export function ssoState(): 'in' | 'out' | '' {
  if (!ssoAvailable()) return '';
  const m = document.cookie.match(/(?:^|;\s*)msdb_auth=(in|out)/);
  return (m?.[1] as 'in' | 'out') ?? '';
}

function setState(v: 'in' | 'out' | '') {
  const base = `; Domain=msdevbuild.com; Path=/; Secure; SameSite=Lax`;
  // "out" for 400 days (the browser maximum), so it still reaches a site not opened for months.
  document.cookie = v ? `${HINT}=${v}${base}; Max-Age=${(v === 'out' ? 400 : 14) * 86400}` : `${HINT}=${base}; Max-Age=0`;
}

function checked(uid: string) {
  try { const [u, t] = (localStorage.getItem(CHECKED) || '').split(' '); return u === uid && Date.now() - Number(t) < DAY; } catch { return false; }
}
function markChecked(uid: string | null) {
  try { uid ? localStorage.setItem(CHECKED, `${uid} ${Date.now()}`) : localStorage.removeItem(CHECKED); } catch { /* blocked */ }
}

const post = (action: string, body: string) =>
  // text/plain keeps this a "simple" request: no CORS preflight.
  fetch(`${API}/${action}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'text/plain' }, body }).then((r) => r.json());

let sharing: Promise<void> | null = null;

/** After a sign-in on this site: share it. `idToken` is the Firebase ID token. One call at a time. */
export function ssoShare(idToken: string): Promise<void> {
  if (!ssoAvailable() || !idToken) return Promise.resolve();
  return (sharing ??= share(idToken).finally(() => { sharing = null; }));
}

async function share(idToken: string) {
  try {
    const d = await post('login', idToken);
    if (d?.ok) { setState('in'); markChecked(d.uid); }
  } catch { /* offline: this site stays signed in, the other just won't follow */ }
}

type FirebaseUser = { uid: string; getIdToken(): Promise<string> };

/**
 * The site's Firebase reported user `u`: keep that sign-in? `fresh` means the
 * visitor signed in on this page (Google or ssoToken); otherwise it is the one
 * Firebase remembered. False = sign out on this site only (the shared session
 * is already gone, or now belongs to someone else).
 */
export async function ssoKeep(u: FirebaseUser, fresh: boolean): Promise<boolean> {
  if (!ssoAvailable()) return true;
  const state = ssoState();
  if (fresh) {
    if (!(state === 'in' && checked(u.uid))) void u.getIdToken().then(ssoShare).catch(() => {});
    return true;
  }
  if (state === 'out') return false;
  if (state === 'in' && checked(u.uid)) return true;
  try {
    const d = await post('renew', await u.getIdToken());
    if (d?.ok) { setState('in'); markChecked(u.uid); return true; }
    if (d?.ended) { markChecked(null); return false; } // the api has set the hint to match
  } catch { /* offline or api down: keep it, check on a later page */ }
  return true;
}

/** Signed out here, but signed in on another MSDEVBUILD site? Returns a custom token to sign in with, or null. */
export async function ssoToken(): Promise<string | null> {
  if (ssoState() !== 'in') return null;
  try {
    const r = await fetch(`${API}/token`, { credentials: 'include' });
    const d = await r.json();
    if (d?.token) { markChecked(d.uid); return d.token; }
    setState(''); // session ended (expired, revoked): stop asking
  } catch { /* offline: try again next page */ }
  return null;
}

/** Signing out here signs out everywhere. */
export async function ssoSignOut() {
  if (!ssoAvailable()) return;
  setState('out');
  markChecked(null);
  try { await post('logout', ''); } catch { /* the hint already says out */ }
}

/** True when another site signed out since this one signed in: sign out here too. */
export const ssoSignedOutElsewhere = () => ssoState() === 'out';

/**
 * Calls `signOutHere` when the visitor comes back to this tab after signing
 * out on another MSDEVBUILD site. Tabs on different subdomains cannot message
 * each other, so the shared cookie is checked on focus. Once per page load.
 */
export function ssoWatch(signOutHere: () => void) {
  if (!ssoAvailable()) return;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && ssoState() === 'out') signOutHere();
  });
}
