# msdevbuild-config

Shared MSDEVBUILD brand for every site (azure.msdevbuild.com, blog.msdevbuild.com, …):
one copy of the design tokens, the brand identity and a few Astro components.

Public on purpose: it holds only what already ships to the browser. Agent prompts,
skills and content guards live in the private `msdevbuild-tools` repo.

## What is here

| Path | What |
|---|---|
| `styles/tokens.css` | Brand colours, fonts and the light/dark tokens both sites share |
| `src/brand.ts` | `BRAND` (name, brand line, author, links), `SOCIAL` profiles, `ADSENSE` (publisher id + the `/ads.txt` line) and `ANALYTICS` (GA4 id per site) |
| `components/SupportCoffee.astro` | Buy-me-a-coffee card (`variant="card"`) or slim strip (`variant="strip"`); switchable per site (`supportCoffee`) |
| `components/SupportReferralPopup.astro` | "Enjoying your learning journey?" support & referral popup. `LearnShell` adds it to every lesson page; see below |
| `components/StickScene.astro` + `scenes/` | Hand-drawn stick-figure lesson scenes (stick-scene skill runtime, MIT). Hand-made scenes in `scenes/<id>.js`; 9 templates in `scenes/templates.js` filled per lesson (`SceneSpec` in `src/scenes.ts`, `@msdevbuild/config/scenes`). Azure: `src/data/lesson-scenes/<cert>.ts` (shown by the Eli10 box); home: `src/data/lesson-scenes/python.ts` and `system-design.ts` |
| `src/support.ts` (`@msdevbuild/config/support`) | Where the popup's choice is kept (shared cookie, cache, account) and `resetSupportPrompt()`. Rules in `src/support-core.ts` |
| `src/firebase.ts` | `FIREBASE` web config for the shared project `msdevbuild-azure` (public identifiers; the API key stays in each site, see the file) |
| `components/BrandLine.astro` | `MSDEVBUILD · Multi-Stack Dev Build`, inline or as a byline |
| `components/SocialLinks.astro` | Round social badges |
| `components/ShareButtons.astro` | LinkedIn / X / WhatsApp / Facebook / copy / native share |
| `components/SiteEngage.astro` | Promotions, feature switches, featured slot and campaign/push counts from admin.msdevbuild.com. Once, first inside `<body>`: `<SiteEngage site="blog" />` |
| `src/engage.ts` (`@msdevbuild/config/engage`) | `currentCampaign()` for forms (send it as `campaign`), `featureOn(key)` before opening anything switchable |

Only things that are the same on every site belong here. A component that knows about
exams, lessons or blog posts stays in its own repo.

## Support & referral popup

One popup for every course, rendered by `components/learn/LearnShell.astro` on
lesson pages only (Azure topics, Python lessons, System Design lessons). Course
pages, learn dashboards, exams and labs do not use a lesson `currentKey`, so
they never get it. A page can opt out with `<LearnShell supportPrompt={false}>`.

**When it shows.** About 4 s after the page has loaded (`SUPPORT_PROMPT.delayMs`
in `src/brand.ts`), and only while the learner is not busy: no field or editor
focused, no key or click in the last 3 s (20 s inside a quiz, simulation, form,
editor or canvas), no open `<dialog>` or admin pop-up, tab visible. It retries
every 5 s for 3 minutes, then gives up for that page view. A widget that must
never be interrupted can set `data-msdb-busy` on any element while it runs.
It is a non-modal corner card (bottom sheet on phones): the lesson stays usable.

**The choices.**

| Learner does | Saved | Effect |
|---|---|---|
| ☕ Buy Me a Coffee (opens `BRAND.support.url`) | `support_completed` | never again, on any MSDEVBUILD site |
| Share with Friends on LinkedIn (opens LinkedIn's composer with `SUPPORT_PROMPT.shareMessage` + `shareUrl`) | `referral_completed` | never again, on any site |
| Maybe later, ×, or Esc | lesson key added to `dismissedLessons` | not again on that lesson |

A click counts as the learner's choice; nothing claims they posted or paid. The
first completion is permanent: a later dismissal or the other action never
replaces it. Only `resetSupportPrompt()` clears it.

**Where it is kept** (`src/support.ts`, merged on every read; merging only adds):

1. Cookie `msdb_support` on `.msdevbuild.com`, 400 days: shared by azure., www.
   and blog., so anonymous learners get the same behaviour on every site.
   Format `1~<n|s|r>~<completedAt, base36 s>~<key.key…>`; lesson ids are
   stored as 7-character FNV-1a hashes, at most 200, under 1.7 KB.
2. localStorage `msdb-support`: per-site cache (localhost, cleared cookies).
3. Firestore `supportPrefs/{uid}` for signed-in learners, so the choice follows
   them to other devices. Owner-only; the rules refuse turning a completion back
   into `not_shown` (msdevbuild-admin `firebase/firestore.rules`, tested in
   `tests/rules/support.mjs`).

A 90-second cookie lock (`msdb_support_open`) lets only one tab show it at a
time; other tabs close their copy when they regain focus after a choice.

**Lesson id.** `` `${course.code}/${currentKey}` ``, e.g. `AZ-900/subscriptions`.

**Analytics** (GA4 `gtag`, when the site loads it): `support_popup_impression`
(once per page view), `support_popup_dismissed`, `buy_me_a_coffee_clicked`,
`linkedin_share_clicked`, each with `lesson_id`, `course` and `site` only.

**Admin switch.** Feature key `supportPrompt` (Settings → site), like `supportCoffee`.

**Tests.** `npm test` here runs the rules in `tests/support-core.test.ts`.

## Use it in a site

```jsonc
// package.json: pin a tag, never a branch
"@msdevbuild/config": "github:jssuthahar/msdevbuild-config#v0.1.0"
```

```css
/* src/styles/global.css */
@import 'tailwindcss';
@import '@msdevbuild/config/tokens.css';
@source '../../node_modules/@msdevbuild/config';   /* so Tailwind sees the components' classes */
/* site overrides after this */
```

```astro
---
import BrandLine from '@msdevbuild/config/components/BrandLine.astro';
import { BRAND, SOCIAL } from '@msdevbuild/config';
---
```

While working on this repo next to a site, point the site at the folder instead:
`"@msdevbuild/config": "file:../msdevbuild-config"`.

## Releasing a change

1. Change it here, bump `version` in `package.json`.
2. `git tag v0.x.y && git push --tags`
3. In one site: bump the tag, `npm install`, run that site's checks (Azure: `npm run verify`).
4. Then the next site. Sites update one at a time, so a change never breaks two at once.
