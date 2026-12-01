/**
 * Shared learning screens for every MSDEVBUILD course (Azure Academy, Python Academy, …).
 *
 * The components in components/learn/ only render markup from plain data and
 * handle their own UI (collapse, filter, drawer, rail). They never read a site's
 * progress store: each site calls paintLearn() with its own progress, on load
 * and whenever progress changes. That keeps one design and lets every site keep
 * its own storage, XP rules and sync.
 *
 *   Server:  LearnCourse, LearnSection, LearnItem   (props for the components)
 *   Client:  paintLearn(state)                      (ticks, bars, learner card)
 */

/** One lesson in a course. No href = listed as "coming soon". */
export interface LearnItem {
  key: string;
  title: string;
  href?: string;
  /** One-line description (curriculum). */
  desc?: string;
  /** Practice badges in the curriculum, e.g. [['🧪', 'Lab'], ['✅', '5-question quiz']]. */
  tags?: [string, string][];
}

/** A module / exam domain. */
export interface LearnSection {
  id: string;
  /** Short badge in the sidebar, e.g. the domain number. */
  badge: string;
  /** Short name (sidebar). */
  title: string;
  /** Curriculum heading, e.g. "Domain 1: Cloud concepts". Defaults to title. */
  heading?: string;
  /** Text before "· x/y done", e.g. "25-30% of exam". */
  meta?: string;
  /** Curriculum paragraph. */
  summary?: string;
  overviewHref?: string;
  items: LearnItem[];
}

export interface LearnLink { icon: string; label: string; href: string }

export interface LearnCourse {
  /** e.g. AZ-900, PY-101 */
  code: string;
  /** Sidebar heading, e.g. "AZ-900 Tutorial" */
  title: string;
  /** Course page. */
  href: string;
  /** Learner profile / progress page. */
  progressHref: string;
  sections: LearnSection[];
  /** Practice & exam links at the bottom of the sidebar. */
  tools: LearnLink[];
  toolsTitle?: string;
  toolsMeta?: string;
  /** Where "Next" goes after the last lesson, e.g. the mock exam. */
  final: { href: string; label: string };
  /** Shown before progress loads. */
  learner?: { icon: string; name: string };
}

/** Lessons that have a page, in order. */
export const publishedItems = (c: LearnCourse) => c.sections.flatMap((s) => s.items.filter((i) => i.href));

/* ------------------------------------------------------------------ client */

export interface LearnState {
  done: (key: string) => boolean;
  xp: number;
  streak: number;
  level: { level: number; icon: string; name: string };
  /** Learner's name for the card (certificate name, account name …). */
  name?: string;
  /** Learner card stats by id, given the course's lesson keys. */
  stats?: (keys: string[]) => Record<string, string>;
  /** Last lesson opened, to offer "Continue where you left off". */
  lastUrl?: string;
}

function paintSidebar(nav: HTMLElement, s: LearnState) {
  let done = 0, total = 0;
  nav.querySelectorAll<HTMLElement>('.sb-sec').forEach((sec) => {
    const links = [...sec.querySelectorAll<HTMLElement>('[data-topic-key]')];
    let d = 0;
    links.forEach((a) => { const ok = s.done(a.dataset.topicKey!); a.toggleAttribute('data-done', ok); if (ok) d++; });
    total += links.length; done += d;
    const c = sec.querySelector('[data-sec-count]'); if (c) c.textContent = String(d);
    const bar = sec.querySelector<HTMLElement>('[data-sec-bar]'); if (bar) bar.style.width = `${links.length ? (d / links.length) * 100 : 0}%`;
  });
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.querySelectorAll('[data-progress-total]').forEach((el) => (el.textContent = `${pct}%`));
  const bar = nav.querySelector<HTMLElement>('[data-progress-bar]'); if (bar) bar.style.width = `${pct}%`;
  const set = (sel: string, v: string) => { const el = nav.querySelector(sel); if (el) el.textContent = v; };
  set('[data-sb-lv-ic]', s.level.icon); set('[data-sb-lv]', s.level.name); set('[data-sb-xp]', String(s.xp)); set('[data-sb-streak]', String(s.streak));
}

