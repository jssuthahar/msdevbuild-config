// GH-300, part A: Copilot features.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, label } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const rows = (T, t0, dt, n) => (T < 0 ? 0 : Math.max(0, Math.min(n, Math.floor((T - t0) / dt) + 1)));
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); };
  const COP = ['#6e40c9', '#4c2a99', '#c4b5fd'];
  const copilot = (g, S, x, sx, k = 0, glow = 0, happy = false, sc = 0.85, aim = [30, -84]) => { const pose = stand(point(breathe(REST(), S.t + x * 0.01), aim, k)); g.save(); g.translate(x, 0); g.scale(sc, sc); fig(g, pose, 0, 0, { sx, ink: COP[0], far: COP[2], bot: { col: COP[0], dark: COP[1], glow, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } }); g.restore(); };
  const person = (g, S, x, sx = 1, o = 0, col, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const q = (g, x, y, t, col = C.butterSoft) => { const w = R.tw(g, t, 8.5) + 14; rr(g, x - w / 2, y - 11, w, 20, 8); inkFill(g, col, 1.1); text(g, t, x, y + 3, 8.5, C.ink); };
  const editor = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 4); inkFill(g, '#1f2937', 1.3); rr(g, x, y, w, 14, 4); fillC(g, '#374151'); text(g, title || 'app.py', x + 8, y + 10, 7.5, '#d1d5db', 'left'); };
  const code = (g, x, y, t, col = '#e5e7eb') => text(g, t, x, y, 8, col, 'left');

  /* ------------------------------------------------- agent mode: the loop */
  SC['gh300-agent-loop'] = {
    dur: 8.4, width: 400,
    label: 'Agent mode is Copilot doing a whole job, not just answering: it makes a plan, changes several files, runs the tests, reads the failures, fixes them and runs the tests again until they pass.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const steps = ['plan', 'edit 3 files', 'run tests', 'fix failure', 'tests pass'];
      const n = rows(T, 0.5, 1.3, 5);
      board(g, -196, -176, 150, 150, 'agent mode');
      steps.forEach((t, i) => { if (i < n) text(g, `${i + 1}. ${t}`, -186, -150 + i * 22, 9, i === 2 && n > 3 ? C.redInk : i === 4 ? C.greenInk : C.ink, 'left'); });
      editor(g, 20, -176, 176, 110, 'tests');
      if (n >= 3) { const pass = n >= 5; for (let i = 0; i < 5; i++) { circle(g, 40 + i * 24, -130, 7); fillC(g, pass || i < 4 ? '#22c55e' : '#ef4444'); } code(g, 30, -100, pass ? '5 passed' : '4 passed, 1 failed', pass ? '#86efac' : '#fca5a5'); }
      copilot(g, S, -10, 1, 0, n > 0 && n < 5 ? 1 : 0, n >= 5, 0.75);
    },
  };

  /* -------------------------------------------- audit log + seats: cards */
  SC['gh300-seats-cards'] = {
    dur: 7.6, width: 400,
    label: 'Copilot seats are like a box of library cards: the teacher\'s notebook (the audit log) records who got a card and when, and the seats API lets you count, add and remove them from a script.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.0, 4);
      rr(g, -186, -110, 90, 80, 4); inkFill(g, C.wood, 1.4); text(g, 'seats: 30', -141, -116, 9, C.umber);
      for (let i = 0; i < Math.max(0, 6 - Math.min(3, n)); i++) { rr(g, -176 + i * 12, -96, 10, 50, 1); inkFill(g, '#dbeafe', 1); }
      board(g, -40, -176, 236, 110, 'audit log');
      [['09:00 seat added: ana', C.ink], ['09:05 seat added: ben', C.ink], ['10:20 policy changed', C.amber], ['11:00 seat removed: ben', C.redInk]].forEach(([t, col], i) => { if (i < n) text(g, t, -30, -150 + i * 20, 9, col, 'left'); });
      if (n >= 4) q(g, 80, -40, 'GET /seats → 29 in use', '#dafbe1');
    },
  };

  /* -------------------------------------------- chat commands: three jobs */
  SC['gh300-slash-commands'] = {
    dur: 8, width: 400,
    label: 'Copilot Chat is a clever friend you text about your code. Slash commands say exactly which job you want: /explain this, /tests for this, /fix this bug.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cmds = [['/explain', 'It sums the even numbers.', '#dbeafe'], ['/tests', 'def test_sum_evens(): …', '#dcfce7'], ['/fix', 'range(n) → range(n + 1)', '#fef3c7']];
      const i = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.6));
      const loc = T < 0 ? 0 : T - i * 2.6;
      editor(g, -196, -176, 170, 90, 'sum.py');
      code(g, -188, -144, 'def sum_evens(n):'); code(g, -178, -130, 'return sum(x for x in'); code(g, -168, -116, 'range(n) if x % 2 == 0)');
      board(g, 20, -176, 176, 120, 'Copilot Chat');
      if (i >= 0) { const [c, a, col] = cmds[i]; rr(g, 30, -152, 60, 18, 4); inkFill(g, '#ede9fe', 1); text(g, c, 60, -139, 9, COP[1]); if (loc > 0.9) { rr(g, 30, -126, 156, 34, 4); inkFill(g, col, 1.1); label(g, a, 108, -105, 148, 8.5, C.ink); } }
      copilot(g, S, 140, -1, 0, i >= 0 && loc > 0.3 && loc < 1.0 ? 1 : 0, i >= 0 && loc > 1.0, 0.6);
    },
  };

  /* -------------------------------------------- CLI: install and ask */
  SC['gh300-cli-setup'] = {
    dur: 8, width: 400,
    label: 'GitHub Copilot CLI is a helper inside your terminal: install it, sign in once with a device code, trust the folder you are working in, and then just ask in plain words.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.4, 1.2, 5);
      editor(g, -196, -176, 300, 150, 'terminal');
      [['$ npm install -g @github/copilot', '#e5e7eb'], ['$ copilot  → sign in: code A1B2-C3D4', '#e5e7eb'], ['? Trust this folder? yes', '#fde68a'], ['> why is the build failing?', '#c4b5fd'], ['The test expects UTC; fix in config.ts', '#86efac']].forEach(([t, col], i) => { if (i < n) code(g, -188, -146 + i * 20, t, col); });
      copilot(g, S, 150, -1, 0, n === 4 ? 1 : 0, n >= 5, 0.85);
    },
  };

  /* --------------------------------- CLI sessions vs scripts: call vs note */
  SC['gh300-cli-modes'] = {
    dur: 8, width: 400,
    label: 'Copilot CLI in a session is like a phone call: you talk back and forth for a while. Programmatic mode is like leaving one clear note with -p: Copilot does that one job and stops, using only the tools you allowed.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      editor(g, -196, -176, 260, 130, ph === 0 ? 'interactive session' : 'script.sh');
      if (ph === 0) { const n = rows(loc, 0.2, 0.7, 4); ['> add a login page', 'Done. Want tests?', '> yes please', 'Added 4 tests.'].slice(0, n).forEach((t, i) => code(g, -188, -146 + i * 18, t, i % 2 ? '#86efac' : '#c4b5fd')); }
      else { code(g, -188, -146, 'copilot -p "update the changelog" \\', '#e5e7eb'); code(g, -178, -128, '--allow-tool "write"', '#fde68a'); if (loc > 1.4) code(g, -188, -104, '✓ CHANGELOG.md updated. exit 0', '#86efac'); }
      pill(g, 140, -150, ph === 0 ? 'back and forth' : 'one job, then stop', C.sky, C.ink, 9);
      copilot(g, S, 150, -1, 0, 1, false, 0.8);
    },
  };

  /* --------------------------------------- code review: sticky notes */
  SC['gh300-review-notes'] = {
    dur: 8, width: 400,
    label: 'Copilot code review is like a helper reading your story before the teacher does and putting sticky notes on it: "this word is misspelled", with a suggested change you can accept in one click.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.8, 1.1, 2);
      const applied = T < 0 ? 0 : seg(T, 4.0, 4.4);
      board(g, -170, -176, 200, 150, 'pull request #42');
      ['def total(items):', '  s = 0', '  for i in items:', '    s += i.price', '  return s'].forEach((t, i) => text(g, t, -160, -146 + i * 18, 9, C.ink, 'left'));
      if (n >= 1) { rr(g, 40, -150, 150, 36, 3); inkFill(g, '#fde68a', 1.2); label(g, 'name "s" is unclear', 115, -134, 140, 8.5, C.ink); text(g, applied > 0.5 ? 'applied ✓' : 'suggest: total', 115, -120, 8, applied > 0.5 ? C.greenInk : C.umber); }
      if (n >= 2) { rr(g, 40, -100, 150, 36, 3); inkFill(g, '#fde68a', 1.2); label(g, 'price may be None', 115, -84, 140, 8.5, C.ink); text(g, 'suggest: guard it', 115, -70, 8, C.umber); }
      copilot(g, S, 150, -1, 0, n > 0 && n < 2 ? 1 : 0, applied > 0.5, 0.6);
    },
  };

  /* -------------------------------------------------- plans: gym passes */
  SC['gh300-plans-gym'] = {
    dur: 7.6, width: 400,
    label: 'Copilot plans are like gym passes: a free trial with a few visits a month, a normal personal pass (Pro), a bigger one (Pro+), or your company\'s pass that it pays for and sets rules on (Business and Enterprise).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const plans = [['Free', 'a few uses/month', '#f3f4f6'], ['Pro', 'personal', '#dbeafe'], ['Pro+', 'more premium', '#ede9fe'], ['Business', 'company pays + rules', '#dcfce7'], ['Enterprise', '+ enterprise controls', '#fef3c7']];
      const hi = T < 0 ? -1 : Math.min(4, Math.floor(T / 1.4));
      plans.forEach(([n, d, col], i) => { const x = -160 + i * 80; rr(g, x - 36, -130, 72, 90, 6); inkFill(g, i === hi ? col : C.paper, i === hi ? 2 : 1.2); text(g, n, x, -108, 10, C.ink); label(g, d, x, -84, 66, 7.5, C.muted); });
      text(g, 'individuals', -120, -20, 8.5, C.muted); text(g, 'organisations', 120, -20, 8.5, C.muted);
    },
  };

  /* ------------------------------------ custom instructions: kitchen poster */
  SC['gh300-instructions-poster'] = {
    dur: 8, width: 400,
    label: 'Custom instructions are like a poster in a new cook\'s kitchen: "No peanuts. Use the blue bowls." Every dish follows it without being told again. For Copilot it is .github/copilot-instructions.md.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const dishes = T < 0 ? 0 : rows(T, 1.2, 1.4, 3);
      board(g, -196, -176, 170, 80, '.github/copilot-instructions.md');
      ['use pytest for tests', 'type hints everywhere', 'no print in prod code'].forEach((t, i) => text(g, `• ${t}`, -186, -148 + i * 16, 8.5, C.ink, 'left'));
      editor(g, 20, -176, 176, 130, 'suggestions');
      ['def add(a: int, b: int) -> int:', 'def test_add(): assert add(1, 2) == 3', 'logger.info("saved")'].slice(0, dishes).forEach((t, i) => { code(g, 28, -146 + i * 22, t, '#86efac'); });
      copilot(g, S, -60, 1, 0, dishes > 0 && dishes < 3 ? 1 : 0, dishes >= 3, 0.8);
    },
  };

  /* -------------------------------------------- enable in the IDE */
  SC['gh300-ide-setup'] = {
    dur: 7.6, width: 400,
    label: 'Getting Copilot in your editor is like getting a library card: install the extension, sign in with GitHub, and when the Copilot icon in the status bar lights up, you are ready.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.4, 3);
      editor(g, -150, -176, 300, 150, 'VS Code');
      [['1. install GitHub Copilot extension', n >= 1], ['2. sign in with GitHub', n >= 2], ['3. status bar icon: ready', n >= 3]].forEach(([t, ok], i) => { code(g, -140, -140 + i * 22, t, ok ? '#86efac' : '#6b7280'); });
      rr(g, -150, -40, 300, 14, 0); fillC(g, '#2563eb');
      circle(g, 130, -33, 5); fillC(g, n >= 3 ? '#a7f3d0' : '#6b7280');
      text(g, 'Copilot', 112, -30, 7.5, '#e5e7eb', 'right');
      person(g, S, -180, 1);
    },
  };

  /* --------------------------------------------- inline: ghost text */
  SC['gh300-ghost-text'] = {
    dur: 8, width: 400,
    label: 'Copilot sits in your editor. When you pause while typing, it suggests the rest in grey ghost text. Press Tab to accept it, or keep typing to ignore it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const typed = 'def is_even(n):';
      const k = T < 0 ? 1 : seg(T, 0.2, 1.6);
      const ghost = T < 0 ? 0 : seg(T, 2.2, 2.4), acc = T < 0 ? 0 : seg(T, 4.0, 4.2);
      editor(g, -170, -176, 300, 120, 'utils.py');
      code(g, -160, -144, typed.slice(0, Math.round(typed.length * k)), '#e5e7eb');
      if (ghost > 0.5) code(g, -150, -126, '    return n % 2 == 0', acc > 0.5 ? '#e5e7eb' : '#6b7280');
      if (ghost > 0.5 && acc < 0.5) { rr(g, 40, -134, 40, 14, 3); inkFill(g, '#374151', 0.8); text(g, 'Tab', 60, -124, 7.5, '#e5e7eb'); }
      if (acc > 0.5) tickBadge(g, 120, -120, 1);
      copilot(g, S, 170, -1, 0, ghost > 0 && acc < 0.5 ? 1 : 0, acc > 0.5, 0.7);
    },
  };

  /* ------------------------------------------- org policies: head office */
  SC['gh300-policy-office'] = {
    dur: 7.6, width: 400,
    label: 'Copilot policies: head office (the enterprise) makes a rule like "no phones in exams" and every school (organisation) must follow it. Only when head office leaves it open can each school choose for itself.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const flow = T < 0 ? 1 : seg(T, 0.8, 2.4);
      rr(g, -70, -176, 140, 40, 5); inkFill(g, C.butterSoft, 1.6); text(g, 'enterprise policy', 0, -160, 9, C.umber); text(g, 'public code: block', 0, -146, 8.5, C.ink);
      [['org A', -120], ['org B', 0], ['org C', 120]].forEach(([n, x]) => { ln(g, 0, -136, x, -96, 1.4, C.muted); if (T >= 0 && flow < 1) { circle(g, x * flow, -136 + 40 * flow, 3); fillC(g, C.amber); } rr(g, x - 46, -96, 92, 44, 4); inkFill(g, flow >= 1 ? '#dafbe1' : C.paper, 1.3); text(g, n, x, -78, 9, C.ink); text(g, flow >= 1 ? 'block (enforced)' : '…', x, -62, 8, flow >= 1 ? C.greenInk : C.muted); });
      pill(g, 0, -24, 'enterprise > organisation > user', C.sky, C.ink, 9);
    },
  };

  /* ------------------------------------------ PR summary: the box label */
  SC['gh300-pr-summary'] = {
    dur: 7.6, width: 400,
    label: 'A pull request summary is like finishing a LEGO build and having a helper write the label on the box: what was built, which pieces changed, and why, so reviewers know what to expect.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 1.0, 1.0, 3);
      const cols = ['#fca5a5', '#fde68a', '#93c5fd'];
      for (let i = 0; i < 3; i++) { rr(g, -170, -30 - i * 22, 70, 20, 2); inkFill(g, cols[i], 1.2); }
      rr(g, -40, -150, 236, 110, 4); inkFill(g, '#f8fafc', 1.5); text(g, 'PR summary by Copilot', 78, -134, 9, COP[1]);
      ['Adds dark mode toggle', 'Changes: theme.ts, Header.tsx', 'Why: user request #88'].forEach((t, i) => { if (i < n) text(g, `• ${t}`, -30, -112 + i * 20, 9, C.ink, 'left'); });
      copilot(g, S, -80, 1, 0, n > 0 && n < 3 ? 1 : 0, n >= 3, 0.7);
    },
  };
})();
