// System Design: RAG assistant (10 lessons).
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, poly, tickBadge, arrow } = R;
  const { bump, faded, walk, xMark, lock } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const person = (g, S, x, sx = 1, pose, col) => fig(g, pose || stand(breathe(REST(), S.t + x * 0.01)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const pointer = (g, S, x, sx, aim, k) => person(g, S, x, sx, stand(point(breathe(REST(), S.t + x * 0.01), aim, k)));
  const bot = (g, S, x, sx = 1, k = 0, aim = [30, -84], sc = 0.8, col = '#7c3aed', dark = '#4c1d95') => { g.save(); g.translate(x, 0); g.scale(sc, sc); fig(g, stand(point(breathe(REST(), S.t + x * 0.01), aim, k)), 0, 0, { sx, ink: col, far: '#ddd6fe', bot: { col, dark, glow: 0, blink: pulse(S.t, 4.3, 1.2, 0.15) > 0.5 } }); g.restore(); };
  const code = (g, x, y, t, col = '#e2e8f0', size = 8.5) => text(g, t, x, y, size, col, 'left');
  const term = (g, x, y, w, h, lines) => { rr(g, x, y, w, h, 4); inkFill(g, '#1e293b', 1.3); lines.forEach((t, i) => code(g, x + 8, y + 16 + i * 15, t[0], t[1] || '#e2e8f0', t[2] || 8.5)); };
  const tile = (g, x, y, t, col, w, size = 8.5) => { const ww = w || Math.max(30, R.tw(g, t, size) + 12); rr(g, x - ww / 2, y - 11, ww, 21, 4); inkFill(g, col || '#fff', 1.2); text(g, t, x, y + 3, size, C.ink); };
  const box = (g, x, y, w, h, t, col = '#fff', size = 8.5, tc = C.ink) => { rr(g, x - w / 2, y - h / 2, w, h, 5); inkFill(g, col, 1.4); if (t) text(g, t, x, y + 3, size, tc); };
  const phone = (g, x, y, t, col = '#e0f2fe', w = 44, h = 76) => { rr(g, x - w / 2, y - h, w, h, 7); inkFill(g, '#111827', 1.3); rr(g, x - w / 2 + 4, y - h + 8, w - 8, h - 16, 3); inkFill(g, col, 0.8); if (t) text(g, t, x, y - h / 2 + 3, 7.5, C.ink); };
  const dot = (g, x, y, r, col) => { circle(g, x, y, r); fillC(g, col); };
  const YEL = '#fde68a', GRN = '#bbf7d0', BLU = '#dbeafe', RED = '#fecaca', PUR = '#ede9fe', OK = '#dafbe1';
  const lineMove = (k, a, b) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const tickBoard = (g, T, x, y, w, items, t0, dt, title) => { rr(g, x, y, w, 30 + items.length * 22, 5); inkFill(g, '#fff', 1.5); if (title) text(g, title, x + w / 2, y + 16, 9, C.umber); items.forEach((s, i) => { const k = T < 0 ? 0 : seg(T, t0 + i * dt, t0 + i * dt + 0.4); text(g, s, x + 12, y + 38 + i * 22, 8.5, k > 0 ? C.ink : C.muted, 'left'); if (k > 0) tickBadge(g, x + w - 14, y + 34 + i * 22, k, 6); }); };
  const doc = (g, x, y, t, col = '#fff', w = 46, h = 56) => { rr(g, x - w / 2, y - h / 2, w, h, 3); inkFill(g, col, 1.3); for (let i = 0; i < 3; i++) ln(g, x - w / 2 + 6, y - h / 2 + 16 + i * 9, x + w / 2 - 6, y - h / 2 + 16 + i * 9, 1, '#cbd5e1'); if (t) text(g, t, x, y - h / 2 + 10, 7, C.ink); };

  /* ------------------------------------------ overall: the careful librarian */
  SC['rg-overview'] = {
    dur: 8.4, width: 400,
    label: 'A RAG assistant is a careful librarian. It only takes books you are allowed to read, picks the newest edition, and answers with a note saying exactly where the answer came from.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      doc(g, -150, -130, 'HR v1', '#f3f4f6'); doc(g, -95, -130, 'HR v2', '#fff'); doc(g, -40, -130, 'Salaries', '#fee2e2');
      lock(g, -40, -170, 1);
      const pick = T < 0 ? 0 : seg(T, 0.8, 1.6), skipOld = T < 0 ? 0 : seg(T, 1.6, 2.0);
      faded(g, skipOld * (1 - seg(T, 7.6, 8.0)), () => { xMark(g, -150, -130, 1); text(g, 'old', -150, -90, 8, C.redInk); text(g, 'not yours', -40, -90, 8, C.redInk); });
      const fly = T < 0 ? 0 : seg(T, 2.4, 3.4);
      if (pick > 0) { const p = lineMove(E.io(fly), [-95, -130], [60, -60]); if (fly < 1) doc(g, p[0], p[1], 'HR v2', GRN); }
      faded(g, T < 0 ? 0 : seg(T, 3.6, 4.0) * (1 - seg(T, 7.6, 8.0)), () => { rr(g, 20, -186, 150, 44, 5); inkFill(g, OK, 1.3); text(g, '15 days annual leave', 95, -168, 8.5, C.ink); text(g, 'source: HR policy v2, p.3', 95, -152, 7.5, C.greenInk); });
      bot(g, S, 40, -1, T < 0 ? 0 : bump(T, 0.6, 1.0, 2.2, 2.6), [50, -100]);
      person(g, S, 175, -1);
    },
  };

  /* ------------------------------------------ chunking: cut at the headings */
  SC['rg-chunk'] = {
    dur: 8.4, width: 400,
    label: 'Chunking is cutting a long document into pieces for search. Cut at the headings and each piece is one whole idea. Cut every 100 words and you slice sentences in half.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      rr(g, -150, -170, 120, 160, 4); inkFill(g, '#fff', 1.4);
      const secs = [['1. Leave', -160], ['2. Travel', -110], ['3. Expenses', -60]];
      secs.forEach(([h, y]) => { text(g, h, -140, y + 4, 8, C.ink, 'left'); for (let i = 0; i < 3; i++) ln(g, -140, y + 14 + i * 9, -42, y + 14 + i * 9, 1, '#cbd5e1'); });
      const cut = ph >= 0 ? seg(loc, 0.4, 1.6) : 0;
      const lines = ph === 0 ? [-116, -66] : [-140, -97, -55];
      lines.forEach((y) => { g.save(); g.setLineDash([4, 3]); ln(g, -156, y, -156 + 132 * cut, y, 1.8, ph === 0 ? '#16a34a' : C.redInk); g.restore(); });
      faded(g, ph >= 0 ? seg(loc, 1.8, 2.2) * (1 - seg(loc, 3.8, 4.2)) : 0, () => {
        if (ph === 0) ['Leave', 'Travel', 'Expenses'].forEach((n, i) => tile(g, 60, -150 + i * 30, `chunk: ${n} (whole)`, OK, 140, 8));
        else ['…leave is 15 da', 'ys. 2. Travel: bo', 'ok via the por…'].forEach((n, i) => tile(g, 60, -150 + i * 30, n, RED, 140, 8));
      });
      if (ph >= 0) text(g, ph === 0 ? 'cut at headings' : 'cut every 100 words', 60, -40, 9, ph === 0 ? C.greenInk : C.redInk);
      pointer(g, S, 170, -1, [40, -96], ph >= 0 ? bump(loc, 0.2, 0.6, 1.8, 2.2) : 0);
    },
  };

  /* ------------------------------------------ hybrid retrieval: two rods */
  SC['rg-hybrid'] = {
    dur: 8, width: 400,
    label: 'Hybrid retrieval fishes with two rods. One catches exact words like "PTO", the other catches meaning like "time off". Put the catches together and rank the best passages first.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -190, -60, 230, 50, 6); inkFill(g, '#dbeafe', 1.2); text(g, 'documents', -75, -44, 8, '#1d4ed8');
      const up = T < 0 ? 0 : E.out3(seg(T, 0.8, 2.2)) * (1 - seg(T, 6.8, 7.4));
      [[-140, 'PTO rules', '#2563eb', 'exact words'], [-20, 'time-off guide', '#7c3aed', 'meaning']].forEach(([x, n, col, lab]) => {
        ln(g, x, -180, x, -40 - up * 70 + 20, 1.2, col); text(g, lab, x, -186, 8, col);
        tile(g, x, -40 - up * 70 + 30, n, '#fff', 80, 7.5);
      });
      const rank = T < 0 ? 0 : seg(T, 3.0, 4.2) * (1 - seg(T, 6.8, 7.4));
      faded(g, rank, () => { text(g, 'ranked', 120, -160, 8.5, C.muted); tile(g, 120, -136, '1. time-off guide', OK, 110, 8); tile(g, 120, -110, '2. PTO rules', OK, 110, 8); tile(g, 120, -84, '3. holiday FAQ', '#f3f4f6', 110, 8); });
      person(g, S, 175, -1);
    },
  };

  /* ------------------------------------------ permissions: filter first */
  SC['rg-perm'] = {
    dur: 8, width: 400,
    label: 'Check permissions before the model reads anything. Documents you cannot see are filtered out at the door, so they can never leak into the answer.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const docs = [['Handbook', true], ['Salaries', false], ['Holidays', true]];
      ln(g, 0, -170, 0, -20, 3, '#64748b'); text(g, 'your access', 0, -176, 8.5, C.muted);
      docs.forEach(([n, ok], i) => {
        const t0 = 0.4 + i * 1.2, k = T < 0 ? 0 : seg(T, t0, t0 + 1.6);
        const x = ok ? -150 + k * 260 : -150 + Math.min(k, 0.55) * 260, y = -60 - i * 0;
        if (T >= 0 && T > t0 && T < 7.4) faded(g, ok ? 1 : 1 - seg(T, t0 + 1.4, t0 + 2.0), () => { doc(g, x, -100, n, ok ? '#fff' : '#fee2e2'); if (!ok && k > 0.55) xMark(g, -6, -140, 1); });
      });
      box(g, 140, -40, 70, 40, 'model', PUR, 9);
      faded(g, T < 0 ? 0 : seg(T, 4.6, 5.0) * (1 - seg(T, 7.2, 7.6)), () => pill(g, 110, -170, 'model only sees 2 docs', OK, C.greenInk, 8.5));
      person(g, S, -185, 1);
    },
  };

  /* ------------------------------------------ citations: point at the page */
  SC['rg-cite'] = {
    dur: 8.4, width: 400,
    label: 'A grounded answer points at its sources, like footnotes in a school report. If the documents do not contain the answer, it says so instead of making one up.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      doc(g, -150, -140, 'policy p.3'); doc(g, -150, -70, 'FAQ #12');
      if (ph >= 0) pill(g, 60, -170, ph === 0 ? 'how many leave days?' : 'what is the CEO\'s salary?', '#e0f2fe', '#1d4ed8', 8.5);
      faded(g, ph === 0 ? seg(loc, 1.0, 1.4) * (1 - seg(loc, 3.8, 4.2)) : 0, () => { rr(g, -60, -130, 190, 50, 5); inkFill(g, OK, 1.3); text(g, '15 days a year [1], carry over 5 [2]', 35, -110, 8.5, C.ink); text(g, '[1] policy p.3   [2] FAQ #12', 35, -94, 7.5, C.greenInk); arrow(g, [[-60, -112], [-124, -140]], { k: seg(loc, 1.4, 2.0), col: C.greenInk, lw: 1.4 }); arrow(g, [[-60, -100], [-124, -70]], { k: seg(loc, 1.8, 2.4), col: C.greenInk, lw: 1.4 }); });
      faded(g, ph === 1 ? seg(loc, 1.0, 1.4) * (1 - seg(loc, 3.8, 4.2)) : 0, () => { rr(g, -60, -130, 190, 40, 5); inkFill(g, YEL, 1.3); text(g, 'Not in the documents I can see.', 35, -106, 8.5, C.ink); });
      pointer(g, S, 170, -1, [36, -110], ph >= 0 ? bump(loc, 0.1, 0.4, 0.8, 1.1) : 0);
    },
  };

  /* ------------------------------------------ freshness: swap old chunks */
  SC['rg-fresh'] = {
    dur: 8, width: 400,
    label: 'When a document changes, the search index must change too. Pull out the old chunks and slot in the new ones, or the assistant will keep quoting last year\'s rules.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -40, -150, 150, 110, 5); inkFill(g, '#f8fafc', 1.4); text(g, 'search index', 35, -158, 8.5, C.muted);
      const out = T < 0 ? 0 : seg(T, 1.4, 2.6), inn = T < 0 ? 0 : seg(T, 3.0, 4.2), back = T < 0 ? 0 : seg(T, 7.2, 7.8);
      const slots = [-130, -100, -70];
      tile(g, 35, -130 + 0, 'Handbook p1', '#f3f4f6', 110, 8);
      [1, 2].forEach((j) => { const y = slots[j]; const o = out * (1 - back); if (o < 1) faded(g, 1 - o, () => tile(g, 35 + o * 120, y, `Leave v1: 12 days`, RED, 110, 8)); const n = inn * (1 - back); if (n > 0) tile(g, 35 - (1 - n) * 150, y, `Leave v2: 15 days`, OK, 110, 8); });
      faded(g, T < 0 ? 0 : bump(T, 0.3, 0.6, 1.2, 1.6), () => pill(g, -120, -170, 'leave policy updated', YEL, C.amber, 8.5));
      pointer(g, S, -175, 1, [40, -96], T < 0 ? 0 : bump(T, 2.8, 3.1, 4.0, 4.4));
    },
  };

  /* ------------------------------------------ evaluation: two scorecards */
  SC['rg-eval'] = {
    dur: 8, width: 400,
    label: 'Score the two halves separately: did search fetch the right pages, and did the answer use them correctly? Then you know which half to fix.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const a = T < 0 ? 0 : seg(T, 0.6, 2.2), b = T < 0 ? 0 : seg(T, 2.4, 4.0);
      [['retrieval', a, 9, -110], ['answer', b, 6, 40]].forEach(([n, k, v, x]) => {
        rr(g, x - 60, -160, 120, 100, 6); inkFill(g, '#fff', 1.4); text(g, n, x, -144, 9, C.umber);
        rr(g, x - 44, -110, 88, 14, 4); inkFill(g, '#f3f4f6', 1); rr(g, x - 44, -110, 88 * (v / 10) * k + 0.01, 14, 4); if (k > 0) inkFill(g, v > 7 ? '#4ade80' : '#fbbf24', 1);
        text(g, `${Math.round(v * k)}/10`, x, -76, 11, C.ink);
      });
      faded(g, T < 0 ? 0 : seg(T, 4.4, 4.8) * (1 - seg(T, 7.4, 7.8)), () => pill(g, 40, -30, 'fix this half', YEL, C.amber, 9));
      pointer(g, S, 160, -1, [44, -90], T < 0 ? 0 : bump(T, 4.2, 4.6, 6.6, 7.0));
    },
  };

  /* ------------------------------------------ cost and scale: a handful */
  SC['rg-cost'] = {
    dur: 8.4, width: 400,
    label: 'Every chunk you send to the model costs money and time. Shovelling in 50 chunks is slow and expensive; a handful of the best 3 is cheaper, faster and usually more accurate.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      box(g, 120, -90, 70, 50, 'model', PUR, 9);
      const n = ph === 1 ? 3 : 18;
      const k = ph >= 0 ? seg(loc, 0.4, 2.2) : 0;
      for (let i = 0; i < n; i++) { const sx = -150 + (i % 6) * 14, sy = -140 + Math.floor(i / 6) * 14; const kk = Math.max(0, Math.min(1, k * 1.6 - i / n * 0.6)); if (ph >= 0 && loc < 3.8) { rr(g, sx + (84 - sx) * kk, sy + (-100 - sy) * kk, 12, 9, 1); inkFill(g, ph === 1 ? GRN : '#fde68a', 0.8); } }
      const cost = ph === 0 ? '$$$$ · 4.1 s' : '$ · 0.9 s';
      faded(g, ph >= 0 ? seg(loc, 2.2, 2.5) * (1 - seg(loc, 3.8, 4.2)) : 0, () => pill(g, 120, -150, cost, ph === 0 ? RED : OK, ph === 0 ? C.redInk : C.greenInk, 9));
      if (ph >= 0) text(g, ph === 0 ? '50 chunks' : 'best 3 chunks', -110, -40, 9, ph === 0 ? C.redInk : C.greenInk);
      pointer(g, S, -180, 1, [36, -90], ph >= 0 ? bump(loc, 0.2, 0.5, 1.8, 2.2) : 0);
    },
  };

  /* ------------------------------------------ multi-step questions */
  SC['rg-multistep'] = {
    dur: 9, width: 400,
    label: '"Who manages the team that owns billing?" is two questions in one. First look up which team owns billing, then look up who manages that team, then put the answers together.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      pill(g, 0, -176, 'who manages the team that owns billing?', '#e0f2fe', '#1d4ed8', 8.5);
      const s1 = T < 0 ? 0 : seg(T, 0.8, 1.4), a1 = T < 0 ? 0 : seg(T, 2.0, 2.4), s2 = T < 0 ? 0 : seg(T, 3.2, 3.8), a2 = T < 0 ? 0 : seg(T, 4.4, 4.8), fin = T < 0 ? 0 : seg(T, 5.6, 6.0);
      const out = T < 0 ? 1 : 1 - seg(T, 8.2, 8.7);
      faded(g, s1 * out, () => { tile(g, -110, -136, '1. who owns billing?', YEL, 130); }); faded(g, a1 * out, () => tile(g, -110, -108, '→ Payments team', OK, 130));
      faded(g, s2 * out, () => { tile(g, 60, -136, '2. who manages Payments?', YEL, 140); }); faded(g, a2 * out, () => tile(g, 60, -108, '→ Priya', OK, 140));
      arrow(g, [[-40, -108], [-12, -136]], { k: s2 * out, col: '#9ca3af', lw: 1.4 });
      faded(g, fin * out, () => pill(g, -20, -60, 'Priya manages Payments, which owns billing', OK, C.greenInk, 8.5));
      bot(g, S, -170, 1, T < 0 ? 0 : bump(T, 0.6, 0.9, 4.6, 5.0), [50, -110]);
      person(g, S, 170, -1);
    },
  };

  /* ------------------------------------------ design interview */
  SC['rg-interview'] = {
    dur: 8.4, width: 400,
    label: 'Designing a RAG assistant in an interview: the sources, who may see what, how you retrieve, how answers stay grounded, and how you measure it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      tickBoard(g, T, -130, -176, 210, ['sources + chunking', 'permissions before retrieval', 'hybrid search + rerank', 'cited, grounded answers', 'evaluate both halves'], 0.4, 1.4, '');
      pointer(g, S, 120, -1, [46, -110], T < 0 ? 0 : bump(T, 0.3, 0.7, 7.4, 8.0));
      person(g, S, -170, 1, null, '#475569');
    },
  };
})();
