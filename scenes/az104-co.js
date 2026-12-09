// AZ-104 compute: App Service backup, slots, plans + scaling, custom domains,
// Container Apps, ACR + ACI, VM sizes, deployment modes, ARM/Bicep, moving a
// VM, availability sets, VM disks.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, bubble, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, label, cloud, server } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const cheer = (pose, k) => mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const rows = (T, t0, dt, n) => (T < 0 ? 0 : Math.max(0, Math.min(n, Math.floor((T - t0) / dt) + 1)));
  const presenter = (g, S, x, sx, pose) => fig(g, stand(pose), x, 0, { sx, wave: S.wave, wt: S.wt });

  /* ------------------------------------------- backup: treehouse photo */
  SC['az104-backup-photo'] = {
    dur: 7.6, width: 400,
    label: 'App Service backup is like photographing your treehouse every night. When a storm knocks it down, you rebuild it from last night\'s photo.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let snap = 0, storm = 0, down = 0, rebuilt = 0, out = 0, pose = idle(S);
      if (T >= 0) { out = seg(T, 7.0, 7.5); snap = T > 0.8 && T < 1.0 ? 1 : 0; storm = seg(T, 2.4, 2.8) * (1 - seg(T, 3.8, 4.2)); down = seg(T, 3.0, 3.3) * (1 - seg(T, 4.8, 5.6)); rebuilt = seg(T, 4.8, 5.6); pose = point(pose, [30, -100], Math.max(bump(T, 0.4, 0.7, 1.0, 1.3), bump(T, 4.4, 4.7, 5.6, 5.9))); }
      // tree + house
      ln(g, 40, 0, 40, -70, 6, C.umber);
      g.save(); g.translate(40, -70); g.rotate(down * 0.9); g.translate(0, down * 40);
      rr(g, -30, -40, 60, 40, 3); inkFill(g, C.wood, 1.4); poly(g, [[-34, -40], [0, -62], [34, -40]], true); inkFill(g, C.redInk, 1.3); g.restore();
      cloud(g, 40, -150, storm, true);
      if (storm > 0.5) for (let i = 0; i < 6; i++) { const x = 10 + i * 12, y = -130 + ((S.t * 90 + i * 11) % 60); ln(g, x, y, x - 3, y + 8, 1.2, '#3b82f6'); }
      // the photo
      rr(g, 110, -120, 70, 56, 3); inkFill(g, C.paper, 1.4);
      rr(g, 116, -114, 58, 40, 2); inkFill(g, '#e0ecfb', 1); rr(g, 134, -100, 22, 16, 1); inkFill(g, C.wood, 1);
      text(g, 'last night', 145, -54, 8.5, C.umber);
      if (snap) { rr(g, -200, -200, 400, 240, 0); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill(); }
      faded(g, rebuilt * (1 - out), () => pill(g, 40, -176, 'restored from backup', '#dafbe1', C.greenInk, 9));
      presenter(g, S, -100, 1, pose);
    },
  };

  /* --------------------------------------------- slots: swap the window */
  SC['az104-slot-swap'] = {
    dur: 7.4, width: 400,
    label: 'Deployment slots: set up the new version in the back window (staging) while customers look at the front window (production). When it looks right, swap them in one move.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let sw = 0, pose = idle(S);
      if (T >= 0) { sw = E.sm(seg(T, 2.4, 3.6)) * (1 - E.sm(seg(T, 6.4, 7.2))); pose = point(pose, [30, -90], bump(T, 2.0, 2.3, 3.6, 3.9)); }
      const front = [-60, -90], back = [60, -90];
      const A = arcPt(front, back, 30, sw), B = arcPt(back, front, -30, sw);
      text(g, 'production (customers see)', -60, -150, 9, C.umber); text(g, 'staging (testing)', 60, -150, 9, C.muted);
      rr(g, -110, -140, 100, 100, 3); inkFill(g, '#f4f4f2', 1.2); rr(g, 10, -140, 100, 100, 3); inkFill(g, '#f4f4f2', 1.2);
      [[A, 'v1', '#e0ecfb'], [B, 'v2', '#dafbe1']].forEach(([p, n, col]) => { rr(g, p[0] - 40, p[1] - 40, 80, 70, 4); inkFill(g, col, 1.4); text(g, n, p[0], p[1], 14, C.ink); });
      for (let i = 0; i < 3; i++) { const x = -150 + i * 22; circle(g, x, -40, 5); fillC(g, '#6b7280'); ln(g, x, -35, x, -10, 2.4, '#6b7280'); }
      faded(g, T < 0 ? 0 : seg(T, 3.6, 3.8) * (1 - seg(T, 6.2, 6.4)), () => pill(g, 0, -176, 'swapped: no downtime', '#dafbe1', C.greenInk, 9));
      presenter(g, S, 150, -1, pose);
    },
  };

  /* -------------------------------------- plan scaling: up and out */
  SC['az104-plan-scale'] = {
    dur: 7.6, width: 400,
    label: 'An App Service plan is the set of computers your apps live on. Scale up swaps a computer for a faster one; scale out adds more computers.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let up = 0, n = 1, out = 0, pose = idle(S);
      if (T >= 0) { out = seg(T, 7.0, 7.5); up = seg(T, 1.0, 1.6) * (1 - out); n = 1 + (T > 3.4 ? 1 : 0) + (T > 3.8 ? 1 : 0); if (out > 0.5) n = 1; pose = point(pose, [30, -90], Math.max(bump(T, 0.7, 1.0, 1.6, 1.9), bump(T, 3.1, 3.4, 4.0, 4.3))); }
      for (let i = 0; i < n; i++) { const x = -40 + i * 76; const h = 70 + up * 30; server(g, x, 0, 58 + up * 8, h, up > 0.5 ? 'P1v3' : 'B1', 0.35); }
      faded(g, up, () => pill(g, -40, -130, 'scale up: bigger machine', C.sky, C.ink, 9));
      faded(g, T < 0 ? 0 : seg(T, 3.4, 3.6) * (1 - out), () => pill(g, 60, -160, 'scale out: more machines', '#dafbe1', C.greenInk, 9));
      text(g, 'App Service plan', 40, 16, 9, C.umber);
      presenter(g, S, -150, 1, pose);
    },
  };

  /* --------------------------------------------- custom domain + TLS */
  SC['az104-domain-proof'] = {
    dur: 7.6, width: 400,
    label: 'A custom domain: first you write a proof note (the TXT record) to show you own the name, then point the name at your app (CNAME), then add a certificate so it is served over HTTPS.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const steps = [['TXT asuid: proof', '#fde68a'], ['CNAME → app', '#dbeafe'], ['certificate (TLS)', '#bbf7d0']];
      const n = rows(T, 0.6, 1.4, 3);
      board(g, -196, -176, 150, 100, 'DNS + App Service');
      steps.forEach(([t, col], i) => { if (i < n) { rr(g, -186, -150 + i * 24, 130, 20, 3); inkFill(g, col, 1.1); text(g, t, -121, -136 + i * 24, 8.5, C.ink); } });
      // browser bar
      rr(g, -40, -60, 196, 30, 6); inkFill(g, C.paper, 1.5);
      const named = n >= 2, secure = n >= 3;
      if (secure) lock(g, -26, -40, 1, false);
      text(g, named ? 'https://www.contoso-learn.com' : 'app-contoso-www01.azurewebsites.net', named ? -14 : -32, -40, named ? 8.5 : 7.5, named ? C.greenInk : C.muted, 'left');
      faded(g, secure ? 1 : 0, () => tickBadge(g, 152, -60, 1));
      presenter(g, S, 182, -1, point(idle(S), [30, -100], T < 0 ? 0 : bump(T, 0.4, 0.7, 4.0, 4.3)));
    },
  };
  function board(g, x, y, w, h, title) { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 14, 9, C.umber); }

  /* ------------------------------------- Container Apps: lemonade stand */
  SC['az104-aca-lemonade'] = {
    dur: 7.6, width: 400,
    label: 'Container Apps is like a lemonade stand where helpers (replicas) appear when the line gets long and leave when it is short. You set each helper\'s table size (CPU and memory) and the most helpers allowed.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let q = 1, h = 1;
      if (T >= 0) { q = Math.round(1 + 5 * E.sm(seg(T, 0.3, 1.8)) - 5 * E.sm(seg(T, 4.6, 5.8))); h = 1 + (T > 2.0) + (T > 2.4) - (T > 6.0) - (T > 6.4); }
      pill(g, 60, -176, `line: ${q}   replicas: ${h} (max 3)`, q > 3 ? C.red : C.butterSoft, q > 3 ? C.redInk : C.umber, 9.5);
      text(g, 'each: 0.5 CPU, 1 GiB', 60, -156, 8.5, C.muted);
      for (let i = 0; i < 3; i++) {
        const a = i === 0 ? 1 : T < 0 ? 0 : i === 1 ? seg(T, 2.0, 2.3) * (1 - seg(T, 6.0, 6.3)) : seg(T, 2.4, 2.7) * (1 - seg(T, 6.4, 6.7));
        faded(g, a, () => fig(g, stand(mix(breathe(REST(), S.t + i), P({ hF: [24, -64], hB: [18, -62], head: [10, -112], hang: 0 }), 1)), 10 + i * 60, 0, { sx: -1, ink: i ? '#d97757' : C.ink, far: i ? '#e8b7a3' : C.far }));
      }
      rr(g, -40, -56, 200, 56, 3); inkFill(g, '#fef9c3', 1.4); text(g, 'lemonade', 60, -30, 9, C.umber);
      for (let i = 0; i < q; i++) { const x = -60 - i * 22; circle(g, x, -46, 6); fillC(g, '#6b7280'); ln(g, x, -40, x, -14, 3, '#6b7280'); ln(g, x, -14, x - 5, 0, 2, '#6b7280'); ln(g, x, -14, x + 5, 0, 2, '#6b7280'); }
    },
  };

  /* ------------------------------------- ACR + ACI: lunchbox locker */
  SC['az104-acr-locker'] = {
    dur: 7.4, width: 400,
    label: 'A container registry is your private locker for lunchboxes (images). Push the lunchbox in with your key, then take it out and eat: run it as a Container Instance.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let inK = 0, outK = 0, run = 0, pose = idle(S), endA = 1;
      if (T >= 0) { inK = E.sm(seg(T, 0.6, 1.6)); outK = E.sm(seg(T, 3.0, 4.0)); run = seg(T, 4.0, 4.4) * (1 - seg(T, 6.8, 7.2)); pose = point(pose, [34, -80], Math.max(bump(T, 0.3, 0.6, 1.4, 1.7), bump(T, 2.7, 3.0, 3.8, 4.1))); endA = T > 6.8 ? seg(T, 6.9, 7.3) : 1; }
      rr(g, -40, -140, 90, 140, 3); inkFill(g, '#9ca3af', 1.5); text(g, 'ACR (private)', 5, -146, 8.5, C.umber);
      for (let r = 0; r < 3; r++) { rr(g, -34, -132 + r * 44, 78, 40, 2); inkFill(g, '#d1d5db', 1); }
      lock(g, 36, -66, 1, inK > 0.5 && outK < 0.5 ? false : true);
      const box = (p) => { rr(g, p[0] - 14, p[1] - 12, 28, 14, 3); inkFill(g, '#bae6fd', 1.2); text(g, 'web:v2', p[0], p[1] - 2, 6.5, '#075985'); };
      let p;
      if (outK > 0) p = arcPt([5, -60], [130, -60], 30, outK); else p = arcPt([-110, -70], [5, -60], 30, inK);
      faded(g, endA, () => box(p));
      rr(g, 100, -46, 60, 46, 3); inkFill(g, run > 0.5 ? '#dafbe1' : C.paper, 1.4); text(g, 'ACI', 130, -30, 9, C.umber);
      faded(g, run, () => { text(g, 'running', 130, -16, 8, C.greenInk); sparks(g, 130, -70, seg(T, 4.0, 4.6), 12, 6, C.greenInk); });
      presenter(g, S, -150, 1, pose);
    },
  };

  /* --------------------------------------------- VM sizes: hotel rooms */
  SC['az104-vm-rooms'] = {
    dur: 7.6, width: 400,
    label: 'VM sizes are hotel rooms. Moving to a bigger room means stepping out for a moment (the VM restarts), then settling into the bigger room.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const rooms = [['single: 2 vCPU', -110, 50], ['double: 4 vCPU', 0, 70], ['suite: 8 vCPU', 120, 96]];
      let x = -110, pose = stand(idle(S)), alpha = 1, restart = 0;
      if (T >= 0) {
        const ws = walk(T, 1.4, 3.0, -110, 0); x = ws.x; pose = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        restart = seg(T, 1.2, 1.4) * (1 - seg(T, 3.0, 3.2));
        if (T > 6.7) { x = -110; pose = stand(idle(S)); }
        alpha = T > 6.2 && T < 7.2 ? Math.abs(1 - 2 * seg(T, 6.2, 7.2)) : 1;
      }
      rooms.forEach(([n, rx, w]) => { rr(g, rx - w / 2, -120, w, 120, 3); inkFill(g, C.paper, 1.4); text(g, n, rx, -126, 8.5, C.umber); rr(g, rx - 12, -36, 24, 36, 2); inkFill(g, C.wood, 1); });
      faded(g, restart, () => pill(g, -55, -160, 'resizing: VM restarts', '#fef3c7', C.amber, 9));
      faded(g, alpha, () => fig(g, pose, x, 0, { sx: 1, wave: S.wave, wt: S.wt }));
    },
  };

  /* ---------------------------------- deployment modes: the toy shelf */
  SC['az104-deploy-modes'] = {
    dur: 8, width: 400,
    label: 'Deployment modes: Incremental is "put my toys back on the shelf", and your sister\'s toys stay. Complete is "make the shelf match my list exactly", so anything not on your list is removed.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const mode = T < 0 || T < 4 ? 'Incremental' : 'Complete';
      const local = T < 0 ? 0 : T < 4 ? T : T - 4;
      const mine = rows(local < 0 ? -1 : local, 0.6, 0.5, 3);
      const sisGone = mode === 'Complete' ? seg(local, 2.2, 2.8) : 0;
      pill(g, 0, -176, `mode: ${mode}`, mode === 'Complete' ? C.red : C.sky, mode === 'Complete' ? C.redInk : C.ink, 10);
      rr(g, -150, -56, 300, 8, 2); inkFill(g, C.wood, 1.4);
      for (let i = 0; i < 3; i++) if (i < mine) { rr(g, -140 + i * 44, -88, 34, 32, 3); inkFill(g, '#dbeafe', 1.2); text(g, ['vm', 'vnet', 'disk'][i], -123 + i * 44, -68, 8, C.ink); }
      for (let i = 0; i < 2; i++) faded(g, 1 - sisGone, () => { rr(g, 50 + i * 46, -88, 34, 32, 3); inkFill(g, '#fbcfe8', 1.2); text(g, ['old ip', 'old app'][i], 67 + i * 46, -68, 7.5, C.ink); });
      text(g, 'in my template', -96, -40, 8.5, '#1e3a8a'); text(g, 'not in my template', 96, -40, 8.5, '#9d174d');
      faded(g, sisGone, () => pill(g, 96, -120, 'deleted!', C.red, C.redInk, 9));
    },
  };

  /* ------------------------------------- ARM/Bicep: pizza order form */
  SC['az104-template-form'] = {
    dur: 7.6, width: 400,
    label: 'A template is like a pizza order form: the boxes you fill in (size, toppings) are parameters, the shop\'s rules are allowed values, and the pizza that comes out is the deployed resource.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 0.9, 3);
      const made = T < 0 ? 0 : seg(T, 3.6, 4.4) * (1 - seg(T, 7.0, 7.4));
      board(g, -150, -176, 140, 130, 'order form (template)');
      [['size', 'large', 'small | medium | large'], ['topping', 'mushroom', ''], ['location', 'westeurope', '']].forEach(([k, v, rule], i) => {
        text(g, k, -140, -146 + i * 30, 8.5, C.muted, 'left');
        rr(g, -140, -142 + i * 30, 120, 16, 2); inkFill(g, C.paper, 1);
        if (i < n) text(g, v, -134, -130 + i * 30, 8.5, C.ink, 'left');
        if (rule) text(g, rule, -80, -118 + i * 30, 6.5, C.amber);
      });
      faded(g, made, () => { circle(g, 90, -70, 34 * made); inkFill(g, '#fdba74', 1.4, C.amber); for (let i = 0; i < 6; i++) { circle(g, 90 + Math.cos(i) * 18 * made, -70 + Math.sin(i) * 18 * made, 4 * made); fillC(g, '#a8a29e'); } text(g, 'deployed', 90, -20, 9, C.greenInk); });
      presenter(g, S, 170, -1, point(idle(S), [30, -96], T < 0 ? 0 : bump(T, 0.4, 0.7, 3.0, 3.3)));
    },
  };

  /* ---------------------------------------- move a VM: car + remote */
  SC['az104-move-vm'] = {
    dur: 7.6, width: 400,
    label: 'Moving a VM is like moving a toy car to a new box: the wheels and the remote (disks, network card, IP) have to move with it, or the car will not work in the new box.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let k = 0, back = 0;
      if (T >= 0) { k = E.sm(seg(T, 1.2, 3.4)); back = E.sm(seg(T, 6.4, 7.4)); }
      const kk = k * (1 - back);
      [['rg-old', -110], ['rg-new', 110]].forEach(([n, x]) => { rr(g, x - 70, -110, 140, 100, 4); inkFill(g, '#f4f4f2', 1.4); text(g, n, x, -116, 9, C.umber); });
      const items = [['VM', 0, '#dbeafe'], ['disk', 1, '#fde68a'], ['NIC', 2, '#bbf7d0'], ['IP', 3, '#fbcfe8']];
      items.forEach(([n, i, col]) => { const x0 = -150 + i * 26, p = arcPt([x0, -40], [x0 + 220, -40], 50, Math.max(0, Math.min(1, kk * 1.3 - i * 0.1))); rr(g, p[0] - 12, p[1] - 14, 24, 22, 3); inkFill(g, col, 1.2); text(g, n, p[0], p[1] + 1, 7.5, C.ink); });
      faded(g, T < 0 ? 0 : seg(T, 3.6, 3.8) * (1 - seg(T, 6.0, 6.2)), () => pill(g, 0, -150, 'moved together, then update scripts', '#dafbe1', C.greenInk, 9));
    },
  };

  /* --------------------------------------- availability set: fish tanks */
  SC['az104-fault-domains'] = {
    dur: 7.4, width: 400,
    label: 'An availability set is like keeping two goldfish in tanks on different shelves (fault domains). If one shelf cracks, the other fish is fine.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let crack = 0, out = 0;
      if (T >= 0) { crack = seg(T, 2.0, 2.4); out = seg(T, 6.4, 6.9); }
      const shelves = [[-80, 'fault domain 0'], [80, 'fault domain 1']];
      shelves.forEach(([x, n], i) => {
        const broken = i === 0 ? crack * (1 - out) : 0;
        ln(g, x - 40, -10, x - 40, -60, 2, C.umber); ln(g, x + 40, -10, x + 40, -60, 2, C.umber);
        g.save(); g.translate(x, -60); g.rotate(broken * 0.25); rr(g, -50, 0, 100, 6, 2); inkFill(g, C.wood, 1.3); g.restore();
        rr(g, x - 30, -104 + broken * 20, 60, 44, 4); inkFill(g, broken > 0.5 ? '#e5e7eb' : '#bfdbfe', 1.4);
        const fx = x + Math.sin(S.t * 1.5 + i) * 12, fy = -82 + broken * 20;
        if (broken < 0.5) { g.beginPath(); g.ellipse(fx, fy, 8, 5, 0, 0, Math.PI * 2); fillC(g, '#fb923c'); poly(g, [[fx - 8, fy], [fx - 14, fy - 5], [fx - 14, fy + 5]], true); fillC(g, '#fb923c'); }
        text(g, n, x, 16, 8.5, C.ink);
      });
      xMark(g, -80, -120, crack * (1 - out));
      faded(g, crack * (1 - out), () => pill(g, 80, -130, 'VM 2 keeps running', '#dafbe1', C.greenInk, 9));
    },
  };

  /* ------------------------------------------------- VM disks: the bag */
  SC['az104-vm-disks'] = {
    dur: 7.4, width: 400,
    label: 'A VM\'s disks are like a school bag: the main pocket is the OS disk, a second bag is a data disk, and a lunch tray is the temporary disk, which gets emptied. Never keep homework on the tray.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let wipe = 0, pose = idle(S);
      if (T >= 0) { wipe = seg(T, 3.0, 3.6) * (1 - seg(T, 6.6, 7.2)); pose = point(pose, [30, -60], bump(T, 2.4, 2.7, 3.4, 3.7)); }
      [['OS disk', -110, '#dbeafe', 'Windows'], ['data disk', -20, '#dcfce7', 'orders.db'], ['temp disk', 80, '#fef3c7', 'cache.tmp']].forEach(([n, x, col, f], i) => {
        rr(g, x - 38, -96, 76, 80, 8); inkFill(g, col, 1.5); text(g, n, x, -80, 9, C.ink);
        if (!(i === 2 && wipe > 0.5)) { rr(g, x - 24, -62, 48, 22, 2); inkFill(g, C.paper, 1); text(g, f, x, -48, 7.5, C.ink); }
        text(g, i === 2 ? 'can be wiped' : 'kept', x, 0 + 14, 8.5, i === 2 ? C.redInk : C.greenInk);
      });
      faded(g, wipe, () => pill(g, 80, -120, 'restart: temp disk emptied', C.red, C.redInk, 9));
      presenter(g, S, 170, -1, pose);
    },
  };
})();
