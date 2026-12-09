// AZ-104 networking: Bastion, DNS zones, Load Balancer, peering, NSG
// priority, service vs private endpoints, troubleshooting, UDRs, subnets.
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
  const person = (g, S, x, col, sx = 1, o = 0, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, { sx, ink: col, far: '#d1d5db' });

  /* --------------------------------------------- Bastion: back door */
  SC['az104-bastion-door'] = {
    dur: 7.8, width: 400,
    label: 'Azure Bastion: your treehouse (the VM) has no ladder, so strangers cannot climb up. Visitors go to the back door, where Bastion checks who they are and takes them up safely through the portal.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let sx = -190, sA = 0, no = 0, vA = 0, vx = -190, up = 0, sDir = 1;
      let sp = stand(breathe(REST(), S.t + 1)), vp = stand(breathe(REST(), S.t + 2));
      if (T >= 0) {
        sA = seg(T, 0.1, 0.4) * (1 - seg(T, 2.8, 3.2));
        let ws = T < 2.0 ? walk(T, 0.2, 1.4, -190, -40) : walk(T, 2.0, 3.0, -40, -190); sx = ws.x; sDir = T < 2.0 ? 1 : -1; sp = legs(breathe(REST(), S.t + 1), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        no = E.back(seg(T, 1.3, 1.6)) * (1 - seg(T, 2.0, 2.3));
        vA = seg(T, 3.2, 3.5) * (1 - seg(T, 7.0, 7.4));
        ws = walk(T, 3.4, 4.9, -190, 80); vx = ws.x; vp = legs(breathe(REST(), S.t + 2), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        up = E.sm(seg(T, 5.0, 6.0));
      }
      // treehouse without a ladder
      ln(g, 20, 0, 20, -80, 6, C.umber); rr(g, -20, -128, 80, 48, 3); inkFill(g, C.wood, 1.4); text(g, 'VM (no public IP)', 20, -100, 8, C.umber);
      // Bastion booth at the back
      rr(g, 100, -70, 50, 70, 3); inkFill(g, '#dbeafe', 1.4); text(g, 'Bastion', 125, -52, 8.5, '#1e3a8a');
      faded(g, sA, () => person(g, S, sx, '#6b7280', sDir, 1, sp));
      xMark(g, -40, -140, no);
      faded(g, vA * (1 - up), () => person(g, S, vx, '#3d7a8c', 1, 2, vp));
      rr(g, 30, -122, 22, 18, 2); inkFill(g, '#fef9c3', 1);
      if (up > 0.01) faded(g, vA * up, () => { circle(g, 41, -112, 6); g.fillStyle = '#3d7a8c'; g.fill(); });
      faded(g, up * vA, () => pill(g, 20, -170, 'in through Bastion, over the browser', '#dafbe1', C.greenInk, 9));
    },
  };

  /* --------------------------------------------- DNS zone: contacts */
  SC['az104-dns-zone'] = {
    dur: 7.4, width: 400,
    label: 'A DNS zone is like the contacts on your phone: it turns names such as www into addresses. A public zone is for everyone; a private zone works only inside your own network.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.5, 0.8, 3);
      board(g, -196, -176, 180, 110, 'zone: contoso.com');
      [['www', 'A', '20.50.12.7'], ['shop', 'CNAME', 'www'], ['mail', 'MX', 'mx1.contoso.com']].forEach(([a, b, c], i) => { if (i < n) { text(g, a, -186, -146 + i * 20, 9, C.ink, 'left'); text(g, b, -136, -146 + i * 20, 9, C.umber, 'left'); text(g, c, -96, -146 + i * 20, 8.5, C.greenInk, 'left'); } });
      board(g, 20, -176, 170, 90, 'private zone: corp.local');
      text(g, 'db  A  10.0.2.4', 30, -146, 9, C.ink, 'left'); lock(g, 176, -150, 1, false);
      text(g, 'only inside the VNet', 105, -100, 8.5, C.muted);
      const k = T < 0 ? 0 : seg(T, 3.2, 4.2);
      if (k > 0 && k < 1) plane(g, [-20, -100], [-100, -140], k, 20, 1);
      fig(g, stand(point(idle(S), [30, -110], T < 0 ? 0 : bump(T, 3.0, 3.3, 4.0, 4.3))), 0, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------- Load Balancer: dinner ladies */
  SC['az104-lb-dinner'] = {
    dur: 7.8, width: 400,
    label: 'Load Balancer: three dinner ladies and one line. A teacher sends the next child to whoever is free, and every few seconds checks each lady is still there (the health probe). If one leaves, nobody is sent to her.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ladies = [40, 100, 160];
      let gone = 0;
      if (T >= 0) gone = seg(T, 3.6, 3.9) * (1 - seg(T, 7.0, 7.4));
      rr(g, 10, -56, 186, 56, 3); inkFill(g, C.steel, 1.4); text(g, 'backend pool', 103, -30, 8.5, C.ink);
      ladies.forEach((x, i) => { const a = i === 1 ? 1 - gone : 1; faded(g, a, () => person(g, S, x, '#d97757', -1, i, stand(mix(breathe(REST(), S.t + i), P({ hF: [24, -66], hB: [18, -64], head: [10, -112], hang: 0 }), 1)))); const ok = i === 1 ? gone < 0.5 : true; circle(g, x, -70 - 70, 5); fillC(g, ok ? '#22c55e' : '#ef4444'); });
      text(g, 'health probe', 100, -160, 8, C.muted);
      const sends = [[0.6, 0], [1.4, 1], [2.2, 2], [4.4, 0], [5.2, 2]];
      sends.forEach(([s, i]) => { if (T < 0) return; const k = seg(T, s, s + 0.7); if (k > 0 && k < 1) { const p = arcPt([-60, -40], [ladies[i] - 20, -40], 30, k); circle(g, p[0], p[1] - 8, 5); fillC(g, '#3d7a8c'); ln(g, p[0], p[1] - 3, p[0], p[1] + 8, 2.4, '#3d7a8c'); } });
      fig(g, stand(point(idle(S), [30, -100], 0.8)), -100, 0, { sx: 1, hat: true, wave: S.wave, wt: S.wt });
      faded(g, gone, () => pill(g, 100, -186, 'unhealthy: skipped', C.red, C.redInk, 9));
    },
  };

  /* ------------------------------------------ peering: two-sided bridge */
  SC['az104-peering-bridge'] = {
    dur: 7.6, width: 400,
    label: 'VNet peering is a private bridge between two school playgrounds. It needs a gate opened on both sides; until both are open, nobody crosses.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let gA = 0, gB = 0, x = -140, kp = stand(breathe(REST(), S.t)), dir = 1;
      if (T >= 0) { gA = seg(T, 0.6, 1.0); gB = seg(T, 2.2, 2.6); const ws = T < 5.6 ? walk(T, 3.0, 5.0, -140, 140) : walk(T, 5.8, 7.4, 140, -140); x = ws.x; dir = T >= 5.6 && T < 7.45 ? -1 : 1; kp = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride }); const both = gA > 0.5 && gB > 0.5; if (!both) { x = -140; kp = stand(breathe(REST(), S.t)); } }
      [['hub VNet', -130, '#ecfdf5'], ['spoke VNet', 130, '#eff6ff']].forEach(([n, cx, col]) => { rr(g, cx - 70, -100, 140, 100, 3); fillC(g, col); text(g, n, cx, -86, 9, C.umber); });
      rr(g, -60, -24, 120, 10, 2); inkFill(g, C.wood, 1.3); text(g, 'peering', 0, -32, 8.5, C.umber);
      [[-60, gA, 'peering A→B'], [60, gB, 'peering B→A']].forEach(([gx, k, n]) => { rr(g, gx - 3, -60, 6, 60, 1); inkFill(g, k > 0.5 ? '#bbf7d0' : C.redInk, 1); text(g, k > 0.5 ? 'connected' : 'not yet', gx, -66, 7.5, k > 0.5 ? C.greenInk : C.redInk); });
      fig(g, kp, x, 0, { sx: dir, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------------ NSG priority: red caps */
  SC['az104-nsg-priority'] = {
    dur: 8, width: 400,
    label: 'NSG rules are read from the lowest number up, and the first rule that fits wins. Rule 100 lets in kids in red caps; rule 200 says no one after 4 p.m. A red cap at 5 p.m. still gets in, because 100 matched first.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const hl = T < 0 ? -1 : T < 1.6 ? -1 : T < 3.0 ? 0 : -1;
      board(g, 30, -176, 166, 80, 'NSG rules (low number first)');
      [['100 allow: red caps', C.greenInk], ['200 deny: after 4 pm', C.redInk], ['65500 deny all (default)', C.muted]].forEach(([t, col], i) => { if (hl === i) { rr(g, 36, -160 + i * 20, 154, 16, 3); fillC(g, '#fef3c7'); } text(g, t, 42, -148 + i * 20, 8.5, col, 'left'); });
      pill(g, -100, -170, 'time: 5 pm', C.paper, C.ink, 9);
      let x = -170, pp = stand(breathe(REST(), S.t + 1)), a = 1;
      if (T >= 0) { const ws = walk(T, 0.3, 1.4, -170, -40); x = ws.x; pp = legs(breathe(REST(), S.t + 1), ws.ph, ws.amp, { arms: false, stride: ws.stride }); if (T > 3.0) { const w2 = walk(T, 3.0, 4.0, -40, 10); x = w2.x; pp = legs(breathe(REST(), S.t + 1), w2.ph, w2.amp, { arms: false, stride: w2.stride }); a = 1 - seg(T, 3.6, 4.0); } if (T > 7.0) { x = -170; pp = stand(breathe(REST(), S.t + 1)); a = seg(T, 7.2, 7.8); } }
      rr(g, 16, -100, 10, 100, 2); inkFill(g, C.wood, 1.2);
      faded(g, a, () => { person(g, S, x, '#3d7a8c', 1, 1, pp); poly(g, [[x - 2, -108], [x + 16, -108], [x + 10, -116], [x - 2, -116]], true); inkFill(g, '#ef4444', 1); });
      tickBadge(g, 20, -116, T >= 0 && T > 1.8 && T < 3.6 ? 1 : 0);
    },
  };

  /* ------------------------------- service vs private endpoint: bus vs branch */
  SC['az104-se-vs-pe'] = {
    dur: 8, width: 400,
    label: 'A service endpoint is a special bus lane from your school to the library across town. A private endpoint is a branch of the library inside your school, with its own room number (a private IP).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const phase = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - phase * 4;
      rr(g, -196, -110, 110, 110, 3); inkFill(g, '#fef9c3', 1.5); text(g, 'your VNet (school)', -141, -96, 8.5, C.umber);
      rr(g, 110, -110, 86, 110, 3); inkFill(g, '#e0ecfb', 1.5); text(g, 'storage', 153, -96, 8.5, '#1e3a8a'); text(g, '(public IP)', 153, -84, 7.5, C.muted);
      pill(g, 0, -176, phase === 0 ? 'service endpoint: special lane' : 'private endpoint: branch inside', phase === 0 ? C.sky : '#dafbe1', phase === 0 ? C.ink : C.greenInk, 9.5);
      if (phase === 0) {
        rr(g, -86, -30, 196, 14, 0); fillC(g, '#dcfce7'); text(g, 'bus lane', 12, -34, 8, C.greenInk);
        const k = seg(loc, 0.4, 2.6); const bx = -80 + 180 * k;
        rr(g, bx - 18, -42, 36, 16, 4); inkFill(g, '#fbbf24', 1.2);
      } else {
        const k = seg(loc, 0.4, 1.2);
        faded(g, k, () => { rr(g, -170, -60, 60, 50, 3); inkFill(g, '#e0ecfb', 1.4); text(g, 'storage', -140, -40, 8, '#1e3a8a'); text(g, '10.0.1.5', -140, -26, 8, C.greenInk); });
      }
    },
  };

  /* --------------------------------------- troubleshooting: the ball */
  SC['az104-net-troubleshoot'] = {
    dur: 8.4, width: 400,
    label: 'A ball will not reach your friend. Maybe there is no path (a fence), maybe a teacher said no balls (an NSG rule), or maybe it is sent the wrong way (a route). Network Watcher checks each one.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const checks = [['IP flow verify: NSG?', 'denied by rule 300', C.redInk], ['next hop: route?', 'goes to firewall', C.amber], ['connection troubleshoot', 'fixed: reachable', C.greenInk]];
      const n = rows(T, 0.6, 2.2, 3);
      board(g, -196, -176, 200, 82, 'Network Watcher');
      checks.forEach(([q, a, col], i) => { if (i < n) { text(g, q, -186, -148 + i * 20, 8.5, C.ink, 'left'); text(g, a, -6, -148 + i * 20, 8.5, col, 'right'); } });
      const fixed = n >= 3;
      const t = T < 0 ? S.t : T;
      const k = (t % 1.4) / 1.4;
      const p = fixed ? arcPt([-120, -60], [140, -60], 40, k) : (k < 0.5 ? arcPt([-120, -60], [10, -60], 30, k * 2) : arcPt([10, -60], [-120, -60], 15, (k - 0.5) * 2));
      circle(g, p[0], p[1], 5); inkFill(g, '#f97316', 1);
      if (!fixed) { for (let y = -90; y < 0; y += 10) ln(g, 12, y, 18, y + 8, 2, C.redInk); }
      person(g, S, -150, '#3d7a8c', 1); person(g, S, 160, '#d97757', -1, 1);
    },
  };

  /* ---------------------------------------------- UDR: stop at the guard */
  SC['az104-udr-guard'] = {
    dur: 7.6, width: 400,
    label: 'A user-defined route is like the head teacher\'s note on the bus map: "all buses stop at the gate guard first". Traffic goes through the firewall before it leaves.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const note = T < 0 ? 0 : seg(T, 0.6, 1.0);
      const k = T < 0 ? 0 : seg(T, 1.6, 6.4);
      ln(g, -170, -20, 170, -20, 6, '#e5e7eb');
      rr(g, -196, -80, 50, 60, 3); inkFill(g, '#fef9c3', 1.4); text(g, 'subnet', -171, -62, 8, C.umber);
      rr(g, 150, -80, 46, 60, 3); inkFill(g, '#e0ecfb', 1.4); text(g, 'internet', 173, -62, 8, '#1e3a8a');
      rr(g, -20, -96, 40, 76, 3); inkFill(g, '#fecaca', 1.4); text(g, 'firewall', 0, -80, 8, C.redInk);
      faded(g, note, () => { board(g, -100, -176, 200, 46, 'route table'); text(g, '0.0.0.0/0 → firewall 10.0.9.4', 0, -142, 8.5, C.ink); });
      let bx;
      if (note < 0.5) bx = -140 + 290 * k; else bx = k < 0.45 ? -140 + 140 * (k / 0.45) : k < 0.6 ? 0 : 0 + 150 * ((k - 0.6) / 0.4);
      rr(g, bx - 16, -32, 32, 16, 4); inkFill(g, '#fbbf24', 1.2);
      if (note > 0.5 && k > 0.45 && k < 0.6) tickBadge(g, 20, -100, 1);
    },
  };

  /* -------------------------------------- subnets: reserved house numbers */
  SC['az104-subnet-reserved'] = {
    dur: 7.4, width: 400,
    label: 'A subnet is like a street with house numbers. The council keeps some numbers for itself (Azure reserves five in every subnet), so a /29 with 8 numbers only has 3 for your houses.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.4, 0.5, 8);
      const res = [0, 1, 2, 3, 7];
      text(g, 'subnet 10.0.1.0/29: 8 addresses', 0, -150, 10, C.umber);
      for (let i = 0; i < 8; i++) {
        if (i >= n) continue;
        const x = -168 + i * 48, isR = res.includes(i);
        rr(g, x - 18, -100, 36, 50, 3); inkFill(g, isR ? '#e5e7eb' : '#dafbe1', 1.4);
        poly(g, [[x - 22, -100], [x, -118], [x + 22, -100]], true); inkFill(g, isR ? '#9ca3af' : C.redInk, 1.1);
        text(g, `.${i}`, x, -72, 10, C.ink);
        text(g, isR ? 'Azure' : 'yours', x, -40, 8, isR ? C.muted : C.greenInk);
      }
      faded(g, n >= 8 ? 1 : 0, () => pill(g, 0, -10, '5 reserved, 3 usable', C.sky, C.ink, 9.5));
    },
  };
})();
