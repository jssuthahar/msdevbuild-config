/**
 * Browser controller for <SimulateOnAzure>: stages, the mock-portal build (saved in this browser),
 * the canvas animation, meters and the trace. Uses run() for the outcome and SoundFx for sound.
 */
import type { SimLesson } from './schema';
import { run, defaultBuild, effectFor, type BuildState, type StepResult } from './run';
import { play, soundOn, setSound } from './sound';

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms: number) => new Promise((r) => setTimeout(r, reduce() ? 0 : ms));
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function mountSim(root: HTMLElement) {
  if (root.dataset.mounted) return;
  root.dataset.mounted = '1';
  const sim: SimLesson = JSON.parse(root.querySelector('[data-sa-json]')!.textContent!);
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const KEY = `msdb-sim:${sim.id}`;
  const built = new Set(sim.services.map((s) => s.id).filter((id) => !sim.build.some((b) => b.service === id)));
  let build: BuildState = defaultBuild(sim);
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) { build = { ...build, ...saved.build }; (saved.built as string[]).forEach((id) => built.add(id)); }
  } catch { /* ignore */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ build, built: [...built] })); } catch { /* private mode */ } };
  const allBuilt = () => sim.build.every((b) => built.has(b.service));

  /* ------------------------------------------------------------- sound */
  const sBtn = $<HTMLButtonElement>('[data-sa-sound]');
  const paintSound = () => { const on = soundOn(); sBtn.setAttribute('aria-pressed', String(on)); sBtn.textContent = on ? '🔊 Sound on' : '🔇 Sound off'; };
  sBtn.addEventListener('click', () => { setSound(!soundOn()); paintSound(); play('click'); });
  paintSound();

  /* ------------------------------------------------------------ canvas */
  const boxes = new Map($$('[data-svc]').map((b) => [b.dataset.svc!, b]));
  const links = $$<SVGLineElement & HTMLElement>('[data-link]');
  const pkt = $('[data-sa-pkt]');
  const info = $('[data-sa-info]');
  const services = Object.fromEntries(sim.services.map((s) => [s.id, s]));
  const paintBuilt = () => boxes.forEach((b, id) => b.classList.toggle('is-ghost', !built.has(id)));
  const clearRun = () => {
    boxes.forEach((b) => b.classList.remove('is-active', 'is-fail', 'is-reroute', 'is-amber', 'is-skip'));
    links.forEach((l) => l.classList.remove('is-on', 'is-fail', 'is-reroute'));
    pkt.hidden = true;
  };
  const showInfo = (id: string) => {
    const s = services[id]; if (!s) return;
    info.hidden = false;
    info.innerHTML = `<span style="font-size:1.6rem">${s.icon}</span><span><b>${esc(s.name)} <em>· ${esc(s.service)}</em></b>${esc(s.role)}<br><small>Why it matters: ${esc(s.why)}</small></span>`;
    $$('[data-card]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.card === id)));
  };
  boxes.forEach((b, id) => b.addEventListener('click', () => { showInfo(id); play('click'); }));
  $$('[data-card]').forEach((c) => c.addEventListener('click', () => { showInfo(c.dataset.card!); boxes.get(c.dataset.card!)?.focus(); }));
  const pos = (id: string) => { const b = boxes.get(id)!; return { x: Number(b.dataset.x) / 10, y: Number(b.dataset.y) / 6 }; };
  const link = (a: string, b: string) => links.find((l) => l.dataset.link === `${a}>${b}` || l.dataset.link === `${b}>${a}`);

  /* ------------------------------------------------------------ stages */
  const stageBtns = $$<HTMLButtonElement>('[data-stage]');
  let stage = 'req';
  const show = (id: string) => {
    stage = id;
    stageBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stage === id)));
    $$('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== id));
    $('[data-canvas-area]').hidden = !['arch', 'build', 'run', 'break'].includes(id);
    $('[data-runbar]').hidden = !['run', 'break'].includes(id);
    $('[data-results]').hidden = !['run', 'break'].includes(id);
    $('[data-breaks]').hidden = id !== 'break';
    $('[data-gate]').hidden = allBuilt();
    $<HTMLButtonElement>('[data-send]').disabled = !allBuilt();
    clearRun();
    if (id === 'arch') boxes.forEach((b) => b.classList.remove('is-ghost')); else paintBuilt();
    paintToggles();
  };
  stageBtns.forEach((b) => b.addEventListener('click', () => { play('click'); show(b.dataset.stage!); }));
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => { play('click'); show(b.dataset.go!); }));

  /* ------------------------------------------------------------- build */
  const stepBtns = $$<HTMLButtonElement>('[data-pm-step]');
  const blades = $$('[data-pm-blade]');
  const paintSteps = () => {
    sim.build.forEach((b, i) => {
      const done = built.has(b.service);
      stepBtns[i].toggleAttribute('data-done', done);
      stepBtns[i].querySelector('[data-pm-status]')!.textContent = done ? '✓' : '○';
    });
    $('[data-pm-done]').hidden = !allBuilt() || blades.some((x) => !x.hidden);
    stageBtns.find((b) => b.dataset.stage === 'build')?.toggleAttribute('data-done', allBuilt());
  };
  const openBlade = (i: number) => {
    blades.forEach((x, k) => (x.hidden = k !== i));
    stepBtns.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    $('[data-pm-done]').hidden = true;
  };
  stepBtns.forEach((b, i) => b.addEventListener('click', () => { play('click'); openBlade(i); }));
  // Restore saved choices into the form, then keep them in sync.
  $$<HTMLInputElement | HTMLSelectElement>('[data-key]').forEach((el) => {
    const k = el.dataset.key!;
    if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = build[k] === true;
    else el.value = String(build[k]);
    el.addEventListener('change', () => {
      build[k] = el instanceof HTMLInputElement && el.type === 'checkbox' ? el.checked : el instanceof HTMLInputElement && el.type === 'number' ? Number(el.value) : el.value;
      if (el instanceof HTMLInputElement && el.type === 'checkbox') el.nextElementSibling!.textContent = el.checked ? 'On' : 'Off';
      save(); paintToggles();
    });
  });
  const deploy = async (i: number, fast = false) => {
    const step = sim.build[i], blade = blades[i];
    const box = blade.querySelector<HTMLElement>('[data-pm-deploy]')!;
    const bar = blade.querySelector<HTMLElement>('[data-pm-prog]')!;
    const btn = blade.querySelector<HTMLButtonElement>('[data-pm-create]')!;
    btn.disabled = true; box.hidden = false; box.removeAttribute('data-ok');
    blade.querySelector('[data-pm-dtext]')!.textContent = 'Deployment in progress…';
    const total = fast ? 400 : Math.min(step.deploySecs, 6) * 450;
    for (let p = 0; p <= 10; p++) { bar.style.width = `${p * 10}%`; if (p % 3 === 0) play('progress', p / 10); await wait(total / 10); }
    box.setAttribute('data-ok', '');
    blade.querySelector('[data-pm-dtext]')!.textContent = `✓ Your deployment is complete: ${services[step.service].service}`;
    built.add(step.service); save();
    const b = boxes.get(step.service)!; b.classList.remove('is-ghost'); b.classList.remove('is-built'); void b.offsetWidth; b.classList.add('is-built');
    play('success'); btn.disabled = false;
    paintSteps();
  };
  blades.forEach((_, i) => blades[i].querySelector('[data-pm-create]')!.addEventListener('click', async () => {
    await deploy(i);
    const next = sim.build.findIndex((b) => !built.has(b.service));
    await wait(700);
    if (next >= 0) openBlade(next); else { blades.forEach((x) => (x.hidden = true)); paintSteps(); $('[data-pm-done]').hidden = false; }
  }));
  const deployAll = async () => {
    for (let i = 0; i < sim.build.length; i++) if (!built.has(sim.build[i].service)) { openBlade(i); await deploy(i, true); }
    blades.forEach((x) => (x.hidden = true)); paintSteps(); $('[data-pm-done]').hidden = false;
    $('[data-gate]').hidden = true; $<HTMLButtonElement>('[data-send]').disabled = false;
  };
  $('[data-pm-all]').addEventListener('click', () => { void deployAll(); });
  $('[data-quick]').addEventListener('click', async () => { await deployAll(); show(stage); });

  /* ----------------------------------------------------------- toggles */
  const toggles = $$<HTMLInputElement>('[data-toggle]');
  const active = () => toggles.filter((t) => t.checked).map((t) => t.dataset.toggle!);
  function paintToggles() {
    toggles.forEach((t) => {
      const note = root.querySelector<HTMLElement>(`[data-tg-note="${t.dataset.toggle}"]`)!;
      const tg = sim.toggles.find((x) => x.id === t.dataset.toggle)!;
      const { fixed } = effectFor(sim, tg.id, build);
      note.toggleAttribute('data-fixed', fixed);
      note.textContent = tg.guard ? (fixed ? '✓ Your build handles this' : '⚠️ Your build does not handle this') : tg.kind === 'failure' ? 'Failure' : 'Feature';
    });
  }
  toggles.forEach((t) => t.addEventListener('change', () => play('click')));

  /* --------------------------------------------------------------- run */
  const log = $('[data-log]');
  const setMeter = (k: string, v: string) => { const el = root.querySelector(`[data-mt-v="${k}"]`); if (el) el.textContent = v; };
  const money = (n: number) => `${sim.currency} ${n.toFixed(2)}`;
  const resetMeters = () => {
    setMeter('ms', '0'); setMeter('cost', money(0)); sim.meters.forEach((m) => setMeter(m.id, '0'));
    setMeter('status', '–'); setMeter('statusText', 'waiting'); $('[data-mt-status]').removeAttribute('data-state');
  };
  const travel = async (st: StepResult) => {
    const a = pos(st.from), b = pos(st.to);
    pkt.hidden = false; pkt.dataset.tone = st.tone ?? 'blue';
    pkt.querySelector('[data-sa-pkt-label]')!.textContent = st.label;
    const d = reduce() ? 0 : Math.max(450, Math.min(1400, st.ms * 6));
    pkt.style.transition = 'none'; pkt.style.left = `${a.x}%`; pkt.style.top = `${a.y}%`; void pkt.offsetWidth;
    pkt.style.transition = d ? `left ${d}ms cubic-bezier(.5,0,.3,1), top ${d}ms cubic-bezier(.5,0,.3,1)` : 'none';
    const half = st.state === 'fail';
    pkt.style.left = `${half ? (a.x + b.x) / 2 : b.x}%`; pkt.style.top = `${half ? (a.y + b.y) / 2 : b.y}%`;
    await wait(d);
  };
  let running = false;
  const send = async () => {
    if (running || !allBuilt()) return;
    running = true; $<HTMLButtonElement>('[data-send]').disabled = true;
    clearRun(); resetMeters(); log.innerHTML = '';
    const tl = run(sim, build, stage === 'break' ? active() : []);
    let ms = 0, cost = 0; const vals: Record<string, number> = {};
    play('click');
    for (const st of tl.steps) {
      const li = document.createElement('li');
      li.dataset.state = st.state; if (st.tone) li.dataset.tone = st.tone;
      if (st.state === 'skip') { li.textContent = `${st.i + 1}. ${st.label}: skipped`; log.append(li); boxes.get(st.to)?.classList.add('is-skip'); continue; }
      boxes.get(st.from)?.classList.add('is-active');
      const l = link(st.from, st.to);
      l?.classList.add(st.state === 'fail' ? 'is-fail' : st.state === 'reroute' ? 'is-reroute' : 'is-on');
      if (st.sound && st.state !== 'fail') play(st.sound);
      await travel(st);
      l?.classList.remove('is-on');
      const target = boxes.get(st.to)!;
      if (st.state === 'fail') { target.classList.add('is-fail'); target.querySelector('.sa-badge')!.textContent = String(st.status ?? '!'); play(st.tone === 'green' ? 'success' : 'error'); }
      else if (st.state === 'reroute') { target.classList.add('is-reroute'); boxes.get(sim.run.hops[st.i].to)?.classList.add('is-fail'); }
      else if (st.tone === 'amber' || st.state === 'dup') target.classList.add('is-amber');
      else target.classList.add('is-active');
      ms += st.ms; cost += st.cost; for (const [k, v] of Object.entries(st.values)) vals[k] = (vals[k] ?? 0) + v;
      setMeter('ms', String(ms)); setMeter('cost', money(cost)); for (const [k, v] of Object.entries(vals)) setMeter(k, v.toLocaleString('en-US'));
      li.innerHTML = `${st.i + 1}. <b>${esc(st.label)}</b> · ${st.ms} ms: ${esc(st.message ?? st.note)}`;
      log.append(li);
      if (st.state === 'fail') break;
      await wait(250);
    }
    const sb = $('[data-mt-status]');
    // A block with a green tone is the design working (e.g. the WAF stopping a bot).
    const byDesign = tl.outcome === 'fail' && tl.steps.some((x) => x.state === 'fail' && x.tone === 'green');
    sb.dataset.state = byDesign ? 'ok' : tl.outcome;
    setMeter('status', String(tl.status));
    setMeter('statusText', byDesign ? 'Blocked by design' : tl.outcome === 'ok' ? 'Success' : tl.outcome === 'warn' ? 'Worked, with a problem' : 'Failed');
    if (tl.outcome === 'ok') play('success');
    tl.effects.forEach((e) => { const li = document.createElement('li'); li.dataset.tone = e.tone; li.textContent = `${e.fixed ? '✓' : '⚠'} ${e.label}: ${e.message}`; log.append(li); });
    pkt.hidden = true; running = false; $<HTMLButtonElement>('[data-send]').disabled = false;
    stageBtns.find((b) => b.dataset.stage === stage)?.toggleAttribute('data-done', true);
  };
  $('[data-send]').addEventListener('click', () => { void send(); });
  $('[data-reset]').addEventListener('click', () => { clearRun(); resetMeters(); log.innerHTML = ''; });

  paintSteps(); paintBuilt(); paintToggles(); show('req');
  const firstOpen = sim.build.findIndex((b) => !built.has(b.service));
  if (firstOpen >= 0) openBlade(firstOpen); else { blades.forEach((x) => (x.hidden = true)); $('[data-pm-done]').hidden = false; }
}
