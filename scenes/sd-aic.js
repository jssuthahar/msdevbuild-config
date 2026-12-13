// AI: AIC-101 AI cost optimization, Module 1 (4 lessons). Same kit and style as sd-gw.js.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, P, mix, legs, fig, inkFill, rr, circle, text, seg, breathe, pill, tickBadge } = R;
  const { bump, faded } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const person = (g, S, x, sx = 1, pose, col) => fig(g, pose || stand(breathe(REST(), S.t + x * 0.01)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const pointer = (g, S, x, sx, aim, k) => person(g, S, x, sx, stand(point(breathe(REST(), S.t + x * 0.01), aim, k)));
  const tile = (g, x, y, t, col, w, size = 8.5) => { const ww = w || Math.max(30, R.tw(g, t, size) + 12); rr(g, x - ww / 2, y - 11, ww, 21, 4); inkFill(g, col || '#fff', 1.2); text(g, t, x, y + 3, size, C.ink); };
  const box = (g, x, y, w, h, t, col = '#fff', size = 8.5, tc = C.ink) => { rr(g, x - w / 2, y - h / 2, w, h, 5); inkFill(g, col, 1.4); if (t) text(g, t, x, y + 3, size, tc); };
  const dot = (g, x, y, r, col) => { circle(g, x, y, r); fillC(g, col); };
  const lineMove = (k, a, b) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const YEL = '#fde68a', GRN = '#bbf7d0', BLU = '#dbeafe', RED = '#fecaca', PUR = '#ede9fe', OK = '#dafbe1';
  const money = (v) => `$${v.toFixed(4)}`;

  /* ------------------------------------------ anatomy: a taxi meter with four rows */
  SC['aic-meters'] = {
    dur: 8, width: 400,
    label: 'A person sends a prompt to the model and an answer comes back. A meter counts input tokens slowly and output tokens fast at a higher price, so the answer makes up most of the bill.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, -20, -120, 70, 46, 'model', PUR, 9);
      // prompt goes in, answer comes out
      if (T >= 0) {
        const kin = seg(T, 0.5, 2.0), kout = seg(T, 2.4, 4.4);
        if (kin > 0 && kin < 1) { const p = lineMove(kin, [-150, -110], [-58, -120]); tile(g, p[0], p[1], 'prompt 3,000', BLU); }
        if (kout > 0 && kout < 1) { const p = lineMove(kout, [18, -120], [-150, -60]); tile(g, p[0], p[1], 'answer 600', RED); }
      }
      // meter board
      const kIn = T < 0 ? 0 : seg(T, 0.5, 2.0), kOut = T < 0 ? 0 : seg(T, 2.4, 4.4);
      rr(g, 70, -196, 128, 128, 6); inkFill(g, '#111827', 1.4);
      text(g, 'METER', 134, -180, 8.5, '#fbbf24');
      const rows = [['input', 3000 * kIn, 0.0075 * kIn, '#93c5fd'], ['cached', 0, 0, '#bae6fd'], ['output', 600 * kOut, 0.006 * kOut, '#fca5a5'], ['thinking', 0, 0, '#fcd34d']];
      rows.forEach(([n, tok, usd, col], i) => { text(g, n, 80, -158 + i * 18, 8, col, 'left'); text(g, `${Math.round(tok)}`, 152, -158 + i * 18, 8, '#e5e7eb', 'right'); text(g, `$${usd.toFixed(4)}`, 194, -158 + i * 18, 8, '#e5e7eb', 'right'); });
      text(g, `total ${money(0.0075 * kIn + 0.006 * kOut)}`, 134, -78, 9, '#fbbf24');
      faded(g, T < 0 ? 0 : bump(T, 4.8, 5.2, 7.4, 7.9), () => pill(g, 0, -20, 'output: 17% of tokens, 44% of cost', YEL, C.ink, 8.5));
      pointer(g, S, -175, 1, [40, -90], T < 0 ? 0 : bump(T, 0.3, 0.6, 1.6, 2.0));
    },
  };

  /* ------------------------------------------ unit economics: the buffet */
  SC['aic-buffet'] = {
    dur: 8, width: 400,
    label: 'Three people each take one plate from a twelve dollar buffet. A fourth person stacks plate after plate, and his cost bar grows far past the twelve dollar line.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const heavy = T < 0 ? 0 : seg(T, 1.6, 5.2);
      // plan line
      const base = -24, scale = 3.2, planY = base - 12 * scale;
      [-150, -95, -40].forEach((x, i) => { rr(g, x - 9, base - 1.8 * scale, 18, 1.8 * scale, 2); inkFill(g, GRN, 1); person(g, S, x, 1); text(g, '$1.78', x, base + 14, 7.5, C.muted); tile(g, x + 12, -66, '🍽', '#fff', 18, 8); if (i === 0) {} });
      const plates = Math.round(heavy * 12);
      for (let k = 0; k < plates; k++) { rr(g, 62, -64 - k * 5, 24, 4, 2); inkFill(g, '#fff', 1); }
      const hb = Math.min(24, 1.78 + heavy * 22.2);
      rr(g, 110, base - hb * scale, 22, hb * scale, 2); inkFill(g, hb > 12 ? RED : GRN, 1.2);
      text(g, `$${hb.toFixed(0)}`, 121, base + 14, 8, hb > 12 ? C.redInk : C.muted);
      g.save(); g.setLineDash([5, 4]); g.beginPath(); g.moveTo(-180, planY); g.lineTo(150, planY); g.strokeStyle = '#2563eb'; g.lineWidth = 1.2; g.stroke(); g.restore();
      text(g, 'plan $12 / month', -150, planY - 6, 8, '#2563eb', 'left');
      person(g, S, 40, -1);
      faded(g, T < 0 ? 0 : bump(T, 5.4, 5.8, 7.4, 7.9), () => pill(g, 20, -190, 'fair use + Pro tier', OK, C.greenInk, 8.5));
    },
  };

  /* ------------------------------------------ observability: one total becomes a split */
  SC['aic-tags'] = {
    dur: 8, width: 400,
    label: 'The invoice shows one big number. When every call carries a tag, the same number splits into bars per feature, and one red bar shows a single user’s looping agent.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const split = T < 0 ? 0 : seg(T, 2.6, 4.2);
      rr(g, -40, -190, 170, 150, 6); inkFill(g, '#fff', 1.5);
      text(g, 'AI cost this month', 45, -172, 9, C.umber);
      if (split < 1) faded(g, 1 - split, () => text(g, '$31,000', 45, -112, 20, C.ink));
      const parts = [['help-chat', 0.16, BLU], ['doc-qa', 0.12, GRN], ['summarise', 0.05, PUR], ['agent · u-7', 0.67, RED]];
      if (split > 0) parts.forEach(([n, v, col], i) => { const w = 120 * v * split / 0.67; rr(g, -28, -156 + i * 26, Math.max(1, w), 16, 3); inkFill(g, col, 1); text(g, n, -24 + Math.max(1, w) + 4, -144 + i * 26, 8, C.ink, 'left'); });
      // tags fly onto the invoice
      ['feature', 'team', 'user'].forEach((t, i) => { const k = T < 0 ? 0 : seg(T, 0.6 + i * 0.5, 1.6 + i * 0.5); if (k > 0 && k < 1) { const p = lineMove(k, [-170, -150 + i * 30], [-30, -150 + i * 30]); tile(g, p[0], p[1], `🏷 ${t}`, YEL); } });
      faded(g, T < 0 ? 0 : bump(T, 4.6, 5.0, 7.4, 7.9), () => pill(g, 45, -20, 'alert at the first $0.50 run', OK, C.greenInk, 8.5));
      pointer(g, S, -175, 1, [40, -100], T < 0 ? 0 : bump(T, 4.4, 4.8, 6.6, 7.0));
      person(g, S, 170, -1, null, '#475569');
    },
  };

  /* ------------------------------------------ gateway: one door with meter, cache, router */
  SC['aic-one-door'] = {
    dur: 8, width: 400,
    label: 'Three apps send requests through one gateway. It counts every token, answers repeated questions from a cache, and sends easy requests to a small, cheap model and hard ones to the large model.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      ['chat', 'docs', 'agent'].forEach((n, i) => box(g, -130, -160 + i * 44, 56, 28, n, '#f8fafc', 8.5));
      rr(g, -40, -184, 64, 150, 5); inkFill(g, '#e0e7ff', 1.6);
      text(g, 'gateway', -8, -192, 8.5, '#4338ca');
      ['🏷 count', '⚡ cache', '🔀 route'].forEach((n, i) => text(g, n, -8, -150 + i * 40, 8, C.ink));
      box(g, 120, -150, 70, 30, '🐇 small', GRN, 8.5);
      box(g, 120, -96, 70, 30, '🐘 large', BLU, 8.5);
      const jobs = [[0, 'small', 0.4], [1, 'cache', 2.0], [2, 'large', 3.6], [0, 'small', 5.2]];
      jobs.forEach(([a, dst, t0]) => {
        if (T < t0 || T > t0 + 1.8) return;
        const k = seg(T, t0, t0 + 1.6), s = [-102, -160 + a * 44], m = [-8, -110];
        const e = dst === 'small' ? [85, -150] : dst === 'large' ? [85, -96] : [-8, -110];
        const p = k < 0.5 ? lineMove(k * 2, s, m) : lineMove((k - 0.5) * 2, m, e);
        dot(g, p[0], p[1], 6, dst === 'cache' ? '#8b5cf6' : dst === 'small' ? '#10b981' : '#0078d4');
        if (dst === 'cache' && k > 0.45) pill(g, -8, -30, 'cache hit: $0', PUR, '#5b21b6', 8);
        if (k > 0.45 && k < 0.6) tickBadge(g, 30, -170, 1, 7);
      });
      faded(g, T < 0 ? 0 : bump(T, 6.4, 6.8, 7.6, 8.0), () => pill(g, 120, -30, 'every app saves at once', OK, C.greenInk, 8.5));
      person(g, S, -185, 1);
    },
  };
})();
