/**
 * Exam page controller, shared by every MSDEVBUILD exam (pair it with
 * components/exam/ExamRunner.astro): start screen, the full-viewport exam view
 * (one question at a time, no grid), timer and warnings, anti-copy guards,
 * integrity log, submission and results. Engine and storage: ./engine.ts.
 *
 * The site passes what differs: a code highlighter, and onResult to record a
 * passed exam in its own progress store (certificates read that).
 */
import { hint } from '../account';
import type { SealedPaper, SealedQuestion } from './sealed';
import {
  addHistory, clearAttempt, explanation, grade, history, loadAttempt, newAttempt, recentlySeen, saveAttempt,
  type Answer, type Attempt, type ModeKey, type Result,
} from './engine';

interface ModeView { label: string; questions: number; minutes: number; pass: number; allowBack: boolean; showCount: boolean; review: 'full' | 'summary'; certifies: boolean }
interface Cfg {
  course: string; code: string; name: string; title: string; modes: Record<ModeKey, ModeView>;
  /** Where the sealed paper is served (the site's paper.json route). */
  paperUrl: string;
  /** Revision link for a lesson; {lesson} is replaced by the question's lesson slug. */
  revisionHref: string;
  /** Certificate page shown after a passed certification exam (optional). */
  certHref?: string;
}

/** A server that chooses the questions and marks certification attempts, so the certificate can be signed. */
export interface SignedExam {
  /** `reason` when this attempt cannot be signed ('limit': too many today). May throw when unreachable. */
  start: (course: string) => Promise<{ session: string; qs: string[] } | { reason: string }>;
  /** null = not marked. */
  submit: (session: string, answers: Attempt['answers']) => Promise<{ pct: number; passed: boolean } | null>;
}

export interface ExamOptions {
  signed?: SignedExam;
  /** One line of code → highlighted HTML. Default: escaped text. */
  highlight?: (code: string) => string;
  /** Called once per graded attempt, after it is stored. */
  onResult?: (info: { course: string; mode: ModeKey; certifies: boolean; result: Result; attempt: Attempt }) => void;
}

const TYPE_LABEL: Record<string, string> = {
  single: 'Choose one answer', output: 'What is the output?', complete: 'Complete the code', scenario: 'Scenario',
  multi: 'Choose all that apply', order: 'Put in the correct order', match: 'Match each item', error: 'Find the error',
};
const EVENT_LABEL: Record<string, string> = {
  started: 'Examination started', resumed: 'Examination resumed', 'answer-submitted': 'Answer submitted', 'left-tab': 'Left the examination tab',
  'lost-focus': 'Browser window lost focus', returned: 'Returned to the examination', 'fullscreen-exit': 'Left full screen', 'fullscreen-return': 'Returned to full screen',
  'copy-attempt': 'Copy attempt blocked', 'paste-attempt': 'Paste attempt blocked', 'context-menu': 'Right-click blocked', 'shortcut-blocked': 'Keyboard shortcut blocked', 'print-attempt': 'Print attempt blocked',
  'screenshot-key': 'Print Screen key pressed', offline: 'Network disconnected', online: 'Network reconnected', 'time-warning': 'Time warning shown',
  'state-modified': 'Saved attempt data was changed outside the exam', 'paper-updated': 'Question bank updated during the attempt', 'other-tab': 'Exam changed in another tab',
  'not-marked': 'The server could not mark this attempt',
  submitted: 'Submitted by the candidate', 'auto-submitted': 'Submitted automatically',
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s: string) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const clock = (secs: number) => {
  const s = Math.max(0, Math.ceil(secs));
  const h = Math.floor(s / 3600);
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
};
const duration = (secs: number) => `${Math.floor(secs / 60)} min ${String(secs % 60).padStart(2, '0')} s`;

let highlight: (code: string) => string = esc;

function codeBlock(code: string, blank?: string) {
  const lines = code.split('\n').map((l) => `<span class="xm-ln"><span>${highlight(l) || ' '}</span></span>`).join('');
  const html = `<div class="xm-code-block" aria-label="Code">${lines}</div>`;
  return blank === undefined ? html : html.replace('___', `<span class="xm-blank" data-blank>${blank ? esc(blank) : '___'}</span>`);
}

