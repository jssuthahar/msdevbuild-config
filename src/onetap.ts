/**
 * Google One Tap: "Sign in as <name>" for a visitor who is already signed in
 * to Google in this browser, browser side. account.ts decides when to ask.
 *
 *   - First time on a site: Google shows a small card; one click signs in.
 *   - After that, with auto_select: signed in with no click, as long as the
 *     visitor has one Google account in the browser and has not signed out.
 *   - A visitor who dismisses the card is not asked again for a while (Google
 *     keeps that cool-down itself).
 *
 * The card returns a Google ID token; account.ts turns it into the same
 * Firebase sign-in as the "Sign in" button, so it is the same account, shared
 * with the other MSDEVBUILD sites through sso.ts.
 *
 * Needs every site origin (https://blog.msdevbuild.com, …, plus
 * http://localhost and http://localhost:4321 for testing) under "Authorized
 * JavaScript origins" of the OAuth client GOOGLE_CLIENT_ID (Google Cloud →
 * APIs & Services → Credentials). Without it Google shows nothing and logs an
 * origin error in the console.
 */
const SCRIPT = 'https://accounts.google.com/gsi/client';

type Google = {
  accounts: {
    id: {
      initialize(o: Record<string, unknown>): void;
      prompt(): void;
      cancel(): void;
      disableAutoSelect(): void;
    };
  };
};
declare global { interface Window { google?: Google } }

let scriptP: Promise<Google | null> | null = null;
function load(): Promise<Google | null> {
  return (scriptP ??= new Promise((resolve) => {
    if (window.google?.accounts?.id) return resolve(window.google);
    const s = document.createElement('script');
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => resolve(window.google ?? null);
    s.onerror = () => { scriptP = null; resolve(null); }; // blocked or offline: just no card
    document.head.appendChild(s);
  }));
}

export interface OneTapOptions {
  clientId: string;
  /** Sign in with this Google ID token. */
  onCredential: (idToken: string) => void;
  /** False after a sign-out, so Google asks rather than signing straight back in. */
  autoSelect: boolean;
}

let shown = false;

/** Ask once per page load. Does nothing if Google's script cannot load. */
export async function oneTap(o: OneTapOptions) {
  if (shown) return;
  shown = true;
  const g = await load();
  if (!g) return;
  g.accounts.id.initialize({
    client_id: o.clientId,
    callback: (r: { credential?: string }) => { if (r.credential) o.onCredential(r.credential); },
    auto_select: o.autoSelect,
    cancel_on_tap_outside: false,
    context: 'signin',
    itp_support: true, // Safari and Firefox: a lighter card instead of none
    use_fedcm_for_prompt: true, // Chrome's built-in browser sign-in prompt
  });
  g.accounts.id.prompt();
}

/** The visitor signed in another way: take the card down. */
export function oneTapCancel() {
  window.google?.accounts?.id?.cancel();
}

/** After a sign-out: no automatic sign-in until the visitor picks an account again. */
export function oneTapSignedOut() {
  window.google?.accounts?.id?.disableAutoSelect();
}