function paintCurriculum(root: HTMLElement, s: LearnState) {
  root.querySelectorAll<HTMLElement>('.cur-mod').forEach((mod) => {
    let n = 0;
    mod.querySelectorAll<HTMLElement>('[data-topic-key]').forEach((row) => { const d = s.done(row.dataset.topicKey!); row.toggleAttribute('data-done', d); if (d) n++; });
    const c = mod.querySelector('[data-mod-done]'); if (c) c.textContent = String(n);
  });
}

function paintCard(root: HTMLElement, s: LearnState) {
  const lessons: { k: string; u: string; t: string }[] = JSON.parse(root.querySelector('[data-lc-data]')!.textContent || '[]');
  const $ = (n: string) => root.querySelector<HTMLElement>(`[data-lc-${n}]`);
  const set = (n: string, v: string) => { const el = $(n); if (el) el.textContent = v; };
  const done = lessons.filter((l) => s.done(l.k)).length;
  const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  set('name', s.name || 'Learner');
  set('icon', s.level.icon);
  set('level', `Level ${s.level.level}: ${s.level.name}`);
  set('xp', String(s.xp));
  set('streak', String(s.streak));
  set('pct', `${pct}%`);
  set('done', String(done));
  const bar = $('bar');
  if (bar) { bar.setAttribute('aria-valuenow', String(pct)); bar.querySelector<HTMLElement>('span')!.style.width = `${pct}%`; }
  const stats = s.stats?.(lessons.map((l) => l.k)) ?? {};
  root.querySelectorAll<HTMLElement>('[data-lc-stat]').forEach((el) => { const v = stats[el.dataset.lcStat!]; if (v !== undefined) el.textContent = v; });
  // Continue: the last lesson opened (if not finished), else the first one not done.
  const lastL = s.lastUrl ? lessons.find((l) => l.u === s.lastUrl) : undefined;
  const next = lastL && !s.done(lastL.k) ? lastL : lessons.find((l) => !s.done(l.k));
  const a = $('next') as HTMLAnchorElement | null;
  if (!a) return;
  if (!next) {
    set('next-label', 'Every lesson done');
    set('next-title', root.dataset.finalTitle || 'Time for the exam');
    a.href = root.dataset.finalHref || a.href;
    a.textContent = `${root.dataset.finalLabel || 'Take the exam'} →`;
    return;
  }
  a.href = next.u;
  if (done > 0 || next === lastL) { set('next-label', 'Continue where you left off'); a.textContent = 'Continue learning →'; }
  set('next-title', next.t);
}

/** Paint every learning component on the page (sidebar, curriculum, learner card) from one state. */
export function paintLearn(s: LearnState) {
  document.querySelectorAll<HTMLElement>('nav.sb').forEach((n) => paintSidebar(n, s));
  document.querySelectorAll<HTMLElement>('[data-cur]').forEach((r) => paintCurriculum(r, s));
  document.querySelectorAll<HTMLElement>('[data-lc]').forEach((r) => paintCard(r, s));
  paintCourseCard(s);
}

/** Course details page: a returning learner sees "Continue learning" and their progress in the summary card. */
function paintCourseCard(s: LearnState) {
  const rows = [...document.querySelectorAll<HTMLElement>('.cur-row[data-topic-key]')];
  const done = rows.filter((r) => s.done(r.dataset.topicKey!)).length;
  if (!rows.length || !done) return;
  const pct = Math.round((done / rows.length) * 100);
  document.querySelectorAll<HTMLAnchorElement>('[data-start-learning]').forEach((a) => (a.textContent = 'Continue learning'));
  const box = document.querySelector<HTMLElement>('[data-cd-progress]');
  if (!box) return;
  box.hidden = false;
  box.querySelector('[data-cd-pct]')!.textContent = `${pct}%`;
  box.querySelector<HTMLElement>('[data-cd-bar]')!.style.width = `${pct}%`;
}
