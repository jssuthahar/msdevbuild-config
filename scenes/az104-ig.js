// AZ-104 identity and governance: Policy effects, budgets, licenses, users
// and groups, effective access, locks, RBAC roles, scopes, SSPR.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, bubble, arcPt, poly, tickBadge } = R;
  const { bump, faded, walk, xMark, lock, label } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const rows = (T, t0, dt, n) => (T < 0 ? 0 : Math.max(0, Math.min(n, Math.floor((T - t0) / dt) + 1)));
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); };
  const presenter = (g, S, x, sx, pose) => fig(g, stand(pose), x, 0, { sx, wave: S.wave, wt: S.wt });
  const kid = (g, x, col, sx = 1, S, o = 0) => fig(g, stand(breathe(REST(), (S ? S.t : 0) + o)), x, 0, { sx, ink: col, far: '#d1d5db' });

  /* ------------------------------------------- Policy effects: class rules */
  SC['az104-policy-effects'] = {
    dur: 8, width: 400,
    label: 'Azure Policy effects are like class rules: Deny stops the phone at the door; Audit writes down homework with no name; Modify adds the missing name tag for you.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cases = [['Deny', 'VM with public IP', 'blocked', C.redInk, '#fecaca'], ['Audit', 'storage, no tag', 'noted in report', C.amber, '#fef3c7'], ['Modify', 'VM, no tag', 'tag added', C.greenInk, '#dafbe1']];
      const i = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.6));
      const loc = T < 0 ? 0 : T - i * 2.6;
      cases.forEach(([n, , , col, bg], j) => { rr(g, -190 + j * 76, -176, 70, 24, 4); inkFill(g, j === i ? bg : C.paper, j === i ? 2 : 1.2); text(g, n, -155 + j * 76, -160, 9.5, col); });
      if (i >= 0) {
        const [, what, res, col, bg] = cases[i];
        const x = -160 + 200 * E.sm(seg(loc, 0.2, 1.2)) * (i === 0 ? 0.55 : 1);
        rr(g, x - 40, -70, 80, 30, 4); inkFill(g, C.paper, 1.3); text(g, what, x, -52, 8, C.ink);
        if (i === 2 && loc > 1.2) { rr(g, x + 20, -80, 30, 12, 3); inkFill(g, C.butterSoft, 1); text(g, 'tag', x + 35, -71, 7, C.umber); }
        if (loc > 1.2) pill(g, 120, -110, res, bg, col, 9.5);
        if (i === 0 && loc > 1.2) xMark(g, 30, -90, 1);
        if (i === 1 && loc > 1.2) { rr(g, 130, -80, 60, 40, 3); inkFill(g, C.paper, 1.2); text(g, 'report', 160, -64, 8, C.umber); text(g, '1 non-compliant', 160, -50, 6.5, C.amber); }
      }
      ln(g, 20, 0, 20, -100, 2, C.muted); text(g, 'policy check', 20, 16, 8.5, C.muted);
    },
  };

  /* ----------------------------------------------- budgets: tell me at half */
  SC['az104-budget-alerts'] = {
    dur: 7.6, width: 400,
    label: 'A budget with alerts: "tell me when you have spent half, and again when you have spent most of it". Forecast alerts warn you before it happens.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let k = 0, a50 = 0, a90 = 0, f = 0;
      if (T >= 0) { k = 0.95 * E.sm(seg(T, 0.4, 5.4)) * (1 - seg(T, 7.0, 7.5)); a50 = k > 0.5 ? 1 : 0; a90 = k > 0.9 ? 1 : 0; f = T > 2.4 && T < 4.2 ? 1 : 0; }
      board(g, -80, -176, 260, 140, 'budget: $1,000');
      rr(g, -64, -136, 228, 22, 4); inkFill(g, '#f3f4f6', 1.2); rr(g, -64, -136, 228 * k, 22, 4); fillC(g, k > 0.9 ? C.redInk : k > 0.5 ? C.amber : C.greenInk);
      [0.5, 0.9].forEach((m) => { ln(g, -64 + 228 * m, -142, -64 + 228 * m, -108, 1.4, C.ink); text(g, `${m * 100}%`, -64 + 228 * m, -100, 8, C.ink); });
      text(g, `spent $${Math.round(k * 1000)}`, 50, -76, 10, C.ink);
      faded(g, a50, () => pill(g, -10, -52, 'email: 50% used', C.butterSoft, C.umber, 8.5));
      faded(g, a90, () => pill(g, 110, -52, 'email: 90% used', '#fecaca', C.redInk, 8.5));
      faded(g, f, () => pill(g, 50, -190, 'forecast: you will pass 90% this month', C.sky, C.ink, 8.5));
      presenter(g, S, -150, 1, point(idle(S), [30, -100], T < 0 ? 0 : bump(T, 0.3, 0.6, 5.4, 5.7)));
    },
  };

  /* --------------------------------------- licenses: tickets for the team */
  SC['az104-group-licenses'] = {
    dur: 7.4, width: 400,
    label: 'A license is a ticket for the paid rides. Instead of handing tickets out one by one, give them to the whole team (a group): everyone in it gets one, including anyone who joins later.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let team = 3, given = 0, joined = 0;
      if (T >= 0) { given = seg(T, 0.8, 1.6); joined = seg(T, 3.4, 4.0) * (1 - seg(T, 6.8, 7.2)); team = joined > 0.5 ? 4 : 3; }
      rr(g, -40, -150, 230, 150, 5); inkFill(g, '#eef2ff', 1.4); text(g, 'group: Sales', 75, -134, 9.5, '#3730a3');
      for (let i = 0; i < team; i++) {
        const x = -10 + i * 52; const a = i === 3 ? joined : 1;
        faded(g, a, () => { kid(g, x, ['#3d7a8c', '#d97757', '#6366f1', '#16a34a'][i], 1, S, i); const tk = i === 3 ? seg(T < 0 ? 0 : T, 4.2, 4.6) : given; if (tk > 0.01) { rr(g, x + 6, -90, 22, 12, 2); inkFill(g, C.butterHi, 1); text(g, 'E3', x + 17, -81, 7, C.umber); } });
      }
      rr(g, -186, -90, 70, 40, 4); inkFill(g, C.butterSoft, 1.3); text(g, 'license: E3', -151, -66, 8.5, C.umber);
      if (T >= 0 && given > 0 && given < 1) R.arrow(g, [[-116, -70], [-46, -70]], { lw: 1.6, col: C.amber, head: 5 });
      faded(g, joined, () => pill(g, 90, -170, 'new member: ticket automatically', '#dafbe1', C.greenInk, 8.5));
    },
  };

  /* -------------------------------------------- users and groups: badges */
  SC['az104-users-groups'] = {
    dur: 7.8, width: 400,
    label: 'Users are name badges; groups are clubs. In an assigned group the teacher writes names on the list. In a dynamic group a rule adds people for you, such as everyone in class 5B.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const people = [['Ana', '5B', '#3d7a8c'], ['Ben', '5A', '#d97757'], ['Chen', '5B', '#6366f1'], ['Dev', '5B', '#16a34a']];
      const k = T < 0 ? 0 : E.sm(seg(T, 1.0, 2.6)) * (1 - E.sm(seg(T, 6.4, 7.2)));
      rr(g, 40, -150, 150, 150, 5); inkFill(g, '#ecfdf5', 1.4); text(g, 'dynamic group', 115, -134, 9.5, C.greenInk); text(g, 'rule: class = 5B', 115, -120, 8.5, C.muted);
      people.forEach(([n, cls, col], i) => {
        const inGroup = cls === '5B';
        const x0 = -170 + i * 40, x1 = 70 + [0, 0, 1, 2][i] * 40;
        let x = x0, pose = stand(breathe(REST(), S.t + i)), dir = 1;
        if (inGroup && T >= 0) { const ws = T < 4.5 ? walk(T, 1.0, 2.6, x0, x1) : walk(T, 6.0, 7.4, x1, x0); x = ws.x; dir = T >= 6.0 && T < 7.45 ? -1 : 1; pose = legs(breathe(REST(), S.t + i), ws.ph, ws.amp, { arms: false, stride: ws.stride }); }
        fig(g, pose, x, 0, { sx: dir, ink: col, far: '#d1d5db' });
        rr(g, x - 13, 4, 26, 14, 2); inkFill(g, C.paper, 1); text(g, `${n} ${cls}`, x, 14, 6.5, C.ink);
      });
    },
  };

  /* --------------------------------------- effective access: stickers add */
  SC['az104-effective-access'] = {
    dur: 7.6, width: 400,
    label: 'Effective access: role assignments add up like stickers. "Can use the art room" plus "can use the music room" means both. Only a deny assignment takes something away.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.4, 3);
      const stickers = [['Reader: subscription', '#dbeafe'], ['Contributor: rg-web', '#dcfce7'], ['Deny: delete', '#fecaca']];
      board(g, 30, -176, 160, 110, 'effective access');
      const lines = [['read everything', n >= 1, C.ink], ['change rg-web', n >= 2, C.greenInk], ['delete anything', n >= 2 && n < 3, n >= 3 ? C.redInk : C.ink]];
      lines.forEach(([t, on, col], i) => { if (!on && !(i === 2 && n >= 3)) return; text(g, (i === 2 && n >= 3 ? '✗ ' : '✓ ') + t, 40, -150 + i * 18, 9, col, 'left'); });
      const pose = stand(breathe(REST(), S.t));
      fig(g, pose, -30, 0, { sx: 1, wave: S.wave, wt: S.wt });
      stickers.slice(0, n).forEach(([t, col], i) => { rr(g, -196, -150 + i * 24, 124, 18, 4); inkFill(g, col, 1.1); text(g, t, -134, -137 + i * 24, 8, C.ink); });
    },
  };

  /* --------------------------------------------- locks: glue and glass case */
  SC['az104-lock-types'] = {
    dur: 7.6, width: 400,
    label: 'A CanNotDelete lock is like gluing your LEGO model to the table: you can still add bricks, but nobody can throw it away. A ReadOnly lock is a glass case: look, but no changes at all.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let add = 0, toss = 0, touch = 0;
      if (T >= 0) { add = seg(T, 0.6, 1.0) * (1 - seg(T, 7.0, 7.4)); toss = E.back(seg(T, 1.8, 2.1)) * (1 - seg(T, 2.8, 3.1)); touch = E.back(seg(T, 4.4, 4.7)) * (1 - seg(T, 5.6, 5.9)); }
      const cols = ['#fca5a5', '#fde68a', '#93c5fd', '#86efac'];
      // glued model
      rr(g, -150, -10, 100, 10, 2); inkFill(g, C.wood, 1.2); text(g, 'CanNotDelete', -100, 16, 9, C.umber);
      for (let i = 0; i < 3 + (add > 0.5 ? 1 : 0); i++) { rr(g, -126, -30 - i * 20, 50, 18, 2); inkFill(g, cols[i], 1.2); }
      faded(g, add, () => pill(g, -100, -130, 'change: allowed', '#dafbe1', C.greenInk, 8.5));
      xMark(g, -100, -150, toss); faded(g, toss, () => pill(g, -100, -170, 'delete: blocked', C.red, C.redInk, 8.5));
      // glass case
      text(g, 'ReadOnly', 90, 16, 9, C.umber);
      for (let i = 0; i < 3; i++) { rr(g, 66, -20 - i * 20, 50, 18, 2); inkFill(g, cols[i], 1.2); }
      rr(g, 46, -100, 90, 100, 4); g.fillStyle = 'rgba(191,219,254,0.35)'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = '#60a5fa'; g.stroke();
      xMark(g, 90, -120, touch); faded(g, touch, () => pill(g, 90, -140, 'any change: blocked', C.red, C.redInk, 8.5));
    },
  };

  /* ----------------------------------------------- RBAC: badges per role */
  SC['az104-rbac-badges'] = {
    dur: 8, width: 400,
    label: 'Built-in roles are badges: Reader can look into any classroom, Contributor can move the desks, and Owner can do everything and hand out badges to others.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const roles = [['Reader', 'look', '#3b82f6'], ['Contributor', 'change', '#16a34a'], ['Owner', 'change + give access', '#d97757']];
      const i = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.6));
      const loc = T < 0 ? 0 : T - i * 2.6;
      rr(g, 20, -100, 170, 100, 3); inkFill(g, '#f4f4f2', 1.4); text(g, 'resource group', 105, -86, 9, C.umber);
      const moved = i >= 1 && loc > 1.0 ? 1 : 0;
      for (let d = 0; d < 3; d++) { rr(g, 40 + d * 46 + (d === 1 ? moved * 18 : 0), -40, 34, 12, 2); inkFill(g, C.wood, 1.2); }
      if (i >= 0) {
        const [n, what, col] = roles[i];
        rr(g, -180, -176, 150, 26, 4); inkFill(g, C.paper, 1.4, col); text(g, `${n}: ${what}`, -105, -159, 9.5, col);
        fig(g, stand(point(breathe(REST(), S.t), [34, -90], bump(loc, 0.6, 0.9, 1.8, 2.1))), -80, 0, { sx: 1, ink: col, far: '#d1d5db' });
        if (i === 2 && loc > 1.2) faded(g, seg(loc, 1.2, 1.5) * (1 - seg(loc, 2.3, 2.7)), () => { kid(g, -150, '#9ca3af', 1, S, 2); rr(g, -146, -84, 18, 12, 2); inkFill(g, '#dbeafe', 1); text(g, 'R', -137, -75, 7, '#1d4ed8'); });
      } else kid(g, -80, C.ink, 1, S);
    },
  };

  /* --------------------------------------------- scopes: folders in folders */
  SC['az104-scope-folders'] = {
    dur: 7.4, width: 400,
    label: 'Scopes are folders inside folders: management group, then subscription (with its own pocket money), then resource group, then resources. Access given to a big folder applies to everything inside.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const f = [['management group', '#c7d2fe', 190, 150], ['subscription ($)', '#bbf7d0', 150, 116], ['resource group', '#fde68a', 110, 82], ['vm1', '#fbcfe8', 60, 46]];
      const glow = T < 0 ? -1 : Math.min(3, Math.floor(seg(T, 1.4, 4.6) * 3.99));
      f.forEach(([n, col, w, h], i) => { const x = 20 - w / 2, y = -h; rr(g, x, y, w, h, 6); inkFill(g, i <= glow ? col : '#f9fafb', i <= glow ? 1.8 : 1.2); text(g, n, 20, y + 14, 8.5, C.ink); });
      faded(g, T < 0 ? 0 : seg(T, 0.6, 0.9) * (1 - seg(T, 6.8, 7.2)), () => pill(g, -120, -170, 'Reader given here', C.butterSoft, C.umber, 9));
      faded(g, glow >= 3 ? 1 - seg(T, 6.8, 7.2) : 0, () => pill(g, 140, -40, 'applies here too', '#dafbe1', C.greenInk, 9));
    },
  };

  /* ------------------------------------------------------ SSPR: locker code */
  SC['az104-sspr'] = {
    dur: 7.6, width: 400,
    label: 'Self-service password reset: you forgot your locker code, so instead of finding the caretaker you pass two checks you set up earlier (a code to your phone and a secret question) and choose a new code.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let c1 = 0, c2 = 0, open = 0, pose = idle(S);
      if (T >= 0) { c1 = seg(T, 1.4, 1.7) * (1 - seg(T, 7.0, 7.4)); c2 = seg(T, 2.8, 3.1) * (1 - seg(T, 7.0, 7.4)); open = seg(T, 4.0, 4.4) * (1 - seg(T, 6.6, 7.0)); pose = point(pose, [30, -90], Math.max(bump(T, 1.0, 1.3, 1.6, 1.9), bump(T, 2.4, 2.7, 3.0, 3.3))); }
      board(g, -40, -176, 140, 90, 'reset my password');
      [['1. code sent to phone', c1], ['2. secret question', c2]].forEach(([t, k], i) => { text(g, t, -30, -148 + i * 22, 9, C.ink, 'left'); if (k > 0.5) R.tick(g, 88, -152 + i * 22, 1, 0.7, C.greenInk); });
      rr(g, 130, -110, 60, 110, 3); inkFill(g, '#d1d5db', 1.5); text(g, 'locker', 160, -94, 8.5, C.ink);
      lock(g, 160, -60, 1.4, open > 0.5);
      faded(g, open, () => pill(g, 30, -60, 'new password set: no helpdesk', '#dafbe1', C.greenInk, 9));
      presenter(g, S, -120, 1, pose);
    },
  };
})();
