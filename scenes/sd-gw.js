// System Design: LLM gateway (9 lessons; routing-and-failover is sd-llm-routing.js).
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
  const gate = (g, x, y, h = 110, lbl = 'gateway') => { rr(g, x - 22, y - h, 44, h, 4); inkFill(g, '#e0e7ff', 1.6); text(g, lbl, x, y - h - 8, 8.5, '#4338ca'); };

  /* ------------------------------------------ overall: one front door */
  SC['gw-front-door'] = {
    dur: 8, width: 400,
    label: 'An LLM gateway is the one front door for every app. Each request is checked (who are you?), counted (how many tokens?) and then sent to the right model.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const apps = ['chat app', 'search', 'support'];
      apps.forEach((n, i) => box(g, -115, -150 + i * 46, 70, 30, n, '#f8fafc', 8.5));
      gate(g, 0, -20, 140);
      ['who?', 'count', 'route'].forEach((n, i) => text(g, n, 0, -130 + i * 34, 7.5, C.ink));
      ['GPT-4o', 'mini'].forEach((n, i) => box(g, 140, -130 + i * 56, 64, 34, n, PUR, 8.5));
      for (let j = 0; j < 3; j++) { const t0 = 0.4 + j * 1.8; if (T < t0 || T > t0 + 1.8) continue; const k = seg(T, t0, t0 + 1.6); const a = [-78, -150 + j * 46], m = [0, -90], b = [106, j === 1 ? -74 : -130]; const p = k < 0.5 ? lineMove(k * 2, a, m) : lineMove((k - 0.5) * 2, m, b); dot(g, p[0], p[1], 6, '#f59e0b'); if (k > 0.45 && k < 0.6) tickBadge(g, 34, -150, 1, 7); }
      person(g, S, -185, 1);
    },
  };

  /* ------------------------------------------ token limits: buckets per team */
  SC['gw-token-bucket'] = {
    dur: 8, width: 400,
    label: 'Each team gets a bucket of tokens per minute. One team sending a giant request empties its own bucket and has to wait, but the other team\'s bucket is untouched.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const drain = T < 0 ? 0 : seg(T, 0.8, 2.4) * (1 - seg(T, 6.4, 7.6));
      [['Team A', -90, drain], ['Team B', 60, T < 0 ? 0 : seg(T, 3.0, 3.6) * 0.15 * (1 - seg(T, 6.4, 7.6))]].forEach(([n, x, d]) => {
        poly(g, [[x - 34, -140], [x + 34, -140], [x + 26, -40], [x - 26, -40]], true); inkFill(g, '#fff', 1.5);
        const lvl = 1 - d, h = 92 * lvl;
        rr(g, x - 26 + 2, -42 - h, 48, h + 0.01, 2); if (h > 1) inkFill(g, '#93c5fd', 0.8);
        text(g, n, x, -150, 9, C.ink); text(g, `${Math.round(lvl * 10)}k tokens`, x, -24, 8, C.muted);
      });
      faded(g, T < 0 ? 0 : bump(T, 0.4, 0.7, 1.8, 2.2), () => tile(g, -90, -170, 'huge prompt: 10k', YEL));
      faded(g, T < 0 ? 0 : seg(T, 2.6, 3.0) * (1 - seg(T, 6.2, 6.6)), () => pill(g, -90, -90, '429: wait a minute', RED, C.redInk, 8.5));
      faded(g, T < 0 ? 0 : seg(T, 3.6, 4.0) * (1 - seg(T, 6.2, 6.6)), () => pill(g, 60, -186, 'B still fine', OK, C.greenInk, 8.5));
      faded(g, T < 0 ? 0 : seg(T, 6.6, 7.0) * (1 - seg(T, 7.6, 8.0)), () => text(g, 'refills every minute', -15, 14, 8.5, '#2563eb'));
      person(g, S, -175, 1); person(g, S, 165, -1, null, '#475569');
    },
  };

  /* ------------------------------------------ semantic cache: same meaning */
  SC['gw-meaning-cache'] = {
    dur: 8.4, width: 400,
    label: 'A semantic cache matches by meaning, not exact words. "How do I reset my password?" and "forgot my password, help" mean the same thing, so the second one reuses the saved answer.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 130, -130, 70, 40, 'model', PUR, 9);
      box(g, 20, -50, 90, 36, 'meaning cache', BLU, 8.5);
      const a = T < 0 ? 0 : seg(T, 0.4, 3.0), b = T < 0 ? 0 : seg(T, 4.2, 5.2);
      if (a > 0 && a < 1) { const p = lineMove(Math.min(1, a * 1.4), [-100, -150], [94, -140]); tile(g, p[0], p[1], 'reset my password?', YEL); }
      if (a > 0.7) faded(g, 1 - seg(T, 7.8, 8.3), () => text(g, 'saved: reset answer', 20, -20, 8, '#2563eb'));
      if (b > 0 && b < 1) { const p = lineMove(b, [-100, -110], [-30, -56]); tile(g, p[0], p[1], 'forgot password, help', '#fef3c7'); }
      faded(g, T < 0 ? 0 : seg(T, 5.2, 5.5) * (1 - seg(T, 7.8, 8.3)), () => { pill(g, -60, -170, 'meaning match 0.94: reuse', OK, C.greenInk, 8.5); tickBadge(g, 20, -80, 1, 7); });
      pointer(g, S, -180, 1, [36, -100], T < 0 ? 0 : Math.max(bump(T, 0.1, 0.4, 0.6, 0.9), bump(T, 3.9, 4.2, 4.4, 4.7)));
    },
  };

  /* ------------------------------------------ safety: badges, not keys */
  SC['gw-no-keys'] = {
    dur: 8, width: 400,
    label: 'Apps show their badge (their identity) at the gateway, like staff at a door. Only the gateway holds the model key, locked in its safe, so no app can leak it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      gate(g, 20, -20, 140);
      rr(g, 110, -90, 56, 50, 4); inkFill(g, '#9ca3af', 1.5); lock(g, 138, -66, 1); text(g, 'model key', 138, -100, 8, C.muted);
      const k = T < 0 ? 0 : seg(T, 0.4, 1.8);
      faded(g, T < 0 ? 1 : 1 - seg(T, 6.8, 7.4), () => { rr(g, -100 + k * 70, -110, 30, 20, 3); inkFill(g, '#bfdbfe', 1.2); text(g, 'ID', -85 + k * 70, -96, 8, '#1d4ed8'); });
      faded(g, T < 0 ? 0 : seg(T, 1.8, 2.1) * (1 - seg(T, 6.8, 7.2)), () => { tickBadge(g, 56, -130, 1, 8); pill(g, 20, -40, 'badge ok: forwarded', OK, C.greenInk, 8); });
      faded(g, T < 0 ? 0 : bump(T, 3.4, 3.7, 5.6, 6.0), () => { tile(g, -110, -150, 'sk-123… in app code', RED, 110, 7.5); ln(g, -165, -150, -55, -150, 2, C.redInk); });
      faded(g, T < 0 ? 0 : bump(T, 3.8, 4.1, 5.6, 6.0), () => text(g, 'never hand keys to apps', -110, -170, 8, C.redInk));
      pointer(g, S, -150, 1, [40, -100], T < 0 ? 0 : bump(T, 0.2, 0.5, 1.6, 2.0));
    },
  };

  /* ------------------------------------------ observability: meters per team */
  SC['gw-meter'] = {
    dur: 8, width: 400,
    label: 'The gateway puts an electricity meter on every team. Each request adds its tokens to that team\'s meter, and at the end of the month each team pays for what it used.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const teams = [['Chat', 0.9], ['Search', 0.4], ['Support', 0.65]];
      const run = T < 0 ? 0 : seg(T, 0.4, 4.6);
      teams.forEach(([n, r], i) => {
        const x = -130 + i * 90;
        rr(g, x - 30, -150, 60, 60, 6); inkFill(g, '#fff', 1.4);
        const v = Math.round(r * 2400 * run);
        text(g, String(v).padStart(4, '0'), x, -114, 12, C.ink); text(g, 'tokens', x, -100, 7, C.muted); text(g, n, x, -160, 8.5, C.ink);
        faded(g, T < 0 ? 0 : seg(T, 5.0 + i * 0.3, 5.4 + i * 0.3) * (1 - seg(T, 7.4, 7.8)), () => { rr(g, x - 26, -76, 52, 36, 3); inkFill(g, '#fef3c7', 1.2); text(g, 'bill', x, -62, 7.5, C.amber); text(g, `$${Math.round(r * 24)}`, x, -48, 9, C.ink); });
        for (let j = 0; j < 2; j++) { const t0 = (j * 1.1 + i * 0.4) % 2.2; const k = T < 0 || T > 4.6 ? 0 : ((T + t0) % 2.2) / 2.2; if (k > 0) dot(g, x + 22, -190 + k * 38, 3.5, '#f59e0b'); }
      });
      pointer(g, S, 165, -1, [40, -96], T < 0 ? 0 : bump(T, 4.8, 5.2, 6.8, 7.2));
    },
  };

  /* ------------------------------------------ multi-tenant: plans */
  SC['gw-plans'] = {
    dur: 8.4, width: 400,
    label: 'On a shared platform, each team carries a plan card. The gold plan may use the big model with a high limit; the basic plan gets the small model and a lower limit. The gateway reads the card.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      gate(g, 0, -20, 140);
      box(g, 130, -140, 70, 34, 'big model', PUR, 8.5); box(g, 130, -70, 70, 34, 'small model', '#f3e8ff', 8.5);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      const cards = [['Gold plan', '#fde68a', 'limit 100k/min'], ['Basic plan', '#e5e7eb', 'limit 10k/min']];
      if (ph >= 0) {
        const k = seg(loc, 0.3, 1.4);
        rr(g, -150 + k * 110, -130, 60, 38, 4); inkFill(g, cards[ph][1], 1.3); text(g, cards[ph][0], -120 + k * 110, -114, 8, C.ink);
        arrow(g, [[24, -100], [94, ph === 0 ? -140 : -70]], { k: seg(loc, 1.6, 2.4) * (1 - seg(loc, 3.6, 4.0)), col: '#7c3aed', lw: 1.8 });
        faded(g, seg(loc, 2.4, 2.7) * (1 - seg(loc, 3.6, 4.0)), () => text(g, cards[ph][2], 130, ph === 0 ? -112 : -42, 8, C.muted));
      }
      pointer(g, S, -175, 1, [40, -100], ph >= 0 ? bump(loc, 0.1, 0.4, 1.2, 1.6) : 0);
    },
  };

  /* ------------------------------------------ streaming: words as they come */
  SC['gw-stream'] = {
    dur: 8, width: 400,
    label: 'Without streaming you stare at a blank screen until the whole answer is ready. With streaming the first words show in half a second and keep flowing, so it feels much faster even if it ends at the same time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const words = 'Your parcel ships today and arrives on Friday.'.split(' ');
      text(g, 'no streaming', -95, -168, 8.5, C.muted); text(g, 'streaming', 75, -168, 8.5, C.greenInk);
      rr(g, -165, -156, 150, 70, 5); inkFill(g, '#fff', 1.3); rr(g, 5, -156, 150, 70, 5); inkFill(g, '#fff', 1.3);
      const full = T > 5.0 && T < 7.6;
      const shown = T < 0 ? 0 : Math.min(words.length, Math.floor(seg(T, 0.5, 5.0) * words.length + (T > 0.5 ? 1 : 0))) * (T < 7.6 ? 1 : 0);
      const wrap = (ws, x, y) => { let line = '', ly = y; ws.forEach((w) => { if ((line + w).length > 22) { text(g, line, x, ly, 8.5, C.ink, 'left'); line = ''; ly += 14; } line += w + ' '; }); text(g, line, x, ly, 8.5, C.ink, 'left'); };
      if (full) wrap(words, -157, -136); else if (T > 0.2 && T < 5) text(g, '…', -95, -118, 12, C.muted);
      wrap(words.slice(0, shown), 13, -136);
      text(g, `t = ${T < 0 ? '0.0' : Math.min(5, T).toFixed(1)} s`, -10, -66, 8.5, C.muted);
      person(g, S, -186, 1); person(g, S, 180, -1);
    },
  };

  /* ------------------------------------------ rollout: the dial */
  SC['gw-canary'] = {
    dur: 9, width: 400,
    label: 'A new model version is rolled out with a dial: send 5% of requests to it first, watch the scores, then 50%, then everyone. If anything looks wrong, turn the dial back.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const share = T < 0 ? 0.05 : T < 3 ? 0.05 : T < 6 ? 0.05 + 0.45 * seg(T, 3, 3.6) : 0.5 + 0.5 * seg(T, 6, 6.6);
      box(g, 120, -140, 70, 34, 'v1', '#f1f5f9', 9); box(g, 120, -70, 70, 34, 'v2 (new)', PUR, 9);
      gate(g, -20, -40, 110);
      for (let i = 0; i < 10; i++) { const k = T < 0 ? 0 : ((T * 0.8 + i * 0.1) % 1); const toNew = (i / 10) < share; const p = k < 0.5 ? lineMove(k * 2, [-170, -95], [-20, -95]) : lineMove((k - 0.5) * 2, [-20, -95], [84, toNew ? -70 : -140]); if (T >= 0) dot(g, p[0], p[1], 4, toNew ? '#7c3aed' : '#94a3b8'); }
      circle(g, -120, -150, 22); inkFill(g, '#fff', 1.4);
      const a = Math.PI * (0.75 + share * 1.5); ln(g, -120, -150, -120 + Math.cos(a) * 16, -150 + Math.sin(a) * 16, 2.4, '#7c3aed');
      text(g, `${Math.round(share * 100)}% to v2`, -120, -116, 8.5, '#6d28d9');
      [2.4, 5.4, 8.2].forEach((t0, i) => { if (T > t0) tickBadge(g, 166, -96 + 0 * i, 1, 6); });
      pointer(g, S, -180, 1, [44, -110], T < 0 ? 0 : Math.max(bump(T, 2.6, 3.0, 3.6, 4.0), bump(T, 5.6, 6.0, 6.6, 7.0)));
    },
  };

  /* ------------------------------------------ design interview */
  SC['gw-interview'] = {
    dur: 8.4, width: 400,
    label: 'Designing an LLM gateway in an interview: cover who may call it, the limits, routing and failover, and cost tracking, then go deep on whichever one matters most.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      tickBoard(g, T, -130, -176, 210, ['access: identity, no raw keys', 'limits: tokens per team', 'routing + failover', 'cost: meter per team', 'deep: semantic cache'], 0.4, 1.4, '');
      pointer(g, S, 120, -1, [46, -110], T < 0 ? 0 : bump(T, 0.3, 0.7, 7.4, 8.0));
      person(g, S, -170, 1, null, '#475569');
    },
  };
})();
