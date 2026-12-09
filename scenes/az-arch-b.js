// AZ-900 architecture, part B: Virtual Desktop, containers, Functions, App
// Service, compute types, VNets and subnets, peering, VPN gateway.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, bubble, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, server, label, cloud } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const cheer = (pose, k) => mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const hold = (pose, k) => mix(pose, P({ hF: [24, -74], hB: [18, -72], head: [10, -112], hang: 0 }), k);

  /* ------------------------------------- Virtual Desktop: streaming */
  SC['az-avd-stream'] = {
    dur: 7, width: 400,
    label: 'Azure Virtual Desktop streams a whole Windows desktop from Azure to your tablet, like streaming a cartoon: nothing is stored on the tablet.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = stand(hold(idle(S), 1)), stream = 0, out = 0;
      if (T >= 0) { out = seg(T, 6.4, 6.9); stream = seg(T, 0.6, 1.0) * (1 - out); }
      // Azure side
      cloud(g, 120, -150, 1); cloud(g, 150, -144, 1);
      rr(g, 96, -120, 80, 60, 4); inkFill(g, '#374151', 1.4);
      rr(g, 102, -114, 68, 40, 2); inkFill(g, '#2563eb', 1);
      for (let i = 0; i < 4; i++) { rr(g, 108 + (i % 2) * 30, -108 + Math.floor(i / 2) * 16, 22, 12, 1); inkFill(g, '#bfdbfe', 0.6); }
      text(g, 'Windows in Azure', 136, -50, 8.5, C.umber);
      // the stream: packets travelling
      if (T >= 0 && stream > 0.01) for (let i = 0; i < 5; i++) { const k = ((S.t * 0.8 + i / 5) % 1); const p = arcPt([96, -92], [-60, -78], 30, k); rr(g, p[0] - 4, p[1] - 3, 8, 6, 1); fillC(g, '#2563eb'); }
      // tablet in hands
      const tx = -64, ty = -84;
      rr(g, tx - 26, ty - 18, 52, 34, 4); inkFill(g, '#1f2937', 1.3);
      rr(g, tx - 22, ty - 14, 44, 26, 2); inkFill(g, stream > 0.5 ? '#2563eb' : '#111827', 0.6);
      if (stream > 0.5) for (let i = 0; i < 4; i++) { rr(g, tx - 18 + (i % 2) * 20, ty - 10 + Math.floor(i / 2) * 11, 14, 8, 1); inkFill(g, '#bfdbfe', 0.5); }
      text(g, 'nothing stored here', tx, 16, 8.5, C.muted);
      fig(g, pose, -90, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------ containers: lunchbox, canteen, manager */
  function lunchbox(g, x, y, k) { if (k <= 0.01) return; faded(g, k, () => { rr(g, x - 13, y - 14, 26, 14, 3); inkFill(g, '#bae6fd', 1.2); ln(g, x - 6, y - 14, x - 6, y - 18, 1.5); ln(g, x + 6, y - 14, x + 6, y - 18, 1.5); ln(g, x - 6, y - 18, x + 6, y - 18, 1.5); }); }
  SC['az-containers-lunch'] = {
    dur: 7.4, width: 400,
    label: 'A container is a lunchbox with everything inside. Container Instances runs one lunchbox now; Container Apps is a canteen that brings out more as people arrive; AKS is a manager running a whole kitchen of them.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), a = 0, b = 0, c = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.8, 7.3);
        a = seg(T, 0.4, 0.7) * (1 - out);
        b = Math.min(4, Math.floor(seg(T, 1.8, 3.4) * 4.99)) * (1 - out);
        c = seg(T, 3.8, 4.3) * (1 - out);
        pose = point(pose, [34, -96], Math.max(bump(T, 0.2, 0.5, 0.9, 1.2), bump(T, 1.6, 1.9, 2.8, 3.1), bump(T, 3.6, 3.9, 4.8, 5.1)));
      }
      pose = stand(pose);
      const cols = [['Container Instances', -120], ['Container Apps', 0], ['AKS', 120]];
      cols.forEach(([n, x]) => { rr(g, x - 52, -40, 104, 6, 2); inkFill(g, C.wood, 1.2); ln(g, x - 46, -34, x - 46, 0, 1.6); ln(g, x + 46, -34, x + 46, 0, 1.6); text(g, n, x, -146, 9, C.umber); });
      lunchbox(g, -120, -40, a);
      text(g, 'one box, now', -120, -130, 8, C.muted);
      for (let i = 0; i < Math.round(b); i++) lunchbox(g, -30 + i * 20, -40, 1);
      text(g, 'more as people come', 0, -130, 8, C.muted);
      faded(g, c, () => { for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) lunchbox(g, 90 + i * 20, -40 - r * 22, 1); rr(g, 84, -108, 72, 18, 3); inkFill(g, '#ede9fe', 1.2); text(g, 'Kubernetes', 120, -95, 8.5, '#5b21b6'); });
      text(g, 'a manager runs many', 120, -130, 8, C.muted);
      fig(g, pose, -190 + 6, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* --------------------------------------------- Functions: doorbell */
  SC['az-func-doorbell'] = {
    dur: 7, width: 400,
    label: 'An Azure Function is like a doorbell: nothing happens until someone presses it, then it rings once and stops. You do not pay while it waits.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), x = -170, press = 0, ring = 0, runs = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.4, 6.9);
        const ws = T < 3 ? walk(T, 0.3, 1.4, -170, -20) : walk(T, 4.4, 5.6, -20, -170);
        x = ws.x; pose = legs(pose, ws.ph, ws.amp, { arms: false, stride: ws.stride });
        press = bump(T, 1.5, 1.8, 2.0, 2.3);
        pose = point(pose, [34, -88], press);
        ring = seg(T, 1.8, 1.9) * (1 - seg(T, 2.9, 3.0));
        runs = T > 1.85 ? 1 : 0;
        runs *= 1 - out;
      } else pose = stand(pose);
      const back = T > 4.3 && T < 5.7;
      rr(g, 20, -150, 120, 150, 4); inkFill(g, '#f4f4f2', 1.6);
      rr(g, 46, -120, 40, 120, 3); inkFill(g, C.wood, 1.4);
      rr(g, 10, -96, 14, 18, 3); inkFill(g, C.paper, 1.2); circle(g, 17, -87, 4); inkFill(g, press > 0.5 ? C.redInk : C.butterHi, 1);
      if (ring > 0.01) faded(g, ring, () => { for (let i = 1; i <= 3; i++) { g.beginPath(); g.arc(17, -87, 8 + i * 6 + Math.sin(S.t * 20) * 1.5, -0.8, 0.8); g.lineWidth = 1.5; g.strokeStyle = C.amber; g.stroke(); } });
      pill(g, 100, -170, `runs: ${runs}   paid while idle: $0`, C.butterSoft, C.umber, 9);
      fig(g, pose, x, 0, { sx: back ? -1 : 1, wave: S.wave, wt: S.wt });
    },
  };

  /* --------------------------------------------- App Service: market stall */
  SC['az-appservice-stall'] = {
    dur: 7, width: 400,
    label: 'App Service is like a stall at a market: the market gives you the table, roof, electricity and security. You just bring your cakes (your website) and sell them.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), cakes = 0, buyer = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.4, 6.9);
        cakes = Math.min(3, Math.floor(seg(T, 0.4, 2.0) * 3.99)) * (1 - out);
        pose = hold(pose, bump(T, 0.3, 0.5, 1.8, 2.1));
        buyer = seg(T, 2.6, 3.0) * (1 - seg(T, 5.6, 6.0));
        pose = cheer(pose, bump(T, 3.6, 4.0, 4.8, 5.2));
      }
      pose = stand(pose);
      // the stall: roof, table, light, given by the market
      poly(g, [[-80, -120], [80, -120], [70, -146], [-70, -146]], true); inkFill(g, '#fecaca', 1.4);
      for (let i = 0; i < 6; i++) ln(g, -70 + i * 28, -146, -80 + i * 32, -120, 1, C.redInk);
      ln(g, -74, -120, -74, 0, 2.4); ln(g, 74, -120, 74, 0, 2.4);
      rr(g, -74, -48, 148, 10, 3); inkFill(g, C.wood, 1.4);
      circle(g, 0, -112, 5); inkFill(g, C.butterHi, 1);
      text(g, 'market gives: roof, table, power, security', 0, 16, 8.5, C.muted);
      for (let i = 0; i < Math.round(cakes); i++) { const x = -40 + i * 40; rr(g, x - 12, -62, 24, 14, 3); inkFill(g, '#fbcfe8', 1.2); circle(g, x, -66, 3); inkFill(g, C.redInk, 0); }
      faded(g, cakes > 0 ? 1 : 0, () => text(g, 'your website', 0, -80, 8.5, C.umber));
      faded(g, buyer, () => fig(g, stand(point(breathe(REST(), S.t + 2), [30, -70], 1)), 130, 0, { sx: -1, ink: '#3d7a8c', far: '#a9c9d1' }));
      fig(g, pose, -30, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------- compute types: house, caravan, tent */
  SC['az-compute-homes'] = {
    dur: 7.4, width: 400,
    label: 'Ways to run code: a virtual machine is a whole house you look after; a container is a caravan that carries just what you need; a function is a pop-up tent that appears when needed.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), drive = 0, tent = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.8, 7.3);
        pose = point(pose, [34, -100], Math.max(bump(T, 0.3, 0.6, 1.2, 1.5), bump(T, 1.8, 2.1, 3.0, 3.3), bump(T, 3.6, 3.9, 4.8, 5.1)));
        drive = E.sm(seg(T, 2.0, 3.0)) * (1 - E.sm(seg(T, 6.0, 6.8)));
        tent = E.back(seg(T, 3.9, 4.3)) * (1 - E.sm(seg(T, 5.4, 6.0)));
      }
      pose = stand(pose);
      // house
      rr(g, -120, -70, 70, 70, 3); inkFill(g, C.paper, 1.5); poly(g, [[-126, -70], [-85, -104], [-44, -70]], true); inkFill(g, C.redInk, 1.3);
      rr(g, -92, -30, 16, 30, 2); inkFill(g, C.wood, 1.2);
      text(g, 'VM: whole house', -85, 16, 8.5, C.ink);
      // caravan
      const cx = 10 + drive * 40;
      rr(g, cx - 34, -48, 68, 38, 6); inkFill(g, '#e0ecfb', 1.4); circle(g, cx - 16, -10, 7); circle(g, cx + 16, -10, 7); inkFill(g, '#374151', 1);
      text(g, 'container', cx, -26, 8.5, '#1e3a8a');
      text(g, 'caravan: goes anywhere', 30, 16, 8.5, C.ink);
      // tent
      if (tent > 0.01) { g.save(); g.translate(130, 0); g.scale(1, tent); poly(g, [[-26, 0], [0, -40], [26, 0]], true); inkFill(g, '#bbf7d0', 1.4); poly(g, [[-6, 0], [0, -14], [6, 0]], true); inkFill(g, C.greenInk, 0); g.restore(); }
      text(g, 'function: pop-up tent', 130, 16, 8.5, C.ink);
      fig(g, pose, -170, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------ VNet + subnets: school building */
  SC['az-vnet-school'] = {
    dur: 7.4, width: 400,
    label: 'A virtual network is like a school building, and subnets are its classrooms. Students move around inside, but an outsider is checked by the guard at the front door.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let gpose = idle(S), ox = -190, oA = 0, no = 0, kid = 0, op = stand(breathe(REST(), S.t + 1)), oDir = 1;
      if (T >= 0) {
        oA = seg(T, 2.6, 2.9) * (1 - seg(T, 5.8, 6.2));
        const ws = T < 4.6 ? walk(T, 2.8, 3.8, -190, -125) : walk(T, 4.8, 5.8, -125, -190);
        ox = ws.x; oDir = T < 4.6 ? 1 : -1; op = legs(breathe(REST(), S.t + 1), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        no = E.back(seg(T, 3.9, 4.2)) * (1 - seg(T, 4.8, 5.1));
        gpose = point(gpose, [30, -96], bump(T, 3.7, 4.0, 4.6, 4.9));
        kid = E.sm(seg(T, 0.4, 2.2));
      }
      gpose = stand(gpose);
      rr(g, -80, -140, 270, 140, 4); inkFill(g, '#f4f4f2', 1.6);
      text(g, 'VNet 10.0.0.0/16', 55, -126, 9, C.umber);
      const rooms = [['web subnet', -40], ['app subnet', 55], ['data subnet', 150]];
      rooms.forEach(([n, x]) => { rr(g, x - 40, -110, 80, 60, 3); inkFill(g, C.paper, 1.3); text(g, n, x, -96, 8.5, C.ink); });
      // a student walking between classrooms (inside traffic)
      const kx = -40 + 95 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * kid));
      circle(g, kx, -66, 4); fillC(g, '#3d7a8c'); ln(g, kx, -62, kx, -54, 2.4, '#3d7a8c');
      if (T >= 0 && kid > 0.02 && kid < 0.98) ln(g, -40, -46, 150, -46, 1, C.faint);
      rr(g, -84, -40, 10, 40, 1); inkFill(g, C.wood, 1.2);
      faded(g, oA, () => fig(g, op, ox, 0, { sx: oDir, ink: '#6b7280', far: '#d1d5db' }));
      xMark(g, -110, -136, no);
      fig(g, gpose, -96, 0, { sx: -1, hat: true, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------------- peering: gate in the fence */
  SC['az-peering-gate'] = {
    dur: 7, width: 400,
    label: 'VNet peering is like neighbours building a gate in the fence between their gardens: the kids visit each other without going out onto the busy street.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let gate = 0, kid = 0, out = 0;
      if (T >= 0) { out = seg(T, 6.4, 6.9); gate = E.sm(seg(T, 0.4, 1.2)) * (1 - out); kid = E.sm(seg(T, 1.6, 4.6)); }
      // street at the back
      rr(g, -200, -150, 400, 22, 0); fillC(g, '#e5e7eb'); text(g, 'busy street (internet)', 0, -135, 8.5, C.muted);
      for (let i = 0; i < 3; i++) { const cx = -180 + ((S.t * 40 + i * 140) % 400); rr(g, cx, -148, 26, 12, 3); fillC(g, ['#f87171', '#60a5fa', '#fbbf24'][i]); }
      [[-100, 'VNet A'], [100, 'VNet B']].forEach(([x, n]) => { rr(g, x - 88, -120, 176, 120, 3); fillC(g, '#ecfdf5'); text(g, n, x, -106, 9, C.greenInk); });
      // fence with a gate in the middle
      for (let y = -120; y < 0; y += 12) { if (y > -60 && y < -2 && gate > 0.5) continue; ln(g, -4, y, 4, y + 8, 2, C.umber); }
      ln(g, 0, -120, 0, 0, 1.5, C.umber);
      if (gate > 0.01) { g.save(); g.translate(0, -60); g.rotate(-gate * 1.2); rr(g, 0, 0, 30, 4, 1); fillC(g, C.wood); g.restore(); }
      faded(g, gate, () => pill(g, 0, -76, 'peering', C.butterSoft, C.umber, 9));
      let kp = stand(breathe(REST(), S.t)), kx = -100, kd = 1;
      if (T >= 0) {
        const ws = T < 4.0 ? walk(T, 1.6, 3.4, -100, 100) : walk(T, 4.2, 6.0, 100, -100);
        kx = ws.x; kd = T < 4.0 ? 1 : -1;
        kp = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        if (T > 6.05) kd = 1;
      }
      fig(g, kp, kx, 0, { sx: kd, wave: S.wave, wt: S.wt });
      void kid;
    },
  };

  /* ---------------------------------------- VPN gateway: locked metal box */
  SC['az-vpn-box'] = {
    dur: 7, width: 400,
    label: 'A VPN is like sending a letter in a locked metal box through the normal post: it travels on public roads, but only you and your friend have the key.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), k = 0, opened = 0, out = 0;
      if (T >= 0) { out = seg(T, 6.4, 6.9); pose = point(pose, [30, -70], bump(T, 0.3, 0.6, 1.0, 1.3)); k = E.sm(seg(T, 1.0, 4.0)); opened = seg(T, 4.0, 4.3) * (1 - out); }
      pose = stand(pose);
      rr(g, -200, -10, 400, 10, 0); fillC(g, '#e5e7eb'); text(g, 'public road (internet)', 0, 16, 8.5, C.muted);
      // office and Azure
      rr(g, -190, -90, 50, 80, 3); inkFill(g, C.paper, 1.4); text(g, 'office', -165, -72, 8.5, C.umber);
      rr(g, 140, -90, 56, 80, 3); inkFill(g, '#e0ecfb', 1.4); text(g, 'Azure', 168, -72, 8.5, '#1e3a8a'); text(g, 'VPN gateway', 168, -58, 7.5, C.muted);
      const x = -120 + 240 * k;
      rr(g, x - 16, -34, 32, 22, 3); inkFill(g, '#9ca3af', 1.4);
      lock(g, x, -24, 1, opened > 0.5);
      if (T > 1 && T < 4) for (let i = 0; i < 2; i++) { const ex = x - 40 - i * 30; circle(g, ex, -24, 4); fillC(g, '#f87171'); text(g, '?', ex, -36, 8, C.redInk); }
      faded(g, opened, () => pill(g, 104, -116, 'only the key holder can open it', '#dafbe1', C.greenInk, 9));
      fig(g, pose, -150 + 20, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };
})();
