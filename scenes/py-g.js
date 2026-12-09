// Python PY-401, part G: cleaning, grouping, charts and analysis.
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
  // a table of cells; hi(r, c) -> fill colour or null
  const grid = (g, x, y, cw, ch, cells, hi, size = 8.5) => cells.forEach((row, r) => row.forEach((v, c) => { rr(g, x + c * cw, y + r * ch, cw, ch, 2); inkFill(g, (hi && hi(r, c)) || '#fff', 1.1); if (v !== '') text(g, String(v), x + c * cw + cw / 2, y + r * ch + ch / 2 + 3, size, C.ink); }));
  const YEL = '#fde68a', GRN = '#bbf7d0', BLU = '#dbeafe', RED = '#fecaca';

  /* ------------------------------------------ missing values: holes */
  SC['py-pd-missing'] = {
    dur: 8.4, width: 400,
    label: 'Missing values are holes in the table (NaN). dropna() throws away any row with a hole. fillna(0) plugs each hole with a value you choose.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      const D = [['Asha', 91], ['Ravi', ''], ['Mei', 85], ['Tom', '']];
      const act = ph >= 0 ? seg(loc, 1.0, 2.0) * (1 - seg(loc, 3.6, 4.1)) : 0;
      D.forEach((r, i) => {
        const hole = r[1] === '';
        const gone = ph === 0 && hole ? act : 0;
        faded(g, 1 - gone * 0.9, () => {
          grid(g, -170 - gone * 30, -150 + i * 28, 70, 28, [[r[0], hole ? (ph === 1 && act > 0.5 ? 0 : 'NaN') : r[1]]], (rr_, c) => (c === 1 && hole ? (ph === 1 && act > 0.5 ? GRN : RED) : null), 9);
        });
      });
      if (ph >= 0) term(g, 20, -150, 120, 24, [[ph === 0 ? 'df.dropna()' : 'df.fillna(0)', YEL, 8.5]]);
      faded(g, act, () => pill(g, 80, -100, ph === 0 ? 'rows with holes dropped' : 'holes filled with 0', '#dafbe1', C.greenInk, 8.5));
      person(g, S, 160, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], ph >= 0 ? bump(loc, 0.4, 0.8, 1.8, 2.2) : 0)));
    },
  };

  /* ------------------------------------------ types and dates: converter */
  SC['py-pd-types'] = {
    dur: 8, width: 400,
    label: 'Data often arrives as text that only looks like numbers or dates. pd.to_datetime and astype turn "03/01/2026" into a real date and "12" into a real number, so sorting and maths work.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -40, -120, 80, 70, 6); inkFill(g, '#e0e7ff', 1.6); text(g, 'to_datetime()', 0, -82, 8.5, PY[1]);
      const items = [['"03/01/2026"', '2026-01-03', 0.4], ['"12"', '12', 3.6]];
      items.forEach(([a, b, t0]) => {
        if (T < 0) { if (t0 < 1) tile(g, -110, -70, a, '#f3f4f6'); return; }
        const k = seg(T, t0, t0 + 1.4), j = seg(T, t0 + 1.6, t0 + 2.8), gone = seg(T, t0 + 3.0, t0 + 3.3);
        if (T < t0 && t0 > 1) return;
        if (k < 1) tile(g, -110 + k * 70, -70, a, '#f3f4f6');
        else faded(g, 1 - gone, () => tile(g, 50 + j * 90, -70, b, GRN));
      });
      if (T >= 3.6) text(g, 'astype(int)', 0, -128, 8, C.muted);
      text(g, 'text in', -110, -40, 8, C.muted); text(g, 'real type out', 140, -40, 8, C.greenInk);
      snake(g, S, -10, 1, 0, [30, -84], 0.55);
      person(g, S, -185, 1, 0, null, stand(point(breathe(REST(), S.t), [30, -80], T < 0 ? 0 : Math.max(bump(T, 0.2, 0.5, 1.0, 1.3), bump(T, 3.4, 3.7, 4.2, 4.5)))));
    },
  };

  /* ------------------------------------------ duplicates */
  SC['py-pd-dupes'] = {
    dur: 8, width: 400,
    label: 'Duplicates are the same row twice, like a name written on the register two times. drop_duplicates() keeps the first copy and removes the repeats.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const D = [['Asha', '5A'], ['Ravi', '5B'], ['Asha', '5A'], ['Mei', '5A']];
      const mark = T < 0 ? 0 : seg(T, 0.8, 1.6), go = T < 0 ? 0 : seg(T, 2.4, 3.4), back = T < 0 ? 0 : seg(T, 7.0, 7.6);
      D.forEach((r, i) => {
        const dup = i === 2, off = dup ? E.out3(go) * (1 - back) : 0;
        faded(g, 1 - off * 0.9, () => grid(g, -160 + off * 0, -150 + i * 28 + off * 0, 70, 28, [r], () => (dup && mark > 0.5 ? RED : i === 0 && mark > 0.5 ? GRN : null), 9));
        if (dup && mark > 0.5) faded(g, 1 - off, () => text(g, 'repeat', -8, -94, 8.5, C.redInk, 'left'));
        if (i === 0 && mark > 0.5) text(g, 'first: kept', -8, -132, 8.5, C.greenInk, 'left');
      });
      term(g, 60, -176, 136, 22, [['df.drop_duplicates()', YEL, 8]]);
      person(g, S, 150, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], T < 0 ? 0 : bump(T, 0.4, 0.8, 2.6, 3.0))));
    },
  };

  /* ------------------------------------------ cleaning text: car wash */
  SC['py-pd-clean'] = {
    dur: 8, width: 400,
    label: 'Cleaning text is a car wash for words. strip() rinses off the spaces, title() fixes the capitals, and now "  asha RAO " and "Asha Rao" count as the same name.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = [['"  asha RAO "', '#f3f4f6'], ['"asha RAO"', '#e0f2fe'], ['"Asha Rao"', GRN]];
      ['strip()', 'title()'].forEach((n, i) => { const x = -60 + i * 110; rr(g, x - 30, -140, 60, 80, 6); inkFill(g, '#dbeafe', 1.5); text(g, n, x, -146, 9, PY[1]); for (let d = 0; d < 4; d++) ln(g, x - 18 + d * 12, -130, x - 18 + d * 12, -120 + Math.sin(S.t * 6 + d) * 3, 1.5, '#60a5fa'); });
      const k = T < 0 ? 0 : seg(T, 0.4, 5.4), back = T < 0 ? 0 : seg(T, 6.8, 7.6);
      const x = -120 + k * 280 * (1 - back);
      const s = x < -60 ? 0 : x < 50 ? 1 : 2;
      tile(g, x, -84, st[s][0], st[s][1]);
      faded(g, T < 0 ? 0 : seg(T, 5.4, 5.7) * (1 - back), () => pill(g, 0, -20, 'now it matches "Asha Rao"', '#dafbe1', C.greenInk, 9));
      ln(g, -190, -72, 190, -72, 2, '#9ca3af');
      person(g, S, -182, 1, 0, null, stand(point(breathe(REST(), S.t), [30, -84], T < 0 ? 0 : bump(T, 0.1, 0.4, 0.6, 0.9))));
    },
  };

  /* ------------------------------------------ groupby: sort into piles */
  SC['py-pd-groupby'] = {
    dur: 8, width: 400,
    label: 'groupby sorts the rows into piles, one pile per colour, and then does the sum or count for each pile. Split, then add up, then put the answers side by side.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cols = ['#ef4444', '#3b82f6', '#22c55e'], seq = [0, 1, 2, 0, 2, 1, 0, 2, 2];
      const bins = [0, 0, 0];
      const piles = [-110, -10, 90];
      seq.forEach((c, i) => {
        const t0 = 0.5 + i * 0.45, k = T < 0 ? 0 : E.out3(seg(T, t0, t0 + 0.5));
        const n = bins[c]++;
        const sx = -170 + (i % 3) * 14, sy = -150 - Math.floor(i / 3) * 14;
        const tx = piles[c] + (n % 3) * 14 - 14, ty = -40 - Math.floor(n / 3) * 14;
        circle(g, sx + (tx - sx) * k, sy + (ty - sy) * k - Math.sin(Math.PI * k) * 30, 6); inkFill(g, cols[c], 1.1);
      });
      piles.forEach((x, c) => { rr(g, x - 30, -28, 60, 10, 3); inkFill(g, C.wood, 1.2); faded(g, T < 0 ? 0 : seg(T, 5.0, 5.4), () => text(g, ['red: 3', 'blue: 2', 'green: 4'][c], x, -2, 9, C.ink)); });
      term(g, 60, -176, 136, 22, [['df.groupby("colour").size()', YEL, 7.5]]);
      person(g, S, 165, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], T < 0 ? 0 : bump(T, 0.2, 0.5, 4.4, 4.8))));
    },
  };

  /* ------------------------------------------ pivot table: list to grid */
  SC['py-pd-pivot'] = {
    dur: 8, width: 400,
    label: 'A pivot table turns a long list ("Ana, Mon, 2 cups") into a grid: friends down the side, days across the top, totals in the boxes. Easier to read at a glance.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const L = [['Ana', 'Mon', 2], ['Ben', 'Mon', 1], ['Ana', 'Tue', 3], ['Ben', 'Tue', 4]];
      const k = T < 0 ? 0 : E.io(seg(T, 1.2, 3.2)), back = T < 0 ? 0 : seg(T, 7.0, 7.6);
      const m = k * (1 - back);
      faded(g, 1 - m, () => grid(g, -180, -150, 40, 22, L, null, 8));
      faded(g, m, () => { grid(g, 0, -150, 44, 26, [['', 'Mon', 'Tue'], ['Ana', 2, 3], ['Ben', 1, 4]], (r, c) => (r === 0 || c === 0 ? '#e0e7ff' : GRN), 9); });
      L.forEach((r, i) => { if (m > 0.02 && m < 0.98) { const a = [-120, -139 + i * 22], b = [44 + (r[1] === 'Tue' ? 44 : 0) + 22, -111 + (r[0] === 'Ben' ? 26 : 0)]; arrow(g, [a, b], { k: m, col: '#a5b4fc', lw: 1.4 }); } });
      term(g, 0, -60, 132, 22, [['pivot_table(...)', YEL, 8]]);
      person(g, S, 170, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -90], T < 0 ? 0 : bump(T, 0.8, 1.2, 3.0, 3.4))));
    },
  };

  /* ------------------------------------------ merge: match on a key */
  SC['py-pd-merge'] = {
    dur: 8, width: 400,
    label: 'merge is matching cloakroom tickets. One table has ticket and coat, the other has ticket and name. Rows with the same ticket number join into one longer row.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const A = [[10, 'coat'], [11, 'hat']], B = [[11, 'Ravi'], [10, 'Asha']];
      const link = T < 0 ? 0 : seg(T, 0.8, 2.2), out = T < 0 ? 0 : seg(T, 2.6, 3.6), back = T < 0 ? 0 : seg(T, 7.0, 7.6);
      text(g, 'orders', -140, -160, 8.5, C.umber); text(g, 'people', 0, -160, 8.5, C.umber);
      grid(g, -180, -152, 40, 24, A, (r, c) => (c === 0 && link > 0.5 ? YEL : null), 8.5);
      grid(g, -40, -152, 40, 24, B, (r, c) => (c === 0 && link > 0.5 ? YEL : null), 8.5);
      [[0, 1], [1, 0]].forEach(([a, b]) => arrow(g, [[-100, -140 + a * 24], [-42, -140 + b * 24]], { k: link * (1 - back), col: C.amber, lw: 1.6 }));
      faded(g, out * (1 - back), () => { grid(g, -120, -70, 50, 24, [[10, 'coat', 'Asha'], [11, 'hat', 'Ravi']], () => GRN, 8.5); text(g, 'merge(on="ticket")', -45, -80, 8.5, C.greenInk); });
      person(g, S, 150, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], T < 0 ? 0 : bump(T, 0.5, 0.9, 2.4, 2.8))));
    },
  };

  /* ------------------------------------------ map and apply: translator */
  SC['py-pd-map'] = {
    dur: 8, width: 400,
    label: 'map is a translator with a dictionary: it looks up each value and swaps it ("D" becomes "Distinction"). apply runs your own function on every value or row.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const G = ['D', 'M', 'P'], N = ['Distinction', 'Merit', 'Pass'];
      board(g, -40, -150, 90, 80, 'names = {…}');
      G.forEach((x, i) => text(g, `${x} → ${N[i]}`, 5, -116 + i * 14, 7.5, C.ink));
      G.forEach((x, i) => { const k = T < 0 ? 0 : seg(T, 0.6 + i * 1.6, 1.8 + i * 1.6), back = T < 0 ? 0 : seg(T, 7.2, 7.7); const y = -40 + i * 0; const xx = -170 + i * 0; if (k < 0.5) tile(g, -170 + k * 2 * 120, -40 + i * 0 - i * 0, `"${x}"`, '#f3f4f6', 34); else faded(g, 1 - back, () => tile(g, 60 + (k - 0.5) * 2 * 40 , -52 + i * 22 - 20, N[i], GRN)); });
      term(g, -190, -190, 136, 22, [['df.grade.map(names)', YEL, 8]]);
      person(g, S, 170, -1, 0, null, stand(breathe(REST(), S.t)));
    },
  };

  /* ------------------------------------------ matplotlib: figure, axes, plot */
  SC['py-plt-layers'] = {
    dur: 8, width: 400,
    label: 'A matplotlib chart is built in layers: the figure is the sheet of paper, the axes is the box with the scales, and plot() draws the line inside it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const f = T < 0 ? 1 : seg(T, 0.3, 1.0), a = T < 0 ? 1 : seg(T, 1.6, 2.4), p = T < 0 ? 1 : seg(T, 3.2, 5.0);
      faded(g, f, () => { rr(g, -170, -170, 230, 160, 4); inkFill(g, '#fff', 1.4); text(g, 'figure', -140, -176, 8.5, C.muted); });
      faded(g, a, () => { ln(g, -140, -40, 40, -40, 1.6); ln(g, -140, -40, -140, -150, 1.6); text(g, 'axes', 10, -150, 8.5, C.muted); for (let i = 1; i < 5; i++) ln(g, -140 + i * 40, -40, -140 + i * 40, -36, 1); });
      const pts = [[-140, -60], [-100, -80], [-60, -70], [-20, -110], [20, -130]];
      if (p > 0) arrow(g, pts, { k: p, col: '#2563eb', lw: 2.4, head: 0.01 });
      faded(g, T < 0 ? 1 : seg(T, 5.2, 5.6), () => text(g, 'plt.plot(x, y)', -50, -20, 8.5, '#2563eb'));
      person(g, S, 140, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -100], T < 0 ? 0 : bump(T, 0.2, 0.6, 5.0, 5.4))));
    },
  };

  /* ------------------------------------------ charts from pandas */
  SC['py-pd-plot'] = {
    dur: 8, width: 400,
    label: 'pandas can draw straight from the table. df.plot.bar() turns each row into a bar, using the column names for the labels. One line, chart done.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const D = [['Mon', 4], ['Tue', 7], ['Wed', 5]];
      grid(g, -180, -150, 40, 22, [['day', 'sales'], ...D], (r) => (r === 0 ? '#e0e7ff' : null), 8.5);
      const k = T < 0 ? 1 : seg(T, 1.6, 3.4);
      arrow(g, [[-90, -110], [-30, -110]], { k: T < 0 ? 1 : seg(T, 0.8, 1.4), col: C.amber, lw: 2 });
      ln(g, -10, -20, 120, -20, 1.6); ln(g, -10, -20, -10, -160, 1.4);
      D.forEach(([d, v], i) => { const h = v * 18 * E.out3(Math.max(0, Math.min(1, k * 3 - i))); rr(g, 6 + i * 38, -20 - h, 26, h, 2); if (h > 0) inkFill(g, '#60a5fa', 1.2); text(g, d, 19 + i * 38, -6, 8, C.ink); });
      term(g, -180, -50, 110, 22, [['df.plot.bar()', YEL, 8]]);
      person(g, S, 165, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], T < 0 ? 0 : bump(T, 0.6, 1.0, 3.2, 3.6))));
    },
  };

  /* ------------------------------------------ choosing the right chart */
  SC['py-chart-choose'] = {
    dur: 9, width: 400,
    label: 'Pick the chart from the question. Over time? A line. Who has more? Bars. How spread out? A histogram. The question chooses, not the colours.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : Math.min(2, Math.floor(T / 3)), loc = T < 0 ? 0 : T - ph * 3;
      const Q = ['changing over time?', 'who has more?', 'how spread out?'];
      const on = ph >= 0 ? seg(loc, 0.6, 1.2) * (1 - seg(loc, 2.6, 2.95)) : 0;
      if (ph >= 0) pill(g, -60, -170, Q[ph], '#fef3c7', C.amber, 9.5);
      rr(g, -150, -150, 180, 120, 4); inkFill(g, '#fff', 1.3); ln(g, -135, -45, 15, -45, 1.4); ln(g, -135, -45, -135, -140, 1.4);
      faded(g, ph === 0 ? on : 0, () => arrow(g, [[-130, -60], [-90, -80], [-50, -75], [-10, -120]], { col: '#2563eb', lw: 2.4, head: 0.01 }));
      faded(g, ph === 1 ? on : 0, () => [50, 80, 35].forEach((h, i) => { rr(g, -120 + i * 45, -45 - h, 30, h, 2); inkFill(g, '#60a5fa', 1.2); }));
      faded(g, ph === 2 ? on : 0, () => [10, 30, 60, 75, 45, 20, 8].forEach((h, i) => { rr(g, -130 + i * 20, -45 - h, 20, h, 0); inkFill(g, '#a78bfa', 1); }));
      if (ph >= 0) faded(g, on, () => text(g, ['Line', 'Bar', 'Histogram'][ph], -60, -18, 10, C.greenInk));
      person(g, S, 130, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], on)));
    },
  };

  /* ------------------------------------------ EDA checklist */
  SC['py-eda-check'] = {
    dur: 8, width: 400,
    label: 'Before any analysis, check the data like a doctor checks a patient: how big is it, what types, any blanks, any repeats, any odd values. Then you can trust what you find.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const items = ['df.shape, dtypes', 'missing values', 'duplicates', 'odd values'];
      board(g, -180, -160, 170, 130, 'Before analysing');
      items.forEach((it, i) => { const k = T < 0 ? 0 : seg(T, 0.8 + i * 1.4, 1.2 + i * 1.4); rr(g, -168, -132 + i * 24, 12, 12, 2); inkFill(g, '#fff', 1.1); if (k > 0) tickBadge(g, -162, -126 + i * 24, k, 7); text(g, it, -148, -122 + i * 24, 8.5, C.ink, 'left'); });
      grid(g, 20, -150, 28, 18, [[3, '', 9], [5, 5, 2], [5, 5, 2], [4, 7, 999]], (r, c) => { if (T < 0) return null; const i = Math.floor((T - 0.8) / 1.4); if (i === 1 && r === 0 && c === 1) return RED; if (i === 2 && r === 2) return '#fed7aa'; if (i === 3 && r === 3 && c === 2) return '#fde68a'; return null; }, 8);
      const walk_ = T < 0 ? 0 : seg(T, 6.6, 7.2);
      faded(g, T < 0 ? 0 : seg(T, 6.4, 6.8) * (1 - seg(T, 7.6, 7.9)), () => pill(g, -95, -10, 'ready to analyse', '#dafbe1', C.greenInk, 9));
      person(g, S, 150, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -110], T < 0 ? 0 : bump(T, 0.6, 1.0, 6.0, 6.4) * (1 - walk_ * 0))));
    },
  };

  /* ------------------------------------------ sales analysis lab: the pipeline */
  SC['py-sales-lab'] = {
    dur: 9, width: 400,
    label: 'A full analysis is a little factory line: load the receipts, clean them, group them by month, then draw the chart. Each station hands a tidier result to the next.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = ['load', 'clean', 'group', 'chart'];
      st.forEach((n, i) => { const x = -110 + i * 78; rr(g, x - 30, -110, 60, 50, 5); inkFill(g, T >= 0 && T > 0.6 + i * 1.6 && T < 7.8 ? '#dbeafe' : '#f3f4f6', 1.4); text(g, n, x, -80, 9, PY[1]); if (i < 3) arrow(g, [[x + 32, -85], [x + 46, -85]], { col: '#9ca3af', lw: 1.6 }); });
      ln(g, -190, -60, 190, -60, 2, '#9ca3af');
      const k = T < 0 ? 0 : seg(T, 0.4, 6.6), x = -140 + k * 260;
      if (T >= 0 && T < 7.0) { const s = Math.max(0, Math.min(3, Math.floor((x + 110 + 39) / 78))); const lbl = ['receipts', 'clean rows', 'per month', 'chart'][s]; tile(g, x, -128, lbl, [ '#f3f4f6', '#e0f2fe', '#ede9fe', GRN][s]); }
      faded(g, T < 0 ? 0 : seg(T, 6.6, 7.0) * (1 - seg(T, 8.4, 8.9)), () => { [30, 50, 42, 66].forEach((h, j) => { rr(g, 80 + j * 22, -170 + 60 - h * 0.8, 16, h * 0.8, 2); inkFill(g, '#60a5fa', 1.1); }); text(g, 'sales by month', 120, -176, 8.5, C.greenInk); });
      person(g, S, -180, 1, 0, null, stand(point(breathe(REST(), S.t), [30, -84], T < 0 ? 0 : bump(T, 0.0, 0.3, 0.6, 0.9))));
    },
  };
})();
