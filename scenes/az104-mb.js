// AZ-104 monitor and backup: alerts + action groups, restore, KQL, Network
// Watcher, metrics vs logs, vaults + policies, Site Recovery.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, label, cloud, server } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const rows = (T, t0, dt, n) => (T < 0 ? 0 : Math.max(0, Math.min(n, Math.floor((T - t0) / dt) + 1)));
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); };
  const presenter = (g, S, x, sx, pose) => fig(g, stand(pose), x, 0, { sx, wave: S.wave, wt: S.wt });

  /* --------------------------------------- alerts: the noisy class */
  SC['az104-alert-rule'] = {
    dur: 7.6, width: 400,
    label: 'An alert rule is like a teacher watching the class: if it is too noisy for five minutes, the rule fires. The action group is the list of who to tell: email the head teacher, text the parent, open a ticket.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let noise = 0.3, fired = 0, n = 0;
      if (T >= 0) { noise = 0.3 + 0.6 * E.sm(seg(T, 0.4, 1.6)) - 0.6 * E.sm(seg(T, 5.6, 6.6)); fired = seg(T, 2.6, 2.8) * (1 - seg(T, 6.8, 7.2)); n = rows(T, 3.0, 0.7, 3); if (T > 6.8) n = 0; }
      board(g, -196, -176, 150, 90, 'CPU > 80% for 5 min');
      rr(g, -186, -144, 130, 14, 3); inkFill(g, '#f3f4f6', 1); rr(g, -186, -144, 130 * noise, 14, 3); fillC(g, noise > 0.8 ? C.redInk : C.greenInk);
      ln(g, -186 + 104, -150, -186 + 104, -124, 1.4, C.ink); text(g, '80%', -186 + 104, -116, 8, C.ink);
      faded(g, fired, () => pill(g, -121, -100, 'rule fired!', C.red, C.redInk, 9));
      board(g, 20, -176, 170, 100, 'action group');
      [['email the admins', '✉'], ['SMS on-call', '📱'], ['create ticket', '🎫']].forEach(([t], i) => { if (i < n) { text(g, t, 32, -146 + i * 20, 9, C.ink, 'left'); R.tick(g, 176, -150 + i * 20, 1, 0.6, C.greenInk); } });
      if (fired > 0.5 && T < 3.4) R.arrow(g, [[-46, -150], [16, -150]], { lw: 1.6, col: C.redInk, head: 5 });
      presenter(g, S, -14, 1, point(idle(S), [30, -110], T < 0 ? 0 : bump(T, 2.4, 2.7, 3.4, 3.7)));
    },
  };

  /* ----------------------------------------- restore: sandcastle photos */
  SC['az104-restore-tower'] = {
    dur: 7.6, width: 400,
    label: 'Backup and restore: you photograph your sandcastle every evening. When one tower falls, you look at yesterday\'s photo and rebuild just that tower: restore a single file, not the whole thing.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let fall = 0, fix = 0;
      if (T >= 0) { fall = seg(T, 1.4, 1.8) * (1 - seg(T, 4.0, 4.6)); fix = seg(T, 4.0, 4.6); }
      const castle = (x, towerOk) => { rr(g, x - 40, -40, 80, 40, 2); inkFill(g, '#fde68a', 1.4); rr(g, x - 40, -70, 20, 30, 2); inkFill(g, '#fde68a', 1.4); if (towerOk) { rr(g, x + 20, -76, 20, 36, 2); inkFill(g, '#fcd34d', 1.4); } else { for (let i = 0; i < 4; i++) { circle(g, x + 24 + i * 6, -4, 4); fillC(g, '#fde68a'); } } };
      castle(-40, fall < 0.5);
      text(g, 'today', -40, 16, 9, C.ink);
      rr(g, 90, -120, 90, 76, 3); inkFill(g, C.paper, 1.4);
      g.save(); g.translate(135, -60); g.scale(0.6, 0.6); castle(0, true); g.restore();
      text(g, 'yesterday\'s photo', 135, -32, 8.5, C.umber);
      if (T >= 0 && fix > 0 && fix < 1) R.arrow(g, [[86, -90], [10, -80]], { lw: 1.6, col: C.greenInk, head: 5 });
      faded(g, T < 0 ? 0 : seg(T, 4.6, 4.8) * (1 - seg(T, 7.0, 7.4)), () => pill(g, -40, -120, 'restored one file, not the whole VM', '#dafbe1', C.greenInk, 9));
      xMark(g, 0, -100, fall > 0.5 && T < 4 ? 1 : 0);
    },
  };

  /* --------------------------------------------- KQL: sorting LEGO */
  SC['az104-kql-bricks'] = {
    dur: 8, width: 400,
    label: 'KQL is like sorting a box of LEGO: tip out the box (the table), keep only the red bricks (where), group them by size (summarize), then count them.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const stage = T < 0 ? 0 : Math.min(3, Math.floor(T / 1.8));
      const steps = ['Bricks', '| where colour == "red"', '| summarize count() by size', '| render barchart'];
      board(g, -196, -176, 170, 100, 'query');
      steps.forEach((t, i) => text(g, t, -186, -150 + i * 18, 8.5, i <= stage && T >= 0 ? C.ink : C.faint, 'left'));
      const cols = ['#ef4444', '#3b82f6', '#22c55e', '#eab308'];
      if (stage <= 1) {
        for (let i = 0; i < 16; i++) { const c = i % 4; if (stage === 1 && c !== 0) continue; const x = 10 + (i % 8) * 22, y = -30 - Math.floor(i / 8) * 20; rr(g, x, y, 18, 12, 2); inkFill(g, cols[c], 1); }
      } else {
        [[2, 'small'], [1, 'large']].forEach(([n, sz], j) => { for (let i = 0; i < n; i++) { rr(g, 40 + j * 70, -20 - i * 16, 40, 12, 2); inkFill(g, cols[0], 1); } text(g, `${sz}: ${n}`, 60 + j * 70, 14, 9, C.ink); });
        if (stage === 3) { ln(g, 30, 0, 170, 0, 1.4); }
      }
    },
  };

  /* --------------------------------- Network Watcher: the ball and fence */
  SC['az104-connection-monitor'] = {
    dur: 7.6, width: 400,
    label: 'Connection Monitor is like throwing a ball to your friend every few seconds. When a fence appears and the ball bounces back, you know exactly when and where the path broke.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let fence = 0;
      if (T >= 0) fence = seg(T, 3.2, 3.5) * (1 - seg(T, 6.6, 7.0));
      const t = T < 0 ? S.t : T;
      const k = (t % 1.6) / 1.6;
      const blocked = fence > 0.5;
      const p = blocked ? (k < 0.5 ? arcPt([-120, -80], [0, -80], 40, k * 2) : arcPt([0, -80], [-120, -80], 20, (k - 0.5) * 2)) : arcPt([-120, -80], [120, -80], 50, k);
      circle(g, p[0], p[1], 6); inkFill(g, '#f97316', 1.2);
      if (blocked) { for (let y = -110; y < 0; y += 10) ln(g, -2, y, 6, y + 8, 2, C.redInk); ln(g, 2, -110, 2, 0, 1.5, C.redInk); }
      fig(g, stand(point(breathe(REST(), S.t), [30, -100], 0.6)), -150, 0, { sx: 1, ink: '#3d7a8c', far: '#a9c9d1' });
      fig(g, stand(point(breathe(REST(), S.t + 1), [30, -100], 0.6)), 150, 0, { sx: -1, ink: '#d97757', far: '#e8b7a3' });
      text(g, 'VM A', -150, 16, 9, C.ink); text(g, 'VM B', 150, 16, 9, C.ink);
      pill(g, 0, -170, blocked ? 'probe failed at 10:42: NSG rule' : 'probe OK every 30 s', blocked ? C.red : '#dafbe1', blocked ? C.redInk : C.greenInk, 9.5);
    },
  };

  /* ------------------------------------- metrics vs logs: count vs diary */
  SC['az104-metrics-logs'] = {
    dur: 7.6, width: 400,
    label: 'Metrics are counted for you automatically, like counting how many children come in each morning. Logs are a detailed diary; a diagnostic setting decides where the diary is sent and kept.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const days = T < 0 ? 5 : rows(T, 0.3, 0.45, 5);
      const send = T < 0 ? 0 : seg(T, 3.4, 4.6);
      board(g, -196, -176, 170, 110, 'metrics (automatic)');
      [28, 31, 25, 30, 29].slice(0, days).forEach((v, i) => { rr(g, -180 + i * 30, -76 - v * 2, 20, v * 2, 2); inkFill(g, '#93c5fd', 1); });
      board(g, 30, -176, 160, 110, 'resource logs (diary)');
      ['09:01 read blob', '09:02 write blob', '09:04 delete blob'].forEach((t, i) => text(g, t, 40, -148 + i * 16, 8.5, C.ink, 'left'));
      if (send > 0 && send < 1) plane(g, [110, -66], [110, -10], send, 0, 1);
      rr(g, 70, -20, 80, 20, 3); inkFill(g, send >= 1 ? '#dafbe1' : C.paper, 1.2); text(g, 'Log Analytics', 110, -6, 8, C.ink);
      text(g, 'diagnostic setting', 160, -40, 7.5, C.muted);
    },
  };

  /* ---------------------------------------- vault + policy: bedtime photo */
  SC['az104-backup-policy'] = {
    dur: 8, width: 400,
    label: 'A backup policy is like a bedtime photo of your LEGO castle every night, put in a safe box (the vault). You keep the last 30 photos; older ones are thrown away.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const nights = T < 0 ? 4 : Math.min(8, Math.floor(seg(T, 0.2, 6.8) * 8.99));
      rr(g, 40, -120, 150, 120, 5); inkFill(g, '#9ca3af', 1.6); text(g, 'vault (keeps 5)', 115, -126, 9, C.umber);
      lock(g, 180, -60, 1.2, false);
      const kept = Math.min(5, nights), dropped = Math.max(0, nights - 5);
      for (let i = 0; i < kept; i++) { rr(g, 50 + i * 26, -90, 22, 28, 2); inkFill(g, C.paper, 1.1); text(g, `n${dropped + i + 1}`, 61 + i * 26, -72, 7, C.ink); }
      for (let i = 0; i < Math.min(dropped, 3); i++) { faded(g, 0.6, () => { rr(g, -40 + i * 26, -20, 22, 28, 2); inkFill(g, '#e5e7eb', 1); text(g, `n${i + 1}`, -29 + i * 26, -2, 7, C.muted); }); }
      if (dropped) text(g, 'older: deleted', -2, 16, 8.5, C.redInk);
      pill(g, -110, -170, `schedule: every night 23:00   night ${nights}`, C.sky, C.ink, 9);
      fig(g, stand(idle(S)), -150, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------- Site Recovery: friend's notebook */
  SC['az104-site-recovery'] = {
    dur: 8, width: 400,
    label: 'Site Recovery: while you write, a friend in another town keeps copying your notebook. When your notebook falls in a puddle (the region fails), you carry on from your friend\'s copy: that is failover.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let lines = 0, flood = 0, fo = 0;
      if (T >= 0) { lines = rows(T, 0.3, 0.5, 5); flood = seg(T, 3.2, 3.6) * (1 - seg(T, 7.2, 7.6)); fo = seg(T, 4.2, 4.6) * (1 - seg(T, 7.2, 7.6)); }
      const book = (x, n, wet) => { rr(g, x - 40, -110, 80, 70, 3); inkFill(g, wet ? '#bfdbfe' : C.paper, 1.4); for (let i = 0; i < n; i++) ln(g, x - 32, -98 + i * 11, x + 26 - (i % 2) * 10, -98 + i * 11, 1.4, wet ? '#93c5fd' : C.ink); };
      text(g, 'West Europe (primary)', -110, -126, 9, C.umber); text(g, 'North Europe (replica)', 110, -126, 9, C.umber);
      book(-110, lines, flood > 0.5); book(110, Math.max(0, lines - (T > 3 ? 0 : 1)), false);
      if (T >= 0 && T < 3.2) { const k = (T * 1.2) % 1; circle(g, -60 + 120 * k, -80, 3); fillC(g, C.amber); }
      if (flood > 0.01) faded(g, flood, () => { g.beginPath(); g.ellipse(-110, -6, 70, 10, 0, 0, Math.PI * 2); fillC(g, '#60a5fa'); });
      xMark(g, -60, -126, flood);
      faded(g, fo, () => pill(g, 110, -150, 'failover: carry on here', '#dafbe1', C.greenInk, 9));
      const aL = T < 0 ? 1 : T < 7.0 ? 1 - seg(T, 4.0, 4.3) : seg(T, 7.3, 7.7), aR = T < 0 ? 0 : seg(T, 4.3, 4.6) * (1 - seg(T, 6.9, 7.2));
      faded(g, aL, () => fig(g, stand(idle(S)), -170, 0, { sx: 1, wave: S.wave, wt: S.wt }));
      faded(g, aR, () => fig(g, stand(idle(S)), 170, 0, { sx: -1, wave: S.wave, wt: S.wt }));
    },
  };
})();
