// SC-500 security posture: CSPM attack paths, audit, Security Copilot, Sentinel automation, content hub, tables and retention, log collection, workspaces and roles, vulnerability management, multicloud.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, arcPt, poly, tickBadge, arrow } = R;
  const { bump, faded, walk, xMark, lock, cloud, server, sheet } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const A = (T, a, b) => (T < 0 ? 0 : seg(T, a, b));
  const Z = (T, a, b, c, d) => (T < 0 ? 0 : bump(T, a, b, c, d));
  const pres = (g, S, x, pose, sx = 1) => fig(g, stand(pose), x, 0, { sx, wave: S.wave, wt: S.wt });
  const kid = (g, S, x, col, sx = 1, o = 0, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, { sx, ink: col, far: '#d1d5db' });
  /** A walking figure between times a and b; returns its x. */
  const walker = (g, S, T, a, b, x0, x1, col, o = 0, alpha = 1) => {
    const w = T < 0 ? { x: x0, ph: 0, amp: 0, stride: 1 } : walk(T, a, b, x0, x1);
    faded(g, alpha, () => fig(g, legs(breathe(REST(), S.t + o), w.ph, w.amp, { arms: false, stride: w.stride }), w.x, 0, { sx: x1 >= x0 ? 1 : -1, ink: col, far: '#d1d5db' }));
    return w.x;
  };
  const board = (g, x, y, w, h, title, fill) => { rr(g, x, y, w, h, 5); inkFill(g, fill || C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 14, 9, C.umber); };
  const chip = (g, x, y, t, fill, ink, sz) => pill(g, x, y, t, fill, ink, sz || 8.5);
  const box = (g, x, y, w, h, fill, t, tc) => { rr(g, x, y, w, h, 4); inkFill(g, fill || C.paper, 1.4); if (t) text(g, t, x + w / 2, y + h / 2 + 3, 8.5, tc || C.umber); };
  const keyP = (g, x, y, k = 1, col) => { if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); circle(g, 0, 0, 5); inkFill(g, col || C.butterHi, 1.3); ln(g, 5, 0, 20, 0, 2.4, C.ink); ln(g, 15, 0, 15, 5, 2, C.ink); ln(g, 20, 0, 20, 4, 2, C.ink); g.restore(); };
  const shield = (g, x, y, k, fill, ink) => { if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); poly(g, [[-10, -11], [10, -11], [10, 2], [0, 12], [-10, 2]], true); inkFill(g, fill || '#dbeafe', 1.4, ink || C.ink); g.restore(); };
  const bar = (g, x, y, w, h, k, col) => { rr(g, x, y, w, h, h / 2); inkFill(g, '#f3f4f6', 1.1); if (k > 0.02) { rr(g, x, y, Math.max(h, w * k), h, h / 2); g.fillStyle = col || C.greenInk; g.fill(); } };
  const lines = (g, x, y, w, n, col) => { for (let i = 0; i < n; i++) ln(g, x, y + i * 7, x + w - (i % 3) * 6, y + i * 7, 1.2, col || C.faint); };
  const coin = (g, x, y, t, fill, ink) => { circle(g, x, y, 8); inkFill(g, fill || C.butterSoft, 1.2, ink); text(g, t, x, y + 3, 8, ink || C.umber); };
  const eye = (g, x, y, k) => { if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.beginPath(); g.ellipse(0, 0, 9, 5, 0, 0, Math.PI * 2); inkFill(g, C.paper, 1.3); circle(g, 0, 0, 2.6); g.fillStyle = C.ink; g.fill(); g.restore(); };

  /* 1. Defender CSPM and attack paths: nine hundred small problems */
  SC['sc500-900-problems'] = {
    dur: 8, width: 400,
    label: 'A school has 900 small problems: a squeaky door, a broken lock, a window that will not close. Attack paths show which few problems line up into a real way in, so you fix those first.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const dots = []; for (let i = 0; i < 40; i++) dots.push([-60 + (i % 10) * 24 + ((i * 7) % 5), -150 + Math.floor(i / 10) * 24 + ((i * 3) % 6)]);
      dots.forEach(([x, y], i) => { circle(g, x, y, 3); inkFill(g, '#d4d4d4', 0.8, '#bbb'); });
      const path = [[-48, -148], [48, -100], [120, -124], [150, -64]];
      const labels = ['open port', 'weak role', 'secret in code', 'customer data'];
      const k = A(T, 1.0, 4.4);
      path.forEach(([x, y], i) => { const on = k > i / 3.0 - 0.01 && T >= 0; faded(g, on ? 1 : 0, () => { circle(g, x, y, 6); inkFill(g, '#fecaca', 1.5, C.redInk); text(g, labels[i], x, y - 10, 7.5, C.redInk); }); if (i < 3 && k > (i + 1) / 3 - 0.02) ln(g, x, y, path[i + 1][0], path[i + 1][1], 1.8, C.redInk); });
      const fix = A(T, 5.4, 6.0); faded(g, fix, () => { xMark(g, 48, -100, 1); chip(g, 20, -176, 'fix one link: path is cut', '#dafbe1', C.greenInk, 8.5); });
      faded(g, A(T, 0.4, 0.8) * (1 - A(T, 1.8, 2.2)), () => chip(g, 20, -176, '900 findings', C.paper, C.ink, 9));
      pres(g, S, -140, point(idle(S), [32, -100], Z(T, 4.8, 5.2, 6.8, 7.2)));
    },
  };

  /* 2. Purview audit in Defender XDR: the visitor book */
  SC['sc500-visitor-book'] = {
    dur: 8, width: 400,
    label: 'A school has a visitor book at the front door: who came, when, and what they did. Audit search is the same book for your cloud, so you can ask who opened that file last Tuesday.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -40, -170, 230, 150, 5); inkFill(g, C.paper, 1.5); text(g, 'audit log', 75, -154, 9, C.umber);
      const rowsT = [['Ana', 'opened budget.xlsx', 'Tue 09:10'], ['Ben', 'shared plan.docx', 'Tue 11:42'], ['Ana', 'deleted old.zip', 'Tue 15:03'], ['Chen', 'opened budget.xlsx', 'Wed 08:20']];
      rowsT.forEach(([w, a, t], i) => { const hit = a.includes('budget'); const y = -130 + i * 24; const on = A(T, 0.4 + i * 0.4, 0.7 + i * 0.4); faded(g, on, () => { if (hit && A(T, 3.6, 4.0) > 0.5) { rr(g, -34, y - 12, 218, 20, 3); inkFill(g, '#fef9c3', 1.2, C.amber); } text(g, w, -28, y, 8.5, C.ink, 'left'); text(g, a, 10, y, 8.5, C.ink, 'left'); text(g, t, 140, y, 8, C.muted, 'left'); }); });
      faded(g, A(T, 2.4, 2.8), () => { rr(g, -190, -186, 130, 22, 11); inkFill(g, C.paper, 1.4); text(g, 'search: budget.xlsx', -125, -171, 8.5, C.ink); });
      faded(g, A(T, 4.4, 4.8), () => chip(g, 75, -12, '2 people opened it', '#dafbe1', C.greenInk, 8.5));
      pres(g, S, -140, point(idle(S), [30, -92], Z(T, 2.2, 2.6, 5.6, 6.0)));
    },
  };

  /* 3. Security Copilot setup: the very fast helper */
  SC['sc500-fast-helper'] = {
    dur: 8, width: 400,
    label: 'You hired a very fast helper. Before the first day you give them a desk and the right to read what they need. Security Copilot works the same way: it needs capacity set up and the right roles, and you still check its answer.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, 40, -70, 90, 70, 4); inkFill(g, C.wood, 1.4); text(g, 'desk', 85, -52, 8.5, C.umber);
      const steps = [['capacity (SCUs)', 0.6], ['access: roles', 1.8], ['plugins on', 3.0]];
      board(g, -190, -190, 130, 74, 'setup');
      steps.forEach(([t, at], i) => { text(g, t, -180, -152 + i * 14, 8, C.ink, 'left'); R.tick(g, -72, -155 + i * 14, A(T, at + 0.4, at + 0.8), 0.6); });
      const hx = walker(g, S, T, 3.8, 5.0, 190, 90, '#6366f1', 2);
      faded(g, A(T, 5.2, 5.6), () => { sheet(g, 85, -76, 60, 40, 'summary'); chip(g, 60, -150, 'draft in seconds', '#e0e7ff', '#3730a3', 8.5); });
      faded(g, A(T, 6.2, 6.6), () => { chip(g, 10, -176, 'you review and decide', '#dafbe1', C.greenInk, 8.5); });
      pres(g, S, -110, point(idle(S), [30, -90], Z(T, 6.0, 6.4, 7.6, 8.0)));
    },
  };

  /* 4. Sentinel automation: an alarm that routes to a helper */
  SC['sc500-mailroom'] = {
    dur: 8.4, width: 400,
    label: 'A mailroom: letters come in and each goes to the right desk without a person reading every one. An analytics rule raises an incident, an automation rule routes it, and a playbook does the boring steps.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = E.sm(A(T, 0.5, 2.4));
      faded(g, 1 - A(T, 2.4, 2.8), () => { circle(g, -170 + 160 * k, -50, 11); inkFill(g, '#fecaca', 1.5, C.redInk); text(g, '!', -170 + 160 * k, -46, 11, C.redInk); });
      box(g, -30, -80, 70, 80, '#eef2ff', 'automation rule', '#3730a3');
      faded(g, A(T, 2.4, 2.8), () => { ln(g, 40, -50, 80, -80, 1.6, C.amber); ln(g, 40, -50, 80, -30, 1.6, C.amber); });
      const k2 = E.sm(A(T, 2.6, 4.2)); faded(g, A(T, 2.6, 2.8) * (1 - A(T, 4.2, 4.5)), () => { circle(g, 40 + 60 * k2, -50 - 30 * k2, 8); inkFill(g, '#fecaca', 1.3, C.redInk); });
      rr(g, 100, -150, 90, 90, 4); inkFill(g, '#dbeafe', 1.4); text(g, 'playbook (helper)', 145, -136, 8, '#1e3a8a');
      box(g, 100, -50, 90, 50, '#fef3c7', 'assign to analyst', C.umber);
      [['enrich IP', 4.4], ['ticket opened', 5.2], ['owner notified', 6.0]].forEach(([t, at], i) => faded(g, A(T, at, at + 0.3), () => { text(g, `✓ ${t}`, 108, -116 + i * 14, 7.5, C.greenInk, 'left'); }));
      faded(g, A(T, 6.8, 7.2), () => chip(g, -90, -150, 'no one read every alert', '#dafbe1', C.greenInk, 8.5));
      kid(g, S, -140, '#3d7a8c', 1, 1);
    },
  };

  /* 5. Sentinel content hub and connectors: the board game box */
  SC['sc500-board-game'] = {
    dur: 8, width: 400,
    label: 'Buying a board game: the box already holds the board, the cards and the rules. The Content Hub is a shelf of such boxes, with connectors, rules and workbooks, so you do not start from a blank table.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      [[-60, 'Windows'], [0, 'Okta'], [60, 'AWS']].forEach(([x, n], i) => { rr(g, x - 25, -130, 50, 34, 3); inkFill(g, i === 1 ? '#fef3c7' : C.paper, 1.3); text(g, n, x, -110, 8.5, C.umber); });
      text(g, 'Content Hub shelf', 0, -146, 9, C.muted);
      rr(g, 70, -50, 120, 50, 4); inkFill(g, C.floor, 1.4); text(g, 'your workspace', 150, -34, 8.5, C.muted);
      const k = E.sm(A(T, 1.0, 3.0));
      faded(g, 1, () => { rr(g, -25 + 120 * k, -130 + 70 * k, 50, 34, 3); inkFill(g, '#fef3c7', 1.5, C.amber); text(g, 'Okta', 0 + 120 * k, -110 + 70 * k, 8.5, C.umber); });
      [['connector', 3.4], ['rules', 4.2], ['workbook', 5.0]].forEach(([t, at], i) => faded(g, A(T, at, at + 0.3), () => { chip(g, 100 + i * 0, -20, t, '#dafbe1', C.greenInk, 7.5); }));
      faded(g, A(T, 5.8, 6.2), () => chip(g, 40, -176, 'install once, ready to use', C.butterSoft, C.umber, 8.5));
      pres(g, S, -140, point(idle(S), [34, -100], Z(T, 0.6, 1.0, 3.2, 3.6)));
    },
  };

  /* 6. Sentinel custom tables and retention: desk and attic */
  SC['sc500-desk-attic'] = {
    dur: 8, width: 400,
    label: 'Your desk is quick to reach but small, and the attic is cheap but slower. Recent logs stay on the desk (interactive), older ones move to the attic (long-term), and you can search the attic or bring a box back.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, -190, -70, 130, 70, C.wood, null); text(g, 'desk: interactive 90 days', -125, -54, 8, C.umber);
      box(g, 40, -150, 150, 100, C.steel, null); text(g, 'attic: long-term up to 12 years', 115, -134, 8, C.umber);
      for (let i = 0; i < 3; i++) { const t0 = 0.8 + i * 1.2; const k = E.sm(A(T, t0 + 2.0, t0 + 3.2)); const x = -170 + i * 36 + (40 + 40 * i + 170 - 36 * i) * 0 + k * (230 + i * 14 - (-170 + i * 36)) * 0; const px = -170 + i * 36 + k * (80 + 160 - i * 36 + 0); const py = -30 - k * 90 + (i === 0 ? 0 : 0); rr(g, px - 14, py - 10, 28, 20, 2); inkFill(g, i === 0 ? '#e5e7eb' : '#fde68a', 1.2); text(g, `log ${i + 1}`, px, py + 3, 7, C.ink); }
      faded(g, A(T, 3.0, 3.4) * (1 - A(T, 5.6, 6.0)), () => chip(g, 20, -170, '90 days old: move up', C.sky, C.ink, 8.5));
      faded(g, A(T, 5.8, 6.2), () => chip(g, 115, -34, 'search job: pull a box back', '#dafbe1', C.greenInk, 8));
      kid(g, S, -20, '#3d7a8c', 1, 1);
    },
  };

  /* 7. Sentinel Syslog, CEF, Windows events: classes writing notes */
  SC['sc500-class-notes'] = {
    dur: 8, width: 400,
    label: 'Every class writes a note when something happens. A collector at the office gathers the notes in one format and posts them to one board, so the security team reads them all in one place.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cl = [['Linux', 'Syslog', -190], ['Firewall', 'CEF', -130], ['Windows', 'events', -70]];
      cl.forEach(([n, f, x], i) => { rr(g, x, -70, 54, 70, 3); inkFill(g, C.paper, 1.3); text(g, n, x + 27, -54, 8, C.umber); text(g, f, x + 27, -40, 7.5, C.muted); const t0 = 0.6 + i * 0.7; const k = E.sm(A(T, t0, t0 + 1.8)); faded(g, A(T, t0, t0 + 0.2) * (1 - A(T, t0 + 1.8, t0 + 2.0)), () => { const path = [[x + 27, -76], [x + 27, -104], [50, -104], [50, -66]]; const seg3 = k * 3, si = Math.min(2, Math.floor(seg3)), f = seg3 - si; const nx = path[si][0] + (path[si + 1][0] - path[si][0]) * f, ny = path[si][1] + (path[si + 1][1] - path[si][1]) * f; rr(g, nx - 8, ny - 6, 16, 12, 1); inkFill(g, C.butterSoft, 1); }); });
      rr(g, 20, -90, 60, 90, 4); inkFill(g, '#dbeafe', 1.4); text(g, 'collector', 50, -74, 8, '#1e3a8a'); text(g, '(agent)', 50, -62, 7, C.muted);
      board(g, 100, -150, 92, 100, 'Sentinel workspace'); lines(g, 108, -128, 76, 6);
      const kb = E.sm(A(T, 4.0, 5.4)); faded(g, A(T, 3.8, 4.0), () => { rr(g, 82 + 22 * kb - 7, -50 - 40 * kb, 14, 10, 1); inkFill(g, C.butterSoft, 1); });
      faded(g, A(T, 5.6, 6.0), () => chip(g, 150, -34, 'one table, one view', '#dafbe1', C.greenInk, 8));
      faded(g, A(T, 6.2, 6.6), () => chip(g, -40, -140, 'parsed into columns', C.butterSoft, C.umber, 8.5));
    },
  };

  /* 8. Sentinel workspaces and roles: the control room */
  SC['sc500-control-room'] = {
    dur: 8, width: 400,
    label: 'A security control room in a mall: screens show every shop, the shift lead can respond, and the visitor can only watch. Sentinel roles give each person only what their job needs in the workspace.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      for (let i = 0; i < 3; i++) { rr(g, 20 + i * 56, -166, 50, 36, 3); inkFill(g, '#0f172a', 1.4); lines(g, 26 + i * 56, -156, 38, 3, '#38bdf8'); }
      text(g, 'workspace', 90, -174, 8.5, C.muted);
      const rl = [['Reader', 'watch', '#3b82f6', -140], ['Responder', 'close incidents', '#d97757', -60], ['Contributor', 'edit rules', '#16a34a', 20]];
      rl.forEach(([n, a, col, x], i) => { kid(g, S, x + (i === 2 ? 20 : 0), col, 1, i); const on = A(T, 1.0 + i * 1.6, 1.4 + i * 1.6) * (1 - A(T, 2.3 + i * 1.6, 2.6 + i * 1.6)); faded(g, on, () => chip(g, x + (i === 2 ? 20 : 0), -138, `${n}: ${a}`, C.paper, col, 8)); });
      faded(g, A(T, 5.8, 6.2), () => chip(g, 0, 26, 'each person gets only what the job needs', C.butterSoft, C.umber, 8.5));
    },
  };

  /* 9. Vulnerability management and EASM: looking at the house from outside */
  SC['sc500-house-scan'] = {
    dur: 8, width: 400,
    label: 'You own a big house. Walk through it to check every window latch (vulnerability scans), then walk round the outside to see what a stranger sees: an old shed door you forgot (external attack surface).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -40, -100, 140, 100, 3); inkFill(g, C.wood, 1.4); poly(g, [[-50, -100], [30, -140], [110, -100]], true); inkFill(g, '#fecaca', 1.4);
      [[-20, '#fff'], [20, '#fff'], [60, '#fff']].forEach(([x], i) => { rr(g, x, -80, 26, 26, 2); inkFill(g, i === 1 ? '#fef9c3' : '#bfdbfe', 1.2); });
      faded(g, A(T, 1.6, 2.0), () => chip(g, 33, -40, 'window not latched', C.red, C.redInk, 7.5));
      rr(g, 130, -50, 50, 50, 2); inkFill(g, C.paper, 1.2); text(g, 'old shed', 155, -20, 7.5, C.muted); lines(g, 138, -44, 34, 2);
      const lk = E.sm(A(T, 0.5, 3.0)); eye(g, -20 + 80 * lk, -66, T < 0 ? 0 : A(T, 0.4, 0.7) * (1 - A(T, 3.0, 3.3)));
      const ox = -150 + 300 * E.sm(A(T, 4.0, 6.4)); faded(g, A(T, 3.8, 4.2), () => { eye(g, ox, -110, 1); });
      faded(g, A(T, 6.0, 6.4), () => { chip(g, 155, -68, 'unknown asset found', C.red, C.redInk, 7.5); });
      faded(g, A(T, 6.8, 7.2), () => chip(g, 30, -176, 'inside + outside view', '#dafbe1', C.greenInk, 8.5));
      pres(g, S, -140, point(idle(S), [32, -92], Z(T, 3.6, 4.0, 6.8, 7.2)));
    },
  };

  /* 10. Workload protection plans and multicloud: three schools, one guard team */
  SC['sc500-three-schools'] = {
    dur: 8, width: 400,
    label: 'You guard one school, and now two more join your team. Defender for Cloud connects an AWS account and a GCP project through connectors, so one console covers every school with the same rules.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const sc = [['Azure', -190, '#dbeafe'], ['AWS', -70, '#fef3c7'], ['GCP', 50, '#dcfce7']];
      sc.forEach(([n, x, col], i) => { const a = i === 0 ? 1 : A(T, 0.6 + i * 1.0, 1.2 + i * 1.0); faded(g, a, () => { rr(g, x, -70, 100, 70, 3); inkFill(g, col, 1.4); text(g, n, x + 50, -54, 9, C.ink); shield(g, x + 50, -26, 0.9, C.paper); }); });
      faded(g, A(T, 1.6, 2.0), () => chip(g, -20, -90, 'connector', C.sky, C.ink, 7.5));
      rr(g, -110, -170, 280, 46, 5); inkFill(g, '#eef2ff', 1.5); text(g, 'Defender for Cloud: one console', 30, -150, 9, '#3730a3');
      [0, 1, 2].forEach((i) => faded(g, A(T, 2.8 + i * 0.7, 3.2 + i * 0.7), () => { const x = -140 + i * 120; ln(g, x + 90, -70, 30 + (i - 1) * 40, -124, 1.4, C.faint); text(g, ['recs', 'alerts', 'plans'][i], 30 + (i - 1) * 60, -134, 7.5, C.greenInk); }));
      faded(g, A(T, 5.6, 6.0), () => chip(g, 30, -100, 'same standards, same plans', '#dafbe1', C.greenInk, 8.5));
      pres(g, S, 170, point(idle(S), [-20, -100], Z(T, 5.2, 5.6, 7.0, 7.4)), -1);
    },
  };
})();
