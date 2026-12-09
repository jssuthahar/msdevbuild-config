// AZ-900 cloud concepts, part 4: high availability, elasticity, reliability,
// predictability, security, governance, manageability, serverless.
// One file, several scenes (each id is registered separately).
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, bubble, arcPt, poly, tickBadge } = R;
  const { bump, faded, walk, xMark, lock, cloud, server, label } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S) => { const p = breathe(REST(), S.t); const l = pulse(S.t, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const cheer = (pose, k) => mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };

  /* ------------------------------------------- high availability: bulbs */
  SC['az-ha-bulbs'] = {
    dur: 6.8, width: 400,
    label: 'High availability is like a classroom with many light bulbs. One bulb breaks, but the others keep the room lit.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = idle(S), broke = 0, say = 0;
      if (T >= 0) {
        broke = seg(T, 1.6, 1.8) * (1 - seg(T, 5.8, 6.2));
        pose = point(pose, [30, -108], bump(T, 2.0, 2.3, 3.4, 3.7));
        say = seg(T, 2.6, 2.8) * (1 - seg(T, 4.8, 5.0));
        pose = cheer(pose, bump(T, 3.8, 4.2, 4.8, 5.2));
      }
      pose = stand(pose);
      ln(g, -170, -170, 190, -170, 2);
      faded(g, 0.25, () => { rr(g, -170, -160, 360, 160, 4); fillC(g, '#fef9c3'); });
      [-120, -50, 20, 90, 160].forEach((x, i) => {
        ln(g, x, -170, x, -150, 1.5);
        const off = i === 2 ? broke : 0;
        circle(g, x, -142, 8); inkFill(g, off > 0.5 ? '#d1d5db' : C.butterHi, 1.2);
        if (off < 0.5) faded(g, 0.5, () => { circle(g, x, -142, 15); fillC(g, '#fef3c7'); });
        if (off > 0.5) { ln(g, x - 4, -146, x + 2, -140, 1.4); ln(g, x + 2, -140, x - 2, -136, 1.4); }
      });
      xMark(g, 34, -156, broke * (T > 1.8 && T < 3.6 ? 1 : 0));
      for (let i = 0; i < 4; i++) { rr(g, -150 + i * 70, -30, 40, 6, 2); inkFill(g, C.wood, 1.2); ln(g, -146 + i * 70, -24, -146 + i * 70, 0, 1.6); ln(g, -114 + i * 70, -24, -114 + i * 70, 0, 1.6); }
      fig(g, pose, -10, 0, { sx: 1, wave: S.wave, wt: S.wt });
      bubble(g, 70, -104, 'still bright!', say, { tail: -60 });
    },
  };

  /* --------------------------------------------- elasticity: rubber band */
  SC['az-elastic-band'] = {
    dur: 7, width: 400,
    label: 'Elasticity is like a rubber band around a stack of cards. Add cards and it stretches; take them away and it shrinks back on its own.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = idle(S), n = 3;
      if (T >= 0) {
        const add = [0.6, 1.1, 1.6, 2.1].filter((t) => T > t).length;
        const rem = [3.8, 4.3, 4.8, 5.3].filter((t) => T > t).length;
        n = 3 + add - rem;
        pose = point(pose, [34, -70], Math.max(bump(T, 0.4, 0.6, 2.2, 2.5), bump(T, 3.6, 3.8, 5.4, 5.7)));
      }
      pose = stand(pose);
      const h = n * 12;
      for (let i = 0; i < n; i++) { rr(g, -40, -10 - i * 12 - 10, 90, 10, 2); inkFill(g, i % 2 ? '#e0ecfb' : '#fdf0d5', 1.1); }
      // the band hugs the stack
      g.beginPath(); g.ellipse(5, -10 - h / 2, 50, h / 2 + 6, 0, 0, Math.PI * 2);
      g.lineWidth = 3; g.strokeStyle = '#ef4444'; g.stroke();
      pill(g, 5, -h - 40, `${n} cards: band fits`, C.butterSoft, C.umber, 9);
      text(g, 'load grows: stretch     load drops: shrink', 0, 16, 8.5, C.muted);
      fig(g, pose, -110, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* --------------------------------------------- reliability: backups */
  SC['az-reliable-copies'] = {
    dur: 7.4, width: 400,
    label: 'Reliability: save your project on the laptop, a USB stick and in email. The laptop dies the night before, so you open the copy from the USB stick.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = idle(S), copies = [0, 0], dead = 0, back = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.8, 7.3);
        copies = [seg(T, 0.5, 0.9), seg(T, 1.2, 1.6)].map((k) => k * (1 - out));
        pose = point(pose, [34, -80], Math.max(bump(T, 0.3, 0.5, 0.9, 1.1), bump(T, 1.0, 1.2, 1.6, 1.8)));
        dead = seg(T, 2.6, 2.8) * (1 - out);
        back = seg(T, 4.0, 4.4) * (1 - out);
        pose = point(pose, [30, -104], bump(T, 3.6, 3.9, 4.6, 4.9));
        pose = cheer(pose, bump(T, 4.6, 5.0, 5.6, 6.0));
      }
      pose = stand(pose);
      // desk with laptop
      rr(g, -40, -42, 90, 6, 3); inkFill(g, C.wood, 1.3); ln(g, -34, -36, -36, 0, 2); ln(g, 44, -36, 46, 0, 2);
      rr(g, -26, -48, 56, 6, 2); inkFill(g, C.steel, 1.2);
      poly(g, [[-22, -48], [26, -48], [30, -86], [-18, -86]], true); inkFill(g, dead > 0.5 ? '#374151' : '#dbeafe', 1.3);
      if (dead > 0.5) { text(g, 'dead', 4, -64, 9, '#f87171'); for (let i = 0; i < 3; i++) { circle(g, 6 + i * 6, -96 - ((S.t * 20 + i * 8) % 20), 3); fillC(g, '#9ca3af'); } }
      else label(g, 'project.docx', 4, -64, 44, 8, C.ink);
      // the copies
      faded(g, copies[0], () => { rr(g, 80, -66, 26, 14, 3); inkFill(g, C.butterSoft, 1.2); rr(g, 106, -62, 8, 6, 1); inkFill(g, C.steel, 1); text(g, 'USB', 93, -56, 7.5, C.umber); });
      faded(g, copies[1], () => { rr(g, 130, -70, 34, 22, 2); inkFill(g, C.paper, 1.2); ln(g, 130, -70, 147, -58, 1); ln(g, 164, -70, 147, -58, 1); text(g, 'email', 147, -40, 7.5, C.muted); });
      if (back > 0.01 && dead > 0.5) { const p = arcPt([93, -66], [4, -100], 30, back); faded(g, 1, () => pill(g, p[0], p[1], 'opened from USB', '#dafbe1', C.greenInk, 8.5)); }
      fig(g, pose, -110, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------------ predictability: pocket money */
  SC['az-predict-money'] = {
    dur: 7, width: 400,
    label: 'Predictability is like getting the same pocket money every week: you can plan that in three weeks you will have enough for the game.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = idle(S), weeks = 0, got = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.4, 6.9);
        weeks = [0.6, 1.8, 3.0].filter((t) => T > t).length;
        got = seg(T, 3.3, 3.6) * (1 - out);
        pose = cheer(pose, bump(T, 3.4, 3.8, 4.6, 5.0));
      }
      pose = stand(pose);
      pill(g, -60, -176, 'plan: 3 weeks x $10 = game', C.sky, C.ink, 9.5);
      for (let w = 0; w < 3; w++) {
        const x = -150 + w * 70;
        rr(g, x - 28, -140, 56, 28, 4); inkFill(g, w < weeks ? C.butterSoft : C.paper, 1.3);
        text(g, `week ${w + 1}: $10`, x, -122, 8.5, C.ink);
      }
      // jar filling
      rr(g, 80, -100, 50, 100, 8); inkFill(g, C.paper, 1.6);
      const lvl = Math.min(1, (weeks / 3) * (1 - out));
      if (lvl > 0) { rr(g, 82, -2 - 96 * lvl, 46, 96 * lvl, 6); fillC(g, '#fde68a'); }
      text(g, `$${Math.round(weeks * 10 * (1 - out))}`, 105, -50, 11, C.umber);
      faded(g, got, () => { rr(g, 146, -60, 40, 30, 4); inkFill(g, '#e0ecfb', 1.3); text(g, 'game', 166, -41, 8.5, C.ink); tickBadge(g, 184, -60, got); });
      fig(g, pose, -10, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* -------------------------------------------- security: piggy vs bank */
  SC['az-security-vault'] = {
    dur: 7.2, width: 400,
    label: 'Security in the cloud is like keeping savings in a real bank instead of a piggy bank. A thief gets the piggy bank open, but the bank vault holds.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = idle(S), tx = -40, thief = 0, popped = 0, tries = 0, moved = 0, out = 0, tDir = 1;
      let tp = stand(breathe(REST(), S.t + 1));
      if (T >= 0) {
        out = seg(T, 6.6, 7.1);
        moved = E.sm(seg(T, 0.4, 1.2)) * (1 - out);
        pose = point(pose, [34, -90], bump(T, 0.2, 0.4, 1.2, 1.4));
        thief = seg(T, 1.6, 1.9) * (1 - seg(T, 5.6, 6.0));
        const ws = T < 4.5 ? walk(T, 1.8, 3.0, -100, 40) : walk(T, 4.6, 5.8, 40, -100);
        tx = ws.x; tDir = T < 4.5 ? 1 : -1;
        tp = legs(breathe(REST(), S.t + 1), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        tries = bump(T, 3.1, 3.3, 4.0, 4.3);
        tp = mix(tp, P({ hF: [30, -80], hB: [26, -76], head: [12, -110], chest: [5, -88], hang: 0 }), tries);
      }
      // piggy bank (now empty) and the bank
      g.beginPath(); g.ellipse(-60, -20, 22, 16, 0, 0, Math.PI * 2); inkFill(g, '#fbcfe8', 1.3);
      text(g, 'piggy', -60, -16, 8, '#9d174d');
      rr(g, 70, -140, 120, 140, 4); inkFill(g, '#f4f4f2', 1.6);
      poly(g, [[64, -140], [130, -166], [196, -140]], true); inkFill(g, C.paper, 1.4);
      text(g, 'bank', 130, -146, 9, C.umber);
      circle(g, 130, -70, 34); inkFill(g, '#d1d5db', 2);
      circle(g, 130, -70, 8); inkFill(g, '#9ca3af', 1.2);
      const c = arcPt([-60, -38], [130, -70], 50, moved);
      if (T >= 0 && moved > 0.02 && moved < 0.98) { circle(g, c[0], c[1], 6); inkFill(g, C.butterHi, 1.1, C.umber); }
      lock(g, 160, -100, 1, false);
      faded(g, thief, () => fig(g, tp, tx, 0, { sx: tDir, ink: '#6b7280', far: '#d1d5db' }));
      xMark(g, 100, -116, tries > 0.5 ? 1 : 0);
      fig(g, pose, -150, 0, { sx: 1, wave: S.wave, wt: S.wt });
      faded(g, seg(T, 4.3, 4.5) * (1 - out), () => pill(g, 130, -186, 'vault holds: your data is safe', '#dafbe1', C.greenInk, 9));
      void popped;
    },
  };

  /* ---------------------------------------------- governance: magic door */
  SC['az-governance-door'] = {
    dur: 7.2, width: 400,
    label: 'Governance is like a magic school door that only opens if you follow the rules. Without the uniform tie it stays shut; with it, it opens.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = idle(S), x = -150, tie = 0, open = 0, no = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.6, 7.1);
        const ws = T < 2.6 ? walk(T, 0.2, 1.2, -150, -40) : T < 4.4 ? { x: -40, ph: 0, amp: 0, stride: 0 } : walk(T, 4.4, 5.6, -40, 60);
        x = T > 6.6 ? -150 : ws.x;
        pose = legs(pose, ws.ph, ws.amp, { arms: false, stride: ws.stride });
        no = E.back(seg(T, 1.3, 1.6)) * (1 - seg(T, 2.3, 2.6));
        pose = mix(pose, P({ hF: [10, -86], hB: [-3, -52], head: [10, -112] }), bump(T, 2.6, 2.9, 3.4, 3.7));
        tie = seg(T, 3.2, 3.4) * (1 - out);
        open = E.sm(seg(T, 3.9, 4.4)) * (1 - E.sm(seg(T, 5.8, 6.4)));
      } else pose = stand(pose);
      const fade = T < 0 ? 1 : T < 6.0 ? 1 : T < 6.5 ? 1 - seg(T, 6.0, 6.4) : seg(T, 6.7, 7.1);
      pill(g, 20, -176, 'rule: wear the uniform tie', C.butterSoft, C.umber, 9.5);
      rr(g, 0, -140, 46, 140, 3); inkFill(g, '#f4f4f2', 1.6);
      g.save(); g.translate(4, 0); g.scale(1 - open * 0.85, 1);
      rr(g, 0, -134, 38, 134, 2); inkFill(g, C.wood, 1.4); g.restore();
      xMark(g, -10, -150, no);
      const J = faded(g, fade, () => fig(g, pose, x, 0, { sx: 1, wave: S.wave, wt: S.wt }));
      if (tie > 0.01 && fade > 0.01) faded(g, tie * fade, () => { poly(g, [[x + 2, -92], [x + 6, -92], [x + 7, -76], [x + 4, -72], [x + 1, -76]], true); inkFill(g, C.redInk, 1); });
      void J;
    },
  };

  /* ------------------------------------------ manageability: control panel */
  SC['az-manage-panel'] = {
    dur: 7, width: 400,
    label: 'Manageability is like a city-builder game: tap a button on the control panel to build houses, see a warning when something goes wrong, and fix it from the panel.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = idle(S), built = 0, fire = 0, fixed = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.5, 7.0);
        built = [0.8, 1.0, 1.2, 1.4].filter((t) => T > t).length * (out > 0.5 ? 0 : 1);
        pose = point(pose, [30, -72], Math.max(bump(T, 0.4, 0.7, 1.0, 1.3), bump(T, 3.4, 3.7, 4.0, 4.3)));
        fire = seg(T, 2.4, 2.6) * (1 - seg(T, 3.9, 4.1));
        fixed = seg(T, 4.0, 4.2) * (1 - out);
      }
      pose = stand(pose);
      // tablet panel
      rr(g, -150, -96, 70, 48, 5); inkFill(g, '#1f2937', 1.4);
      rr(g, -142, -88, 54, 14, 3); inkFill(g, C.greenInk, 0); text(g, 'build 4', -115, -78, 8, '#fff');
      rr(g, -142, -70, 54, 14, 3); inkFill(g, fire > 0.5 ? C.redInk : '#4b5563', 0); text(g, fire > 0.5 ? 'alert: fix' : 'all ok', -115, -60, 8, '#fff');
      ln(g, -115, -48, -115, 0, 2.5);
      for (let i = 0; i < 4; i++) {
        const x = -20 + i * 52;
        if (i >= built) continue;
        rr(g, x - 18, -50, 36, 50, 3); inkFill(g, C.paper, 1.4);
        poly(g, [[x - 22, -50], [x, -70], [x + 22, -50]], true); inkFill(g, C.wood, 1.3);
        if (i === 2 && fire > 0.5) { for (let k = 0; k < 3; k++) { circle(g, x - 6 + k * 6, -76 - Math.abs(Math.sin(S.t * 8 + k)) * 6, 4); fillC(g, '#f97316'); } }
        if (i === 2 && fixed > 0.5) tickBadge(g, x + 16, -70, fixed);
      }
      fig(g, pose, -60, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };

  /* --------------------------------------------- serverless: corridor lights */
  SC['az-serverless-lights'] = {
    dur: 7, width: 400,
    label: 'Serverless is like automatic corridor lights: they switch on only when someone walks past and switch off when the corridor is empty, so you only pay while they are on.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = idle(S), x = -180, alpha = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.5, 7.0);
        const ws = walk(T, 0.4, 5.0, -180, 200);
        x = ws.x;
        pose = legs(pose, ws.ph, ws.amp, { arms: false, stride: ws.stride });
        alpha = T < 6.0 ? 1 - seg(T, 4.6, 5.0) : seg(T, 6.4, 6.9);
        if (T >= 6.0) { x = -180; pose = stand(idle(S)); }
      } else pose = stand(pose);
      const lamps = [-150, -90, -30, 30, 90, 150];
      let on = 0;
      ln(g, -190, -170, 200, -170, 2);
      lamps.forEach((lx) => {
        const lit = T >= 0 && T < 5.2 && alpha > 0.1 && Math.abs(x - lx) < 45;
        if (lit) on++;
        ln(g, lx, -170, lx, -156, 1.4);
        circle(g, lx, -150, 7); inkFill(g, lit ? C.butterHi : '#e5e7eb', 1.2);
        if (lit) faded(g, 0.35, () => { g.beginPath(); g.moveTo(lx - 6, -146); g.lineTo(lx - 38, 0); g.lineTo(lx + 38, 0); g.lineTo(lx + 6, -146); fillC(g, '#fef08a'); });
      });
      pill(g, 0, -186, `lights on: ${on}  (pay only now)`, on ? C.butterSoft : C.paper, C.umber, 9);
      faded(g, T < 0 ? 0 : 1, () => faded(g, alpha, () => fig(g, pose, x, 0, { sx: 1, wave: S.wave, wt: S.wt })));
      if (T < 0) fig(g, pose, -180, 0, { sx: 1, wave: S.wave, wt: S.wt });
      void out;
    },
  };
})();