export function mountExam(options: ExamOptions = {}) {
  if (options.highlight) highlight = options.highlight;
  const rootEl = document.querySelector<HTMLElement>('[data-exam]');
  const xmEl = document.querySelector<HTMLElement>('[data-xm]');
  if (!rootEl || !xmEl) return;
  const root: HTMLElement = rootEl;
  const xm: HTMLElement = xmEl;
  const cfg = JSON.parse(root.querySelector('[data-config]')!.textContent!) as Cfg;
  const revise = (lesson: string) => cfg.revisionHref.replace('{lesson}', lesson);
  const $ = <T extends HTMLElement = HTMLElement>(s: string, scope: ParentNode = document) => scope.querySelector<T>(s)!;

  let paper: SealedPaper | null = null;
  let byId = new Map<string, SealedQuestion>();
  let att: Attempt | null = null;
  let live = false;
  let tick = 0;
  let resumeTick = 0;
  let warned = new Set<string>();
  let saving: Promise<void> = Promise.resolve();
  /** The candidate was told this attempt cannot be signed, and pressed Start again. */
  let unsignedOk = false;

  /* ------------------------------------------------------------ candidate */

  const user = () => {
    const h = hint();
    if (h) return { uid: h.uid, name: h.name };
    if (import.meta.env.DEV) return { uid: 'local-dev', name: 'Local tester' };
    return null;
  };

  function paintWho() {
    const u = user();
    const none = document.documentElement.dataset.auth === 'none' && !u;
    $('[data-who-in]').hidden = !u;
    $('[data-who-out]').hidden = !!u || none;
    $('[data-who-none]').hidden = !none;
    if (u) $('[data-who-name]').textContent = u.name;
    paintStart();
  }

  const mode = () => (root.querySelector<HTMLInputElement>('input[name="mode"]:checked')?.value ?? 'cert') as ModeKey;

  function paintFacts() {
    const m = cfg.modes[mode()];
    $('[data-f="minutes"]').textContent = `${m.minutes} minutes`;
    $('[data-f="questions"]').textContent = String(m.questions);
    $('[data-f="pass"]').textContent = `${m.pass}%`;
    $('[data-f="nav"]').textContent = m.allowBack ? 'Forward and back, one question at a time' : 'Sequential, no backtracking';
    $('[data-f="review"]').textContent = m.review === 'full' ? 'Every answer explained after submission' : 'Score and topic breakdown after submission';
    $('[data-rule-back]').textContent = m.allowBack ? 'You can go back to earlier questions until you submit.' : 'Previous questions cannot be reopened.';
  }

  function paintStart() {
    const ok = !!user() && $<HTMLInputElement>('[data-accept]').checked;
    $<HTMLButtonElement>('[data-start]').disabled = !ok;
  }

  /* ---------------------------------------------------------------- paper */

  async function getPaper() {
    if (paper) return paper;
    const res = await fetch(cfg.paperUrl, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`paper ${res.status}`);
    paper = (await res.json()) as SealedPaper;
    byId = new Map(paper.questions.map((q) => [q.i, q]));
    return paper;
  }

  /* ---------------------------------------------------------- persistence */

  function persist() {
    if (!att) return saving;
    const snapshot = att;
    saving = saving.then(() => saveAttempt(snapshot));
    return saving;
  }

  function log(e: string, d?: string) {
    if (!att) return;
    const last = att.events[att.events.length - 1];
    if (last && last.e === e && last.d === d && Date.now() - last.t < 1500) return;
    att.events.push({ t: Date.now(), e, d });
    void persist();
  }

  /* --------------------------------------------------------- start/resume */

  async function checkResume() {
    clearInterval(resumeTick);
    const u = user();
    $('[data-resume]').hidden = true;
    $('[data-start-form]').hidden = false;
    paintHistory();
    if (!u) return;
    const saved = await loadAttempt(u.uid, cfg.course);
    if (!saved || saved.attempt.status !== 'active') return;
    att = saved.attempt;
    if (!saved.intact) return finalize(true, 'state-modified');
    if (Date.now() >= att.deadline) return finalize(true);
    $('[data-resume]').hidden = false;
    $('[data-start-form]').hidden = true;
    const paint = () => {
      if (!att) return;
      const left = (att.deadline - Date.now()) / 1000;
      if (left <= 0) { clearInterval(resumeTick); void finalize(true); return; }
      $('[data-resume-left]').textContent = `${cfg.modes[att.mode].label} attempt ${att.id}: ${clock(left)} left.`;
    };
    paint();
    resumeTick = window.setInterval(paint, 1000);
  }

  async function start() {
    const u = user();
    const err = $('[data-start-error]');
    err.hidden = true;
    if (!u) return;
    const btn = $<HTMLButtonElement>('[data-start]');
    btn.disabled = true;
    try {
      const p = await getPaper();
      const devMinutes = import.meta.env.DEV ? Number(new URLSearchParams(location.search).get('minutes')) || undefined : undefined;
      if (!p.questions.length) {
        err.textContent = 'This examination is not open yet. Its questions are still being written.';
        err.hidden = false;
        btn.disabled = false;
        return;
      }
      const m = mode();
      let server: { session: string; qs: string[] } | undefined;
      if (options.signed && cfg.modes[m].certifies && !unsignedOk) {
        const label = btn.textContent;
        btn.textContent = 'Preparing your exam…';
        const got = await options.signed.start(cfg.course).catch(() => ({ reason: 'offline' }));
        btn.textContent = label;
        if ('session' in got && got.qs.every((id) => byId.has(id))) server = got;
        else {
          unsignedOk = true;
          err.textContent = `${'reason' in got && got.reason === 'limit' ? 'You have used all signed attempts for today.' : 'The signing server is not available right now.'} You can try again later for a digitally signed certificate, or press Start again to take the exam now without a signature.`;
          err.hidden = false;
          btn.disabled = false;
          return;
        }
      }
      unsignedOk = false;
      att = newAttempt(p, m, u, recentlySeen(u.uid, cfg.course), devMinutes, server);
      await persist();
      warned = new Set();
      enterExam();
    } catch {
      err.textContent = 'The examination could not be loaded. Check your connection and try again. Your timer has not started.';
      err.hidden = false;
      btn.disabled = false;
    }
  }

  async function resume() {
    try { await getPaper(); } catch {
      $('[data-resume-left]').textContent = 'The questions could not be loaded. Check your connection: the timer is still running.';
      return;
    }
    if (!att) return;
    if (att.paper !== paper!.version) log('paper-updated', `${att.paper} → ${paper!.version}`);
    clearInterval(resumeTick);
    log('resumed');
    warned = new Set();
    enterExam();
  }

  function enterExam() {
    if (!att) return;
    live = true;
    document.documentElement.dataset.examLive = '';
    xm.hidden = false;
    $('[data-xm-name]').textContent = att.name;
    void document.documentElement.requestFullscreen?.().catch(() => {});
    clearInterval(tick);
    tick = window.setInterval(timer, 250);
    timer();
    paintNetwork();
    render();
  }

  function exitExam() {
    live = false;
    clearInterval(tick);
    delete document.documentElement.dataset.examLive;
    xm.hidden = true;
    $('[data-xm-busy]').hidden = true;
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  }

  /* ---------------------------------------------------------------- timer */

  function timer() {
    if (!att) return;
    const left = (att.deadline - Date.now()) / 1000;
    const t = $('[data-xm-timer]');
    t.textContent = clock(left);
    const level = left <= 60 ? '1' : left <= 300 ? '5' : left <= 600 ? '10' : '';
    t.dataset.level = level;
    t.setAttribute('aria-label', `Time remaining ${clock(left)}`);
    if (level && !warned.has(level) && left > 0) {
      warned.add(level);
      const msg = level === '1' ? '1 minute remaining. The examination submits automatically at 00:00.' : `${level} minutes remaining.`;
      const box = $('[data-xm-warn]');
      box.textContent = msg;
      box.dataset.level = level;
      box.hidden = false;
      if (level !== '1') window.setTimeout(() => { if (box.textContent === msg) box.hidden = true; }, 8000);
      log('time-warning', `${level} min`);
    }
    if (left <= 0) void finalize(true);
  }

  /* --------------------------------------------------------------- render */

  const current = () => (att ? byId.get(att.qs[att.index]) : undefined);

  function optionText(q: SealedQuestion, text: string) {
    return q.t === 'output' ? `<pre>${esc(text)}</pre>` : `<span>${inline(text)}</span>`;
  }

  function render() {
    const q = current();
    if (!att || !q) return;
    const m = cfg.modes[att.mode];
    const total = att.qs.length;
    const pct = Math.round((att.index / total) * 100);
    $('[data-xm-bar]').style.width = `${pct}%`;
    $('[data-xm-pct]').textContent = `${pct}% complete`;
    $('[data-xm-count]').textContent = m.showCount ? `Question ${att.index + 1} of ${total}` : '';
    $('[data-xm-type]').textContent = TYPE_LABEL[q.t];
    $('[data-xm-prompt]').innerHTML = inline(q.p);
    const body = $('[data-xm-body]');
    const ans = att.answers[q.i];
    const order = att.orders[q.i] ?? [];
    const card = (id: string) => q.opts!.find((o) => o.id === id)!;
    const keys = 'ABCDEFGH';

    switch (q.t) {
      case 'single': case 'output': case 'scenario': case 'complete': {
        const blank = q.t === 'complete' && typeof ans === 'string' ? card(ans).text : '';
        body.innerHTML = (q.c ? codeBlock(q.c, q.t === 'complete' ? blank : undefined) : '')
          + `<div class="xm-opts" role="radiogroup" aria-label="Answers">${order.map((id, n) =>
            `<label class="xm-opt"><input type="radio" name="xm-a" value="${id}" ${ans === id ? 'checked' : ''}/><span class="xm-key">${keys[n]}</span>${optionText(q, card(id).text)}</label>`).join('')}</div>`;
        break;
      }
      case 'multi': {
        const set = new Set(Array.isArray(ans) ? ans as string[] : []);
        body.innerHTML = (q.c ? codeBlock(q.c) : '')
          + `<div class="xm-opts" role="group" aria-label="Answers">${order.map((id, n) =>
            `<label class="xm-opt"><input type="checkbox" name="xm-m" value="${id}" ${set.has(id) ? 'checked' : ''}/><span class="xm-key">${keys[n]}</span>${optionText(q, card(id).text)}</label>`).join('')}</div>`
          + '<p class="xm-hint">Select every correct answer. Wrong selections cost marks.</p>';
        break;
      }
      case 'order': {
        const seq = Array.isArray(ans) ? ans as string[] : order;
        body.innerHTML = `<ol class="xm-order" data-order>${seq.map((id) => `<li class="xm-item" data-id="${id}"><button type="button" class="xm-grip" aria-hidden="true" tabindex="-1">⠿</button><span class="xm-pos"></span><span>${inline(card(id).text)}</span><span class="xm-moves"><button type="button" class="xm-mv" data-mv="-1" aria-label="Move up">↑</button><button type="button" class="xm-mv" data-mv="1" aria-label="Move down">↓</button></span></li>`).join('')}</ol>`
          + '<p class="xm-hint">Drag the handle, or use the arrow buttons. The order is saved as you go.</p><p class="sr-only" aria-live="assertive" data-order-live></p>';
        paintOrder();
        break;
      }
      case 'match': {
        const map = (ans && typeof ans === 'object' && !Array.isArray(ans) ? ans : {}) as Record<string, string>;
        body.innerHTML = `<div class="xm-match">${(q.left ?? []).map((l) => `<div class="xm-pair" data-set="${!!map[l.id]}"><div class="xm-left" id="xm-l-${l.id}">${inline(l.text)}</div><span class="xm-arrow" aria-hidden="true">→</span><select data-left="${l.id}" aria-labelledby="xm-l-${l.id}"><option value="">Choose a match…</option>${order.map((id) => `<option value="${id}" ${map[l.id] === id ? 'selected' : ''}>${esc(card(id).text.replace(/`/g, ''))}</option>`).join('')}</select></div>`).join('')}</div>`
          + '<p class="xm-hint">Each item has one match. One answer on the right is not used.</p>';
        break;
      }
      case 'error': {
        body.innerHTML = `<div class="xm-lines" role="radiogroup" aria-label="Code lines">${q.c!.split('\n').map((line, n) =>
          `<button type="button" class="xm-line" role="radio" aria-checked="${ans === n + 1}" data-line="${n + 1}" aria-label="Line ${n + 1}: ${esc(line.trim() || 'blank')}"><span class="n">${n + 1}</span><span>${highlight(line) || ' '}</span></button>`).join('')}</div>`
          + '<p class="xm-hint">Click the line, or tab to it and press Enter.</p>';
        break;
      }
    }

    const prev = $<HTMLButtonElement>('[data-xm-prev]');
    prev.hidden = !(m.allowBack && att.index > 0);
    $('[data-xm-next]').textContent = att.index === total - 1 ? 'Submit examination' : 'Save and continue →';
    paintNext();
    const saved = $('[data-xm-saved]');
    saved.dataset.ok = String(ans !== undefined);
    saved.textContent = ans !== undefined ? '✓ Answer saved' : q.t === 'order' ? 'Arrange the items, then continue' : 'Choose an answer to continue';
    $('.xm-main', xm).scrollTop = 0;
    $<HTMLElement>('[data-xm-prompt]').setAttribute('tabindex', '-1');
    $<HTMLElement>('[data-xm-prompt]').focus({ preventScroll: true });
  }

  function answered(q: SealedQuestion, a: Answer | undefined) {
    if (a === undefined) return q.t === 'order';
    if (q.t === 'multi') return (a as string[]).length > 0;
    if (q.t === 'match') return (q.left ?? []).every((l) => (a as Record<string, string>)[l.id]);
    return true;
  }

  function paintNext() {
    const q = current();
    if (!att || !q) return;
    $<HTMLButtonElement>('[data-xm-next]').disabled = !answered(q, att.answers[q.i]);
  }

  function setAnswer(a: Answer) {
    const q = current();
    if (!att || !q || att.status !== 'active') return;
    att.answers[q.i] = a;
    const saved = $('[data-xm-saved]');
    saved.dataset.ok = 'false';
    saved.textContent = 'Saving…';
    void persist().then(() => {
      saved.dataset.ok = 'true';
      saved.textContent = `✓ Answer saved ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
    });
    paintNext();
  }

  /* ----------------------------------------------------- interactions */

  const body = $('[data-xm-body]');

  body.addEventListener('change', (e) => {
    const q = current();
    const t = e.target as HTMLInputElement | HTMLSelectElement;
    if (!q || !att) return;
    if (t.name === 'xm-a') {
      setAnswer(t.value);
      const blank = body.querySelector<HTMLElement>('[data-blank]');
      if (blank) { blank.textContent = q.opts!.find((o) => o.id === t.value)!.text; blank.dataset.filled = 'true'; }
    } else if (t.name === 'xm-m') {
      setAnswer([...body.querySelectorAll<HTMLInputElement>('input[name="xm-m"]:checked')].map((i) => i.value));
    } else if ((t as HTMLSelectElement).dataset.left) {
      const map: Record<string, string> = {};
      body.querySelectorAll<HTMLSelectElement>('select[data-left]').forEach((s) => {
        if (s.value) map[s.dataset.left!] = s.value;
        s.closest<HTMLElement>('.xm-pair')!.dataset.set = String(!!s.value);
      });
      setAnswer(map);
    }
  });

  body.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const line = t.closest<HTMLElement>('[data-line]');
    if (line) {
      body.querySelectorAll('[data-line]').forEach((b) => b.setAttribute('aria-checked', String(b === line)));
      setAnswer(Number(line.dataset.line));
      return;
    }
    const mv = t.closest<HTMLButtonElement>('[data-mv]');
    if (mv) {
      const li = mv.closest<HTMLElement>('.xm-item')!;
      const dir = Number(mv.dataset.mv);
      const sib = dir < 0 ? li.previousElementSibling : li.nextElementSibling;
      if (!sib) return;
      dir < 0 ? sib.before(li) : sib.after(li);
      commitOrder();
      const btn = li.querySelector<HTMLButtonElement>(`[data-mv="${dir}"]`)!;
      (btn.disabled ? li.querySelector<HTMLButtonElement>(`[data-mv="${-dir}"]`)! : btn).focus();
    }
  });

  function paintOrder() {
    const items = [...body.querySelectorAll<HTMLElement>('.xm-item')];
    items.forEach((li, n) => {
      li.querySelector('.xm-pos')!.textContent = String(n + 1);
      li.querySelector<HTMLButtonElement>('[data-mv="-1"]')!.disabled = n === 0;
      li.querySelector<HTMLButtonElement>('[data-mv="1"]')!.disabled = n === items.length - 1;
    });
  }

  function commitOrder(moved?: HTMLElement) {
    paintOrder();
    const ids = [...body.querySelectorAll<HTMLElement>('.xm-item')].map((li) => li.dataset.id!);
    setAnswer(ids);
    const li = moved ?? (document.activeElement?.closest<HTMLElement>('.xm-item') ?? null);
    const say = body.querySelector('[data-order-live]');
    if (li && say) say.textContent = `Moved to position ${ids.indexOf(li.dataset.id!) + 1} of ${ids.length}`;
  }

  // Pointer drag for ordering (mouse, pen and touch).
  body.addEventListener('pointerdown', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('.xm-mv')) return;
    const li = t.closest<HTMLElement>('.xm-item');
    if (!li) return;
    e.preventDefault();
    li.setPointerCapture(e.pointerId);
    li.dataset.drag = 'true';
    const startY = e.clientY;
    let shift = 0;
    const move = (ev: PointerEvent) => {
      const dy = ev.clientY - startY - shift;
      li.style.transform = `translateY(${dy}px)`;
      const prev = li.previousElementSibling as HTMLElement | null;
      const next = li.nextElementSibling as HTMLElement | null;
      const box = li.getBoundingClientRect();
      if (next && box.bottom > next.getBoundingClientRect().top + next.offsetHeight / 2) {
        shift += next.offsetHeight + 8; next.after(li); li.style.transform = `translateY(${ev.clientY - startY - shift}px)`; paintOrder();
      } else if (prev && box.top < prev.getBoundingClientRect().top + prev.offsetHeight / 2) {
        shift -= prev.offsetHeight + 8; prev.before(li); li.style.transform = `translateY(${ev.clientY - startY - shift}px)`; paintOrder();
      }
    };
    const up = () => {
      li.removeEventListener('pointermove', move);
      li.removeEventListener('pointerup', up);
      li.removeEventListener('pointercancel', up);
      li.style.transform = '';
      delete li.dataset.drag;
      commitOrder(li);
    };
    li.addEventListener('pointermove', move);
    li.addEventListener('pointerup', up);
    li.addEventListener('pointercancel', up);
  });

  $('[data-xm-next]').addEventListener('click', () => {
    const q = current();
    if (!att || !q) return;
    if (q.t === 'order' && att.answers[q.i] === undefined) setAnswer([...att.orders[q.i]]);
    if (!answered(q, att.answers[q.i])) return;
    log('answer-submitted', q.i);
    if (att.index === att.qs.length - 1) return askSubmit();
    att.index++;
    void persist();
    render();
  });

  $('[data-xm-prev]').addEventListener('click', () => {
    if (!att || !cfg.modes[att.mode].allowBack || att.index === 0) return;
    att.index--;
    void persist();
    render();
  });

  /* ------------------------------------------------------------- submit */

  const dialog = $<HTMLDialogElement>('[data-xm-dialog]');
  function askSubmit() {
    if (!att) return;
    const open = att.qs.filter((id) => att!.answers[id] === undefined).length;
    $('[data-xm-dialog-title]').textContent = 'Submit your examination?';
    $('[data-xm-dialog-text]').textContent = (open ? `${open} question${open > 1 ? 's are' : ' is'} unanswered. ` : '')
      + 'After you submit, your answers cannot be changed and your result is calculated.';
    dialog.showModal();
  }
  $('[data-xm-cancel]').addEventListener('click', () => dialog.close());
  $('[data-xm-confirm]').addEventListener('click', () => { dialog.close(); void finalize(false); });

  let finishing = false;
  async function finalize(auto: boolean, reason?: string) {
    if (!att || att.status !== 'active' || finishing) return;
    finishing = true;
    if (dialog.open) dialog.close();
    if (live) $('[data-xm-busy]').hidden = false;
    if (reason) log(reason);
    att.status = 'submitted';
    att.submittedAt = auto ? Math.min(Date.now(), att.deadline) : Date.now();
    att.auto = auto;
    log(auto ? 'auto-submitted' : 'submitted', auto && !reason ? 'Time limit reached' : undefined);
    await saving;
    let result: Result;
    try {
      await getPaper();
      result = await grade(paper!, att);
    } catch {
      // Offline at the deadline: the attempt is closed and kept; it is marked on the next visit.
      await saveAttempt(att);
      exitExam();
      finishing = false;
      $('[data-start-error]').textContent = 'Your examination was submitted but could not be marked while offline. Reconnect and reload this page to see your result.';
      $('[data-start-error]').hidden = false;
      return;
    }
    // The server's mark is the one that counts for a signed certificate.
    if (att.session && options.signed) {
      const marked = await options.signed.submit(att.session, att.answers).catch(() => null);
      if (marked) { result = { ...result, pct: marked.pct, passed: marked.passed, session: att.session }; }
      else log('not-marked');
    }
    const { questions: _q, ...summary } = result;
    addHistory({ attempt: att, result: summary });
    const m = cfg.modes[att.mode];
    try { options.onResult?.({ course: cfg.course, mode: att.mode, certifies: m.certifies, result, attempt: att }); } catch { /* a site hook must not lose the result */ }
    clearAttempt(att.uid, att.course);
    const done = att;
    att = null;
    exitExam();
    finishing = false;
    await showResult(done, result);
  }

  /* ------------------------------------------------------------ results */

  function answerHtml(q: SealedQuestion, a: Answer | undefined) {
    if (a === undefined) return '<em>Not answered</em>';
    const text = (id: string) => { const o = q.opts?.find((x) => x.id === id); return o ? (q.t === 'output' ? `<pre>${esc(o.text)}</pre>` : inline(o.text)) : '?'; };
    switch (q.t) {
      case 'multi': return (a as string[]).length ? (a as string[]).map(text).join(', ') : '<em>None</em>';
      case 'order': return `<ol>${(a as string[]).map((id) => `<li>${text(id)}</li>`).join('')}</ol>`;
      case 'match': return (q.left ?? []).map((l) => `${inline(l.text)} → ${(a as Record<string, string>)[l.id] ? text((a as Record<string, string>)[l.id]) : '<em>none</em>'}`).join('<br/>');
      case 'error': return `Line ${a}: <code>${esc(q.c!.split('\n')[(a as number) - 1]?.trim() ?? '')}</code>`;
      default: return text(a as string);
    }
  }

  async function showResult(a: Attempt, r: Result) {
    const m = cfg.modes[a.mode];
    const p = paper!;
    root.querySelector<HTMLElement>('[data-screen="intro"]')!.hidden = true;
    const scr = root.querySelector<HTMLElement>('[data-screen="result"]')!;
    scr.hidden = false;
    window.scrollTo({ top: 0 });
    $('[data-result-box]').dataset.passed = String(r.passed);
    $('[data-verdict]').textContent = `${m.label} · ${r.passed ? 'Passed' : 'Not passed'}`;
    $('[data-score]').textContent = `${r.pct}%`;
    $('[data-score-line]').textContent = `${r.score} of ${r.max} marks · pass mark ${m.pass}%`;
    const tampered = a.events.some((e) => e.e === 'state-modified');
    const status = tampered ? 'Submitted automatically: saved attempt data was changed' : r.auto ? 'Submitted automatically when time ran out' : 'Submitted by the candidate';
    const facts: [string, string][] = [
      ['Candidate', a.name], ['Course', `${cfg.code} ${cfg.name}`], ['Examination', p.title], ['Type', m.label],
      ['Time taken', duration(r.secs)], ['Status', status], ['Attempt ID', a.id], ['Assessment date', new Date(r.at).toLocaleString()], ['Paper version', a.paper],
      ...(a.session ? [['Marked by', r.session ? 'MSDEVBUILD server: certificate can be digitally signed' : 'This browser: the server could not be reached, so the certificate will not be signed'] as [string, string]] : []),
    ];
    $('[data-result-facts]').innerHTML = facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

    const certBox = $('[data-cert]');
    if (r.passed && m.certifies && cfg.certHref) certBox.innerHTML = `<a class="btn btn-accent" href="${esc(cfg.certHref)}">🏆 Get your certificate</a>`;
    else if (r.passed && m.certifies) certBox.innerHTML = '<p class="text-sm">Certification exam passed.</p>';
    else if (r.passed) certBox.innerHTML = '<p class="text-sm">Practice passed. Take the certification exam to earn your certificate.</p>';
    else certBox.innerHTML = '<p class="text-sm">Revise the topics marked below, then start a new attempt: you will get a different set of questions.</p>';

    $('[data-modules]').innerHTML = Object.entries(r.byModule).map(([id, v]) => {
      const pct = v.max ? Math.round((v.earned / v.max) * 100) : 0;
      return `<li data-weak="${pct < m.pass}"><span>${esc(p.modules[id] ?? id)}</span><span class="m-bar"><span style="width:${pct}%"></span></span><b>${pct}%</b></li>`;
    }).join('');

    const missed = r.questions.filter((x) => !x.correct).map((x) => byId.get(x.id)!).filter(Boolean);
    const lessons = [...new Set(missed.map((q) => q.l))];
    $('[data-revise]').innerHTML = lessons.length
      ? `<h2 class="text-xl font-bold">Recommended revision</h2><ul class="mt-3 grid gap-1">${lessons.map((l) => `<li><a class="text-accent underline" href="${esc(revise(l))}">${esc(p.lessons[l] ?? l)}</a></li>`).join('')}</ul>`
      : '';

    $('[data-log]').innerHTML = a.events.map((e) => `<li>${new Date(e.t).toLocaleTimeString()} · ${esc(EVENT_LABEL[e.e] ?? e.e)}${e.d && e.e !== 'answer-submitted' ? ` (${esc(e.d)})` : ''}</li>`).join('');
    const flagged = a.events.filter((e) => !['started', 'resumed', 'answer-submitted', 'returned', 'submitted', 'auto-submitted', 'time-warning', 'online', 'fullscreen-return'].includes(e.e)).length;
    $('[data-integrity] summary').textContent = `Integrity log: ${a.events.length} events, ${flagged} for review`;

    const wrap = $('[data-review-wrap]');
    wrap.hidden = m.review !== 'full';
    if (m.review === 'full') {
      $('[data-review]').innerHTML = r.questions.map((x, n) => {
        const q = byId.get(x.id)!;
        const state = x.correct ? 'true' : x.earned > 0 ? 'partial' : 'false';
        return `<li data-ok="${state}"><p class="text-xs text-muted">${n + 1}. ${esc(TYPE_LABEL[q.t])} · ${x.earned}/${x.marks} mark${x.marks > 1 ? 's' : ''}</p>
          <p class="font-bold">${inline(q.p)}</p>${q.c && q.t !== 'error' ? `<pre>${esc(q.c)}</pre>` : q.t === 'error' ? `<pre>${esc(q.c!.split('\n').map((l, i) => `${String(i + 1).padStart(2)}  ${l}`).join('\n'))}</pre>` : ''}
          <div>${x.correct ? '✓' : '✗'} Your answer: ${answerHtml(q, a.answers[x.id])}</div>
          ${x.correct ? '' : `<div>Correct answer: <strong>${answerHtml(q, x.truth)}</strong></div>`}
          <p class="text-muted">${inline(explanation(q))} <a class="text-accent underline" href="${esc(revise(q.l))}">Revise: ${esc(p.lessons[q.l] ?? q.l)}</a></p></li>`;
      }).join('');
    }
    paintHistory();
  }

  function paintHistory() {
    const u = user();
    const box = $('[data-history]');
    const list = u ? history(u.uid, cfg.course) : [];
    box.hidden = !list.length;
    box.querySelector('tbody')!.innerHTML = list.slice().reverse().slice(0, 10).map(({ attempt: a, result: r }) =>
      `<tr><td>${new Date(r.at).toLocaleString()}</td><td>${esc(cfg.modes[a.mode].label)}</td><td>${r.score}/${r.max} (${r.pct}%)</td><td>${duration(r.secs)}</td><td>${r.passed ? '✓ Passed' : 'Not passed'}</td><td><code>${esc(a.id)}</code></td></tr>`).join('');
  }

  /* --------------------------------------------- integrity and anti-copy */

  const guard = (name?: string) => (e: Event) => {
    if (!live) return;
    e.preventDefault();
    if (name) log(name);
  };
  document.addEventListener('copy', guard('copy-attempt'));
  document.addEventListener('cut', guard('copy-attempt'));
  document.addEventListener('paste', guard('paste-attempt'));
  document.addEventListener('contextmenu', guard('context-menu'));
  document.addEventListener('dragstart', (e) => { if (live && !(e.target as HTMLElement).closest?.('.xm-item')) e.preventDefault(); });
  document.addEventListener('selectstart', (e) => { if (live && !(e.target as HTMLElement).closest?.('select')) e.preventDefault(); });
  document.addEventListener('keydown', (e) => {
    if (!live) return;
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'v', 'a', 'p', 's', 'u', 'f'].includes(k)) {
      e.preventDefault();
      log(k === 'v' ? 'paste-attempt' : k === 'p' ? 'print-attempt' : k === 'c' || k === 'x' ? 'copy-attempt' : 'shortcut-blocked', `${e.metaKey ? 'Cmd' : 'Ctrl'}+${k.toUpperCase()}`);
    }
  }, true);
  document.addEventListener('keyup', (e) => { if (live && e.key === 'PrintScreen') log('screenshot-key'); });
  document.addEventListener('visibilitychange', () => { if (live) log(document.hidden ? 'left-tab' : 'returned'); });
  window.addEventListener('blur', () => { if (live && !document.hidden) log('lost-focus'); });
  window.addEventListener('focus', () => { if (live) log('returned'); });
  window.addEventListener('beforeprint', () => { if (live) log('print-attempt'); });
  document.addEventListener('fullscreenchange', () => {
    if (!live) return;
    const out = !document.fullscreenElement;
    $('[data-xm-fs]').hidden = !out || !document.documentElement.requestFullscreen;
    log(out ? 'fullscreen-exit' : 'fullscreen-return');
  });
  $('[data-xm-fs]').addEventListener('click', () => void document.documentElement.requestFullscreen?.().catch(() => {}));

  function paintNetwork() {
    const off = !navigator.onLine;
    $('[data-xm-offline]').hidden = !off;
    const st = $('[data-xm-status]');
    st.dataset.state = off ? 'offline' : 'ok';
    st.textContent = off ? 'Offline: saving on this device' : 'In progress';
  }
  window.addEventListener('offline', () => { if (live) { log('offline'); paintNetwork(); } });
  window.addEventListener('online', () => { if (live) { log('online'); paintNetwork(); } });
  window.addEventListener('beforeunload', (e) => { if (live) e.preventDefault(); });

  // Same attempt open in another tab: follow it rather than fork it.
  window.addEventListener('storage', async (e) => {
    const u = user();
    if (!u || e.key !== `msdb:exam:active:${u.uid}:${cfg.course}`) return;
    if (!e.newValue) { if (live) { exitExam(); att = null; } location.reload(); return; }
    if (!live) return;
    const saved = await loadAttempt(u.uid, cfg.course);
    if (saved?.intact) { att = saved.attempt; log('other-tab'); render(); }
  });

  /* ---------------------------------------------------------------- wire */

  root.querySelectorAll('input[name="mode"]').forEach((r) => r.addEventListener('change', paintFacts));
  $('[data-accept]').addEventListener('change', paintStart);
  $('[data-start]').addEventListener('click', () => void start());
  $('[data-resume-go]').addEventListener('click', () => void resume());
  $('[data-again]').addEventListener('click', () => {
    root.querySelector<HTMLElement>('[data-screen="result"]')!.hidden = true;
    root.querySelector<HTMLElement>('[data-screen="intro"]')!.hidden = false;
    $<HTMLInputElement>('[data-accept]').checked = false;
    paintStart();
    window.scrollTo({ top: 0 });
  });
  window.addEventListener('msdb-auth', () => { paintWho(); void checkResume(); });
  paintFacts();
  paintWho();
  void checkResume();
}
