// Python PY-101, part B: conditions, loops, functions.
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
  const hl = (g, x, y, w) => { rr(g, x, y - 12, w, 16, 2); fillC(g, '#334155'); };
  const tile = (g, x, y, t, col, w) => { const ww = w || Math.max(30, R.tw(g, t, 9) + 12); rr(g, x - ww / 2, y - 12, ww, 22, 4); inkFill(g, col, 1.2); text(g, t, x, y + 3, 9, C.ink); };

  /* ------------------------------------------- if / elif / else: traffic light */
  SC['py-traffic-if'] = {
    dur: 8.4, width: 400,
    label: 'if / elif / else is like a traffic light: if it is green, go; else if it is yellow, slow down; otherwise stop. Python checks in order and runs only the first branch that is true.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cols = ['green', 'yellow', 'red'];
      const i = T < 0 ? 0 : Math.min(2, Math.floor(T / 2.8));
      const loc = T < 0 ? 0 : T - i * 2.8;
      rr(g, -186, -170, 40, 110, 6); inkFill(g, '#1f2937', 1.4); ln(g, -166, -60, -166, 0, 4, '#374151');
      ['#ef4444', '#facc15', '#22c55e'].forEach((c, j) => { circle(g, -166, -150 + j * 34, 12); fillC(g, (2 - j) === i ? c : '#4b5563'); });
      editor(g, -110, -176, 200, 100, 'light.py');
      const lines = ['if light == "green":', '    go()', 'elif light == "yellow":', '    slow_down()', 'else:', '    stop()'];
      lines.forEach((t, j) => { if (Math.floor(j / 2) === i && loc > 0.6) hl(g, -106, -144 + j * 14, 192); code(g, -100, -144 + j * 14, t, '#e2e8f0', 8); });
      const speed = [1, 0.4, 0][i];
      const cx = 140 + (T < 0 ? 0 : Math.sin(T * 2) * 0) ;
      rr(g, cx - 30, -40, 60, 26, 6); inkFill(g, '#60a5fa', 1.3); circle(g, cx - 16, -12, 7); circle(g, cx + 16, -12, 7); inkFill(g, '#374151', 1);
      text(g, ['go', 'slow down', 'stop'][i], cx, -56, 9, [C.greenInk, C.amber, C.redInk][i]);
      for (let k = 0; k < 3; k++) if (speed > 0) ln(g, cx - 40 - k * 10, -30 + k * 6, cx - 50 - k * 10 - speed * 10, -30 + k * 6, 1.4, C.muted);
      text(g, `light = "${cols[i]}"`, -166, 16, 8.5, C.ink);
    },
  };

  /* ---------------------------------------- nested conditions: the guard */
  SC['py-nested-guard'] = {
    dur: 8, width: 400,
    label: 'Nested conditions: first the guard asks "do you have a ticket?". Only if the answer is yes does he ask the second question, "how old are you?".',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const i = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - i * 4;
      editor(g, -196, -176, 190, 90, 'gate.py');
      ['if has_ticket:', '    if age >= 12:', '        enter()', 'else: go_home()'].forEach((t, j) => code(g, -186, -150 + j * 16, t, '#e2e8f0', 8.5));
      const q1 = seg(loc, 0.8, 1.1), q2 = i === 0 ? seg(loc, 1.8, 2.1) : 0;
      faded(g, q1, () => pill(g, 100, -160, i === 0 ? 'ticket? yes' : 'ticket? no', i === 0 ? '#dafbe1' : C.red, i === 0 ? C.greenInk : C.redInk, 9));
      faded(g, q2, () => pill(g, 100, -134, 'age 14? ≥ 12: enter', '#dafbe1', C.greenInk, 9));
      if (i === 1 && loc > 1.4) text(g, 'age never asked', 100, -132, 8.5, C.muted);
      fig(g, stand(point(breathe(REST(), S.t), [30, -100], bump(loc, 0.6, 0.9, 2.2, 2.6))), 140, 0, { sx: -1, hat: true, wave: S.wave, wt: S.wt });
      person(g, S, 60, 1, i + 1, i === 0 ? '#3d7a8c' : '#d97757');
    },
  };

  /* ---------------------------------------------- match: sorting machine */
  SC['py-match-sorter'] = {
    dur: 8, width: 400,
    label: 'match is like a sorting machine for letters: it looks at each one and drops it into the box whose label (the case pattern) matches. case _ catches everything else.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const items = [['"start"', 0], ['"stop"', 1], ['"dance"', 2], ['"start"', 0]];
      const boxes = [['case "start"', -100], ['case "stop"', 10], ['case _', 120]];
      rr(g, -60, -170, 120, 40, 6); inkFill(g, '#e0ecfb', 1.5); text(g, 'match command:', 0, -146, 9, PY[1]);
      boxes.forEach(([n, x]) => { rr(g, x - 44, -50, 88, 50, 4); inkFill(g, C.wood, 1.4); text(g, n, x, -26, 8.5, C.umber); });
      items.forEach(([t, b], i) => { if (T < 0) return; const s = 0.4 + i * 1.7; const k = seg(T, s, s + 1.2); if (k <= 0) return; const p = k < 1 ? arcPt([0, -120], [boxes[b][1], -60], 40, k) : [boxes[b][1] - 20 + i * 6, -40]; tile(g, p[0], p[1], t, '#fef3c7'); });
    },
  };

  /* ----------------------------------------------- while: the sweet bag */
  SC['py-while-sweets'] = {
    dur: 8, width: 400,
    label: 'A while loop is like eating sweets "while there are still sweets in the bag": you keep going until the condition is false, however many there were to start with.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const left = T < 0 ? 4 : 4 - rows(T, 0.6, 1.3, 4);
      editor(g, -196, -176, 170, 70, 'sweets.py');
      code(g, -186, -150, 'while sweets > 0:'); code(g, -176, -134, 'sweets -= 1  # eat one'); code(g, -186, -118, `sweets = ${left}`, left === 0 ? '#86efac' : '#fde68a');
      poly(g, [[-40, -10], [20, -10], [30, -80], [-50, -80]], true); inkFill(g, '#fecaca', 1.5); text(g, 'bag', -10, -30, 9, C.redInk);
      for (let i = 0; i < left; i++) { circle(g, -30 + (i % 2) * 20, -66 + Math.floor(i / 2) * 16, 6); fillC(g, ['#f472b6', '#a78bfa', '#34d399', '#fbbf24'][i]); }
      if (left === 0 && T >= 0) pill(g, -10, -110, 'sweets > 0 is False: loop ends', '#dafbe1', C.greenInk, 8.5);
      person(g, S, 100, -1, 0, null, stand(mix(breathe(REST(), S.t), P({ hF: [12, -98], hB: [-4, -52], head: [10, -116] }), T >= 0.6 && T < 5.8 ? bump((T - 0.6) % 1.3, 0.1, 0.3, 0.6, 0.85) : 0)));
    },
  };

  /* --------------------------------------- break / continue: the key search */
  SC['py-break-continue'] = {
    dur: 8, width: 400,
    label: 'continue is "not this one, next please". break is "found it, stop looking". Searching a row of boxes for the key: skip the empty ones, and stop as soon as the key turns up.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const items = ['sock', 'empty', 'key', 'ball', 'hat'];
      const at = T < 0 ? -1 : Math.min(2, Math.floor((T - 0.4) / 1.6));
      items.forEach((t, i) => { const x = -150 + i * 70; rr(g, x - 26, -50, 52, 40, 3); inkFill(g, i === at ? '#fef3c7' : i > 2 && at >= 2 ? '#f3f4f6' : C.wood, 1.3); text(g, t, x, -26, 9, i > 2 && at >= 2 ? C.muted : C.ink); if (at >= 0 && i === at) text(g, ['next', 'continue', 'break!'][i], x, -70, 9, i === 2 ? C.greenInk : C.amber); if (at >= 2 && i > 2) text(g, 'never checked', x, 14, 7.5, C.muted); });
      if (at >= 2) { lock(g, -10, -110, 1.4, true); }
      const x = at < 0 ? -150 : -150 + at * 70;
      snake(g, S, x - 30, 1, 0.6, [30, -60], 0.55);
      rr(g, 60, -176, 140, 60, 4); inkFill(g, '#1e293b', 1.3); code(g, 66, -158, 'for b in boxes:', '#e2e8f0', 8); code(g, 72, -144, 'if b == "empty": continue', '#e2e8f0', 7.5); code(g, 72, -130, 'if b == "key": break', '#e2e8f0', 7.5);
    },
  };

  /* -------------------------------------------- nested loops: the clock */
  SC['py-nested-clock'] = {
    dur: 8, width: 400,
    label: 'Nested loops are like a clock: the minute hand (the inner loop) goes all the way round for every single step of the hour hand (the outer loop).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tt = T < 0 ? 0 : seg(T, 0.4, 7.4) * 3;
      const hour = Math.min(2, Math.floor(tt)), minute = (tt - Math.floor(tt));
      circle(g, -100, -100, 60); inkFill(g, C.paper, 1.8);
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ln(g, -100 + Math.cos(a) * 52, -100 + Math.sin(a) * 52, -100 + Math.cos(a) * 58, -100 + Math.sin(a) * 58, 1.4); }
      const ha = ((hour + minute) / 12) * Math.PI * 2 - Math.PI / 2, ma = minute * Math.PI * 2 - Math.PI / 2;
      ln(g, -100, -100, -100 + Math.cos(ha) * 30, -100 + Math.sin(ha) * 30, 4, C.ink);
      ln(g, -100, -100, -100 + Math.cos(ma) * 48, -100 + Math.sin(ma) * 48, 2, C.redInk);
      editor(g, 20, -176, 176, 90, 'clock.py');
      code(g, 30, -150, 'for h in range(3):'); code(g, 40, -134, 'for m in range(60):', '#fca5a5'); code(g, 50, -118, 'tick(h, m)');
      text(g, `h = ${hour}, m = ${Math.floor(minute * 60)}`, 108, -60, 11, C.ink);
    },
  };

  /* --------------------------------------- def: the recipe card */
  SC['py-def-recipe'] = {
    dur: 8, width: 400,
    label: 'A function is a recipe card. Writing the card with def does not cook anything; the cooking happens every time someone calls the function, here twice.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const calls = T < 0 ? 0 : rows(T, 2.4, 2.0, 2);
      rr(g, -196, -170, 150, 90, 4); inkFill(g, '#fef9c3', 1.5);
      code(g, -186, -150, 'def make_tea():', C.ink, 9); code(g, -176, -132, 'boil water', C.ink, 8.5); code(g, -176, -116, 'add tea bag', C.ink, 8.5); code(g, -176, -100, 'pour', C.ink, 8.5);
      text(g, 'writing it cooks nothing', -121, -64, 8, C.muted);
      for (let i = 0; i < calls; i++) { const x = 40 + i * 60; rr(g, x - 14, -40, 28, 30, 4); inkFill(g, '#f8fafc', 1.4); rr(g, x - 12, -36, 24, 8, 2); fillC(g, '#92400e'); for (let k = 0; k < 2; k++) ln(g, x - 4 + k * 8, -46, x - 2 + k * 8 + Math.sin(S.t * 4 + k) * 2, -58, 1.2, C.muted); text(g, `make_tea()  #${i + 1}`, x, 14, 7.5, C.ink); }
      snake(g, S, 160, -1, T < 0 ? 0 : Math.max(bump(T, 2.0, 2.3, 2.6, 2.9), bump(T, 4.0, 4.3, 4.6, 4.9)), [30, -60], 0.8);
    },
  };

  /* ---------------------------------------- params + return: juice machine */
  SC['py-juice-return'] = {
    dur: 7.6, width: 400,
    label: 'Parameters and return: a juice machine. Fruit goes in (the parameters), juice comes out (the return value). The machine does not drink the juice; it hands it back to whoever called it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const inK = T < 0 ? 0 : seg(T, 0.6, 1.6), work = T < 0 ? 0 : seg(T, 1.6, 2.8), outK = T < 0 ? 0 : seg(T, 2.8, 3.8);
      rr(g, -40, -130, 90, 110, 6); inkFill(g, '#fde68a', 1.6); text(g, 'juice(fruit)', 5, -110, 9, C.umber);
      for (let i = 0; i < 3; i++) if (work > 0 && work < 1) ln(g, -20 + i * 20, -70, -20 + i * 20 + Math.sin(S.t * 20 + i) * 4, -60, 2, C.amber);
      if (inK < 1) { const p = arcPt([-160, -60], [-20, -130], 30, inK); circle(g, p[0], p[1], 10); inkFill(g, '#fb923c', 1.2); }
      text(g, 'orange (parameter)', -150, -30, 8, C.ink);
      if (outK > 0) { const p = arcPt([50, -40], [140, -40], 20, outK); rr(g, p[0] - 10, p[1] - 22, 20, 26, 3); inkFill(g, '#fdba74', 1.2); }
      faded(g, outK, () => text(g, 'return juice', 140, 0, 8.5, C.greenInk));
      person(g, S, 180, -1, 1);
    },
  };

  /* ------------------------------------------ default args: game settings */
  SC['py-default-settings'] = {
    dur: 8, width: 400,
    label: 'Default arguments are the settings a game starts with. You only change the ones you care about: greet("Ana") uses the default greeting; greet("Ana", greeting="Hello") overrides just that one.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      rr(g, -196, -176, 190, 60, 4); inkFill(g, '#1e293b', 1.3);
      code(g, -186, -156, 'def greet(name,', '#e2e8f0', 8.5); code(g, -150, -140, 'greeting="Hi"):', '#fde68a', 8.5);
      const call = ph === 0 ? 'greet("Ana")' : 'greet("Ana", greeting="Hello")';
      rr(g, -196, -100, 190, 26, 4); inkFill(g, '#e0ecfb', 1.2); code(g, -188, -83, call, PY[1], 8.5);
      board(g, 20, -176, 176, 90, 'settings');
      text(g, 'name: Ana', 30, -150, 9, C.ink, 'left'); text(g, `greeting: ${ph === 0 ? 'Hi (default)' : 'Hello (changed)'}`, 30, -130, 9, ph === 0 ? C.muted : C.greenInk, 'left');
      rr(g, 40, -60, 136, 30, 4); inkFill(g, '#0f172a', 1.3); code(g, 50, -40, ph === 0 ? 'Hi Ana' : 'Hello Ana', '#86efac', 10);
    },
  };
  function board(g, x, y, w, h, title) { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); }

  /* ------------------------------------------------- *args / **kwargs: bags */
  SC['py-args-bags'] = {
    dur: 8, width: 400,
    label: '*args is a bag that holds however many toys you throw in (a tuple). **kwargs is a bag of labelled boxes (a dict): each value arrives with its name.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n1 = T < 0 ? 3 : rows(T, 0.4, 0.5, 4), n2 = T < 0 ? 2 : rows(T, 3.6, 0.6, 3);
      poly(g, [[-170, -10], [-70, -10], [-60, -90], [-180, -90]], true); inkFill(g, '#bfdbfe', 1.5); text(g, '*args', -120, 14, 10, PY[1]);
      for (let i = 0; i < n1; i++) { circle(g, -150 + i * 24, -40, 9); fillC(g, ['#f87171', '#fbbf24', '#34d399', '#a78bfa'][i]); text(g, String(i + 1), -150 + i * 24, -36, 8, '#fff'); }
      text(g, `(1, 2, 3${n1 > 3 ? ', 4' : ''})`, -120, -100, 9, C.ink);
      poly(g, [[40, -10], [180, -10], [190, -90], [30, -90]], true); inkFill(g, '#fde68a', 1.5); text(g, '**kwargs', 110, 14, 10, C.umber);
      [['size', 'L'], ['colour', 'red'], ['qty', '2']].slice(0, n2).forEach(([k, v], i) => { rr(g, 46 + i * 46, -60, 42, 34, 3); inkFill(g, C.paper, 1.2); text(g, k, 67 + i * 46, -46, 7.5, C.muted); text(g, v, 67 + i * 46, -32, 9, C.ink); });
    },
  };

  /* ------------------------------------------- scope: desks + noticeboard */
  SC['py-scope-desks'] = {
    dur: 8, width: 400,
    label: 'Scope: each function has its own desk. What it writes on its desk (a local variable) stays there and vanishes when it is done. Everyone can read the noticeboard on the wall (a global).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const write = T < 0 ? 0 : seg(T, 1.0, 1.4) * (1 - seg(T, 4.6, 5.0));
      rr(g, -60, -176, 120, 46, 4); inkFill(g, C.wood, 1.5); text(g, 'global: school = "Oak"', 0, -150, 8.5, C.ink);
      [['func_a', -110], ['func_b', 110]].forEach(([n, x], i) => { rr(g, x - 46, -50, 92, 10, 2); inkFill(g, C.wood, 1.3); ln(g, x - 40, -40, x - 40, 0, 2); ln(g, x + 40, -40, x + 40, 0, 2); text(g, n, x, 14, 9, C.ink); if (i === 0) faded(g, write, () => { rr(g, x - 30, -66, 60, 16, 2); inkFill(g, C.paper, 1); text(g, 'score = 9', x, -55, 7.5, C.ink); }); snake(g, S, x + (i ? 50 : -50), i ? -1 : 1, T < 0 ? 0 : bump(T, 2.4, 2.7, 3.6, 3.9), [20, -140], 0.6); });
      faded(g, T < 0 ? 0 : seg(T, 2.6, 2.9) * (1 - seg(T, 3.8, 4.1)), () => text(g, 'both can read the board', 0, -116, 8.5, C.greenInk));
      faded(g, T < 0 ? 0 : seg(T, 5.0, 5.4) * (1 - seg(T, 7.0, 7.4)), () => pill(g, -110, -90, 'func_a done: score is gone', '#fef3c7', C.amber, 8.5));
    },
  };

  /* -------------------------------------------- lambda: the sticky note */
  SC['py-lambda-note'] = {
    dur: 8, width: 400,
    label: 'A lambda is a sticky note with one instruction on it, handed to someone else to use: sorted(words, key=lambda w: len(w)) tells sorted to line words up by length. No name, no fuss.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const give = T < 0 ? 0 : seg(T, 0.6, 1.6), sort = T < 0 ? 0 : seg(T, 2.2, 4.2);
      g.save(); const p = arcPt([-150, -130], [30, -130], 30, give); g.translate(p[0], p[1]); g.rotate(-0.06); rr(g, -50, -18, 100, 36, 2); inkFill(g, '#fde68a', 1.2); text(g, 'lambda w: len(w)', 0, 4, 8.5, C.ink); g.restore();
      text(g, 'sorted()', 30, -80, 10, PY[1]);
      const words = ['banana', 'fig', 'apple', 'kiwi'];
      const sorted = [...words].sort((a, b) => a.length - b.length);
      words.forEach((w, i) => { const j = sorted.indexOf(w); const x0 = -150 + i * 70, x1 = -150 + j * 70; const x = x0 + (x1 - x0) * E.sm(sort); tile(g, x, -36, w, '#e0ecfb', 60); });
      text(g, 'shortest first', 0, 0 + 16, 8.5, C.muted);
    },
  };

  /* --------------------------------------------- recursion: nesting dolls */
  SC['py-recursion-dolls'] = {
    dur: 8.4, width: 400,
    label: 'Recursion is like Russian dolls: open the doll, and if there is another doll inside, do the same again, until you reach the smallest one (the base case). Then the answers come back out: fact(1) = 1, fact(2) = 2, fact(3) = 6.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const open = T < 0 ? 0 : seg(T, 0.4, 3.4), back = T < 0 ? 0 : seg(T, 4.0, 6.8);
      const dolls = [[-130, 1.0, '#c7d2fe', 'fact(3)', '3 × 2 = 6'], [-30, 0.8, '#bbf7d0', 'fact(2)', '2 × 1 = 2'], [70, 0.6, '#fde68a', 'fact(1)', '1 (base case)']];
      dolls.forEach(([x, s, col, call, res], i) => {
        const vis = i === 0 ? 1 : Math.max(0, Math.min(1, open * 3 - i + 0.5));
        faded(g, vis, () => { g.beginPath(); g.ellipse(x, -40 * s, 22 * s, 40 * s, 0, 0, Math.PI * 2); inkFill(g, col, 1.4); circle(g, x, -84 * s, 15 * s); inkFill(g, col, 1.4); circle(g, x, -84 * s, 9 * s); inkFill(g, '#fde7d4', 1); text(g, call, x, 14, 8.5, C.ink); });
        const r = 2 - i; const shown = back * 3 > r;
        if (shown) pill(g, x, -130, res, i === 2 ? '#fef3c7' : '#dafbe1', i === 2 ? C.umber : C.greenInk, 8.5);
      });
      if (back > 0 && back < 1) R.arrow(g, [[60, -140], [-110, -140]], { lw: 1.4, col: C.greenInk, head: 5 });
      text(g, back >= 1 ? 'answer: 6' : 'going in…', 150, -80, 10, back >= 1 ? C.greenInk : C.muted);
    },
  };
})();
