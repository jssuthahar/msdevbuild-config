// AI: AIC-101 AI cost optimization, Module 2 part 2 (output control, batch and off-peak work, distillation). Same kit and style as sd-aic.js.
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

  /* ------------------------------------------ output control: a long answer is cut to a short JSON one */
  SC['aic-output-control'] = {
    dur: 8, width: 400,
    label: 'A person asks for a ticket summary. The answer first comes back long, with a greeting and a sign-off, 700 tokens. A cap line and a JSON format cut it to 200 tokens, and the day falls from 215 dollars to 115 dollars.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      g.save(); g.translate(0, 16);
      const cut = T < 0 ? 0 : seg(T, 2.6, 4.0);
      box(g, -20, -120, 62, 40, 'model', PUR, 9);
      // the answer: six lines shrink to two
      const keep = Math.round(6 - cut * 4);
      rr(g, 60, -196, 130, 110, 6); inkFill(g, '#fff', 1.4);
      text(g, cut < 1 ? 'answer · 700' : 'answer · 200', 125, -180, 8.5, cut < 1 ? C.redInk : C.greenInk);
      for (let i = 0; i < 6; i++) {
        const w = 94 - (i % 3) * 14;
        const alive = i < keep;
        rr(g, 72, -168 + i * 13, alive ? (cut >= 1 ? 60 : w) : 0.1, 8, 2);
        if (alive) inkFill(g, cut >= 1 ? GRN : RED, 1);
      }
      // cap line
      if (T >= 0 && T > 2.0 && T < 6.8) { g.save(); g.setLineDash([5, 4]); g.beginPath(); g.moveTo(54, -125); g.lineTo(196, -125); g.strokeStyle = '#e5484d'; g.lineWidth = 1.4; g.stroke(); g.restore(); text(g, 'max 300', 196, -131, 7.5, '#e5484d', 'right'); }
      // the question goes in
      const kin = T < 0 ? 0 : seg(T, 0.3, 1.5);
      if (kin > 0 && kin < 1) { const p = lineMove(kin, [-150, -110], [-50, -118]); tile(g, p[0], p[1], 'ticket', BLU); }
      const kout = T < 0 ? 0 : seg(T, 1.4, 2.6);
      if (kout > 0 && kout < 1) { const p = lineMove(kout, [12, -120], [58, -140]); dot(g, p[0], p[1], 5, '#f87171'); }
      const day = cut < 1 ? 215 - Math.round(cut * 100) : 115;
      tile(g, 125, -62, `$${day} a day`, cut >= 1 ? GRN : RED, 80, 9);
      faded(g, T < 0 ? 0 : bump(T, 5.0, 5.4, 7.4, 7.9), () => pill(g, 70, -20, 'same facts, fewer words', OK, C.greenInk, 8.5));
      g.restore();
      pointer(g, S, -175, 1, [40, -90], T < 0 ? 0 : bump(T, 0.2, 0.5, 1.4, 1.8));
    },
  };

  /* ------------------------------------------ batch: chat stays live, reports wait for the night shift */
  SC['aic-batch-night'] = {
    dur: 8, width: 400,
    label: 'Chat questions are answered at once at full price. Twenty thousand reports are packed into one batch file, wait for the night, and come back in the morning at half price, so 360 dollars becomes 180 dollars.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      g.save(); g.translate(0, 16);
      // top lane: live chat
      text(g, 'chat: now', -125, -196, 8.5, C.umber, 'left');
      box(g, 130, -178, 64, 30, '🐘 live', BLU, 8.5);
      for (let i = 0; i < 3; i++) { const k = T < 0 ? 0 : ((T * 0.9 + i / 3) % 1); const p = lineMove(k, [-120, -178], [98, -178]); dot(g, p[0], p[1], 5, '#0078d4'); }
      // bottom lane: reports wait, then batch
      text(g, '20,000 reports', -125, -118, 8.5, C.umber, 'left');
      const packed = T < 0 ? 0 : seg(T, 0.6, 2.2);
      for (let i = 0; i < 8; i++) { const gone = packed > (i + 1) / 8; if (!gone) { rr(g, -125 + (i % 4) * 16, -104 + Math.floor(i / 4) * 16, 12, 12, 2); inkFill(g, '#d1d5db', 1); } }
      const kfile = T < 0 ? 0 : seg(T, 2.2, 3.6);
      tile(g, lineMove(kfile, [-30, -92], [10, -92])[0], -92, 'batch file', YEL, 62, 8.5);
      const night = T < 0 ? 0 : bump(T, 3.6, 4.0, 5.4, 5.8);
      faded(g, night, () => { text(g, '🌙', 80, -92, 20, C.ink); text(g, 'overnight', 80, -72, 8, C.muted); });
      const morning = T < 0 ? 0 : bump(T, 5.6, 6.0, 7.6, 8.0);
      faded(g, morning, () => { text(g, '☀️', 80, -92, 20, C.ink); tile(g, 150, -92, 'results', GRN, 56, 8.5); });
      // bill
      const half = T < 0 ? 0 : seg(T, 5.4, 6.2);
      tile(g, 60, -34, half < 1 ? 'reports $360' : 'reports $180', half < 1 ? RED : GRN, 92, 9);
      faded(g, T < 0 ? 0 : bump(T, 6.2, 6.6, 7.6, 8.0), () => pill(g, 150, -34, '50% off', OK, C.greenInk, 8.5));
      g.restore();
      person(g, S, -185, 1);
    },
  };

  /* ------------------------------------------ distillation: the teacher trains a student, the build pays back */
  SC['aic-distill-student'] = {
    dur: 8, width: 400,
    label: 'A large teacher model writes ten thousand examples for a small student model. The student is checked, then does the same narrow task for much less per day. The fifteen hundred dollar build pays back in about forty-eight days.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      g.save(); g.translate(0, 16);
      box(g, -110, -150, 70, 44, '🐘 teacher', BLU, 8.5);
      box(g, 60, -150, 70, 44, '🐇 student', GRN, 8.5);
      // examples flow from teacher to student
      for (let i = 0; i < 4; i++) { const k = T < 0 ? 0 : seg(T, 0.4 + i * 0.5, 1.8 + i * 0.5); if (k > 0 && k < 1) { const p = lineMove(k, [-72, -150], [24, -150]); tile(g, p[0], p[1], 'ticket → JSON', '#fff', 62, 7); } }
      text(g, '10,000 examples', -25, -184, 8, C.muted);
      faded(g, T < 0 ? 0 : bump(T, 3.0, 3.4, 7.6, 8.0), () => { text(g, '✓ passes the 500-ticket check', 60, -112, 8, C.greenInk); });
      // payback bar
      const grow = T < 0 ? 0 : seg(T, 3.6, 6.4);
      rr(g, -110, -68, 220, 14, 4); inkFill(g, '#f3f4f6', 1);
      rr(g, -110, -68, Math.max(0.1, 220 * grow), 14, 4); inkFill(g, grow >= 1 ? GRN : YEL, 1);
      text(g, 'build $1,500 paid back', -110, -74, 8, C.muted, 'left');
      text(g, `day ${Math.round(48 * grow)}`, 120, -57, 8.5, C.ink, 'left');
      faded(g, T < 0 ? 0 : bump(T, 6.4, 6.8, 7.6, 8.0), () => pill(g, 0, -20, '$38 → $6.86 a day', OK, C.greenInk, 8.5));
      g.restore();
      person(g, S, -185, 1);
    },
  };
})();
