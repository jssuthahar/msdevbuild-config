// AI: AIC-101 AI cost optimization, Module 2 part 1 (prompt caching, exact and semantic caching, context compression). Same kit and style as sd-aic.js.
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

  /* ------------------------------------------ prompt caching: the same first block, read from the shelf */
  SC['aic-cache-prefix'] = {
    dur: 8, width: 400,
    label: 'A person sends a prompt of three blocks twice. The first time the system prompt block is stored on a cache shelf. The second time the same first block is found on the shelf and marked as billed at ten percent, while the changing blocks are paid in full.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      // cache shelf
      rr(g, 90, -176, 110, 120, 6); inkFill(g, '#f5f3ff', 1.5);
      text(g, 'cache shelf', 145, -160, 8.5, '#5b21b6');
      const stored = T < 0 ? 0 : seg(T, 1.6, 2.4);
      if (stored > 0) box(g, 145, -120, 90, 24, '📌 system 2,000', PUR, 8);
      // prompt 1 (full price), prompt 2 (cached start)
      const row = (y, t, col, cached) => box(g, -70, y, 150, 22, t, cached ? GRN : col, 8);
      const call = (k, y0) => {
        row(y0, '📌 system prompt 2,000', BLU, k >= 2);
        row(y0 + 25, '🧵 history 2,400', '#fff', false);
        row(y0 + 50, '❓ question 200', '#fff', false);
      };
      const k1 = T < 0 ? 0 : bump(T, 0.3, 0.7, 2.6, 3.0);
      const k2 = T < 0 ? 0 : bump(T, 3.6, 4.0, 7.4, 7.9);
      faded(g, k1, () => { call(1, -170); pill(g, -70, -88, 'call 1: full price', YEL, C.ink, 8.5); });
      faded(g, k2, () => { call(2, -170); pill(g, -70, -88, 'call 2: start is cached, 10%', OK, C.greenInk, 8.5); });
      // block flies to shelf in call 1, shelf glows in call 2
      const f = T < 0 ? 0 : seg(T, 1.6, 2.4);
      if (f > 0 && f < 1) { const p = lineMove(f, [-70, -170], [145, -120]); tile(g, p[0], p[1], 'system', BLU, 44, 8); }
      const back = T < 0 ? 0 : seg(T, 4.2, 5.0);
      if (back > 0 && back < 1) { const p = lineMove(back, [145, -120], [-70, -170]); tile(g, p[0], p[1], 'same? ✓', GRN, 50, 8); }
      faded(g, T < 0 ? 0 : bump(T, 5.4, 5.8, 7.4, 7.9), () => { pill(g, 145, -40, '1.60 ¢ → 1.15 ¢', OK, C.greenInk, 9); });
      pointer(g, S, -175, 1, [-110, -100], T < 0 ? 0 : bump(T, 0.3, 0.6, 2.4, 2.8));
    },
  };

  /* ------------------------------------------ exact and semantic caching: the answer is already on the shelf */
  SC['aic-cache-hit'] = {
    dur: 8, width: 400,
    label: 'A person asks three questions. A cache box answers the first two from storage without calling the model, even though the second is worded differently. The third question has no match and goes through to the large model.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, -10, -120, 70, 70, '', PUR, 8.5);
      text(g, '⚡ cache', -10, -140, 9, '#5b21b6');
      text(g, 'compare', -10, -122, 7.5, C.muted);
      text(g, 'meaning', -10, -111, 7.5, C.muted);
      box(g, 150, -92, 70, 34, '🐘 large model', BLU, 8);
      const qs = [['reset my password', 0.4, 'hit', '$0'], ['forgot my password', 2.6, 'hit', '$0'], ['refund, annual plan?', 4.8, 'miss', '1.4 ¢']];
      qs.forEach(([q, t0, res, price], i) => {
        if (T < 0 || T < t0 || T > t0 + 2.1) return;
        const k = seg(T, t0, t0 + 1.9);
        const s = [-150, -150 + i * 40], m = [-10, -120];
        const e = res === 'miss' ? [92, -92] : [-150, -150 + i * 40];
        let p;
        if (k < 0.4) p = lineMove(k / 0.4, s, m); else p = lineMove((k - 0.4) / 0.6, m, e);
        tile(g, p[0], p[1], k < 0.4 ? q : res === 'hit' ? 'answer' : 'new', res === 'hit' && k >= 0.4 ? GRN : k < 0.4 ? YEL : BLU, k < 0.4 ? 92 : 56, 8);
        if (k > 0.4) pill(g, -10, -52, res === 'hit' ? `cache hit · ${price}` : `miss · ${price}`, res === 'hit' ? OK : RED, res === 'hit' ? C.greenInk : C.redInk, 8.5);
      });
      faded(g, T < 0 ? 0 : bump(T, 6.8, 7.1, 7.6, 8.0), () => pill(g, 60, -18, '2 of 3 never reached the model', OK, C.greenInk, 8.5));
      person(g, S, -185, 1);
    },
  };

  /* ------------------------------------------ context compression: a pile of old chat becomes one note */
  SC['aic-compress'] = {
    dur: 8, width: 400,
    label: 'A tall pile of old chat turns, nine thousand tokens, is squeezed into one short summary note of one hundred fifty tokens. The last few turns stay as they were. The history is now seven hundred fifty tokens and each call costs less.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const sq = T < 0 ? 0 : seg(T, 1.6, 4.0);
      // old pile shrinking
      const n = Math.round(9 - 9 * sq);
      for (let i = 0; i < n; i++) { rr(g, -150, -40 - i * 15, 90, 12, 3); inkFill(g, i % 2 ? '#dbeafe' : '#e0e7ff', 1); }
      text(g, 'old turns', -105, -10, 8, C.muted);
      if (sq > 0.6) { const k = Math.min(1, (sq - 0.6) / 0.4); faded(g, k, () => { box(g, 35, -96, 112, 40, '', '#fef3c7', 8); text(g, '📝 summary 150', 35, -102, 8.5, C.ink); text(g, 'order #4471 pinned', 35, -88, 7.5, C.muted); }); }
      // recent turns stay
      for (let i = 0; i < 3; i++) { rr(g, -20, -40 - i * 15, 110, 12, 3); inkFill(g, '#dbeafe', 1); }
      text(g, 'last turns 600', 35, -10, 8, C.muted);
      faded(g, T < 0 ? 0 : bump(T, 4.4, 4.8, 7.4, 7.9), () => pill(g, 35, -172, '9,000 → 750 tokens', YEL, C.ink, 9));
      faded(g, T < 0 ? 0 : bump(T, 5.4, 5.8, 7.4, 7.9), () => pill(g, 35, -150, '3.25 ¢ → 1.19 ¢ a call', OK, C.greenInk, 9));
      pointer(g, S, 150, -1, [-20, -80], T < 0 ? 0 : bump(T, 1.2, 1.6, 4.4, 4.8));
    },
  };
})();
