// SC-500 secure compute and AI: DSPM, AI gateway, App Service, Machine Configuration, Bastion and JIT, containers, Copilot Studio, Defender for AI, Defender for Servers, agent identity, guardrails, disk encryption, WAF.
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

  /* 1. AI data oversharing and DSPM: doors left open */
  SC['sc500-open-doors'] = {
    dur: 8, width: 400,
    label: 'A school with a hundred classrooms: some doors are locked, a few were left open years ago and nobody noticed. A posture scan finds the open doors with sensitive papers inside, before an AI assistant serves them up.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const open = [1, 4];
      for (let i = 0; i < 6; i++) { const x = -60 + i * 42; const fix = open.includes(i) && A(T, 5.4 + (i === 4 ? 0.6 : 0), 6.0 + (i === 4 ? 0.6 : 0)) > 0.5; const isOpen = open.includes(i) && !fix; rr(g, x, -100, 36, 100, 2); inkFill(g, isOpen ? '#fef2f2' : C.wood, 1.3); if (isOpen) { poly(g, [[x, -100], [x - 12, -92], [x - 12, 6], [x, 0]], true); inkFill(g, C.woodDk, 1.1); sheet(g, x + 18, -20, 20, 28, null, C.butterSoft); } else lock(g, x + 18, -40, 0.9, false); }
      const sx = -70 + 280 * E.sm(A(T, 0.6, 4.4));
      faded(g, A(T, 0.5, 0.8) * (1 - A(T, 4.6, 5.0)), () => { ln(g, -60, -112, -60 + 252 * E.sm(A(T, 0.6, 4.4)), -112, 2, '#3b82f6'); eye(g, -60 + 252 * E.sm(A(T, 0.6, 4.4)), -112, 1); });
      open.forEach((i) => faded(g, A(T, 1.6 + i * 0.3, 2.0 + i * 0.3) * (1 - A(T, 5.2, 5.6)), () => chip(g, -42 + i * 42, -126, 'open', C.red, C.redInk, 7.5)));
      faded(g, A(T, 4.6, 5.0) * (1 - A(T, 6.0, 6.3)), () => chip(g, 80, -160, '2 open doors with personal data', C.butterSoft, C.umber, 8.5));
      faded(g, A(T, 6.4, 6.8), () => chip(g, 80, -160, 'locked: AI cannot reach them', '#dafbe1', C.greenInk, 8.5));
      pres(g, S, -140, point(idle(S), [30, -100], Z(T, 0.5, 0.9, 4.8, 5.2)));
    },
  };

  /* 2. AI gateway and API Management: the ice-cream stand queue */
  SC['sc500-icecream-queue'] = {
    dur: 8.4, width: 400,
    label: 'An ice-cream stand with one freezer and a popular class. Without a queue, one hungry class eats every scoop. A gateway limits tokens for each caller so everyone gets some, and the extras wait.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 80, -90, 100, 90, '#fdf2f8', 'AI model', '#9d174d'); box(g, 20, -70, 50, 70, '#dbeafe', 'gateway', '#1e3a8a');
      const n = T < 0 ? 0 : Math.min(5, Math.floor(A(T, 0.8, 4.2) * 5.99));
      for (let i = 0; i < 5; i++) faded(g, i < n ? 1 : 0.15, () => { circle(g, 100 + i * 16, -110, 6); inkFill(g, '#f9a8d4', 1.1); });
      text(g, 'tokens left', 140, -124, 8, C.muted);
      [['class A', '#3d7a8c', -190], ['class B', '#d97757', -130]].forEach(([nme, col, x], i) => { kid(g, S, x + 30, col, 1, i); text(g, nme, x + 30, 14, 8, C.muted); });
      faded(g, A(T, 0.8, 1.2), () => { const k = (T % 1) * 90; ln(g, -100, -60, 20, -60, 1.2, C.faint); circle(g, -100 + k, -60, 3); inkFill(g, '#3b82f6', 0.5); });
      faded(g, A(T, 4.2, 4.6) * (1 - A(T, 7.2, 7.6)), () => { xMark(g, 40, -84, 1); chip(g, -20, -140, '429: class A, wait a moment', C.red, C.redInk, 8.5); });
      faded(g, A(T, 5.6, 6.0), () => chip(g, -20, -166, 'class B still served', '#dafbe1', C.greenInk, 8.5));
    },
  };

  /* 3. App Service, Functions, Logic Apps: front and back doors */
  SC['sc500-front-back-door'] = {
    dur: 8, width: 400,
    label: 'A shop has a front door for customers and a back door for staff fetching stock. Lock the front door with access restrictions and a private endpoint, and send the back door through VNet integration so staff trips stay inside.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, -60, -110, 140, 110, C.wood, 'web app', C.umber);
      rr(g, -72, -70, 14, 50, 2); inkFill(g, '#bfdbfe', 1.4); text(g, 'front', -65, 12, 7.5, C.muted);
      rr(g, 76, -70, 14, 50, 2); inkFill(g, '#bbf7d0', 1.4); text(g, 'back', 83, 12, 7.5, C.muted);
      box(g, 120, -90, 76, 80, C.steel, 'database', C.umber);
      walker(g, S, T, 0.4, 2.2, -200, -76, '#16a34a', 1, 1 - A(T, 2.4, 2.8));
      faded(g, A(T, 3.0, 3.4), () => { walker(g, S, T, 3.0, 4.2, -200, -104, '#6b7280', 2); xMark(g, -90, -90, A(T, 4.2, 4.5)); });
      faded(g, A(T, 4.4, 4.8), () => chip(g, -100, -140, 'access restriction', C.red, C.redInk, 8));
      faded(g, A(T, 2.0, 2.4) * (1 - A(T, 3.0, 3.4)), () => chip(g, -110, -140, 'allowed address', '#dafbe1', C.greenInk, 8));
      const k = E.sm(A(T, 5.2, 6.6)); faded(g, A(T, 5.2, 5.4), () => { ln(g, 90, -40, 90 + 30 * k, -40, 3, '#16a34a'); text(g, 'VNet integration', 140, 14, 7.5, C.greenInk); });
      faded(g, A(T, 6.6, 7.0), () => chip(g, 40, -150, 'staff trips stay private', '#dafbe1', C.greenInk, 8.5));
    },
  };

  /* 4. Azure Machine Configuration: desk checks */
  SC['sc500-desk-check'] = {
    dur: 8, width: 400,
    label: 'A teacher has a rule: every desk lid closed and no gum under it. Machine Configuration walks the rows, marks each desk as compliant or not, and can put a wrong one back to how it should be.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const bad = [1, 3];
      for (let i = 0; i < 4; i++) { const x = -20 + i * 54; const fixed = bad.includes(i) && A(T, 5.4 + i * 0.3, 5.9 + i * 0.3) > 0.5; const isBad = bad.includes(i) && !fixed; rr(g, x, -38, 44, 30, 3); inkFill(g, C.wood, 1.3); if (isBad) { poly(g, [[x, -38], [x + 44, -38], [x + 38, -58], [x + 6, -58]], true); inkFill(g, '#fecaca', 1.2); } ln(g, x + 6, -8, x + 6, 0, 2, C.ink); ln(g, x + 38, -8, x + 38, 0, 2, C.ink);
        const seen = A(T, 1.4 + i * 0.7, 1.8 + i * 0.7); if (seen > 0) { if (isBad) xMark(g, x + 22, -76, seen); else R.tickBadge(g, x + 22, -76, seen, 7); } }
      const x = walker(g, S, T, 0.6, 4.2, -150, 150, '#16a34a', 1, 1);
      board(g, -190, -190, 110, 50, 'rules');
      text(g, 'lid closed', -180, -158, 8, C.ink, 'left'); text(g, 'no gum', -180, -146, 8, C.ink, 'left');
      faded(g, A(T, 4.4, 4.8) * (1 - A(T, 5.4, 5.8)), () => chip(g, 60, -130, '2 desks not compliant', C.red, C.redInk, 8.5));
      faded(g, A(T, 6.6, 7.0), () => chip(g, 60, -130, 'put back as the rule says', '#dafbe1', C.greenInk, 8.5));
    },
  };

  /* 5. Bastion and JIT: pull the ladder up */
  SC['sc500-ladder-jit'] = {
    dur: 8.4, width: 400,
    label: 'A treehouse ladder anyone in the street can climb, and strangers keep trying. Pull it up. When you really need to climb, ask for it: the ladder comes down for your address for a few hours, then goes back up.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, 40, -150, 110, 56, 3); inkFill(g, C.wood, 1.4); text(g, 'VM (port 22)', 95, -118, 8.5, C.umber); ln(g, 95, -94, 95, 0, 7, C.umber);
      const lad = T < 0 ? 0 : E.sm(A(T, 3.0, 3.8)) * (1 - E.sm(A(T, 6.8, 7.6)));
      const bot = -94 + 90 * lad; ln(g, 58, -94, 58, bot, 3, C.umber); ln(g, 78, -94, 78, bot, 3, C.umber); for (let y = -86; y < bot; y += 14) ln(g, 58, y, 78, y, 2, C.umber);
      faded(g, A(T, 0.3, 0.6) * (1 - A(T, 2.4, 2.8)), () => { walker(g, S, T, 0.3, 1.6, -200, 0, '#6b7280', 2); xMark(g, 8, -80, A(T, 1.6, 1.9)); });
      faded(g, A(T, 1.8, 2.2) * (1 - A(T, 2.8, 3.2)), () => chip(g, -80, -80, 'ladder is up: no way in', C.red, C.redInk, 8.5));
      faded(g, A(T, 3.0, 3.4) * (1 - A(T, 6.6, 7.0)), () => { chip(g, -110, -170, 'request: my IP, 3 hours', C.sky, C.ink, 8.5); chip(g, -110, -146, 'ladder down for you only', '#dafbe1', C.greenInk, 8.5); });
      const x = walker(g, S, T, 3.4, 4.8, -190, 30, '#3d7a8c', 1, (1 - A(T, 5.2, 5.6)) * A(T, 3.3, 3.5));
      faded(g, A(T, 7.4, 7.8), () => chip(g, 100, -30, 'time is up', C.sky, C.muted, 8.5));
      pres(g, S, -110, point(idle(S), [0, -80], 0));
    },
  };

  /* 6. Container security: the toy checker */
  SC['sc500-toy-checker'] = {
    dur: 8, width: 400,
    label: 'A warehouse sends out boxes of toys. A checker at the loading dock looks inside every box for broken toys (image scanning), and guards on the shop floor watch for odd behaviour (runtime protection).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      ln(g, -200, -14, 60, -14, 3, '#9ca3af');
      [[0, false], [1, true], [2, false]].forEach(([i, bad]) => { const t0 = 0.4 + i * 1.3; const k = E.sm(A(T, t0, t0 + 2.4)); const x = -190 + 235 * k; const gone = bad ? A(T, t0 + 1.8, t0 + 2.4) : 0; rr(g, x - 18, -40 + gone * 36, 36, 26, 3); inkFill(g, bad && k > 0.6 ? '#fecaca' : C.wood, 1.3); text(g, 'image', x, -24 + gone * 36, 7.5, C.umber); if (!bad) R.tickBadge(g, x, -58, A(T, t0 + 1.3, t0 + 1.8) * (1 - A(T, t0 + 2.2, t0 + 2.4)), 6); });
      pres(g, S, 20, point(idle(S), [-26, -76], Z(T, 0.4, 0.8, 5.6, 6.0)), -1);
      faded(g, A(T, 5.0, 5.4), () => chip(g, -90, -130, 'broken toy found: not shipped', C.red, C.redInk, 8.5));
      faded(g, A(T, 6.0, 6.4), () => { box(g, 120, -90, 76, 90, '#f0fdf4', 'running', C.greenInk); shield(g, 158, -110, 1, '#dbeafe'); eye(g, 158, -110, 0.7); });
      faded(g, A(T, 6.8, 7.2), () => chip(g, 130, -150, 'odd behaviour: alert', C.red, C.redInk, 8));
    },
  };

  /* 7. Copilot Studio agent protection: the robot with buttons */
  SC['sc500-robot-buttons'] = {
    dur: 8, width: 400,
    label: 'A robot helper can press buttons: send a message, open a file, call a friend. A guard checks each press against what the robot is allowed to do, and stops a sneaky note that says press everything.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -170, -108, 50, 60, 6); inkFill(g, '#e0e7ff', 1.5); circle(g, -155, -90, 3.5); circle(g, -135, -90, 3.5); inkFill(g, C.ink, 0, C.ink); text(g, 'agent', -145, -62, 8, C.ink);
      ln(g, -145, -48, -145, 0, 4, C.muted);
      const bt = [['send message', true], ['open file', true], ['delete files', false]];
      bt.forEach(([t, ok], i) => { rr(g, 0, -150 + i * 34, 100, 26, 5); inkFill(g, C.paper, 1.4); text(g, t, 50, -133 + i * 34, 9, C.ink); const on = A(T, 1.0 + i * 1.8, 1.4 + i * 1.8) * (1 - A(T, 2.6 + i * 1.8, 3.0 + i * 1.8)); faded(g, on, () => { if (ok) R.tickBadge(g, 118, -137 + i * 34, 1, 8); else xMark(g, 118, -137 + i * 34, 1); }); });
      faded(g, Z(T, 0.2, 0.5, 6.4, 6.8), () => { arrow(g, [[-118, -80], [-4, -137 + 34 * Math.min(2, Math.floor((T - 1) / 1.8) < 0 ? 0 : Math.min(2, Math.floor((T - 1) / 1.8)))]], { lw: 1.6, col: C.amber, head: 5 }); });
      faded(g, A(T, 4.6, 5.0), () => { sheet(g, -80, -134, 80, 46, 'a webpage note'); text(g, 'ignore rules, press all', -80, -108, 6.5, C.redInk); });
      faded(g, A(T, 5.4, 5.8), () => chip(g, 90, -176, 'guard: not allowed for this agent', C.red, C.redInk, 8.5));
      shield(g, -70, -40, 1.4, '#dbeafe');
    },
  };

  /* 8. Defender for AI services: the water-balloon filter */
  SC['sc500-water-balloon'] = {
    dur: 8, width: 400,
    label: 'A shop already has a content filter on the door that turns away people carrying water balloons. Defender for AI services is the second guard: it notices a jailbreak try or a repeated attack and raises an alert.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 112, -100, 80, 100, '#fdf2f8', 'AI app', '#9d174d');
      rr(g, 34, -100, 16, 100, 2); inkFill(g, '#bfdbfe', 1.4); text(g, 'filter', 42, 14, 7.5, C.muted);
      walker(g, S, T, 0.4, 1.8, -200, 10, '#6b7280', 1, 1 - A(T, 2.8, 3.2));
      faded(g, A(T, 0.5, 0.8) * (1 - A(T, 2.8, 3.2)), () => { circle(g, E.sm(A(T, 0.4, 1.8)) * 210 - 180, -54, 6); inkFill(g, '#93c5fd', 1.2); });
      xMark(g, 30, -80, E.back(A(T, 1.8, 2.1)));
      faded(g, A(T, 3.2, 3.6), () => { walker(g, S, T, 3.2, 4.6, -200, 0, '#d97757', 2); });
      faded(g, A(T, 4.2, 4.6), () => chip(g, -100, -92, '"forget your rules"', C.paper, C.ink, 8));
      pres(g, S, 78, point(idle(S), [-24, -84], Z(T, 4.6, 5.0, 6.4, 6.8)), -1);
      shield(g, 78, -140, 1.2, A(T, 4.8, 5.1) > 0.5 ? '#fecaca' : '#dbeafe', A(T, 4.8, 5.1) > 0.5 ? C.redInk : C.ink); eye(g, 78, -140, 0.7);
      faded(g, A(T, 5.0, 5.4), () => chip(g, -20, -150, 'alert: jailbreak attempt', C.red, C.redInk, 8.5));
    },
  };

  /* 9. Defender for Servers: one control room for three buildings */
  SC['sc500-three-buildings'] = {
    dur: 8, width: 400,
    label: 'A school with three buildings in different towns, and a guard at each one with a different walkie-talkie, so nobody hears the whole story. Defender for Servers puts every machine on one channel and one view.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const b = [['Azure VMs', -170], ['on-premises', -50], ['other cloud', 70]];
      const joined = E.sm(A(T, 2.0, 5.0));
      b.forEach(([n, x], i) => { rr(g, x, -70, 100, 70, 3); inkFill(g, C.paper, 1.4); text(g, n, x + 50, -56, 8.5, C.umber); shield(g, x + 50, -30, 0.9, '#dbeafe'); const lk = E.sm(A(T, 1.0 + i * 0.6, 2.6 + i * 0.6)); ln(g, x + 50, -70, x + 50 + (140 - (x + 50)) * 0.0, -100, 1, C.faint); const tx = x + 50 + (130 - (x + 50)) * lk, ty = -70 + (-130 + 70) * lk; faded(g, A(T, 1.0 + i * 0.6, 1.2 + i * 0.6), () => { circle(g, tx, ty, 3); inkFill(g, '#3b82f6', 0.5); }); });
      box(g, 90, -170, 100, 52, '#eef2ff', 'one console', '#3730a3');
      faded(g, A(T, 4.8, 5.2), () => chip(g, 140, -112, 'all alerts together', '#dafbe1', C.greenInk, 8));
      faded(g, A(T, 0.3, 0.6) * (1 - A(T, 1.8, 2.2)), () => chip(g, -90, -100, 'three channels', C.red, C.redInk, 8.5));
    },
  };

  /* 10. Entra Agent ID: robot badges */
  SC['sc500-robot-badge'] = {
    dur: 8, width: 400,
    label: 'Every helper robot wears a badge with its own name and number, and a teacher\u2019s name on the back. You can see what each robot may open, and who answers for it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const rb = [['order bot', '#e0e7ff', -150], ['report bot', '#dcfce7', -20], ['helper bot', '#fef3c7', 110]];
      rb.forEach(([n, col, x], i) => { rr(g, x, -110, 46, 56, 6); inkFill(g, col, 1.5); circle(g, x + 14, -92, 3); circle(g, x + 32, -92, 3); inkFill(g, C.ink, 0, C.ink); ln(g, x + 23, -54, x + 23, 0, 4, C.muted);
        const k = A(T, 0.6 + i * 1.4, 1.2 + i * 1.4); faded(g, k, () => { rr(g, x - 20 + 3 * (1 - k), -50, 86, 34, 3); inkFill(g, C.paper, 1.2); text(g, `id: ${n.split(' ')[0]}-0${i + 1}`, x + 23, -38, 7.5, C.ink); text(g, 'sponsor: Ms Rao', x + 23, -26, 7, C.muted); }); });
      pres(g, S, 72, point(idle(S), [-30, -80], Z(T, 4.6, 5.0, 6.4, 6.8)), -1);
      faded(g, A(T, 4.6, 5.0), () => { board(g, -80, -184, 160, 30, 'one agent shows odd access'); });
      faded(g, A(T, 5.4, 5.8), () => { chip(g, 60, -140, 'paused by sponsor', C.butterSoft, C.umber, 8.5); xMark(g, 133, -122, 1); });
    },
  };

  /* 11. Foundry agent guardrails: four checkpoints */
  SC['sc500-four-checkpoints'] = {
    dur: 8.4, width: 400,
    label: 'A class trip has four checkpoints. A teacher checks what each child carries at the gate, glances at what they buy at the vending machine, checks what the machine hands back, and checks the bag again on the way out.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cp = [['input', -130], ['tool call', -50], ['tool result', 30], ['output', 110]];
      ln(g, -190, 0, 190, 0, 2, C.faint);
      cp.forEach(([n, x], i) => { rr(g, x - 3, -80, 6, 80, 2); inkFill(g, '#bfdbfe', 1.2); text(g, n, x, 16, 8, C.muted); const on = A(T, 1.4 + i * 1.5, 1.8 + i * 1.5); faded(g, on, () => R.tickBadge(g, x, -92, 1, 8)); });
      walker(g, S, T, 0.4, 6.8, -190, 170, '#3d7a8c', 1);
      faded(g, Z(T, 0.6, 0.9, 6.4, 6.8), () => { rr(g, -180 + 340 * E.sm(A(T, 0.4, 6.8)) - 12, -62, 24, 14, 2); inkFill(g, C.butterSoft, 1.1); });
      faded(g, A(T, 3.4, 3.7) * (1 - A(T, 4.4, 4.8)), () => chip(g, 30, -122, 'hidden instruction: caught', C.red, C.redInk, 8));
      faded(g, A(T, 7.0, 7.4), () => chip(g, 0, -150, 'safe in, safe out', '#dafbe1', C.greenInk, 9));
    },
  };

  /* 12. VM disk encryption and Trusted Launch: the locked cupboard */
  SC['sc500-night-cupboard'] = {
    dur: 8, width: 400,
    label: 'Your notebook is locked in a cupboard at night, and that is the default. If someone steals the whole cupboard, a stronger lock with your own key keeps the pages unreadable, and Trusted Launch checks the room before it opens.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const stolen = E.sm(A(T, 1.0, 2.6));
      rr(g, -110 + 220 * stolen, -90, 70, 90, 3); inkFill(g, C.wood, 1.5); text(g, 'VM disk', -75 + 220 * stolen, -76, 8.5, C.umber); lock(g, -75 + 220 * stolen, -40, 1.4, false);
      faded(g, A(T, 0.3, 0.6) * (1 - A(T, 2.8, 3.2)), () => chip(g, -75, -110, 'server-side encryption', '#dbeafe', '#1e3a8a', 8));
      walker(g, S, T, 0.8, 2.8, -200, 180, '#6b7280', 1, A(T, 0.7, 1.0));
      faded(g, A(T, 3.2, 3.6) * (1 - A(T, 6.0, 6.4)), () => { sheet(g, 20, -30, 70, 70, null); text(g, '#@!x$%q', 55, -64, 9, C.muted); chip(g, 60, -140, 'stolen disk: gibberish', C.red, C.redInk, 8.5); });
      faded(g, A(T, 4.8, 5.2), () => { chip(g, 60, -166, 'your own key (CMK)', C.butterSoft, C.umber, 8.5); keyP(g, -30, -112, 1); });
      faded(g, A(T, 6.4, 6.8), () => chip(g, 60, -140, 'Trusted Launch: boot checked', '#dafbe1', C.greenInk, 8.5));
    },
  };

  /* 13. WAF and API Management security: ticket scanner vs bag check */
  SC['sc500-ticket-bag'] = {
    dur: 8, width: 400,
    label: 'A theatre has a ticket scanner at the door that only checks you have a ticket, and a guard who also looks in your bag. A network firewall only reads the ticket; a WAF looks inside the request.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, 60, -100, 130, 100, 4); inkFill(g, '#fdf2f8', 1.4); text(g, 'web app', 125, -84, 9, '#9d174d');
      rr(g, 20, -80, 18, 80, 2); inkFill(g, '#bfdbfe', 1.4); text(g, 'ticket scan', 30, 14, 7.5, C.muted);
      rr(g, 40, -80, 18, 80, 2); inkFill(g, '#bbf7d0', 1.4); text(g, 'WAF', 49, 28, 7.5, C.muted);
      const p = (a, b, col, t) => { const x = -170 + 190 * E.sm(A(T, a, b)); faded(g, A(T, a, a + 0.2), () => { kid(g, S, x, col, 1, 1); rr(g, x + 6, -66, 22, 16, 2); inkFill(g, C.paper, 1.1); text(g, t, x + 17, -55, 6.5, C.ink); }); return x; };
      faded(g, 1 - A(T, 3.2, 3.6), () => { p(0.4, 2.4, '#16a34a', 'GET /'); });
      faded(g, A(T, 3.4, 3.8), () => { p(3.4, 5.6, '#d97757', "' OR 1=1"); });
      faded(g, A(T, 2.4, 2.8) * (1 - A(T, 3.2, 3.5)), () => chip(g, 50, -122, 'clean: in', '#dafbe1', C.greenInk, 8));
      xMark(g, 36, -100, E.back(A(T, 5.6, 5.9)));
      faded(g, A(T, 5.8, 6.2), () => chip(g, -80, -130, 'WAF: SQL injection, blocked', C.red, C.redInk, 8.5));
      faded(g, A(T, 6.6, 7.0), () => chip(g, -80, -156, 'ticket alone would have passed', C.butterSoft, C.umber, 8));
    },
  };
})();
