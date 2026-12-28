// AZ-305 design lessons: on-premises access, relational data protection,
// database scaling, service + compute tiers, data integration, hot and cold
// analytics, batch processing.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, arcPt, poly, tickBadge, lp } = R;
  const { bump, lock, label } = window.STICK_KIT;
  /** Draw fn at alpha a; nested calls multiply, so a faded row fades everything in it. */
  function faded(g, a, fn) { if (a <= 0.01) return; g.save(); g.globalAlpha *= Math.min(1, a); fn(); g.restore(); }
  const OR = { ink: '#d97757', far: '#e8b7a3' };
  const TEAL = { ink: '#3d7a8c', far: '#a9c9d1' };
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const cheer = (pose, k) => mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const s = (T, a, b) => (T < 0 ? 0 : E.sm(seg(T, a, b)));
  const b4 = (T, a, b, c, d) => (T < 0 ? 0 : bump(T, a, b, c, d));

  /** A database drum: x centre, y bottom. */
  function drum(g, x, y, w, h, name, fill, lw) {
    const ry = Math.min(8, w * 0.14);
    g.beginPath();
    g.moveTo(x - w / 2, y - h + ry);
    g.lineTo(x - w / 2, y - ry);
    g.ellipse(x, y - ry, w / 2, ry, 0, Math.PI, 0, true);
    g.lineTo(x + w / 2, y - h + ry);
    g.closePath();
    inkFill(g, fill || C.paper, lw || 1.5);
    g.beginPath(); g.ellipse(x, y - h + ry, w / 2, ry, 0, 0, Math.PI * 2); inkFill(g, C.paper, lw || 1.5);
    if (name) label(g, name, x, y - h / 2 + 7, w - 8, 9, C.umber);
  }
  function envelope(g, p, a) {
    faded(g, a, () => {
      rr(g, p[0] - 10, p[1] - 7, 20, 14, 2); inkFill(g, C.butterHi, 1.2);
      ln(g, p[0] - 9, p[1] - 6, p[0], p[1] + 1, 1); ln(g, p[0] + 9, p[1] - 6, p[0], p[1] + 1, 1);
    });
  }
  const page = (g, x, y, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); rr(g, -7, -9, 14, 18, 1.5); inkFill(g, C.paper, 1.1); ln(g, -4, -4, 4, -4, 0.9, C.muted); ln(g, -4, 0, 3, 0, 0.9, C.muted); g.restore(); };

  /* ------------------------------------ on-premises: the helper phones out */
  SC['arc-helper-phones-out'] = {
    dur: 7.8, width: 420,
    label: 'A helper inside the house phones out to a guard. The guard checks a visitor, then the message travels down the helper\'s own line to the app. The front door stays locked the whole time.',
    draw(g, S) {
      const T = Tof(S, this.dur), out = s(T, 7.1, 7.6);
      const line = s(T, 0.5, 1.4) * (1 - out), ok = s(T, 2.4, 2.8) * (1 - out), go = s(T, 3.2, 4.6), inn = s(T, 4.8, 5.5), done = s(T, 5.5, 5.8) * (1 - out);
      // house
      poly(g, [[6, -130], [105, -174], [204, -130]], true); inkFill(g, C.wood, 1.5);
      rr(g, 14, -130, 182, 130, 2); inkFill(g, '#fbfaf5', 1.6);
      text(g, 'your network', 105, -140, 9, C.umber);
      rr(g, 6, -74, 14, 74, 2); inkFill(g, C.wood, 1.5); lock(g, 13, -34, 1, false);
      // app
      rr(g, 140, -72, 46, 72, 4); inkFill(g, done > 0.5 ? '#dafbe1' : C.paper, 1.5); text(g, 'app', 163, -52, 9.5, C.umber);
      for (let i = 0; i < 3; i++) ln(g, 148, -38 + i * 10, 178, -38 + i * 10, 1.6, C.faint);
      // guard post
      rr(g, -196, -48, 52, 48, 3); inkFill(g, C.sky, 1.5);
      // the line: grows from the helper outwards
      const A = [72, -92], B = [-152, -98];
      if (line > 0.01) for (let i = 0; i < 30 * line; i++) { const p = arcPt(A, B, 46, i / 30), q = arcPt(A, B, 46, (i + 0.55) / 30); ln(g, p[0], p[1], q[0], q[1], 1.8, C.greenInk); }
      faded(g, line, () => pill(g, -66, -162, 'outbound only', '#dafbe1', C.greenInk, 9));
      fig(g, stand(point(idle(S, 2), [24, -92], Math.max(b4(T, 2.0, 2.3, 3.0, 3.3), 0))), -176, 0, { ...TEAL });
      fig(g, stand(point(idle(S), [24, -84], b4(T, 1.4, 1.8, 2.6, 3.0))), -92, 0, { sx: -1, wave: S.wave, wt: S.wt });
      fig(g, stand(point(idle(S, 1), [13, -92], T < 0 ? 0 : s(T, 0.2, 0.5) * (1 - s(T, 6.9, 7.3)))), 62, 0, { ...OR });
      rr(g, 72, -98, 7, 13, 2); if (line > 0.2) inkFill(g, C.ink, 1);
      tickBadge(g, -128, -118, ok);
      text(g, 'guard: Entra ID', -168, 16, 9, C.muted); text(g, 'visitor', -92, 16, 9, C.muted); text(g, 'connector', 62, 16, 9, C.muted);
      if (go > 0 && inn < 1) envelope(g, inn > 0 ? arcPt([98, -112], [163, -76], 16, inn) : arcPt([-152, -112], [98, -112], 34, go), 1);
      tickBadge(g, 186, -72, done);
      sparks(g, 163, -78, T < 0 ? 0 : seg(T, 5.6, 6.2), 14, 6);
    },
  };

  /* --------------------------------- relational protection: four covers */
  SC['arc-four-covers'] = {
    dur: 9.4, width: 410,
    label: 'One table, four protections. TDE locks the files in the drawer. Masking covers part of a card number. Row-level security leaves only your own row. Always Encrypted scrambles the column, so even the administrator cannot read it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = (a) => b4(T, a, a + 0.35, a + 1.75, a + 2.05);
      const tde = k(0.5), mask = k(2.5), rls = k(4.5), ae = b4(T, 6.5, 6.85, 8.6, 9.0);
      // cabinet: the table on top, the file drawer below
      rr(g, -120, -168, 200, 168, 5); inkFill(g, C.paper, 1.6);
      text(g, 'Customers', -20, -152, 10, C.umber);
      ln(g, -112, -144, 72, -144, 1.2, C.faint);
      const rows = [['Asha', '4111 7302'], ['Ben', '5500 1846'], ['Chen', '3782 9051']];
      rows.forEach(([n, c], i) => {
        const y = -122 + i * 24, a = i === 0 ? 1 : 1 - rls * 0.94;
        faded(g, a, () => {
          if (i === 0 && rls > 0.01) faded(g, rls, () => { rr(g, -112, y - 14, 184, 20, 3); g.fillStyle = '#dafbe1'; g.fill(); });
          text(g, n, -104, y, 10, C.ink, 'left');
          faded(g, 1 - ae, () => { text(g, c.slice(0, 4), 4, y, 10, C.ink, 'left'); text(g, c.slice(5), 36, y, 10, C.ink, 'left'); });
          faded(g, ae, () => text(g, ['x9#fQ2!a', 'k7&Zp0%v', 'r3@Lm8*c'][i], 4, y, 10, C.redInk, 'left'));
          faded(g, mask, () => { rr(g, 0, y - 11, 32, 15, 6); inkFill(g, '#f5d5b8', 1.1); });
        });
      });
      rr(g, -110, -48, 180, 38, 3); inkFill(g, tde > 0.5 ? C.butterSoft : '#f4f4f2', 1.4);
      text(g, 'data files and backups', -20, -25, 9, C.umber);
      lock(g, 56, -24, Math.max(0, tde), false);
      const say = [[tde, 'TDE: files locked'], [mask, 'masking: part covered'], [rls, 'row-level: only your rows'], [ae, 'Always Encrypted: admin can\'t read it']];
      let pose = idle(S);
      pose = point(pose, [36, -58], tde);
      pose = point(pose, [36, -104], Math.max(mask, rls));
      pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), ae);
      fig(g, stand(pose), 122, 0, { sx: -1, wave: S.wave, wt: S.wt, ...(ae > 0.5 ? TEAL : {}) });
      text(g, ae > 0.5 ? 'admin' : 'app user', 122, 16, 9, C.muted);
      say.forEach(([a, t]) => faded(g, a, () => pill(g, -20, -179, t, C.sky, C.ink, 9)));
    },
  };

  /* ----------------------------------------- scaling: copies, then slices */
  SC['arc-copies-and-slices'] = {
    dur: 8.6, width: 420,
    label: 'A queue of readers waits at one database. Read copies appear and the queue spreads out. When writes outgrow it, the database is cut into slices, A to M and N to Z.',
    draw(g, S) {
      const T = Tof(S, this.dur), out = s(T, 7.9, 8.4);
      const copy = s(T, 1.2, 1.8) * (1 - s(T, 4.3, 4.7)), cut = s(T, 5.2, 6.0) * (1 - out);
      const spread = s(T, 1.8, 2.6) * (1 - s(T, 4.0, 4.6));
      const X = -10;
      faded(g, copy, () => { drum(g, X + 84, 0, 54, 70, 'copy', '#eef6ff'); drum(g, X + 154, 0, 54, 70, 'copy', '#eef6ff'); });
      if (cut < 0.02) { drum(g, X, 0, 66, 92, 'orders', C.butterSoft); }
      else {
        const d = cut * 30;
        drum(g, X + d * 0.2, 0, 60, 92 - cut * 24, cut > 0.6 ? 'A–M' : '', C.butterSoft);
        drum(g, X + 14 + d * 2.4, 0, 60, 92 - cut * 24, cut > 0.6 ? 'N–Z' : '', '#dafbe1');
      }
      // readers (heads and bodies)
      const home = [-54, -72, -90], to = [X + 0, X + 84, X + 154];
      for (let i = 0; i < 3; i++) {
        const p = i === 0 ? [home[0], 0] : arcPt([home[i], 0], [to[i], -68], 62, spread);
        circle(g, p[0], p[1] - 30, 6); inkFill(g, C.paper, 1.6);
        ln(g, p[0], p[1] - 24, p[0], p[1] - 10, 2); ln(g, p[0], p[1] - 10, p[0] - 4, p[1], 1.8); ln(g, p[0], p[1] - 10, p[0] + 4, p[1], 1.8);
      }
      text(g, T > 4.7 && T < 8.1 ? 'writers' : 'readers', -72, 16, 9, C.muted);
      faded(g, copy, () => pill(g, 30, -176, 'many reads? add copies', C.sky, C.ink, 9.5));
      faded(g, cut, () => pill(g, 30, -176, 'too many writes? cut it into shards', '#dafbe1', C.greenInk, 9.5));
      let pose = idle(S);
      pose = point(pose, [36, -96], Math.max(b4(T, 0.8, 1.2, 2.0, 2.4), b4(T, 4.9, 5.2, 6.0, 6.4)));
      fig(g, stand(pose), -150, 0, { wave: S.wave, wt: S.wt });
      sparks(g, X + 40, -100, T < 0 ? 0 : seg(T, 5.9, 6.5), 16, 6);
    },
  };

  /* ------------------------------- tiers: how strong, and always awake? */
  SC['arc-strong-or-sleepy'] = {
    dur: 9, width: 420,
    label: 'First pick the service tier: General Purpose, Business Critical with a spare copy, or Hyperscale that grows tall. Then pick the compute tier: provisioned is always awake, serverless sleeps until a query arrives.',
    draw(g, S) {
      const T = Tof(S, this.dur), out = s(T, 8.3, 8.8);
      const bc = s(T, 0.9, 1.3) * (1 - s(T, 2.4, 2.8)), hs = s(T, 2.6, 3.4) * (1 - out);
      const wake = s(T, 5.6, 6.0) * (1 - s(T, 7.5, 8.0)), q = s(T, 4.7, 5.6);
      // service tier drum
      const h = 64 + hs * 66;
      faded(g, bc, () => { drum(g, -76, 0, 48, 64, 'replica', '#eef6ff'); });
      drum(g, -134, 0, 56, h, '', hs > 0.5 ? '#dafbe1' : bc > 0.5 ? C.sky : C.butterSoft);
      const nm = hs > 0.5 ? 'Hyperscale' : bc > 0.5 ? 'Business Critical' : 'General Purpose';
      pill(g, -134, -160, nm, C.paper, C.ink, 9);
      text(g, 'service tier: how strong', -122, 16, 9, C.umber);
      // compute tier: two machines
      const box = (x, name, on, sleepy) => {
        rr(g, x - 32, -66, 64, 66, 5); inkFill(g, on > 0.5 ? C.butterHi : '#e9ebee', 1.5);
        const open = on > 0.5;
        for (const dx of [-11, 11]) { if (open) { circle(g, x + dx, -48, 3.4); g.fillStyle = C.ink; g.fill(); } else ln(g, x + dx - 5, -47, x + dx + 5, -47, 1.8); }
        ln(g, x - 7, -32, x + 7, -32, 1.8);
        text(g, name, x, -11, 9.5, C.umber);
        if (sleepy > 0.02) for (let i = 0; i < 3; i++) { const f = (S.t * 0.35 + i / 3) % 1; faded(g, sleepy * Math.sin(Math.PI * f), () => text(g, 'z', x + 20 + f * 12, -76 - f * 40, 9 + i, C.muted)); }
      };
      box(76, 'provisioned', 1, 0); box(160, 'serverless', wake, 1 - wake);
      text(g, 'compute tier: always awake?', 118, 16, 9, C.umber);
      if (q > 0 && q < 1) { const p = arcPt([30, -100], [160, -70], 56, q); pill(g, p[0], p[1], 'query', C.sky, C.ink, 8.5); }
      sparks(g, 160, -70, T < 0 ? 0 : seg(T, 5.6, 6.2), 16, 6);
      let pose = idle(S);
      pose = mix(pose, P({ hF: [22, -118], hB: [-4, -54], head: [6, -117] }), Math.max(b4(T, 4.3, 4.7, 5.0, 5.4), 0));
      const left = Math.max(b4(T, 0.5, 0.9, 1.4, 1.7), b4(T, 2.3, 2.6, 3.3, 3.6));
      pose = mix(pose, P({ hF: [36, -98], hB: [-4, -52], head: [10, -115], chest: [3, -90] }), left);
      fig(g, stand(pose), 4, 0, { sx: T > 0.25 && T < 3.95 ? -1 : 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ---------------------------- integration: the night paper round */
  SC['arc-paper-round'] = {
    dur: 8.6, width: 430,
    label: 'A robot collects papers from each house at night. The last house is locked, so a helper inside passes the papers through the window. Everything goes into one big box, the data lake.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const HX = [-140, -56, 28], NAMES = ['shop', 'website', 'factory'];
      const home = -192, stop = [-116, -32, 66], drop = 112;
      const ws = T < 0 ? null : T < 1.5 ? R.walkSeg(T, 0.2, 1.0, home, stop[0]) : T < 3.0 ? R.walkSeg(T, 1.6, 2.4, stop[0], stop[1]) : T < 4.8 ? R.walkSeg(T, 3.0, 3.8, stop[1], stop[2]) : T < 6.5 ? R.walkSeg(T, 4.9, 5.5, stop[2], drop) : R.walkSeg(T, 6.7, 8.3, drop, home);
      const x = ws ? ws.x : home, back = T >= 6.7 && T < 8.3;
      // moon
      circle(g, -196, -166, 10); inkFill(g, C.butterHi, 1.2); circle(g, -191, -169, 8.5); g.fillStyle = '#fff'; g.fill();
      HX.forEach((hx, i) => {
        poly(g, [[hx - 36, -128], [hx, -156], [hx + 36, -128]], true); inkFill(g, i === 2 ? C.steel : C.wood, 1.4);
        rr(g, hx - 30, -128, 60, 128, 2); inkFill(g, '#fbfaf5', 1.4);
        text(g, NAMES[i], hx, -133, 8.5, C.umber);
        rr(g, hx - 24, -52, 18, 52, 2); inkFill(g, C.butterSoft, 1.2);
      });
      lock(g, HX[2] - 15, -22, 1, false);
      // the helper's window
      rr(g, HX[2] - 4, -104, 28, 28, 2); inkFill(g, '#e0ecfb', 1.3); circle(g, HX[2] + 10, -87, 6); inkFill(g, C.paper, 1.8, OR.ink);
      faded(g, b4(T, 3.6, 3.9, 5.0, 5.3), () => pill(g, HX[2] + 40, -172, 'helper inside passes it out', '#dafbe1', C.greenInk, 9));
      // lake box
      rr(g, 140, -62, 64, 62, 3); inkFill(g, C.sky, 1.6); text(g, 'data lake', 172, -28, 9.5, C.ink);
      const T0 = [1.0, 2.4, 3.9], from = [[HX[0] + 14, -80], [HX[1] + 14, -80], [HX[2] + 10, -86]];
      const carry = b4(T, 1.0, 1.4, 5.7, 6.1);
      let pose = breathe(REST(), S.t);
      pose = mix(pose, P({ hF: [22, -70], hB: [17, -66], hang: 0, head: [8, -116] }), carry);
      if (ws) pose = legs(pose, ws.ph, ws.amp, { arms: false, stride: ws.stride }); else pose = stand(pose);
      const J = fig(g, pose, x, 0, { sx: back ? -1 : 1, ink: OR.ink, far: OR.far, bot: { col: '#d97757', dark: '#a8553a', glow: T < 0 ? 0 : 1, blink: pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy: T > 6.0 && T < 7.6 }, wave: S.wave, wt: S.wt });
      T0.forEach((t0, i) => {
        const k = s(T, t0, t0 + 0.45), d = s(T, 5.6 + i * 0.14, 6.05 + i * 0.14);
        if (k <= 0 || d >= 1) return;
        const hold = [x + 23, -76 - i * 3];
        const p = d > 0 ? arcPt(hold, [172, -56], 34, d) : arcPt(from[i], hold, 10, k);
        page(g, p[0], p[1], 0.1 * (i - 1));
      });
      if (carry > 0.3 && J) R.frontArm(g, J);
      tickBadge(g, 200, -64, s(T, 6.3, 6.6) * (1 - s(T, 8.0, 8.4)));
    },
  };

  /* ------------------------------------ analytics: fire bell, night shift */
  SC['arc-bell-or-night-shift'] = {
    dur: 8.6, width: 430,
    label: 'Events arrive. An urgent one rings the bell straight away: the hot path. The rest pile up for the night shift, who counts them and leaves a report by morning: the cold path.',
    draw(g, S) {
      const T = Tof(S, this.dur), out = s(T, 7.9, 8.4);
      const hot = s(T, 0.6, 1.4), ring = b4(T, 1.4, 1.55, 3.0, 3.4), night = b4(T, 3.6, 4.1, 6.2, 6.7), rep = s(T, 5.6, 6.5) * (1 - out);
      // bell on a post
      ln(g, -70, 0, -70, -138, 3.2, C.umber); ln(g, -70, -138, -96, -138, 3.2, C.umber);
      g.save(); g.translate(-96, -138); g.rotate(Math.sin(S.t * 30) * 0.32 * ring);
      g.beginPath(); g.moveTo(-14, 26); g.quadraticCurveTo(-10, 4, 0, 3); g.quadraticCurveTo(10, 4, 14, 26); g.closePath(); inkFill(g, ring > 0.3 ? C.redInk : C.amber, 1.5);
      circle(g, 0, 29, 3.4); inkFill(g, C.ink, 1); g.restore();
      sparks(g, -96, -120, T < 0 ? 0 : seg(T, 1.45, 2.1), 24, 8, C.redInk);
      text(g, 'hot path: now', -96, 16, 9.5, C.redInk);
      // events
      pill(g, -176, -168, 'events', C.sky, C.ink, 9);
      if (hot > 0 && hot < 1) { const p = arcPt([-176, -146], [-104, -112], 14, hot); circle(g, p[0], p[1], 6); inkFill(g, C.redInk, 1.2); }
      for (let i = 0; i < 6; i++) {
        const a = s(T, 1.0 + i * 0.32, 1.8 + i * 0.32); if (a <= 0) continue;
        const tx = 22 + (i % 3) * 16, ty = -8 - Math.floor(i / 3) * 15;
        const p = arcPt([-160, -146], [tx, ty], 22, a);
        faded(g, 1 - s(T, 4.2 + (5 - i) * 0.16, 4.5 + (5 - i) * 0.16), () => { rr(g, p[0] - 7, p[1] - 6, 14, 13, 2); inkFill(g, C.wood, 1.2); });
      }
      // report board
      R.stand(g, 134, 196, -78);
      rr(g, 126, -150, 78, 74, 4); inkFill(g, C.paper, 1.5); text(g, 'report', 165, -136, 9, C.umber);
      [22, 34, 46].forEach((h, i) => { const hh = h * E.soft(Math.max(0, Math.min(1, rep * 3 - i))); if (hh > 2) { rr(g, 136 + i * 21, -82 - hh, 14, hh, 2); inkFill(g, C.greenInk, 1); } });
      ln(g, 133, -82, 198, -82, 1.3);
      // moon and night
      faded(g, night, () => { circle(g, 60, -158, 11); inkFill(g, C.butterHi, 1.3); circle(g, 65, -161, 9); g.fillStyle = '#fff'; g.fill(); text(g, 'night shift', 60, -134, 9, C.muted); });
      text(g, 'cold path: later', 100, 16, 9.5, C.greenInk);
      fig(g, stand(cheer(idle(S, 1), b4(T, 1.35, 1.8, 2.8, 3.3))), -150, 0, { wave: S.wave, wt: S.wt });
      let pose = idle(S, 2);
      pose = mix(pose, P({ hF: [30, -56], hB: [-4, -52], head: [12, -112], chest: [5, -88] }), b4(T, 3.8, 4.2, 4.9, 5.2));
      pose = point(pose, [36, -98], b4(T, 5.4, 5.7, 6.4, 6.8));
      fig(g, stand(pose), 92, 0, { sx: T > 3.7 && T < 5.25 ? -1 : 1, ...TEAL });
    },
  };

  /* ---------------------------------------- batch: washing plates */
  SC['arc-plate-washers'] = {
    dur: 9.4, width: 430,
    label: 'A pool of friends washes a pile of plates, one plate each at a time. One friend, a Spot node, has to leave, so that plate goes back and someone else washes it. When the pile is done, everyone goes home.',
    draw(g, S) {
      const T = Tof(S, this.dur), out = s(T, 8.7, 9.2);
      const X = [-66, 24, 114], names = ['dedicated', 'Spot', 'Spot'];
      const plate = (x, y, clean, a = 1) => faded(g, a, () => { g.beginPath(); g.ellipse(x, y, 13, 4.5, 0, 0, Math.PI * 2); inkFill(g, clean ? '#dafbe1' : C.wood, 1.3); });
      // each task: [start, washer]; the 3rd is interrupted, then rerun by washer 0
      const tasks = [[0.4, 0], [0.7, 1], [1.0, 2, true], [2.6, 0], [2.9, 1], [4.8, 0]];
      const sink = (i) => [X[i] + 24, -52];
      const started = tasks.filter(([t0]) => T >= t0).length;
      const returned = T >= 3.6 ? 1 : 0;
      const doneN = tasks.filter(([t0, , bad]) => !bad && T >= t0 + 1.7).length;
      // dirty pile (5 plates; the interrupted one comes back)
      const left = T < 0 ? 5 : Math.max(0, 5 - Math.min(started, 5) + returned - (started > 5 ? 1 : 0));
      const refill = out > 0.5 ? 5 : left;
      for (let i = 0; i < refill; i++) plate(-166, -6 - i * 7, false);
      text(g, 'job', -166, 16, 9, C.muted);
      for (let i = 0; i < doneN; i++) plate(184, -6 - i * 7, true, 1 - out);
      text(g, 'done', 184, 16, 9, C.muted);
      const gone = s(T, 3.2, 3.9) * (1 - out), home = s(T, 7.4, 8.1) * (1 - out);
      X.forEach((x, i) => {
        const a = 1 - Math.max(i === 2 ? gone : 0, i > 0 ? home : home * 0);
        const busy = T >= 0 && tasks.some(([t0, w, bad]) => w === i && T > t0 + 0.4 && T < t0 + (bad ? 2.1 : 1.4));
        const kb = tasks.reduce((m, [t0, w, bad]) => (w === i ? Math.max(m, b4(T, t0 + 0.2, t0 + 0.5, t0 + (bad ? 2.0 : 1.3), t0 + (bad ? 2.3 : 1.6))) : m), 0);
        const wob = busy ? Math.sin(S.t * 14) * 2.5 : 0;
        faded(g, a, () => {
          rr(g, x + 8, -42, 34, 42, 3); inkFill(g, C.sky, 1.4);
          let pose = idle(S, i);
          pose = mix(pose, P({ hF: [22 + wob, -56], hB: [18 - wob, -54], hang: 0, head: [10, -113], chest: [3, -90] }), kb);
          fig(g, stand(pose), x, 0, i === 0 ? { wave: S.wave, wt: S.wt } : { ...OR });
          text(g, names[i], x + 8, 16, 9, i ? OR.ink : C.umber);
        });
      });
      tasks.forEach(([t0, w, bad]) => {
        const go = s(T, t0, t0 + 0.4), back = bad ? s(T, 3.0, 3.6) : s(T, t0 + 1.3, t0 + 1.7);
        if (go <= 0 || back >= 1) return;
        const from = [-166, -36], at = sink(w);
        const p = back > 0 ? arcPt(at, bad ? from : [184, -30], 98, back) : arcPt(from, at, w ? 98 : 48, go);
        plate(p[0], p[1], back > 0 && !bad);
      });
      faded(g, b4(T, 3.1, 3.4, 5.4, 5.7), () => pill(g, 20, -172, 'Spot node left: wash that plate again', C.butterSoft, C.umber, 9.5));
      faded(g, b4(T, 7.2, 7.5, 8.6, 8.9), () => pill(g, 20, -172, 'all done: pool shrinks', '#dafbe1', C.greenInk, 9.5));
      tickBadge(g, 200, -48, s(T, 6.5, 6.8) * (1 - out));
    },
  };
})();
