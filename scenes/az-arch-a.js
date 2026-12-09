// AZ-900 architecture, part A: regions, datacenters, resource groups,
// subscriptions, management groups, the hierarchy, VMs, scale sets.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, bubble, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, server, label } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const cheer = (pose, k) => mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);

  /* ------------------------------------------------ regions: pizza kitchens */
  SC['az-regions-pizza'] = {
    dur: 7, width: 400,
    label: 'Azure regions are like pizza kitchens in many cities. An order from Paris is cooked in the nearest kitchen, so it arrives hot. Each kitchen has a partner kitchen in case of disaster.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), k = 0, hot = 0, pair = 0;
      const K = [['East US', -150], ['West Europe', 10], ['Southeast Asia', 150]];
      if (T >= 0) {
        pose = point(pose, [30, -100], bump(T, 0.3, 0.6, 1.0, 1.3));
        k = E.sm(seg(T, 1.2, 2.4));
        hot = seg(T, 2.4, 2.6) * (1 - seg(T, 4.4, 4.6));
        pair = seg(T, 4.6, 4.9) * (1 - seg(T, 6.4, 6.8));
      }
      pose = stand(pose);
      ln(g, -190, -40, 190, -40, 1, C.faint);
      K.forEach(([n, x]) => { rr(g, x - 28, -96, 56, 46, 4); inkFill(g, C.paper, 1.4); poly(g, [[x - 32, -96], [x, -114], [x + 32, -96]], true); inkFill(g, C.redInk, 1.2); text(g, n, x, -66, 8.5, C.umber); });
      // customer in Paris, near West Europe
      text(g, 'you, in Paris', 60, 16, 8.5, C.muted);
      const p = arcPt([10, -96], [52, -86], 40, k);
      if (k > 0.01) { circle(g, p[0], p[1], 7); inkFill(g, '#fdba74', 1.1, C.amber); }
      if (hot > 0.01) faded(g, hot, () => { for (let i = 0; i < 3; i++) ln(g, 48 + i * 4, -96, 50 + i * 4 + Math.sin(S.t * 5 + i) * 2, -108, 1.2, C.muted); });
      faded(g, pair, () => { R.arcArrow ? R.arcArrow(g, 10, -110, 60, Math.PI * 1.15, Math.PI * 1.85, { lw: 1.4, col: C.muted }) : null; pill(g, 10, -150, 'paired with North Europe', C.sky, C.ink, 9); });
      faded(g, hot, () => pill(g, 10, -150, 'nearest kitchen: arrives hot', '#dafbe1', C.greenInk, 9));
      fig(g, pose, 60, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };

  /* --------------------------------------------- datacenter: guarded warehouse */
  SC['az-datacenter'] = {
    dur: 7, width: 400,
    label: 'A datacenter is a guarded warehouse full of computers, with its own power and giant air conditioners. The guard checks every badge at the door.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let gpose = idle(S), vx = -190, ok = 0, vAlpha = 0, vp = stand(breathe(REST(), S.t + 2));
      if (T >= 0) {
        const ws = walk(T, 0.3, 1.5, -190, -110);
        vx = ws.x; vp = legs(breathe(REST(), S.t + 2), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        vp = point(vp, [30, -80], bump(T, 1.6, 1.9, 2.8, 3.1));
        vAlpha = seg(T, 0.1, 0.4) * (1 - seg(T, 5.8, 6.4));
        gpose = point(gpose, [30, -86], bump(T, 2.0, 2.3, 3.0, 3.3));
        ok = seg(T, 2.6, 2.9) * (1 - seg(T, 5.6, 6.0));
      }
      gpose = stand(gpose);
      rr(g, -40, -130, 230, 130, 4); inkFill(g, '#f4f4f2', 1.6);
      text(g, 'datacenter', 75, -116, 9, C.umber);
      for (let i = 0; i < 4; i++) { const x = -10 + i * 36; rr(g, x, -100, 26, 100, 3); inkFill(g, '#374151', 1.2); for (let r = 0; r < 6; r++) { circle(g, x + 7, -90 + r * 15, 1.8); fillC(g, Math.sin(S.t * 5 + i + r * 2) > 0 ? '#4ade80' : '#166534'); } }
      // AC fan and power
      circle(g, 170, -96, 14); inkFill(g, C.paper, 1.3);
      for (let b = 0; b < 3; b++) { const a = S.t * 6 + b * 2.1; ln(g, 170, -96, 170 + Math.cos(a) * 11, -96 + Math.sin(a) * 11, 2, C.muted); }
      text(g, 'cooling', 170, -70, 8, C.muted);
      poly(g, [[166, -52], [158, -34], [168, -34], [162, -16]], false); g.strokeStyle = '#f59e0b'; g.lineWidth = 3; g.stroke();
      text(g, 'power', 176, -8, 8, C.muted);
      faded(g, vAlpha, () => fig(g, vp, vx, 0, { sx: 1, ink: '#3d7a8c', far: '#a9c9d1' }));
      fig(g, gpose, -66, 0, { sx: -1, hat: true, wave: S.wave, wt: S.wt });
      tickBadge(g, -88, -132, ok);
    },
  };

  /* ---------------------------------------------- resource group: school bag */
  SC['az-rg-bag'] = {
    dur: 7.4, width: 400,
    label: 'A resource group is like a school bag: the pencil, book and lunchbox (resources) go in together, and at the end of the day you pick up the whole bag at once.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), lift = 0, out = 0;
      const k = [0, 0, 0];
      const IT = [['web app', '#e0ecfb', -150], ['database', '#e7f6ea', -100], ['storage', '#fdf0d5', -50]];
      if (T >= 0) {
        out = seg(T, 6.8, 7.3);
        IT.forEach((_, i) => { k[i] = E.sm(seg(T, 0.5 + i * 0.8, 1.2 + i * 0.8)); });
        pose = point(pose, [34, -60], bump(T, 0.3, 0.6, 2.6, 2.9));
        lift = E.sm(seg(T, 3.6, 4.6)) * (1 - E.sm(seg(T, 5.8, 6.6)));
      }
      pose = stand(pose);
      const BX = 60, by = -lift * 60;
      IT.forEach(([n, col, x], i) => {
        if (k[i] > 0.99) return;
        const p = arcPt([x, -20], [BX, -40], 40, k[i]);
        rr(g, p[0] - 22, p[1] - 14, 44, 18, 3); inkFill(g, col, 1.2); label(g, n, p[0], p[1] - 2, 40, 8.5, C.ink);
      });
      // the bag
      rr(g, BX - 46, -64 + by, 92, 64, 10); inkFill(g, '#c7d2fe', 1.6);
      ln(g, BX - 20, -64 + by, BX - 14, -82 + by, 2.5); ln(g, BX + 20, -64 + by, BX + 14, -82 + by, 2.5); ln(g, BX - 14, -82 + by, BX + 14, -82 + by, 2.5);
      text(g, 'resource group', BX, -40 + by, 9, '#3730a3');
      text(g, `${k.filter((v) => v > 0.99).length} resources inside`, BX, -26 + by, 8, '#4338ca');
      faded(g, lift, () => pill(g, BX, -150, 'manage or delete them together', C.sky, C.ink, 9));
      fig(g, pose, 150, 0, { sx: -1, wave: S.wave, wt: S.wt });
      void out;
    },
  };

  /* --------------------------------------------- subscriptions: phone plans */
  SC['az-sub-plans'] = {
    dur: 7, width: 400,
    label: 'Subscriptions are like family phone plans: each has its own bill and its own owner, and a parent can see all the bills.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S);
      const bills = [0, 0, 0];
      let all = 0;
      const SUBS = [['Dev', '$40', -150], ['Test', '$25', -80], ['Prod', '$300', -10]];
      if (T >= 0) {
        SUBS.forEach((_, i) => { bills[i] = seg(T, 0.6 + i * 0.7, 0.9 + i * 0.7) * (1 - seg(T, 6.4, 6.8)); });
        pose = point(pose, [34, -100], bump(T, 2.8, 3.1, 4.4, 4.7));
        all = seg(T, 3.0, 3.3) * (1 - seg(T, 6.2, 6.6));
      }
      pose = stand(pose);
      SUBS.forEach(([n, amt, x], i) => {
        rr(g, x - 18, -96, 36, 60, 6); inkFill(g, '#1f2937', 1.3); rr(g, x - 13, -90, 26, 44, 3); inkFill(g, '#dbeafe', 0.8);
        text(g, n, x, -70, 8.5, C.ink);
        faded(g, bills[i], () => { rr(g, x - 22, -26, 44, 22, 2); inkFill(g, C.paper, 1.2); text(g, `bill ${amt}`, x, -11, 8.5, C.umber); });
      });
      faded(g, all, () => { rr(g, 50, -150, 90, 64, 5); inkFill(g, C.paper, 1.4); text(g, 'all bills', 95, -136, 9, C.umber); SUBS.forEach(([n, amt], i) => text(g, `${n}: ${amt}`, 60, -120 + i * 12, 8.5, C.ink, 'left')); });
      fig(g, pose, 170, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------- management groups: school rules */
  SC['az-mg-rules'] = {
    dur: 7, width: 400,
    label: 'A management group is like the whole school: put one rule at the top and every class (subscription) follows it automatically.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), flow = 0, out = 0;
      const ok = [0, 0, 0];
      if (T >= 0) {
        out = seg(T, 6.4, 6.9);
        pose = point(pose, [30, -112], bump(T, 0.3, 0.6, 1.2, 1.5));
        flow = seg(T, 1.2, 2.6);
        [0, 1, 2].forEach((i) => { ok[i] = seg(T, 2.0 + i * 0.4, 2.3 + i * 0.4) * (1 - out); });
      }
      pose = stand(pose);
      rr(g, -70, -176, 140, 34, 5); inkFill(g, C.butterSoft, 1.5);
      text(g, 'management group', 0, -162, 9, C.umber); text(g, 'rule: only EU regions', 0, -149, 8.5, C.ink);
      [-110, 0, 110].forEach((x, i) => {
        ln(g, 0, -142, x, -78, 1.4, C.muted);
        if (T >= 0 && flow > 0 && flow < 1) { const p = [0 + (x - 0) * flow, -142 + 64 * flow]; circle(g, p[0], p[1], 3.5); fillC(g, C.amber); }
        rr(g, x - 40, -76, 80, 32, 4); inkFill(g, C.paper, 1.4);
        text(g, `subscription ${i + 1}`, x, -56, 8.5, C.ink);
        tickBadge(g, x + 38, -76, ok[i]);
      });
      fig(g, pose, -160, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ---------------------------------------- hierarchy: nesting dolls */
  function doll(g, x, s, col, sticker) {
    g.beginPath(); g.ellipse(x, -38 * s, 22 * s, 38 * s, 0, 0, Math.PI * 2); inkFill(g, col, 1.4);
    circle(g, x, -80 * s, 15 * s); inkFill(g, col, 1.4);
    circle(g, x, -80 * s, 9 * s); inkFill(g, '#fde7d4', 1);
    if (sticker > 0.01) faded(g, sticker, () => { R.star ? (R.star(g, x, -40 * s, 7 * s), inkFill(g, C.butterHi, 1)) : (circle(g, x, -40 * s, 6 * s), inkFill(g, C.butterHi, 1)); });
  }
  SC['az-hierarchy-dolls'] = {
    dur: 7.4, width: 400,
    label: 'The Azure hierarchy is like nesting dolls: management group, subscription, resource group, resource. A sticker painted on the biggest doll appears on every doll inside it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), open = 0, st = [0, 0, 0, 0], out = 0;
      const D = [['mgmt group', 1.0, '#c7d2fe', -100], ['subscription', 0.8, '#bbf7d0', -14], ['resource group', 0.62, '#fde68a', 66], ['resource', 0.46, '#fbcfe8', 140]];
      if (T >= 0) {
        out = seg(T, 6.8, 7.3);
        open = seg(T, 0.3, 2.0);
        pose = point(pose, [30, -100], bump(T, 2.2, 2.5, 3.0, 3.3));
        st = D.map((_, i) => seg(T, 2.8 + i * 0.5, 3.1 + i * 0.5) * (1 - out));
      }
      pose = stand(pose);
      D.forEach(([n, s, col, x], i) => {
        const vis = T < 0 ? 1 : Math.min(1, Math.max(0, open * 4 - i + 1));
        faded(g, Math.max(i === 0 ? 1 : 0, vis), () => { doll(g, x, s, col, st[i]); text(g, n, x, 14, 8.5, C.ink); });
      });
      faded(g, st[0], () => pill(g, -100, -150, 'sticker (policy) here…', C.butterSoft, C.umber, 9));
      faded(g, st[3], () => pill(g, 140, -96, '…shows up here too', '#dafbe1', C.greenInk, 9));
      fig(g, pose, -168, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ---------------------------------------- VMs: one big computer splits */
  SC['az-vm-split'] = {
    dur: 7, width: 400,
    label: 'A virtual machine: one giant computer splits itself into several pretend computers, each with its own screen, files and programs. Azure lends you one.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), split = 0, mine = 0, out = 0;
      const OS = [['Windows', '#dbeafe'], ['Linux', '#fde68a'], ['yours', '#dafbe1']];
      if (T >= 0) {
        out = seg(T, 6.4, 6.9);
        split = E.sm(seg(T, 0.6, 1.8)) * (1 - E.sm(seg(T, 6.0, 6.8)));
        pose = point(pose, [34, -100], bump(T, 2.4, 2.7, 3.6, 3.9));
        mine = seg(T, 2.8, 3.1) * (1 - out);
      }
      pose = stand(pose);
      // the big host
      rr(g, -170, -60, 240, 60, 5); inkFill(g, '#374151', 1.5);
      text(g, 'one physical server (host)', -50, -26, 9, '#e5e7eb');
      OS.forEach(([n, col], i) => {
        const x = -130 + i * 80, y = -70 - split * 50;
        faded(g, split, () => { rr(g, x - 32, y - 50, 64, 46, 4); inkFill(g, C.paper, 1.4); rr(g, x - 26, y - 44, 52, 30, 2); inkFill(g, col, 1); text(g, n, x, y - 24, 9, C.ink); text(g, `VM ${i + 1}`, x, y - 8, 8, C.muted); ln(g, x, y - 4, x, -60, 1, C.faint); });
      });
      tickBadge(g, 78, -172, mine);
      fig(g, pose, 150, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------------- scale sets: bakery bakers */
  SC['az-scaleset-bakery'] = {
    dur: 7.6, width: 400,
    label: 'A scale set is like a bakery that hires more bakers when the queue gets long and sends them home when it is quiet.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let q = 1, bakers = 1, out = 0;
      if (T >= 0) {
        out = seg(T, 7.0, 7.5);
        q = Math.round(1 + 5 * E.sm(seg(T, 0.3, 1.8)) - 5 * E.sm(seg(T, 4.4, 5.6)));
        bakers = 1 + (T > 2.2 ? 1 : 0) + (T > 2.6 ? 1 : 0) - (T > 5.8 ? 1 : 0) - (T > 6.2 ? 1 : 0);
      }
      pill(g, 75, -176, `queue: ${q}   bakers (VMs): ${bakers}`, q > 3 ? C.red : C.butterSoft, q > 3 ? C.redInk : C.umber, 9.5);
      for (let i = 0; i < 3; i++) {
        const a = i === 0 ? 1 : i === 1 ? (T < 0 ? 0 : seg(T, 2.0, 2.3) * (1 - seg(T, 5.8, 6.1))) : (T < 0 ? 0 : seg(T, 2.4, 2.7) * (1 - seg(T, 6.2, 6.5)));
        faded(g, a, () => fig(g, stand(mix(breathe(REST(), S.t + i), P({ hF: [24, -66 + Math.sin(S.t * 6 + i) * 4], hB: [18, -64], head: [10, -112], hang: 0 }), 1)), 10 + i * 60, 0, { sx: -1, ink: i ? '#3d7a8c' : C.ink, far: i ? '#a9c9d1' : C.far, hat: true }));
      }
      // counter, in front of the bakers
      rr(g, -40, -56, 230, 56, 3); inkFill(g, C.wood, 1.4);
      text(g, 'bakery counter', 75, -30, 9, C.umber);
      for (let i = 0; i < q; i++) {
        const x = -60 - i * 24;
        circle(g, x, -46, 6); fillC(g, '#6b7280'); ln(g, x, -40, x, -14, 3, '#6b7280'); ln(g, x, -14, x - 5, 0, 2, '#6b7280'); ln(g, x, -14, x + 5, 0, 2, '#6b7280');
      }
      void out;
    },
  };
})();
