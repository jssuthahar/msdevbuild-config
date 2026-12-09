// Python PY-101, part E: iterators, generators, decorators, type hints, debugging and testing.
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
  const PY = ['#3776ab', '#24527a', '#ffd43b'];
  const snake = (g, S, x, sx = 1, k = 0, aim = [30, -84], sc = 0.8, happy = false) => { const pose = stand(point(breathe(REST(), S.t + x * 0.01), aim, k)); g.save(); g.translate(x, 0); g.scale(sc, sc); fig(g, pose, 0, 0, { sx, ink: PY[0], far: '#93c5fd', bot: { col: PY[0], dark: PY[1], glow: 0, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } }); g.restore(); };
  const person = (g, S, x, sx = 1, o = 0, col, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const code = (g, x, y, t, col = '#e2e8f0', size = 8.5) => text(g, t, x, y, size, col, 'left');
  const term = (g, x, y, w, h, lines) => { rr(g, x, y, w, h, 4); inkFill(g, '#1e293b', 1.3); lines.forEach((t, i) => code(g, x + 8, y + 16 + i * 15, t[0], t[1] || '#e2e8f0', t[2] || 8.5)); };
  const tile = (g, x, y, t, col, w) => { const ww = w || Math.max(30, R.tw(g, t, 9) + 12); rr(g, x - ww / 2, y - 12, ww, 22, 4); inkFill(g, col, 1.2); text(g, t, x, y + 3, 9, C.ink); };
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); };

  const { arrow } = R;

  /* --------------------------------------------- iterators: the dispenser */
  SC['py-iter-dispenser'] = {
    dur: 8, width: 400,
    label: 'An iterator is a sweet dispenser. Each press of next() drops out the next item. When it is empty, the next press says StopIteration: there is nothing left.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const items = ['"a"', '"b"', '"c"'];
      const presses = [0.6, 2.2, 3.8, 5.4];
      const n = T < 0 ? 0 : presses.filter((p) => T > p + 0.3).length;
      rr(g, -40, -150, 70, 130, 6); inkFill(g, '#e0e7ff', 1.6); text(g, 'iter(letters)', -5, -158, 9, PY[1]);
      for (let i = n; i < 3; i++) { tile(g, -5, -128 + (2 - i) * 26, items[i], '#fde68a', 34); }
      rr(g, -20, -20, 30, 20, 3); inkFill(g, '#c7d2fe', 1.2);
      for (let i = 0; i < Math.min(n, 3); i++) { const dt = T - presses[i] - 0.3, k = E.out3(Math.min(1, dt / 0.5)); tile(g, -5 + (-60 - i * 40 + 5) * k, -10 - (1 - k) * 0, items[i], '#fde68a', 34); }
      const press = T < 0 ? 0 : Math.max(...presses.map((p) => bump(T, p - 0.2, p, p + 0.2, p + 0.5)));
      rr(g, 30, -80, 10, 12, 2); inkFill(g, '#a5b4fc', 1.1);
      person(g, S, 86, -1, 0, null, stand(point(breathe(REST(), S.t), [44, -74], press)));
      term(g, 90, -176, 106, 22, [['next(it)', '#fde68a', 8]]);
      faded(g, T < 0 ? 0 : seg(T, 5.7, 6.0) * (1 - seg(T, 7.5, 7.9)), () => pill(g, -5, -176, 'StopIteration: empty', '#fee2e2', C.redInk, 9));
    },
  };

  /* -------------------------------------------- generators: cook on demand */
  SC['py-gen-pancake'] = {
    dur: 8.4, width: 400,
    label: 'A generator is a cook who makes one pancake only when you ask. yield hands it over and the cook pauses, remembering where they were, until you ask again.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const asks = [0.4, 3.0, 5.6];
      const i = T < 0 ? -1 : asks.filter((a) => T > a).length - 1;
      const loc = i < 0 ? 0 : T - asks[i];
      rr(g, -150, -70, 120, 70, 3); inkFill(g, C.wood, 1.5);
      ln(g, -120, -70, -60, -70, 3, '#374151');
      const cook = i >= 0 ? seg(loc, 0.3, 1.4) : 0, give = i >= 0 ? seg(loc, 1.4, 2.0) : 0;
      if (i >= 0 && cook > 0 && give < 1) { const px = -90 + give * 150; g.beginPath(); g.ellipse(px, -76 + Math.sin(cook * 12) * (1 - cook) * 4, 18, 5, 0, 0, Math.PI * 2); inkFill(g, '#fbbf24', 1.2); }
      const plate = i < 0 ? 0 : i + (give >= 1 ? 1 : 0);
      rr(g, 40, -48, 50, 6, 3); inkFill(g, '#f3f4f6', 1.2);
      for (let k = 0; k < plate; k++) { g.beginPath(); g.ellipse(65, -52 - k * 7, 18, 4, 0, 0, Math.PI * 2); inkFill(g, '#fbbf24', 1.1); }
      snake(g, S, -170, 1, i >= 0 ? cook * (1 - give) : 0, [40, -84]);
      person(g, S, 140, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], i >= 0 ? bump(loc, 0, 0.2, 0.5, 0.8) : 0)));
      if (i >= 0 && loc < 0.9) pill(g, 120, -150, 'next()', '#e0e7ff', PY[1], 9);
      faded(g, i >= 0 ? seg(loc, 2.0, 2.2) * (1 - seg(loc, 2.4, 2.6)) : 0, () => pill(g, -90, -150, `yield ${i + 1}: paused`, '#dafbe1', C.greenInk, 9));
      text(g, `made so far: ${plate}`, 0, 16, 8.5, C.muted);
    },
  };

  /* -------------------------------------------- decorators: gift wrap */
  SC['py-decorator-wrap'] = {
    dur: 8, width: 400,
    label: 'A decorator is gift wrap around a function. @timer wraps greet(), so every call starts a clock, runs greet inside, then shows how long it took. greet itself is unchanged.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const wrap = T < 0 ? 0 : seg(T, 0.4, 1.6);
      const run = T < 0 ? 0 : seg(T, 2.4, 5.4);
      rr(g, -40, -90, 80, 60, 4); inkFill(g, '#dbeafe', 1.5); text(g, 'greet()', 0, -56, 10, PY[1]);
      faded(g, wrap, () => { g.save(); g.setLineDash([5, 4]); rr(g, -70 + (1 - wrap) * -60, -130, 140, 110, 8); g.strokeStyle = '#db2777'; g.lineWidth = 2; g.stroke(); g.restore(); text(g, '@timer', -40 + (1 - wrap) * -60, -136, 10, '#be185d'); });
      // clock
      const cx = 110, cy = -110;
      circle(g, cx, cy, 18); inkFill(g, '#fff', 1.4);
      const a = -Math.PI / 2 + run * Math.PI * 2 * 1.5; ln(g, cx, cy, cx + Math.cos(a) * 13, cy + Math.sin(a) * 13, 2, '#be185d');
      const steps = ['1. start clock', '2. run greet()', '3. took 0.2s'];
      const st = T < 0 ? 0 : T < 2.4 ? 0 : run < 0.15 ? 1 : run < 0.85 ? 2 : 3;
      for (let s = 0; s < st; s++) text(g, steps[s], -190, -150 + s * 16, 8.5, s === 2 ? C.greenInk : C.ink, 'left');
      faded(g, st === 2 ? 1 : 0, () => pill(g, 0, -108, 'Hello!', '#dafbe1', C.greenInk, 9));
      person(g, S, 160, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -90], T < 0 ? 0 : bump(T, 2.0, 2.3, 2.6, 2.9))));
    },
  };

  /* -------------------------------------------- type hints: labelled jars */
  SC['py-typehint-jars'] = {
    dur: 8, width: 400,
    label: 'Type hints are labels on jars: "age: int" says this jar is for whole numbers. A checker reads the labels before you run and points out "twelve" going in the number jar.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -30, -100, 70, 100, 8); inkFill(g, '#e0f2fe', 1.6); rr(g, -18, -70, 46, 20, 3); inkFill(g, '#fff', 1.1); text(g, 'age: int', 5, -56, 8.5, PY[1]);
      const a = T < 0 ? 0 : seg(T, 0.6, 1.8), b = T < 0 ? 0 : seg(T, 3.6, 4.8);
      if (T >= 0 && T < 3.2) { const k = E.io(a); tile(g, 130 - k * 125, -150 + k * 70, '12', '#dafbe1', 30); if (a >= 1) tickBadge(g, 50, -110, seg(T, 1.8, 2.1)); }
      if (T >= 3.4 && T < 7.6) { const k = E.io(b) * 0.6; tile(g, 130 - k * 125, -150 + k * 70, '"twelve"', '#fde68a'); faded(g, seg(T, 4.6, 4.9), () => { xMark(g, 55, -128, 1); pill(g, -110, -150, 'checker: expected int, got str', '#fee2e2', C.redInk, 8.5); }); }
      snake(g, S, -150, 1, T < 0 ? 0 : bump(T, 4.6, 4.9, 6.8, 7.2), [44, -84]);
      person(g, S, 160, -1, 0, null, stand(point(breathe(REST(), S.t), [36, -100], T < 0 ? 0 : Math.max(bump(T, 0.3, 0.6, 1.0, 1.3), bump(T, 3.3, 3.6, 4.0, 4.3)))));
    },
  };

  /* -------------------------------------------- tracebacks: read bottom up */
  SC['py-traceback-stairs'] = {
    dur: 8, width: 400,
    label: 'A traceback is a trail of footprints. Start at the bottom: that is where it broke and why. Then read upward to see who called whom to get there.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const rowsT = [['main()  line 10', '#e2e8f0'], ['total()  line 4', '#e2e8f0'], ['ZeroDivisionError: division by zero', '#fca5a5']];
      const hk = T < 0 ? 0 : bump(T, 0.8, 1.1, 6.4, 6.8);
      const hi = T < 0 ? -1 : T < 1.0 ? -1 : T < 3.0 ? 2 : T < 4.8 ? 1 : T < 6.6 ? 0 : -1;
      rr(g, -190, -170, 250, 110, 5); inkFill(g, '#1e293b', 1.4); code(g, -180, -152, 'Traceback (most recent call last):', '#94a3b8', 8);
      rowsT.forEach((r, i) => { if (hi === i) { rr(g, -186, -138 + i * 24, 242, 20, 3); g.fillStyle = 'rgba(253,230,138,.25)'; g.fill(); } code(g, -178, -124 + i * 24, r[0], r[1], 8.5); });
      const k = T < 0 ? 0 : seg(T, 1.0, 6.6);
      arrow(g, [[80, -70], [80, -150]], { k, col: C.amber, lw: 2.4 });
      text(g, 'read up', 104, -110, 8.5, C.amber);
      const notes = ['what broke', 'who called it', 'where it started'];
      if (hi >= 0) pill(g, -60, -30, notes[2 - hi], '#fef3c7', C.amber, 9);
      person(g, S, 150, -1, 0, null, stand(point(breathe(REST(), S.t), [50, -110], hk)));
    },
  };

  /* -------------------------------------------- debugging: step and look */
  SC['py-debug-step'] = {
    dur: 8.4, width: 400,
    label: 'Debugging is detective work: pause the program at a breakpoint, step one line at a time, and watch the values. The line where a value goes wrong is the bug.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const L = ['total = 0', 'for p in prices:', '    total = p', 'print(total)'];
      const vals = ['total = 0', 'p = 5, total = 0', 'p = 5, total = 5', 'p = 3, total = 3 (!)'];
      const line = T < 0 ? -1 : Math.min(3, Math.floor(T / 1.5));
      rr(g, -190, -170, 200, 90, 5); inkFill(g, '#1e293b', 1.4);
      L.forEach((t, i) => { if (line === i || (line === 3 && i === 2)) { rr(g, -186, -164 + i * 20, 192, 18, 3); g.fillStyle = line === 3 ? 'rgba(248,113,113,.3)' : 'rgba(253,230,138,.25)'; g.fill(); } code(g, -170, -151 + i * 20, t, '#e2e8f0', 8.5); });
      circle(g, -180, -155, 4); fillC(g, C.red);
      rr(g, 30, -170, 160, 40, 4); inkFill(g, C.paper, 1.3); text(g, 'variables', 110, -158, 8, C.muted);
      text(g, line < 0 ? 'paused at breakpoint' : vals[line], 110, -140, 8.5, line === 3 ? C.redInk : C.ink);
      faded(g, T < 0 ? 0 : seg(T, 5.0, 5.3), () => pill(g, -90, -60, 'bug: should be total += p', '#fee2e2', C.redInk, 9));
      const press = T < 0 ? 0 : Math.max(...[0.1, 1.6, 3.1, 4.6].map((p) => bump(T, p, p + 0.2, p + 0.4, p + 0.6)));
      person(g, S, 140, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -86], press)));
      rr(g, 70, -60, 40, 16, 3); inkFill(g, '#e0e7ff', 1.1); text(g, 'step', 90, -49, 8, PY[1]);
    },
  };

  /* -------------------------------------------- assert: the checkpoint */
  SC['py-assert-check'] = {
    dur: 8, width: 400,
    label: 'assert is a checkpoint guard who checks a promise: "total is never negative". A good value walks on. A bad one stops the program right there with your message.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      ln(g, 0, -110, 0, 0, 3); rr(g, -50, -130, 100, 22, 4); inkFill(g, '#fef3c7', 1.3); text(g, 'assert total >= 0', 0, -115, 8.5, C.amber);
      const a = T < 0 ? -1 : T < 3.6 ? T / 3.0 : -1, b = T >= 3.6 && T < 7.6 ? (T - 3.6) : -1;
      person(g, S, 26, -1, 0, null, stand(point(breathe(REST(), S.t), [36, -100], b >= 0 ? bump(b, 1.0, 1.3, 3.2, 3.6) : 0)));
      if (a >= 0 && a <= 1.2) { tile(g, -170 + Math.min(1, a) * 330, -150 + 0, 'total = 12', '#dafbe1'); if (a > 0.55) tickBadge(g, 0, -176, seg(a, 0.55, 0.7)); }
      if (b >= 0) { const k = E.out3(Math.min(1, b / 1.2)); tile(g, -170 + k * 120, -150, 'total = -3', '#fee2e2'); faded(g, seg(b, 1.2, 1.5) * (1 - seg(b, 3.6, 4.0)), () => { xMark(g, 0, -176, 1); pill(g, -100, -60, 'AssertionError: total went negative', '#fee2e2', C.redInk, 9); }); }
          },
  };

  /* -------------------------------------------- pytest: lights board */
  SC['py-pytest-lights'] = {
    dur: 8, width: 400,
    label: 'pytest is a row of test lights. Each test_ function checks one thing; run pytest and every light turns green if it passes, or red with the reason if it fails.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const names = ['test_add', 'test_zero', 'test_negative'];
      rr(g, -150, -150, 220, 110, 6); inkFill(g, C.paper, 1.5); text(g, 'pytest', -40, -136, 9, C.umber);
      const st = (i) => { if (T < 0) return 0; const t0 = 0.8 + i * 0.8; if (T < t0) return 0; if (i === 2 && T < 4.6) return 2; return 1; };
      names.forEach((n, i) => { const s = st(i), y = -110 + i * 26; circle(g, -130, y, 8); fillC(g, s === 0 ? '#e5e7eb' : s === 1 ? '#4ade80' : '#f87171'); g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke(); text(g, n, -114, y + 3, 8.5, C.ink, 'left'); if (s === 2) text(g, 'expected 0, got -1', 0, y + 3, 7.5, C.redInk, 'left'); });
      const fix = T < 0 ? 0 : bump(T, 3.4, 3.7, 4.3, 4.6);
      term(g, 90, -176, 100, 22, [[T >= 3.4 && T < 4.6 ? 'fix code…' : 'pytest', '#fde68a', 8]]);
      faded(g, T < 0 ? 0 : seg(T, 4.8, 5.1), () => pill(g, -40, -20, '3 passed', '#dafbe1', C.greenInk, 9));
      person(g, S, 140, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], Math.max(fix, T < 0 ? 0 : bump(T, 0.2, 0.5, 0.8, 1.1)))));
    },
  };
})();
