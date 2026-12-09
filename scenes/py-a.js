// Python PY-101, part A: getting started, variables and types, operators,
// strings and input.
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
  const editor = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 4); inkFill(g, '#1e293b', 1.3); rr(g, x, y, w, 14, 4); fillC(g, '#334155'); text(g, title || 'main.py', x + 8, y + 10, 7.5, '#cbd5e1', 'left'); };
  const code = (g, x, y, t, col = '#e2e8f0', size = 8.5) => text(g, t, x, y, size, col, 'left');
  const out = (g, x, y, w, h, lines) => { rr(g, x, y, w, h, 4); inkFill(g, '#0f172a', 1.3); text(g, 'output', x + w / 2, y + 12, 7.5, '#94a3b8'); lines.forEach((t, i) => code(g, x + 8, y + 28 + i * 14, t, '#86efac', 8.5)); };
  const tile = (g, x, y, t, col, w) => { const ww = w || Math.max(30, R.tw(g, t, 9) + 12); rr(g, x - ww / 2, y - 12, ww, 22, 4); inkFill(g, col, 1.2); text(g, t, x, y + 3, 9, C.ink); };

  /* --------------------------------------- what is Python: step by step */
  SC['py-steps'] = {
    dur: 7.6, width: 400,
    label: 'A computer does exactly what it is told, nothing more. Python is a way of telling it, using words that look a lot like English. Python follows your steps one by one, top to bottom.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ln_ = T < 0 ? -1 : Math.min(2, Math.floor((T - 0.4) / 1.6));
      editor(g, -196, -176, 200, 100, 'hello.py');
      ['name = "Sam"', 'print("Hi", name)', 'print("Bye")'].forEach((t, i) => { if (i === ln_) { rr(g, -192, -152 + i * 20, 192, 16, 2); fillC(g, '#334155'); } code(g, -186, -140 + i * 20, t); });
      if (ln_ >= 0) poly(g, [[-200, -146 + ln_ * 20], [-194, -142 + ln_ * 20], [-200, -138 + ln_ * 20]], true), inkFill(g, PY[2], 1);
      out(g, 30, -176, 166, 80, [ln_ >= 1 ? 'Hi Sam' : '', ln_ >= 2 ? 'Bye' : ''].filter(Boolean));
      snake(g, S, -60, 1, 0, [30, -84], 0.8, ln_ >= 2);
      text(g, 'top to bottom', -96, -60, 8.5, C.muted);
    },
  };

  /* ------------------------------------------------- print: the voice */
  SC['py-print-voice'] = {
    dur: 7, width: 400,
    label: 'print() is your program\'s voice. Whatever you put inside the brackets, it says out loud on the screen.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 1.0, 1.4) * (1 - seg(T, 6.4, 6.8));
      editor(g, -196, -150, 170, 60, 'main.py');
      code(g, -186, -116, 'print("Hello, world!")', '#e2e8f0', 9.5);
      rr(g, 20, -130, 120, 80, 6); inkFill(g, '#0f172a', 1.5); rr(g, 70, -50, 20, 14, 2); inkFill(g, '#334155', 1);
      if (k > 0.01) faded(g, k, () => { code(g, 32, -94, 'Hello, world!', '#86efac', 10); R.bubble(g, 120, -140, 'Hello, world!', 1, { tail: -20 }); });
      snake(g, S, -110, 1, T < 0 ? 0 : bump(T, 0.6, 0.9, 1.2, 1.5), [34, -100], 0.8);
    },
  };

  /* ------------------------------------------------ comments: skipped */
  SC['py-comments'] = {
    dur: 7.6, width: 400,
    label: 'A comment is a sticky note for people. When Python sees #, it skips the rest of the line, the way you skip notes in the margin of a book.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const lines = [['# work out the total', true], ['total = 3 + 4', false], ['# show it', true], ['print(total)', false]];
      const runOrder = [1, 3];
      const step = T < 0 ? -1 : Math.min(1, Math.floor((T - 0.6) / 2.0));
      editor(g, -196, -176, 230, 110, 'total.py');
      lines.forEach(([t, cm], i) => { const y = -140 + i * 20; if (step >= 0 && runOrder[step] === i) { rr(g, -192, y - 12, 222, 16, 2); fillC(g, '#334155'); } code(g, -186, y, t, cm ? '#64748b' : '#e2e8f0'); if (cm && T >= 0) text(g, 'skipped', 20, y, 7.5, '#f59e0b', 'right'); });
      out(g, 60, -176, 136, 70, step >= 1 ? ['7'] : []);
      rr(g, 70, -90, 90, 30, 2); inkFill(g, '#fde68a', 1.1); text(g, 'notes for people', 115, -72, 8, C.umber);
      snake(g, S, -40, 1, 0, [30, -84], 0.7);
    },
  };

  /* --------------------------------------------- variables: labelled box */
  SC['py-variable-box'] = {
    dur: 8, width: 400,
    label: 'A variable is a labelled box. age = 25 writes "age" on a box and puts 25 inside. age = 26 later swaps what is inside; the label stays the same. print(age) reads it back.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = T < 0 ? 0 : T < 1.6 ? 0 : T < 3.6 ? 1 : T < 5.6 ? 2 : 3;
      editor(g, -196, -176, 170, 90, 'age.py');
      ['age = 25', 'age = 26', 'print(age)'].forEach((t, i) => code(g, -186, -150 + i * 20, t, i < st ? '#e2e8f0' : '#64748b'));
      rr(g, 20, -80, 90, 70, 4); inkFill(g, C.wood, 1.5); rr(g, 30, -100, 70, 22, 3); inkFill(g, C.paper, 1.2); text(g, 'age', 65, -85, 10, C.umber);
      const v = st >= 2 ? '26' : st >= 1 ? '25' : '';
      if (v) { const k = seg(T - (st >= 2 ? 3.6 : 1.6), 0, 0.6); const p = arcPt([-60, -140], [65, -40], 30, Math.min(1, k)); tile(g, p[0], p[1], v, '#bfdbfe'); }
      if (st >= 2 && T < 4.2) { const k = seg(T, 3.6, 4.2); const p = arcPt([65, -40], [180, -10], 20, k); faded(g, 1 - k, () => tile(g, p[0], p[1], '25', '#e5e7eb')); }
      if (st >= 3) out(g, 130, -176, 66, 60, ['26']);
      snake(g, S, 160, -1, 0, [30, -84], 0.7);
    },
  };

  /* -------------------------------------------------- data types: jars */
  SC['py-type-jars'] = {
    dur: 8, width: 400,
    label: 'Every value has a type. Whole numbers are int, decimals are float, text in quotes is str, and True or False is bool. type() tells you which jar a value belongs in.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const vals = [['42', 0, '#bfdbfe'], ['3.14', 1, '#bbf7d0'], ['"hi"', 2, '#fde68a'], ['True', 3, '#fbcfe8']];
      const jars = ['int', 'float', 'str', 'bool'];
      jars.forEach((n, i) => { const x = -120 + i * 80; rr(g, x - 30, -70, 60, 70, 10); inkFill(g, '#f8fafc', 1.5); rr(g, x - 24, -82, 48, 14, 3); inkFill(g, PY[0], 1.2); text(g, n, x, -72, 9, '#fff'); });
      vals.forEach(([t, j, col], i) => { const s = 0.4 + i * 1.4; const k = T < 0 ? 0 : seg(T, s, s + 0.9); const x0 = -120 + i * 80; const p = k > 0 ? arcPt([x0, -150], [-120 + j * 80, -30], 30, k) : [x0, -150]; tile(g, p[0], p[1], t, col); });
      text(g, 'type(42) → int', -150, -170, 9, PY[1], 'left');
    },
  };

  /* --------------------------------------------- conversion: int() */
  SC['py-int-machine'] = {
    dur: 7.6, width: 400,
    label: 'Type conversion: "42" in quotes is text, so "42" + 1 is an error. Put it through int() and it comes out as the number 42, and now 42 + 1 gives 43.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const err = T < 0 ? 0 : seg(T, 0.6, 0.9) * (1 - seg(T, 2.0, 2.3));
      const k = T < 0 ? 0 : seg(T, 2.4, 4.0);
      const add = T < 0 ? 0 : seg(T, 4.6, 5.0);
      rr(g, -30, -110, 80, 70, 6); inkFill(g, '#e0ecfb', 1.6); text(g, 'int()', 10, -70, 12, PY[1]);
      const p = k < 0.5 ? arcPt([-150, -80], [-30, -80], 0, k * 2) : arcPt([50, -80], [140, -80], 0, (k - 0.5) * 2);
      tile(g, p[0], p[1], k < 0.5 ? '"42"' : '42', k < 0.5 ? '#fde68a' : '#bfdbfe');
      faded(g, err, () => { text(g, '"42" + 1', -150, -130, 10, C.ink); pill(g, -150, -150, 'TypeError', C.red, C.redInk, 9); });
      faded(g, add, () => { text(g, '42 + 1 = 43', 140, -130, 11, C.greenInk); });
      text(g, 'text (str)', -150, -40, 8.5, C.muted); text(g, 'number (int)', 140, -40, 8.5, C.muted);
    },
  };

  /* ---------------------------------------- arithmetic: sharing apples */
  SC['py-apples-divmod'] = {
    dur: 8, width: 400,
    label: 'Sharing 7 apples between 2 children: 7 // 2 gives each child 3 (floor division), and 7 % 2 is the 1 apple left over (the remainder).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 0.8, 4.0);
      const apple = (x, y) => { circle(g, x, y, 8); inkFill(g, '#ef4444', 1.1); ln(g, x, y - 8, x + 2, y - 12, 1.4, '#15803d'); };
      for (let i = 0; i < 7; i++) { let x = -160 + (i % 4) * 20, y = -110 - Math.floor(i / 4) * 20; if (i < 6) { const kid = i % 2, slot = Math.floor(i / 2); const tx = (kid ? 90 : 10) + slot * 20, ty = -60; const kk = Math.max(0, Math.min(1, k * 3 - Math.floor(i / 2))); x = x + (tx - x) * kk; y = y + (ty - y) * kk; } apple(x, y); }
      person(g, S, 30, 1, 0, '#3d7a8c'); person(g, S, 110, 1, 1, '#d97757');
      faded(g, T < 0 ? 0 : seg(T, 4.2, 4.6), () => { tile(g, -120, -170, '7 // 2 = 3', '#bfdbfe', 90); tile(g, 20, -170, '7 % 2 = 1', '#fde68a', 90); text(g, 'left over', -140, -70, 8.5, C.redInk); });
    },
  };

  /* --------------------------------- comparison + logic: the ride sign */
  SC['py-ride-sign'] = {
    dur: 7.8, width: 400,
    label: 'Comparisons give True or False. A ride sign says: age >= 13 and has_ticket. A 15-year-old with a ticket gets True and rides; a 10-year-old with a ticket gets False, because "and" needs both to be true.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const i = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - i * 4;
      const kids = [['15', true, '#3d7a8c'], ['10', false, '#d97757']];
      const [age, ok, col] = kids[i];
      rr(g, -40, -176, 160, 40, 5); inkFill(g, C.butterSoft, 1.5); code(g, -30, -152, 'age >= 13 and has_ticket', C.ink, 9);
      ln(g, 60, 0, 60, -110, 3, C.muted); rr(g, 40, -110, 40, 14, 3); inkFill(g, '#e5e7eb', 1.2);
      const res = seg(loc, 1.4, 1.7);
      const ws = ok ? walk(loc, 0.2, 3.4, -170, 160) : walk(loc, 0.2, 1.2, -170, 0);
      let x = ws.x; if (ok && loc < 1.7) x = Math.min(x, 0);
      const a = T < 0 ? 1 : i === 0 ? 1 - seg(loc, 3.5, 3.9) : seg(loc, 0, 0.3) * (1 - seg(loc, 2.6, 3.0));
      faded(g, a, () => person(g, S, x, 1, i, col, legs(breathe(REST(), S.t + i), ws.ph, ws.amp, { arms: false, stride: ws.stride })));
      if (T >= 7.1) faded(g, seg(T, 7.2, 7.7), () => person(g, S, -170, 1, 0, kids[0][2]));
      text(g, `age = ${age}, ticket ✓`, -120, 16, 8.5, C.ink);
      faded(g, res, () => pill(g, 60, -124, ok ? 'True → ride!' : 'False → no ride', ok ? '#dafbe1' : C.red, ok ? C.greenInk : C.redInk, 9.5));
    },
  };

  /* -------------------------------------- f-strings: fill in the blank */
  SC['py-fstring-card'] = {
    dur: 7.6, width: 400,
    label: 'An f-string is a fill-in-the-blank card: f"Hi {name}, you are {age}" drops the values of name and age straight into the gaps.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k1 = T < 0 ? 0 : seg(T, 0.8, 1.8), k2 = T < 0 ? 0 : seg(T, 2.2, 3.2), done = T < 0 ? 0 : seg(T, 3.6, 4.0);
      tile(g, -150, -150, 'name = "Asha"', '#fde68a', 110); tile(g, -150, -110, 'age = 11', '#bfdbfe', 110);
      rr(g, -40, -80, 230, 40, 6); inkFill(g, C.paper, 1.6);
      text(g, 'f"Hi', -20, -54, 11, C.ink); rr(g, 6, -70, 50, 22, 3); inkFill(g, k1 >= 1 ? '#fde68a' : '#f3f4f6', 1); text(g, ', you are', 98, -54, 11, C.ink); rr(g, 136, -70, 30, 22, 3); inkFill(g, k2 >= 1 ? '#bfdbfe' : '#f3f4f6', 1); text(g, '"', 176, -54, 11, C.ink);
      text(g, k1 >= 1 ? 'Asha' : '{name}', 31, -54, 9, C.ink); text(g, k2 >= 1 ? '11' : '{age}', 151, -54, 9, C.ink);
      if (k1 > 0 && k1 < 1) { const p = arcPt([-150, -150], [31, -60], 30, k1); tile(g, p[0], p[1], 'Asha', '#fde68a'); }
      if (k2 > 0 && k2 < 1) { const p = arcPt([-150, -110], [151, -60], 30, k2); tile(g, p[0], p[1], '11', '#bfdbfe'); }
      faded(g, done, () => out(g, -40, -30, 230, 30, []));
      faded(g, done, () => code(g, -30, -10, 'Hi Asha, you are 11', '#86efac', 9.5));
    },
  };

  /* ------------------------------------------------ input: always text */
  SC['py-input-text'] = {
    dur: 8, width: 400,
    label: 'input() asks a question and waits for the user to type. Whatever they type comes back as text, so "12" is a string; use int() before you do maths with it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const typed = T < 0 ? 0 : seg(T, 1.0, 1.8);
      const st = T < 0 ? 0 : T < 2.4 ? 0 : T < 4.4 ? 1 : 2;
      editor(g, -196, -176, 200, 80, 'age.py');
      code(g, -186, -150, 'age = input("Age? ")'); code(g, -186, -130, 'print(int(age) + 1)', st >= 2 ? '#e2e8f0' : '#64748b');
      out(g, 30, -176, 166, 80, [`Age? ${'12'.slice(0, Math.round(2 * typed))}${T >= 0 && T < 1.8 && Math.sin(S.t * 8) > 0 ? '_' : ''}`, st >= 2 ? '13' : ''].filter(Boolean));
      if (st >= 1) { tile(g, -110, -60, 'age = "12"', '#fde68a', 100); text(g, 'a string!', -110, -36, 8.5, C.redInk); }
      if (st >= 2) { tile(g, 60, -60, 'int(age) = 12', '#bfdbfe', 110); }
      person(g, S, 160, -1, 1);
    },
  };
})();
