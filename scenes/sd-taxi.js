// System Design: Mobile taxi booking (14 lessons).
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

  /* ------------------------------------------ overall: lose a ping vs book once */
  SC['tx-lose-vs-once'] = {
    dur: 8, width: 400,
    label: 'Some data is like a stream of postcards: if one GPS ping is lost, the next one arrives a second later and nobody minds. A booking is a signed letter: even if it is sent twice, it must count exactly once.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      text(g, 'GPS pings: losing one is fine', -60, -168, 8.5, C.muted); text(g, 'booking: exactly once', -60, -78, 8.5, C.muted);
      ln(g, -170, -140, 60, -140, 1.5, '#cbd5e1'); ln(g, -170, -50, 60, -50, 1.5, '#cbd5e1');
      for (let i = 0; i < 6; i++) { const t0 = (T < 0 ? 0 : T) + i * 1.3; const k = (t0 % 7.8) / 7.8 * (T < 0 ? 0 : 1); const lost = i === 2 && k > 0.45; const x = -170 + ((i * 40 + k * 230) % 230); if (lost) faded(g, 1 - seg(k, 0.45, 0.6), () => dot(g, x, -140 + seg(k, 0.45, 0.6) * 20, 5, '#f87171')); else dot(g, x, -140, 5, '#60a5fa'); }
      box(g, 100, -140, 56, 30, 'map', BLU);
      const s1 = T < 0 ? 0 : seg(T, 0.8, 2.4), s2 = T < 0 ? 0 : seg(T, 3.4, 5.0);
      if (s1 > 0 && s1 < 1) tile(g, -150 + s1 * 210, -50, 'book #42', YEL);
      if (s2 > 0 && s2 < 1) tile(g, -150 + s2 * 210, -50, 'book #42 (retry)', YEL);
      box(g, 110, -50, 70, 34, 'bookings', '#fef3c7');
      const n = T < 0 ? 0 : 1;
      text(g, n && T > 2.4 ? 'saved: 1' : '', 110, -20, 8.5, C.greenInk);
      faded(g, T < 0 ? 0 : seg(T, 5.0, 5.3) * (1 - seg(T, 7.4, 7.8)), () => pill(g, 110, -8 + 0, 'same id: still 1', OK, C.greenInk, 8.5));
      pointer(g, S, -180, 1, [34, -60], T < 0 ? 0 : Math.max(bump(T, 0.5, 0.8, 1.0, 1.3), bump(T, 3.1, 3.4, 3.6, 3.9)));
    },
  };

  /* ------------------------------------------ rider and driver apps */
  SC['tx-two-apps'] = {
    dur: 8, width: 400,
    label: 'Two apps look at the same trip. The rider app asks for a car and watches it come. The driver app stays switched on all shift, waiting for new jobs to pop up.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 0, -120, 80, 40, 'Trip #7', YEL, 9);
      phone(g, -120, -40, T > 3.4 ? 'car: 2 min' : T > 0.4 ? 'finding…' : 'Book', T > 3.4 ? OK : '#e0f2fe');
      phone(g, 120, -40, T > 1.6 && T < 3.4 ? 'New job!' : T >= 3.4 ? 'go to rider' : 'online', T > 1.6 && T < 3.4 ? YEL : '#e0f2fe');
      arrow(g, [[-96, -90], [-42, -116]], { k: T < 0 ? 0 : seg(T, 0.4, 1.2), col: '#2563eb', lw: 1.8 });
      arrow(g, [[42, -116], [96, -90]], { k: T < 0 ? 0 : seg(T, 1.2, 1.8), col: '#f59e0b', lw: 1.8 });
      arrow(g, [[96, -100], [42, -126]], { k: T < 0 ? 0 : seg(T, 2.6, 3.2), col: '#16a34a', lw: 1.8 });
      arrow(g, [[-42, -126], [-96, -100]], { k: T < 0 ? 0 : seg(T, 3.2, 3.6), col: '#16a34a', lw: 1.8 });
      faded(g, 0.5 + 0.5 * Math.sin(S.t * 4), () => text(g, '● connected all shift', 120, -130, 7.5, C.greenInk));
      pointer(g, S, -175, 1, [34, -70], T < 0 ? 0 : bump(T, 0.2, 0.5, 0.8, 1.1));
      pointer(g, S, 175, -1, [34, -70], T < 0 ? 0 : bump(T, 2.3, 2.6, 2.9, 3.2));
    },
  };

  /* ------------------------------------------ many countries: one app, many settings */
  SC['tx-countries'] = {
    dur: 9, width: 400,
    label: 'One app works in many countries by swapping a settings card, not the code. Malaysia shows RM and Malay, India shows rupees and Hindi, the UK shows pounds and English.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const C3 = [['Malaysia', 'RM 12', 'Selamat datang', '#fee2e2'], ['India', '₹ 250', 'नमस्ते', '#ffedd5'], ['UK', '£ 8', 'Welcome', '#dbeafe']];
      const i = T < 0 ? 0 : Math.min(2, Math.floor(T / 3)), loc = T < 0 ? 0 : T - i * 3;
      const sw = T < 0 ? 1 : seg(loc, 0.2, 0.8);
      phone(g, 0, -20, '', '#fff', 90, 150);
      text(g, C3[i][2], 0, -130, 9, C.ink); text(g, 'fare', 0, -100, 8, C.muted); text(g, C3[i][1], 0, -80, 14, C.greenInk);
      C3.forEach((c, j) => { const on = j === i; rr(g, -180, -160 + j * 40, 90, 30, 4); inkFill(g, on ? c[3] : '#f9fafb', on ? 1.6 : 1); text(g, c[0], -135, -141 + j * 40, 8.5, on ? C.ink : C.muted); });
      arrow(g, [[-88, -145 + i * 40], [-48, -110]], { k: sw, col: '#9ca3af', lw: 1.6 });
      text(g, 'same code', 0, 16, 8.5, C.muted);
      pointer(g, S, 150, -1, [36, -90], T < 0 ? 0 : bump(loc, 0.1, 0.4, 0.8, 1.2));
    },
  };

  /* ------------------------------------------ architecture: two roads */
  SC['tx-two-roads'] = {
    dur: 8, width: 400,
    label: 'Location and trips take different roads. Thousands of tiny location pings race down a fast lane into quick memory. Fewer, precious trip records go the careful road into the database.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tt = T < 0 ? 0 : T;
      rr(g, -120, -150, 200, 26, 4); inkFill(g, '#f1f5f9', 1.2); text(g, 'fast lane', -120, -156, 8, C.muted, 'left');
      rr(g, -120, -70, 200, 26, 4); inkFill(g, '#fef3c7', 1.2); text(g, 'careful road', -120, -76, 8, C.muted, 'left');
      for (let i = 0; i < 12; i++) { const x = -115 + ((i * 16 + tt * 120) % 190); dot(g, x, -137, 3.5, '#60a5fa'); }
      for (let i = 0; i < 2; i++) { const x = -100 + ((i * 90 + tt * 30) % 160); tile(g, x, -57, 'trip', YEL, 34); }
      box(g, 130, -137, 80, 34, 'memory cache', BLU, 8);
      box(g, 130, -57, 80, 34, 'database', '#fde68a', 8);
      text(g, 'many, small, short-lived', 130, -104, 7.5, '#2563eb'); text(g, 'few, must never be lost', 130, -24, 7.5, C.amber);
      person(g, S, -165, 1);
    },
  };

  /* ------------------------------------------ what breaks: plan B for each part */
  SC['tx-breaks'] = {
    dur: 8.4, width: 400,
    label: 'Plan for each part breaking. If the map service fails, show the last known car position. If payments are down, keep the ride going and charge later. Decide this before it happens.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const parts = [['maps', 'show last position'], ['payments', 'charge later (queue)'], ['push', 'app polls instead']];
      const ph = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.8)), loc = T < 0 ? 0 : T - ph * 2.8;
      parts.forEach(([n, fb], i) => {
        const y = -150 + i * 46;
        const broke = ph > i || (ph === i && loc > 0.6);
        box(g, -120, y, 90, 34, n, broke ? RED : BLU, 9);
        if (ph === i && loc > 0.6) { faded(g, seg(loc, 0.6, 0.9), () => { ln(g, -150, y - 10, -140, y + 4, 2, C.redInk); ln(g, -140, y + 4, -132, y - 6, 2, C.redInk); }); }
        if (broke) { arrow(g, [[-72, y], [-30, y]], { k: ph === i ? seg(loc, 0.9, 1.4) : 1, col: '#16a34a', lw: 1.6 }); faded(g, ph === i ? seg(loc, 1.3, 1.6) : 1, () => tile(g, 40, y, fb, OK)); }
      });
      pointer(g, S, 160, -1, [40, -96], ph >= 0 ? bump(loc, 0.9, 1.2, 2.2, 2.6) : 0);
    },
  };

  /* ------------------------------------------ AI inside the app: suggest, person confirms */
  SC['tx-ai-suggest'] = {
    dur: 8, width: 400,
    label: 'AI in the app is a helpful assistant, not the boss. It guesses "Airport, Terminal 1?" from your calendar, but you tap Confirm. Nothing is booked until a person says yes.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      phone(g, 0, -20, '', '#fff', 100, 150);
      text(g, 'Where to?', 0, -150, 9, C.ink);
      const sug = T < 0 ? 0 : seg(T, 0.8, 1.6) * (1 - seg(T, 7.2, 7.6)), tap = T < 0 ? 0 : seg(T, 3.4, 3.7), done = T > 3.7 && T < 7.4;
      faded(g, sug, () => { rr(g, -40, -136, 80, 24, 4); g.save(); g.setLineDash([3, 3]); inkFill(g, PUR, 1.2); g.restore(); text(g, 'Airport T1?', 0, -120, 8.5, '#6d28d9'); });
      rr(g, -30, -80, 60, 22, 5); inkFill(g, done ? '#4ade80' : '#e5e7eb', 1.2); text(g, done ? 'Booked ✓' : 'Confirm', 0, -65, 8.5, C.ink);
      bot(g, S, -140, 1, T < 0 ? 0 : bump(T, 0.6, 0.9, 1.8, 2.2), [44, -100]);
      pointer(g, S, 120, -1, [52, -76], T < 0 ? 0 : bump(T, 2.8, 3.3, 4.0, 4.4));
      faded(g, done ? 1 : 0, () => text(g, 'the person decides', 0, 16, 8.5, C.greenInk));
    },
  };

  /* ------------------------------------------ design lab: change only what the problem touches */
  SC['tx-lab'] = {
    dur: 8, width: 400,
    label: 'In a design lab you get a new problem card, such as "airport pickup queues". You do not redraw everything: you find the one part it touches, change that, and leave the rest alone.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      board(g);
      function board(g) { rr(g, -180, -170, 250, 150, 5); inkFill(g, '#fff', 1.4); }
      const parts = [[-130, -140, 'apps'], [-40, -140, 'trips'], [40, -140, 'pay'], [-130, -70, 'location'], [-40, -70, 'matching'], [40, -70, 'push']];
      const hit = T < 0 ? 0 : seg(T, 2.6, 3.2) * (1 - seg(T, 7.2, 7.7));
      parts.forEach(([x, y, n], i) => box(g, x, y, 62, 30, i === 4 && hit > 0.3 ? 'matching + queue' : n, i === 4 && hit > 0.3 ? YEL : '#f8fafc', i === 4 && hit > 0.3 ? 7.5 : 8.5));
      const card = T < 0 ? 0 : seg(T, 0.4, 1.4) * (1 - seg(T, 7.2, 7.7));
      faded(g, card, () => { rr(g, 92, -168, 100, 40, 4); inkFill(g, '#fef3c7', 1.3); text(g, 'new: airport', 142, -152, 8, C.amber); text(g, 'pickup queue', 142, -138, 8, C.amber); });
      arrow(g, [[100, -130], [-8, -78]], { k: T < 0 ? 0 : seg(T, 1.6, 2.6) * (1 - seg(T, 7.2, 7.7)), col: C.amber, lw: 1.8 });
      faded(g, hit, () => text(g, 'only one box changes', -55, -6, 8.5, C.greenInk));
      pointer(g, S, 150, -1, [40, -88], T < 0 ? 0 : bump(T, 1.4, 1.8, 3.0, 3.4));
    },
  };

  /* ------------------------------------------ live location: newest only */
  SC['tx-latest'] = {
    dur: 8, width: 400,
    label: 'For live location you only care where the car is now. Each new ping wipes the old one off the board, so the board stays tiny and fast: one line per driver.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -60, -170, 150, 90, 5); inkFill(g, '#fff', 1.4); text(g, 'memory: latest only', 15, -156, 8.5, C.muted);
      const pos = ['3.139, 101.68', '3.141, 101.69', '3.144, 101.70', '3.146, 101.71'];
      const i = T < 0 ? 0 : Math.min(3, Math.floor(T / 1.8)), loc = T < 0 ? 0 : T - i * 1.8;
      text(g, 'driver 7:', -50, -126, 8.5, C.ink, 'left');
      faded(g, T < 0 ? 1 : seg(loc, 0.5, 0.9), () => text(g, pos[i], 30, -110, 9, '#2563eb'));
      if (i > 0 && loc < 0.6) faded(g, 1 - seg(loc, 0.1, 0.5), () => { text(g, pos[i - 1], 30, -110, 9, C.muted); ln(g, -10, -114, 70, -114, 1.5, C.redInk); });
      if (T >= 0) { const k = seg(loc, 0, 0.5); dot(g, -150 + k * 90, -120 - Math.sin(Math.PI * k) * 20, 5, '#60a5fa'); }
      phone(g, -160, -20, 'driver', BLU, 36, 64);
      // car on the road
      ln(g, -190, -8, 190, -8, 1, '#e5e7eb');
      const cx = -10 + (T < 0 ? 0 : seg(T, 0, 7.4)) * 120 - (T < 0 ? 0 : seg(T, 7.4, 8)) * 120;
      rr(g, cx, -30, 44, 18, 6); inkFill(g, YEL, 1.3); dot(g, cx + 10, -10, 5, C.ink); dot(g, cx + 34, -10, 5, C.ink);
      person(g, S, 170, -1);
    },
  };

  /* ------------------------------------------ payments: idempotency key */
  SC['tx-idem'] = {
    dur: 8, width: 400,
    label: 'Paying over a shaky network: the first try times out, so the app tries again. Both tries carry the same ticket number (idempotency key), so the bank sees "already paid" and charges only once.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      phone(g, -125, -20, 'Pay RM 18', '#e0f2fe', 54);
      box(g, 120, -100, 80, 50, '', '#fef3c7'); text(g, 'payments', 120, -110, 8.5, C.amber);
      const charged = T >= 0 && T > 1.6 ? 1 : 0;
      text(g, `charged: ${charged}×`, 120, -92, 9, C.ink);
      const a = T < 0 ? 0 : seg(T, 0.6, 1.6), b = T < 0 ? 0 : seg(T, 3.6, 4.6);
      if (a > 0 && a < 1) tile(g, -110 + a * 190, -110, 'key: abc', YEL);
      // the reply gets lost
      if (T > 1.6 && T < 3.0) { const k = seg(T, 1.6, 2.6); faded(g, 1 - seg(T, 2.4, 2.8), () => tile(g, 80 - k * 100, -60 + k * 20, 'ok', OK, 26)); if (T > 2.3) xMark(g, -10, -50, seg(T, 2.3, 2.6)); }
      faded(g, T < 0 ? 0 : bump(T, 2.6, 2.9, 3.3, 3.6), () => pill(g, -60, -160, 'timeout… retry', RED, C.redInk, 8.5));
      if (b > 0 && b < 1) tile(g, -110 + b * 190, -110, 'key: abc (again)', YEL);
      faded(g, T < 0 ? 0 : seg(T, 4.6, 5.0) * (1 - seg(T, 7.4, 7.8)), () => { pill(g, 120, -160, 'seen abc: already paid', OK, C.greenInk, 8.5); tickBadge(g, -125, -110, 1); });
      pointer(g, S, -185, 1, [40, -70], T < 0 ? 0 : Math.max(bump(T, 0.3, 0.6, 0.8, 1.1), bump(T, 3.3, 3.6, 3.8, 4.1)));
    },
  };

  /* ------------------------------------------ surge pricing: the see-saw */
  SC['tx-surge'] = {
    dur: 8, width: 400,
    label: 'Surge pricing is a see-saw of riders and drivers. When many more people want rides than there are cars, the price meter creeps up, but never past a capped line.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const riders = T < 0 ? 2 : 2 + Math.round(seg(T, 0.5, 3.5) * 6 * (1 - seg(T, 6.4, 7.6)));
      const tilt = (riders - 2) / 6;
      const ang = -0.25 * tilt;
      g.save(); g.translate(-80, -40); g.rotate(-ang);
      rr(g, -90, -4, 180, 8, 3); inkFill(g, C.wood, 1.3);
      for (let i = 0; i < riders; i++) dot(g, -80 + i * 10, -12, 4.5, '#f97316');
      for (let i = 0; i < 2; i++) { rr(g, 50 + i * 18, -18, 16, 10, 3); inkFill(g, YEL, 1); }
      g.restore();
      poly(g, [[-90, -36], [-70, -36], [-80, -10]], true); inkFill(g, '#9ca3af', 1.2); ln(g, -80, -10, -80, 0, 2);
      text(g, 'riders', -150, -80, 8, '#c2410c'); text(g, 'cars', -10, -80, 8, C.amber);
      // meter
      rr(g, 80, -160, 30, 140, 4); inkFill(g, '#fff', 1.3);
      const lvl = 1 + 0.5 * tilt;
      const h = (lvl - 1) / 0.6 * 120;
      rr(g, 84, -24 - h, 22, h + 0.01, 2); if (h > 1) inkFill(g, '#fca5a5', 1);
      ln(g, 74, -24 - 0.5 / 0.6 * 120, 116, -24 - 0.5 / 0.6 * 120, 2, C.redInk); text(g, 'cap ×1.5', 140, -120, 8, C.redInk);
      text(g, `×${lvl.toFixed(1)}`, 95, -170, 10, C.ink);
      person(g, S, 170, -1);
    },
  };

  /* ------------------------------------------ matching: one lock per driver */
  SC['tx-lock'] = {
    dur: 8, width: 400,
    label: 'Matching is like grabbing the last seat. The first rider to reach the driver puts a lock on them. A second rider a moment later finds it locked and is offered another car.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -30, -60, 60, 26, 8); inkFill(g, YEL, 1.4); dot(g, -16, -32, 6, C.ink); dot(g, 16, -32, 6, C.ink); text(g, 'Driver 7', 0, -45, 8, C.ink);
      const l = T < 0 ? 0 : seg(T, 1.4, 1.8) * (1 - seg(T, 7.0, 7.4));
      if (l > 0) faded(g, l, () => lock(g, 0, -90, 1));
      const a = T < 0 ? 0 : seg(T, 0.4, 1.4), b = T < 0 ? 0 : seg(T, 1.0, 2.2);
      arrow(g, [[-130, -110], [-20, -86]], { k: a * (1 - seg(T, 7.0, 7.4)), col: '#16a34a', lw: 2 });
      arrow(g, [[130, -110], [40, -96]], { k: b * (1 - seg(T, 3.6, 4.0)), col: C.redInk, lw: 2 });
      faded(g, T < 0 ? 0 : seg(T, 2.2, 2.5) * (1 - seg(T, 3.8, 4.1)), () => { xMark(g, 50, -110, 1); pill(g, 120, -160, 'taken: offer another car', RED, C.redInk, 8.5); });
      faded(g, T < 0 ? 0 : seg(T, 1.8, 2.1) * (1 - seg(T, 7.0, 7.4)), () => pill(g, -110, -160, 'locked for rider A', OK, C.greenInk, 8.5));
      pointer(g, S, -160, 1, [40, -96], T < 0 ? 0 : bump(T, 0.2, 0.5, 1.6, 2.0));
      pointer(g, S, 160, -1, [40, -96], T < 0 ? 0 : bump(T, 0.8, 1.1, 2.4, 2.8));
    },
  };

  /* ------------------------------------------ trip state machine */
  SC['tx-states'] = {
    dur: 8.4, width: 400,
    label: 'A trip is a board game with fixed squares: requested, accepted, arriving, on trip, done. The token only moves forward one square at a time; trying to jump straight to "done" is refused.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = ['requested', 'accepted', 'arriving', 'on trip', 'done'];
      st.forEach((s, i) => { const x = -160 + i * 78; box(g, x, -140, 68, 30, s, '#f8fafc', 8); if (i < 4) arrow(g, [[x + 35, -140], [x + 43, -140]], { col: '#9ca3af', lw: 1.4 }); });
      const pos = T < 0 ? 0 : T < 2.4 ? seg(T, 0.6, 1.2) : T < 4.6 ? 1 + seg(T, 4.0, 4.6) : 2 + seg(T, 4.6, 5.2) + seg(T, 5.6, 6.2) + seg(T, 6.6, 7.2) * 0;
      const p = Math.min(4, pos);
      const x = -160 + p * 78;
      circle(g, x, -166, 9); inkFill(g, '#f97316', 1.3);
      const skip = T < 0 ? 0 : bump(T, 2.4, 2.8, 3.4, 3.8);
      if (skip > 0) { arrow(g, [[-82, -166], [-82 + 230 * skip, -184]], { col: C.redInk, lw: 1.6 }); }
      faded(g, T < 0 ? 0 : bump(T, 2.9, 3.1, 3.7, 4.0), () => { xMark(g, 152, -184, 1); pill(g, 80, -80, 'cannot skip to done', RED, C.redInk, 8.5); });
      faded(g, T < 0 ? 0 : seg(T, 6.2, 6.5) * (1 - seg(T, 7.8, 8.2)), () => pill(g, 140, -100, 'trip complete', OK, C.greenInk, 8.5));
      person(g, S, -20, 1, stand(point(breathe(REST(), S.t), [30, -80], 0)));
    },
  };

  /* ------------------------------------------ push notifications: the doorbell */
  SC['tx-push'] = {
    dur: 8, width: 400,
    label: 'A push notification is a doorbell, not the parcel. It only says "something changed". The app then opens the door and asks the server for the real, latest trip status.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 120, -110, 80, 50, '', '#fef3c7'); text(g, 'server', 120, -120, 8.5, C.amber); text(g, 'trip: arriving', 120, -100, 8.5, C.ink);
      phone(g, -100, -20, T > 4.2 && T < 7.6 ? 'arriving, 2 min' : T > 1.4 && T < 7.6 ? '🔔 changed' : 'trip', T > 4.2 && T < 7.6 ? OK : '#e0f2fe', 64, 110);
      const ring = T < 0 ? 0 : bump(T, 0.6, 0.8, 1.4, 1.8);
      faded(g, ring, () => { sparks(g, -100, -140, seg(T, 0.6, 1.4), 22, 8, C.amber); pill(g, 10, -170, 'ding: "something changed"', YEL, C.amber, 8.5); });
      arrow(g, [[-64, -90], [76, -112]], { k: T < 0 ? 0 : seg(T, 2.4, 3.2) * (1 - seg(T, 7.4, 7.8)), col: '#2563eb', lw: 1.8 });
      arrow(g, [[76, -96], [-64, -76]], { k: T < 0 ? 0 : seg(T, 3.4, 4.2) * (1 - seg(T, 7.4, 7.8)), col: '#16a34a', lw: 1.8 });
      faded(g, T < 0 ? 0 : seg(T, 2.4, 2.7) * (1 - seg(T, 7.4, 7.8)), () => text(g, 'GET /trip/7', 10, -120, 8, '#2563eb'));
      pointer(g, S, -170, 1, [40, -70], T < 0 ? 0 : bump(T, 1.8, 2.2, 2.6, 3.0));
    },
  };

  /* ------------------------------------------ mock interview: four steps */
  SC['tx-interview'] = {
    dur: 8.4, width: 400,
    label: 'In a design interview, walk four steps: agree the scope, sketch the big boxes, go deep on one hard part, then name the trade-offs. The interviewer follows along on the board.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -120, -170, 200, 120, 5); inkFill(g, '#fff', 1.5);
      const steps = ['1. scope: riders, drivers, 1 city', '2. sketch: apps → API → trips', '3. deep: matching + locks', '4. trade-offs: speed vs cost'];
      const n = T < 0 ? 0 : Math.min(4, Math.floor(seg(T, 0.4, 7.2) * 4 + 0.999));
      steps.forEach((s, i) => { if (i < n) { text(g, s, -110, -146 + i * 24, 8.5, C.ink, 'left'); tickBadge(g, 66, -150 + i * 24, i < n - 1 || T > 7.2 ? 1 : seg(T, 0.4 + i * 1.7, 1.0 + i * 1.7), 6); } });
      pointer(g, S, 110, -1, [46, -110], T < 0 ? 0 : bump(T, 0.3, 0.7, 7.4, 8.0));
      person(g, S, -170, 1, null, '#475569');
    },
  };
})();
