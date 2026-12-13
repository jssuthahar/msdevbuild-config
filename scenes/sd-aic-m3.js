// AI: AIC-101 AI cost optimization, Module 3 (the right model for each request, 4 lessons). Same kit and style as sd-aic.js.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, P, mix, legs, fig, inkFill, rr, circle, text, seg, breathe, pill } = R;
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

  /* ------------------------------------------ three model tiers, one ticket */
  SC['aic-model-ladder'] = {
    dur: 8, width: 400,
    label: 'One support ticket goes to three helpers. The small model answers at once for 0.05 cents. The large model answers for 0.9 cents. The reasoning model first fills scrap paper with 3,000 thinking tokens, then answers for 3.1 cents.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const kA = T < 0 ? 0 : seg(T, 0.4, 1.4), kB = T < 0 ? 0 : seg(T, 1.6, 2.8), kC = T < 0 ? 0 : seg(T, 3.0, 6.2);
      box(g, -40, -150, 78, 34, '🐇 small', GRN, 9);
      box(g, 50, -150, 78, 34, '🐘 large', BLU, 9);
      box(g, 140, -150, 78, 34, '🧠 reasoning', PUR, 9);
      if (kA > 0) pill(g, -40, -112, '0.05 ¢ · 0.4 s', GRN, C.greenInk, 8);
      if (kB > 0) pill(g, 50, -112, '0.9 ¢ · 1.4 s', BLU, '#0b2a55', 8);
      // reasoning: scrap paper fills with thinking
      if (kC > 0) {
        rr(g, 108, -104 - 26 * kC, 64, 26 * kC + 6, 4); inkFill(g, '#fffbeb', 1.2);
        text(g, `${Math.round(3000 * kC).toLocaleString()} thinking`, 140, -100, 7.5, '#b45309');
        faded(g, seg(T, 5.2, 5.8), () => pill(g, 140, -64, '3.1 ¢ · ~4 s', RED, C.redInk, 8));
      }
      // the ticket
      const k = T < 0 ? 0 : seg(T, 0.3, 1.0);
      if (k > 0 && k < 1) { const p = lineMove(k, [-150, -90], [-40, -128]); tile(g, p[0], p[1], 'ticket', YEL); }
      faded(g, T < 0 ? 0 : bump(T, 6.4, 6.8, 7.6, 8.0), () => pill(g, 50, -30, 'price × quality × latency', OK, C.greenInk, 8.5));
      pointer(g, S, -170, 1, [-20, -130], T < 0 ? 0 : bump(T, 0.3, 0.6, 5.0, 5.4));
    },
  };

  /* ------------------------------------------ router desk */
  SC['aic-router-desk'] = {
    dur: 8, width: 400,
    label: 'Chats arrive at a front desk. A router sorts each one: easy chats go to a junior small model, hard ones to the senior large model. The day drops from 270 dollars to 93.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, -120, -120, 52, 26, '💬 chats', '#f8fafc', 8.5);
      rr(g, -50, -160, 66, 80, 5); inkFill(g, '#e0e7ff', 1.6);
      text(g, '🔀 router', -17, -146, 8.5, '#4338ca'); text(g, 'easy or hard?', -17, -128, 7.5, C.ink);
      box(g, 100, -150, 74, 28, '🐇 small', GRN, 8.5);
      box(g, 100, -90, 74, 28, '🐘 large', BLU, 8.5);
      const jobs = [['e', 0.4], ['e', 1.4], ['h', 2.4], ['e', 3.4], ['h', 4.4]];
      jobs.forEach(([kind, t0]) => {
        if (T < t0 || T > t0 + 1.6) return;
        const k = seg(T, t0, t0 + 1.4), s = [-94, -120], m = [-17, -108], e = kind === 'e' ? [63, -150] : [63, -90];
        const p = k < 0.5 ? lineMove(k * 2, s, m) : lineMove((k - 0.5) * 2, m, e);
        dot(g, p[0], p[1], 6, kind === 'e' ? '#10b981' : '#0078d4');
      });
      faded(g, T < 0 ? 0 : bump(T, 3.4, 3.8, 5.6, 6.0), () => pill(g, 100, -182, '70% easy, 30% hard', YEL, C.ink, 8.5));
      faded(g, T < 0 ? 0 : bump(T, 5.6, 6.0, 7.6, 8.0), () => pill(g, 20, -40, '$270 → $93 a day', OK, C.greenInk, 9));
      pointer(g, S, -170, 1, [-50, -130], T < 0 ? 0 : bump(T, 0.3, 0.6, 3.0, 3.4));
    },
  };

  /* ------------------------------------------ eval gate */
  SC['aic-eval-gate'] = {
    dur: 8, width: 400,
    label: 'A hundred test chats run through the router. Wrong answers show up red. At cut-off four the score is 98 percent and the gate opens. At cut-off seven the score is 92 percent and the gate stays shut.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const phase = T < 0 ? 0 : T < 4 ? 1 : 2; // 1: cut-off 4, 2: cut-off 7
      const wrong = phase === 1 ? 2 : phase === 2 ? 8 : 0;
      const run = T < 0 ? 0 : phase === 1 ? seg(T, 0.4, 2.6) : seg(T, 4.2, 6.2);
      const total = Math.round(run * 100);
      const reds = [7, 41, 5, 19, 63, 88, 30, 72].slice(0, phase === 1 ? 2 : phase === 2 ? 8 : 0);
      for (let i = 0; i < 100; i++) {
        const x = -150 + (i % 20) * 11, y = -190 + Math.floor(i / 20) * 11;
        rr(g, x, y, 9, 9, 2);
        const seen = i < total, bad = seen && reds.includes(i);
        inkFill(g, !seen ? '#f1f5f9' : bad ? '#f87171' : '#86efac', 0.8);
      }
      // gate
      const pass = phase === 1 ? run >= 1 : false;
      rr(g, 90, -170, 14, 90, 3); inkFill(g, phase === 1 && pass ? '#86efac' : '#fca5a5', 1.4);
      text(g, 'gate', 97, -176, 8, C.ink);
      text(g, `score ${total ? 100 - Math.round(wrong * run) : '–'}%`, -40, -60, 11, C.ink);
      text(g, 'bar 98%', 60, -60, 9, '#107c10');
      faded(g, T < 0 ? 0 : bump(T, 2.9, 3.2, 3.9, 4.2), () => pill(g, -40, -30, 'cut-off 4 · passes · $87 a day', OK, C.greenInk, 8.5));
      faded(g, T < 0 ? 0 : bump(T, 6.4, 6.8, 7.6, 8.0), () => pill(g, -40, -30, 'cut-off 7 · 92% · stopped', RED, C.redInk, 8.5));
      pointer(g, S, -185, 1, [-100, -150], T < 0 ? 0 : bump(T, 0.3, 0.6, 2.8, 3.2));
    },
  };

  /* ------------------------------------------ reserved capacity: lease the floor, taxi the spikes */
  SC['aic-reserved-table'] = {
    dur: 8, width: 400,
    label: 'A chart shows one day of traffic. A green line marks one reserved block at the steady floor. Traffic above the line spills over to pay-as-you-go. Reserving for the peak would leave the block half empty.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const H = [0.2, 0.1, 0.3, 0.8, 1.3, 1.8, 2.0, 1.9, 1.6, 1.8, 2.0, 1.6, 1.0, 0.5, 0.3, 0.2];
      const cap = 0.5, k = 36, base = -48, grow = T < 0 ? 1 : seg(T, 0.3, 2.6);
      H.forEach((v, i) => {
        const x = -150 + i * 17, h = v * k * grow, lo = Math.min(v, cap) * k * grow;
        rr(g, x, base - lo, 13, Math.max(0.5, lo), 1); inkFill(g, '#93c5fd', 0.8);
        if (h > lo + 0.5) { rr(g, x, base - h, 13, h - lo, 1); inkFill(g, '#fcd34d', 0.8); }
      });
      g.save(); g.setLineDash([6, 4]); g.beginPath(); g.moveTo(-158, base - cap * k); g.lineTo(130, base - cap * k); g.strokeStyle = '#107c10'; g.lineWidth = 1.6; g.stroke(); g.restore();
      text(g, '1 reserved block', -156, base - cap * k - 6, 8, '#107c10', 'left');
      faded(g, T < 0 ? 0 : bump(T, 2.8, 3.2, 7.4, 7.9), () => pill(g, 20, -160, 'spikes spill to pay-as-you-go', YEL, C.ink, 8.5));
      faded(g, T < 0 ? 0 : bump(T, 4.4, 4.8, 6.0, 6.4), () => pill(g, -40, -30, '4 blocks for the peak: $9,720', RED, C.redInk, 8.5));
      faded(g, T < 0 ? 0 : bump(T, 6.2, 6.6, 7.6, 8.0), () => pill(g, -40, -30, '1 block + spillover: $7,391', OK, C.greenInk, 8.5));
      pointer(g, S, 170, -1, [60, -100], T < 0 ? 0 : bump(T, 2.6, 3.0, 5.8, 6.2));
    },
  };
})();
