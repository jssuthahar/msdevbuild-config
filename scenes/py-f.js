// Python PY-401, part F: NumPy arrays and pandas basics.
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

  /* ------------------------------------------ numpy arrays: egg tray */
  SC['py-np-tray'] = {
    dur: 8, width: 400,
    label: 'A list is a bag of anything: you handle items one by one. A NumPy array is an egg tray: every slot holds the same kind of thing, so one command (× 2) works on the whole tray at once.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      text(g, 'list (one by one)', -120, -150, 9, C.umber); text(g, 'array (all at once)', 90, -150, 9, PY[1]);
      const L = [3, 'hi', 5, 2.5];
      const done = T < 0 ? 0 : Math.min(4, Math.floor(seg(T, 0.6, 6.0) * 4 + (T > 6.0 ? 1 : 0)));
      L.forEach((v, i) => tile(g, -170 + i * 34, -110, String(i < done ? (typeof v === 'number' ? v * 2 : v + v) : v), i < done ? GRN : '#f3f4f6', 30));
      const A = [3, 5, 2, 4, 1, 6];
      const hit = T < 0 ? 0 : seg(T, 1.2, 1.5);
      grid(g, 30, -126, 40, 30, [A.slice(0, 3).map((v) => (hit > 0.5 ? v * 2 : v)), A.slice(3).map((v) => (hit > 0.5 ? v * 2 : v))], () => (hit > 0.5 ? GRN : BLU));
      faded(g, T < 0 ? 0 : bump(T, 1.0, 1.2, 2.2, 2.6), () => sparks(g, 90, -96, seg(T, 1.2, 1.9), 40, 12, C.amber));
      term(g, 40, -40, 100, 22, [['tray * 2', YEL, 8]]);
      snake(g, S, 170, -1, T < 0 ? 0 : bump(T, 0.8, 1.1, 1.6, 2.0), [40, -90]);
      person(g, S, -60, -1, 0, null, legs(breathe(REST(), S.t), 0, 0, { arms: false }));
      text(g, T < 0 ? '' : `${done}/4 done`, -120, -76, 8.5, C.muted);
    },
  };

  /* ------------------------------------------ indexing and slicing */
  SC['py-np-slice'] = {
    dur: 8.4, width: 400,
    label: 'An array is a grid like seats in a cinema. grid[1, 2] picks one seat (row 1, column 2). A colon means "all": grid[:, 0] is the whole first column, grid[0, :] the whole first row.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.8));
      const loc = T < 0 ? 0 : T - ph * 2.8;
      const on = ph >= 0 && loc > 0.5 && loc < 2.6;
      const sel = [(r, c) => r === 1 && c === 2, (r, c) => c === 0, (r, c) => r === 0][Math.max(0, ph)];
      const V = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
      grid(g, -110, -150, 44, 36, V, (r, c) => (on && sel(r, c) ? YEL : null), 10);
      for (let c = 0; c < 3; c++) text(g, String(c), -88 + c * 44, -156, 8, C.muted);
      for (let r = 0; r < 3; r++) text(g, String(r), -120, -128 + r * 36, 8, C.muted);
      const codes = ['grid[1, 2]  →  6', 'grid[:, 0]  →  [1 4 7]', 'grid[0, :]  →  [1 2 3]'];
      if (ph >= 0) term(g, 50, -150, 146, 24, [[codes[ph], YEL, 8.5]]);
      person(g, S, 120, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], ph >= 0 ? bump(loc, 0.2, 0.5, 2.2, 2.6) : 0)));
    },
  };

  /* ------------------------------------------ vectorised maths: one stamp */
  SC['py-np-stamp'] = {
    dur: 8, width: 400,
    label: 'Vectorised maths is one big stamp. prices * 1.1 stamps every price in one go: no loop, no counting, and it is much faster.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const P0 = [10, 20, 30, 40];
      const down = T < 0 ? 0 : bump(T, 1.0, 1.6, 2.2, 2.8), hit = T > 1.6 && T < 7.4;
      grid(g, -100, -40, 50, 34, [P0.map((v) => (hit ? +(v * 1.1).toFixed(0) : v))], () => (hit ? GRN : BLU), 10);
      const sy = -150 + down * 70;
      ln(g, 0, -190, 0, sy - 20, 3, '#6b7280'); rr(g, -110, sy - 20, 220, 34, 5); inkFill(g, '#fca5a5', 1.5); text(g, '× 1.1', 0, sy + 2, 11, C.redInk);
      text(g, 'prices', -130, -20, 9, C.muted, 'right');
      person(g, S, 150, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -100], T < 0 ? 0 : bump(T, 0.5, 0.9, 2.0, 2.4))));
      faded(g, T < 0 ? 0 : seg(T, 2.6, 3.0) * (1 - seg(T, 7.2, 7.6)), () => pill(g, 0, 20, 'one line, every value', '#dafbe1', C.greenInk, 9));
    },
  };

  /* ------------------------------------------ boolean masks: the sieve */
  SC['py-np-mask'] = {
    dur: 8, width: 400,
    label: 'A boolean mask is a sieve. scores > 50 writes True or False under each score, then only the True ones fall through and are kept.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const V = [72, 41, 88, 35, 64];
      const m = T < 0 ? 0 : seg(T, 0.8, 2.0), drop = T < 0 ? 0 : seg(T, 3.0, 4.2), back = T < 0 ? 0 : seg(T, 7.2, 7.8);
      grid(g, -125, -160, 50, 30, [V], (r, c) => (m * 5 > c ? (V[c] > 50 ? GRN : RED) : BLU), 10);
      V.forEach((v, c) => { if (m * 5 > c) text(g, v > 50 ? 'True' : 'False', -100 + c * 50, -114, 8, v > 50 ? C.greenInk : C.redInk); });
      ln(g, -130, -96, 130, -96, 2, '#9ca3af'); for (let i = -125; i < 130; i += 10) ln(g, i, -96, i + 5, -90, 1, '#9ca3af');
      const keep = V.filter((v) => v > 50);
      keep.forEach((v, i) => { const k = E.out3(drop) * (1 - back); if (k > 0.01) tile(g, -50 + i * 50, -96 + k * 70, String(v), GRN, 40); });
      if (drop > 0.9 && back < 0.5) text(g, 'scores[scores > 50]', 0, 0 + 14, 8.5, PY[1]);
      term(g, 90, -190, 106, 22, [['scores > 50', YEL, 8]]);
      person(g, S, 160, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -110], T < 0 ? 0 : bump(T, 0.4, 0.8, 2.0, 2.4))));
    },
  };

  /* ------------------------------------------ aggregations and axes */
  SC['py-np-axes'] = {
    dur: 8.4, width: 400,
    label: 'axis=0 adds down each column (like totals at the bottom of a bill). axis=1 adds across each row (like a total at the end of each line).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const V = [[1, 2, 3], [4, 5, 6]];
      const a = T < 0 ? 0 : seg(T, 0.6, 2.2), b = T < 0 ? 0 : seg(T, 4.0, 5.6);
      grid(g, -120, -150, 46, 32, V, null, 10);
      for (let c = 0; c < 3; c++) arrow(g, [[-97 + c * 46, -150], [-97 + c * 46, -80]], { k: a, col: '#2563eb', lw: 2 });
      faded(g, seg(a, 0.8, 1), () => { grid(g, -120, -74, 46, 26, [[5, 7, 9]], () => BLU, 9.5); text(g, 'sum(axis=0)', -51, -34, 8.5, '#2563eb'); });
      for (let r = 0; r < 2; r++) arrow(g, [[-120, -134 + r * 32], [24, -134 + r * 32]], { k: b, col: '#db2777', lw: 2 });
      faded(g, seg(b, 0.8, 1), () => { grid(g, 30, -150, 40, 32, [[6], [15]], () => '#fce7f3', 9.5); text(g, 'sum(axis=1)', 50, -160, 8.5, '#be185d'); });
      person(g, S, 150, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -100], T < 0 ? 0 : Math.max(bump(T, 0.3, 0.6, 2.0, 2.4), bump(T, 3.7, 4.0, 5.4, 5.8)))));
    },
  };

  /* ------------------------------------------ pandas Series: lockers */
  SC['py-pd-series'] = {
    dur: 8, width: 400,
    label: 'A Series is a row of lockers with name tags. The tag is the index, the thing inside is the value. Ask s["Ravi"] and that one locker opens.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const names = ['Asha', 'Ravi', 'Mei', 'Tom'], vals = [91, 78, 85, 66];
      const open = T < 0 ? 0 : bump(T, 1.4, 2.0, 6.4, 7.0);
      names.forEach((n, i) => {
        const x = -170 + i * 60;
        rr(g, x, -140, 50, 110, 3); inkFill(g, '#e5e7eb', 1.4);
        rr(g, x + 8, -134, 34, 14, 2); inkFill(g, '#fff', 1); text(g, n, x + 25, -124, 8, C.ink);
        if (i === 1) { text(g, String(vals[i]), x + 25, -70, 13, C.greenInk); const w = 50 * (1 - open * 0.8); rr(g, x, -116, w, 86, 2); inkFill(g, '#d1d5db', 1.2); }
        else { rr(g, x + 4, -116, 42, 86, 2); inkFill(g, '#d1d5db', 1.2); }
      });
      term(g, 90, -176, 106, 22, [['s["Ravi"]  →  78', YEL, 8]]);
      text(g, 'index (tags) + values', -50, 16, 8.5, C.muted);
      person(g, S, 150, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], T < 0 ? 0 : bump(T, 0.6, 1.0, 2.2, 2.6))));
    },
  };

  /* ------------------------------------------ DataFrame: spreadsheet */
  SC['py-pd-frame'] = {
    dur: 8, width: 400,
    label: 'A DataFrame is a spreadsheet: named columns, numbered rows. Each column on its own is a Series, so df["mark"] pulls out one column.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const H = ['name', 'class', 'mark'], D = [['Asha', '5A', 91], ['Ravi', '5B', 78], ['Mei', '5A', 85]];
      const n = T < 0 ? 3 : Math.min(3, Math.floor(seg(T, 0.2, 2.0) * 3 + 0.999));
      const pull = T < 0 ? 0 : bump(T, 3.0, 3.8, 6.8, 7.4);
      grid(g, -170, -160, 64, 26, [H], () => '#e0e7ff', 9);
      for (let r = 0; r < 3; r++) text(g, String(r), -180, -118 + r * 26, 8, C.muted);
      grid(g, -170, -134, 64, 26, D.slice(0, n).map((row) => [row[0], row[1], '']), null, 9);
      D.slice(0, n).forEach((row, r) => { rr(g, -42 + pull * 100, -134 + r * 26, 64, 26, 2); inkFill(g, pull > 0.05 ? YEL : '#fff', 1.1); text(g, String(row[2]), -10 + pull * 100, -118 + r * 26, 9, C.ink); });
      faded(g, pull, () => text(g, 'df["mark"]: a Series', 90, -146, 8.5, PY[1]));
      person(g, S, 168, -1, 0, null, stand(point(breathe(REST(), S.t), [38, -96], pull)));
    },
  };

  /* ------------------------------------------ read_csv: the funnel */
  SC['py-pd-read'] = {
    dur: 8, width: 400,
    label: 'pd.read_csv is a funnel: pour in a plain file of comma-separated lines and out comes a tidy table you can work with. read_excel does the same for spreadsheets.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pour = T < 0 ? 0 : seg(T, 0.6, 2.6), out = T < 0 ? 0 : seg(T, 2.6, 3.6), reset = T < 0 ? 0 : seg(T, 7.0, 7.6);
      const fx = -170 + pour * 110 * (1 - reset), fy = -150 + pour * 30 * (1 - reset);
      faded(g, 1 - seg(pour, 0.8, 1) + reset, () => { rr(g, fx, fy, 70, 50, 3); inkFill(g, '#fff', 1.3); ['date,item,qty', '1 Jan,tea,3', '2 Jan,cake,1'].forEach((l, i) => code(g, fx + 4, fy + 13 + i * 13, l, C.ink, 7)); text(g, 'sales.csv', fx + 35, fy - 6, 8, C.umber); });
      poly(g, [[-40, -120], [40, -120], [10, -80], [-10, -80]], true); inkFill(g, '#e0e7ff', 1.5); text(g, 'pd.read_csv()', 0, -128, 8.5, PY[1]);
      faded(g, out * (1 - reset), () => grid(g, -60, -60, 40, 18, [['date', 'item', 'qty'], ['1 Jan', 'tea', 3], ['2 Jan', 'cake', 1]], (r) => (r === 0 ? '#e0e7ff' : null), 7.5));
      person(g, S, 140, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -86], T < 0 ? 0 : bump(T, 0.4, 0.8, 3.0, 3.4))));
    },
  };

  /* ------------------------------------------ loc vs iloc */
  SC['py-pd-loc'] = {
    dur: 8.4, width: 400,
    label: 'loc finds a row by its name tag, like calling "Ravi!". iloc finds a row by its position, like "the first seat". Same table, two ways to point.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      const rowsD = [['Asha', 91], ['Ravi', 78], ['Mei', 85]];
      const hiR = ph === 0 ? 1 : 0, on = ph >= 0 && loc > 0.8 && loc < 3.8;
      rowsD.forEach((r, i) => { text(g, String(i), -150, -116 + i * 28, 8.5, ph === 1 && on ? C.redInk : C.muted); });
      grid(g, -136, -132, 70, 28, rowsD, (r) => (on && r === hiR ? YEL : null), 9);
      text(g, 'position', -150, -146, 7.5, C.muted); text(g, 'label', -101, -146, 7.5, C.muted);
      if (ph >= 0) term(g, 40, -150, 150, 24, [[ph === 0 ? 'df.loc["Ravi"]  (by label)' : 'df.iloc[0]  (by position)', YEL, 8]]);
      person(g, S, 130, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], ph >= 0 ? bump(loc, 0.4, 0.8, 3.4, 3.8) : 0)));
    },
  };

  /* ------------------------------------------ filtering rows */
  SC['py-pd-filter'] = {
    dur: 8, width: 400,
    label: 'Filtering is asking the table a yes/no question for every row: city == "KL"? Rows that say yes stay; the rest step out of the result.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const D = [['Asha', 'KL'], ['Ravi', 'Penang'], ['Mei', 'KL'], ['Tom', 'Ipoh']];
      const q = T < 0 ? 0 : seg(T, 0.6, 1.6), go = T < 0 ? 0 : seg(T, 2.2, 3.4), back = T < 0 ? 0 : seg(T, 7.0, 7.6);
      D.forEach((r, i) => {
        const yes = r[1] === 'KL', off = yes ? 0 : E.out3(go) * (1 - back);
        faded(g, 1 - off * 0.85, () => { grid(g, -160 - off * 30, -150 + i * 28, 70, 28, [r], () => (q > 0.5 ? (yes ? GRN : RED) : null), 9); if (q > 0.5) text(g, yes ? 'True' : 'False', -10 - off * 30, -132 + i * 28, 8, yes ? C.greenInk : C.redInk, 'left'); });
      });
      term(g, 40, -176, 156, 22, [['df[df.city == "KL"]', YEL, 8]]);
      faded(g, go * (1 - back), () => pill(g, -90, -20, '2 rows kept', '#dafbe1', C.greenInk, 9));
      person(g, S, 140, -1, 0, null, stand(point(breathe(REST(), S.t), [40, -96], T < 0 ? 0 : bump(T, 0.3, 0.7, 1.6, 2.0))));
    },
  };
})();
