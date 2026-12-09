// AZ-900 management and governance: costs, pricing and TCO calculators, Cost
// Management, tags, Purview, Policy, locks, portal, CLI, Arc, Resource
// Manager, IaC, Advisor, Service Health, Monitor, SLAs and the lifecycle.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, bubble, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, label, cloud, server } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const cheer = (pose, k) => mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), k);
  const hold = (pose, k) => mix(pose, P({ hF: [24, -74], hB: [18, -72], head: [10, -112], hang: 0 }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 16, 9.5, C.umber); };
  /** Rows appear one by one; returns how many are shown. */
  const rowsShown = (T, t0, dt, n) => (T < 0 ? 0 : Math.max(0, Math.min(n, Math.floor((T - t0) / dt) + 1)));

  /* -------------------------------------------- what changes your bill */
  SC['az-cost-bill'] = {
    dur: 7.6, width: 400,
    label: 'Your Azure bill works like a phone bill: it depends on the plan, how much you use, calling abroad (other regions), data downloaded (egress), and any extra subscription you forgot to cancel.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const items = [['resource type and size', 40], ['hours used', 25], ['region', 10], ['data out (egress)', 15], ['forgotten disk!', 8]];
      const n = rowsShown(T, 0.5, 0.9, items.length);
      let pose = idle(S); if (T >= 0) pose = point(pose, [30, -100], bump(T, 0.3, 0.6, 4.8, 5.1)); pose = stand(pose);
      board(g, -60, -176, 220, 160, 'this month\'s bill');
      let total = 0;
      items.forEach(([t, v], i) => { if (i >= n) return; total += v; text(g, t, -48, -138 + i * 18, 9, i === 4 ? C.redInk : C.ink, 'left'); text(g, `$${v}`, 148, -138 + i * 18, 9, C.ink, 'right'); });
      ln(g, -48, -40, 148, -40, 1, C.faint);
      text(g, `total: $${total}`, 148, -24, 10.5, C.umber, 'right');
      faded(g, T < 0 ? 0 : seg(T, 5.0, 5.2) * (1 - seg(T, 7.0, 7.4)), () => xMark(g, 160, -66, 1));
      fig(g, pose, -120, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* -------------------------------------------- pricing calculator: basket */
  SC['az-pricing-basket'] = {
    dur: 7.4, width: 400,
    label: 'The pricing calculator is like an online shopping basket: add a VM and a database, change sizes, and watch the total. Nothing is bought yet.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let vm = 0, db = 0, big = 0, out = 0;
      if (T >= 0) { out = seg(T, 6.8, 7.3); vm = seg(T, 0.6, 0.9) * (1 - out); db = seg(T, 1.6, 1.9) * (1 - out); big = seg(T, 3.0, 3.3) * (1 - seg(T, 4.6, 4.9)); }
      let pose = idle(S); if (T >= 0) pose = point(pose, [30, -96], Math.max(bump(T, 0.4, 0.6, 0.9, 1.1), bump(T, 1.4, 1.6, 1.9, 2.1), bump(T, 2.8, 3.0, 3.3, 3.5), bump(T, 4.4, 4.6, 4.9, 5.1))); pose = stand(pose);
      board(g, -70, -176, 240, 150, 'estimate (not bought)');
      const vmCost = big > 0.5 ? 280 : 70;
      if (vm > 0.5) { rr(g, -56, -150, 210, 22, 3); inkFill(g, '#e0ecfb', 1); text(g, `VM ${big > 0.5 ? 'D8s (8 vCPU)' : 'D2s (2 vCPU)'}`, -48, -135, 9, C.ink, 'left'); text(g, `$${vmCost}/mo`, 146, -135, 9, C.ink, 'right'); }
      if (db > 0.5) { rr(g, -56, -122, 210, 22, 3); inkFill(g, '#e7f6ea', 1); text(g, 'SQL Database S1', -48, -107, 9, C.ink, 'left'); text(g, '$30/mo', 146, -107, 9, C.ink, 'right'); }
      const total = (vm > 0.5 ? vmCost : 0) + (db > 0.5 ? 30 : 0);
      text(g, `total: $${total}/month`, 146, -40, 11, C.umber, 'right');
      rr(g, -56, -58, 66, 22, 4); inkFill(g, '#f3f4f6', 1); text(g, 'Buy', -23, -43, 9, '#9ca3af');
      fig(g, pose, -140, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ----------------------------------------------- TCO: the true cost */
  SC['az-tco-puppy'] = {
    dur: 7.4, width: 400,
    label: 'Total cost of ownership: a puppy costs more than the shop price: food, the vet, toys and a bed. A server costs more than its price too: power, space, cooling and staff.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const parts = [['buy the server', 40, '#bfdbfe'], ['power', 18, '#fde68a'], ['cooling', 14, '#a5f3fc'], ['space', 12, '#ddd6fe'], ['staff', 30, '#fecaca']];
      const n = rowsShown(T, 0.5, 0.9, parts.length);
      let y = 0;
      text(g, 'on-premises: what it really costs', -60, -176, 9.5, C.umber);
      parts.forEach(([t, h, col], i) => { if (i >= n) return; rr(g, -100, -(y + h) * 1.3, 80, h * 1.3 - 1, 2); inkFill(g, col, 1.1); text(g, t, -10, -(y + h / 2) * 1.3 + 3, 8.5, C.ink, 'left'); y += h; });
      const az = T < 0 ? 0 : seg(T, 5.2, 5.6) * (1 - seg(T, 6.9, 7.3));
      faded(g, az, () => { rr(g, 110, -70 * 1.3, 60, 70 * 1.3, 2); inkFill(g, '#dafbe1', 1.2); text(g, 'Azure', 140, -40, 9, C.greenInk); text(g, 'all-in', 140, -26, 8, C.greenInk); });
      text(g, 'TCO compares the full cost', 40, 16, 8.5, C.muted);
      fig(g, stand(point(idle(S), [30, -90], T < 0 ? 0 : bump(T, 5.0, 5.3, 6.4, 6.7))), 60, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ---------------------------------------- Cost Management: budget alert */
  SC['az-cost-tracker'] = {
    dur: 7.4, width: 400,
    label: 'Cost Management is like a pocket money tracker: it shows what you have spent, and beeps when you have used most of this month\'s budget.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let spent = 0, beep = 0, out = 0;
      if (T >= 0) { out = seg(T, 6.8, 7.3); spent = 450 * E.sm(seg(T, 0.4, 4.4)) * (1 - out); beep = T > 3.6 && T < 6.0 ? (Math.sin(T * 16) > 0 ? 1 : 0.4) : 0; }
      board(g, -70, -176, 250, 130, 'budget: $500 this month');
      rr(g, -54, -130, 218, 20, 4); inkFill(g, '#f3f4f6', 1.2);
      const k = spent / 500;
      rr(g, -54, -130, 218 * k, 20, 4); fillC(g, k > 0.8 ? C.redInk : k > 0.5 ? C.amber : C.greenInk);
      ln(g, -54 + 218 * 0.8, -136, -54 + 218 * 0.8, -104, 1.6, C.redInk); text(g, '80%', -54 + 218 * 0.8, -96, 8, C.redInk);
      text(g, `spent: $${Math.round(spent)}`, 56, -66, 11, C.ink);
      faded(g, beep, () => pill(g, 56, -36, 'beep! 80% of budget used', '#fecaca', C.redInk, 9.5));
      fig(g, stand(hold(idle(S), 1)), -140, 0, { sx: 1, wave: S.wave, wt: S.wt });
      rr(g, -124, -84, 16, 24, 3); inkFill(g, '#1f2937', 1);
    },
  };

  /* ------------------------------------------------ tags: name stickers */
  SC['az-tags-stickers'] = {
    dur: 7.4, width: 400,
    label: 'Tags are name stickers: when everything is mixed up, you can sort things by their sticker, such as which team owns them and who pays.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const items = [['vm-01', 'sales', '#fde68a'], ['db-02', 'hr', '#bbf7d0'], ['app-03', 'sales', '#fde68a'], ['disk-04', 'hr', '#bbf7d0'], ['vm-05', 'sales', '#fde68a']];
      let tagged = 0, sort = 0, out = 0;
      if (T >= 0) { out = seg(T, 6.8, 7.3); tagged = rowsShown(T, 0.5, 0.5, 5); sort = E.sm(seg(T, 3.4, 4.6)) * (1 - E.sm(seg(T, 6.2, 7.0))); }
      const counts = { sales: 0, hr: 0 };
      items.forEach(([n, team, col], i) => {
        const x0 = -150 + i * 56, y0 = -40;
        const slot = counts[team]++;
        const x1 = (team === 'sales' ? -80 : 80) + (slot - 1) * 50, y1 = -40;
        const x = x0 + (x1 - x0) * sort, y = y0 - Math.sin(Math.PI * sort) * 30;
        rr(g, x - 22, y - 30, 44, 30, 3); inkFill(g, C.paper, 1.3); text(g, n, x, y - 14, 8.5, C.ink);
        if (i < tagged && out < 0.5) { rr(g, x - 18, y - 6, 36, 12, 3); inkFill(g, col, 1); text(g, team, x, y + 3, 7.5, C.umber); }
      });
      faded(g, sort, () => { text(g, 'dept = sales', -80, 16, 9, C.umber); text(g, 'dept = hr', 80, 16, 9, C.greenInk); });
      pill(g, 0, -170, 'sort by sticker: who owns it, who pays', C.sky, C.ink, 9.5);
    },
  };

  /* --------------------------------------------- Purview: data librarian */
  SC['az-purview-librarian'] = {
    dur: 7.6, width: 400,
    label: 'Microsoft Purview is a librarian for all your data: it walks every shelf, writes a catalogue of every book, and puts "secret" stickers on the private ones.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let x = -150, pose = stand(idle(S)), dir = 1;
      const shelves = [['SQL db', -100], ['file share', 0], ['cloud app', 100]];
      if (T >= 0) { const ws = T < 4.8 ? walk(T, 0.3, 4.4, -150, 110) : walk(T, 5.4, 7.0, 110, -150); x = ws.x; dir = T < 4.8 ? 1 : -1; pose = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride }); if (T > 7.05) dir = 1; }
      shelves.forEach(([n, sx], i) => {
        rr(g, sx - 34, -110, 68, 80, 3); inkFill(g, '#fbf7ef', 1.4); text(g, n, sx, -116, 8.5, C.umber);
        for (let b = 0; b < 5; b++) { rr(g, sx - 28 + b * 12, -100, 10, 30, 1); inkFill(g, ['#e0ecfb', '#e7f6ea', '#fdf0d5', '#f3e8fd', '#fde4e4'][b], 0.8); }
        const seen = T >= 0 && T > 0.3 + ((sx + 150) / 260) * 4.1;
        if (seen && (i === 1)) { circle(g, sx + 14, -72, 6); inkFill(g, '#fecaca', 1, C.redInk); text(g, 'S', sx + 14, -69, 7, C.redInk); }
      });
      const n = T < 0 ? 0 : Math.min(3, Math.floor(seg(T, 0.6, 4.6) * 3.99));
      board(g, 120, -176, 76, 60, 'catalogue');
      shelves.slice(0, n).forEach(([t], i) => text(g, t, 128, -146 + i * 12, 8, C.ink, 'left'));
      fig(g, pose, x, 0, { sx: dir, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------------------ Policy: robot monitor */
  SC['az-policy-robot'] = {
    dur: 7.4, width: 400,
    label: 'Azure Policy is a robot playground monitor: the rule is "no climbing the fence". The robot stops anyone who tries, and notes who broke the rule before it arrived.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let kid = stand(breathe(REST(), S.t + 1)), climb = 0, stop = 0, noted = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.8, 7.3);
        climb = bump(T, 0.6, 1.4, 2.2, 2.8);
        kid = mix(kid, P({ hF: [14, -120], hB: [10, -116], head: [6, -118], hang: 0 }), climb);
        stop = E.back(seg(T, 1.4, 1.7)) * (1 - seg(T, 2.6, 2.9));
        noted = rowsShown(T, 3.4, 0.8, 2) * (1 - out);
      }
      pill(g, 0, -176, 'rule: no climbing the fence', C.butterSoft, C.umber, 9.5);
      for (let fx = 20; fx < 196; fx += 12) ln(g, fx, 0, fx, -70, 2, C.umber);
      ln(g, 20, -60, 196, -60, 2, C.umber);
      fig(g, kid, -10, 0, { sx: 1, ink: '#3d7a8c', far: '#a9c9d1' });
      xMark(g, 14, -134, stop);
      const robot = stand(point(breathe(REST(), S.t), [34, -100], T < 0 ? 0 : bump(T, 1.2, 1.5, 2.4, 2.7)));
      fig(g, robot, -120, 0, { sx: 1, ink: '#3d7a8c', far: '#a9c9d1', bot: { col: '#3d7a8c', dark: '#2a5866', glow: stop, blink: false, happy: false } });
      board(g, -196, -176, 90, 56, 'notebook');
      ['old fence climb', 'old fence climb'].slice(0, noted).forEach((t, i) => text(g, `${i + 1}. ${t}`, -190, -146 + i * 12, 7.5, C.ink, 'left'));
    },
  };

  /* --------------------------------------------- locks: child-safety cap */
  SC['az-lock-cap'] = {
    dur: 7.4, width: 400,
    label: 'A resource lock is like a child-safety cap: you can still see what is inside, but you cannot delete it by accident. To delete it, you first remove the lock on purpose.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), no = 0, remove = 0, gone = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.8, 7.3);
        pose = point(pose, [30, -80], bump(T, 0.5, 0.8, 1.4, 1.7));
        no = E.back(seg(T, 1.0, 1.3)) * (1 - seg(T, 2.0, 2.3));
        pose = point(pose, [30, -100], bump(T, 2.8, 3.1, 3.6, 3.9));
        remove = seg(T, 3.2, 3.6);
        gone = seg(T, 4.6, 5.2) * (1 - out);
      }
      pose = stand(pose);
      faded(g, 1 - gone, () => {
        rr(g, 40, -110, 90, 110, 6); inkFill(g, '#e0ecfb', 1.6); text(g, 'production DB', 85, -60, 9, '#1e3a8a');
        const ly = -120 - remove * 40, lx = 85 + remove * 40;
        faded(g, 1 - seg(T < 0 ? 0 : T, 4.0, 4.4) * 1 + (T > 6.8 ? 1 : 0), () => { lock(g, lx, ly, 1.6, false); text(g, 'delete lock', lx, ly - 18, 8, C.umber); });
      });
      faded(g, gone, () => text(g, 'deleted on purpose', 85, -40, 9, C.muted));
      rr(g, -70, -60, 60, 22, 4); inkFill(g, '#fecaca', 1.2); text(g, 'Delete', -40, -45, 9, C.redInk);
      xMark(g, -10, -80, no);
      fig(g, pose, -130, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------------------ portal: control panel */
  SC['az-portal-panel'] = {
    dur: 7, width: 400,
    label: 'The Azure portal is like the control panel of a video game: click buttons to build things, see how they are doing and change settings, without typing code.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), click = -1, built = 0, out = 0;
      if (T >= 0) { out = seg(T, 6.4, 6.9); if (T > 0.6 && T < 1.2) click = 0; if (T > 2.2 && T < 2.8) click = 1; built = (T > 1.2 ? 1 : 0) + (T > 2.8 ? 1 : 0); built *= out > 0.5 ? 0 : 1; pose = point(pose, [34, -90], Math.max(bump(T, 0.4, 0.7, 1.1, 1.4), bump(T, 2.0, 2.3, 2.7, 3.0))); }
      pose = stand(pose);
      rr(g, -60, -176, 250, 150, 6); inkFill(g, '#f8fafc', 1.6);
      rr(g, -60, -176, 250, 20, 6); fillC(g, '#0078d4'); text(g, 'Azure portal', -50, -162, 9, '#fff', 'left');
      [['+ Create VM', '#dbeafe'], ['+ Create storage', '#dcfce7']].forEach(([t, col], i) => { rr(g, -48, -144 + i * 30, 96, 22, 4); inkFill(g, click === i ? '#fde68a' : col, 1.2); text(g, t, 0, -129 + i * 30, 8.5, C.ink); });
      text(g, 'your resources', 120, -140, 9, C.umber);
      if (built > 0) { server(g, 95, -60, 36, 56, 'vm1', 0.3); }
      if (built > 1) { rr(g, 130, -116, 40, 56, 4); inkFill(g, '#dcfce7', 1.2); text(g, 'store', 150, -84, 8, C.greenInk); }
      fig(g, pose, -120, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------------------------ CLI: the robot */
  SC['az-cli-robot'] = {
    dur: 7.6, width: 400,
    label: 'Clicking in the portal is like drawing a picture by hand. Typing commands is like giving a robot written instructions: it draws the same picture perfectly every time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let draw1 = 0, draw2 = 0, out = 0;
      if (T >= 0) { out = seg(T, 7.0, 7.5); draw1 = seg(T, 0.5, 2.5) * (1 - out); draw2 = seg(T, 3.0, 5.0) * (1 - out); }
      // a script
      rr(g, -196, -176, 120, 70, 4); inkFill(g, '#1f2937', 1.3);
      ['az vm create \\', '  --name vm1 \\', '  --size D2s'].forEach((t, i) => text(g, t, -188, -158 + i * 14, 8, '#a7f3d0', 'left'));
      const robot = stand(point(breathe(REST(), S.t), [30, -60], T < 0 ? 0 : Math.max(bump(T, 0.4, 0.6, 2.4, 2.6), bump(T, 2.9, 3.1, 4.9, 5.1))));
      fig(g, robot, -120, 0, { sx: 1, ink: '#3d7a8c', far: '#a9c9d1', bot: { col: '#3d7a8c', dark: '#2a5866', glow: T > 0.4 && T < 5 ? 1 : 0, blink: false, happy: T > 5 } });
      // two identical drawings
      [[-20, draw1], [100, draw2]].forEach(([x, k], i) => {
        rr(g, x, -110, 90, 90, 3); inkFill(g, C.paper, 1.3);
        const pts = [[x + 20, -40], [x + 45, -90], [x + 70, -40], [x + 20, -40]];
        R.strokePath(g, R.partial(pts, k), 2.2, C.ink);
        text(g, `run ${i + 1}`, x + 45, -8, 8.5, C.muted);
      });
      faded(g, T < 0 ? 0 : seg(T, 5.2, 5.4) * (1 - seg(T, 7.0, 7.4)), () => pill(g, 85, -150, 'same result, every time', '#dafbe1', C.greenInk, 9.5));
    },
  };

  /* ------------------------------------------------- Arc: universal remote */
  SC['az-arc-remote'] = {
    dur: 7.4, width: 400,
    label: 'Azure Arc is a universal remote: one remote controls devices from different makers. Arc lets you manage servers in your datacenter, in other clouds and at the edge from Azure.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const dev = [['your datacenter', -40], ['other cloud', 60], ['edge', 160]];
      let pose = hold(idle(S), 1), on = [0, 0, 0];
      if (T >= 0) dev.forEach((_, i) => { on[i] = seg(T, 0.8 + i * 1.4, 1.1 + i * 1.4) * (1 - seg(T, 6.6, 7.0)); });
      pose = stand(pose);
      dev.forEach(([n, x], i) => { server(g, x, 0, 56, 80, '', null, false); text(g, n, x, 16, 8.5, C.ink); circle(g, x + 18, -70, 4); fillC(g, on[i] > 0.5 ? '#22c55e' : '#d1d5db'); });
      if (T >= 0) dev.forEach(([, x], i) => { const k = seg(T, 0.6 + i * 1.4, 1.1 + i * 1.4); if (k > 0 && k < 1) { const p = arcPt([-118, -78], [x, -84], 20, k); circle(g, p[0], p[1], 3); fillC(g, C.amber); } });
      rr(g, -126, -92, 16, 30, 4); inkFill(g, '#374151', 1.2); circle(g, -118, -84, 3); fillC(g, C.redInk);
      pill(g, 60, -170, 'one remote: Azure Arc', C.sky, C.ink, 9.5);
      fig(g, pose, -150, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* -------------------------------------------- Resource Manager: head chef */
  SC['az-arm-chef'] = {
    dur: 7.6, width: 400,
    label: 'Azure Resource Manager is the head chef: whether the order comes from the waiter (portal), the app (CLI) or a written note (template), it goes to the same chef and is cooked the same way.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const src = [['portal', -150, -150], ['CLI', -150, -100], ['template', -150, -50]];
      let dishes = 0;
      src.forEach(([n, x, y]) => { rr(g, x - 34, y - 12, 68, 24, 4); inkFill(g, C.paper, 1.3); text(g, n, x, y + 4, 9, C.ink); });
      if (T >= 0) src.forEach(([, x, y], i) => { const k = seg(T, 0.4 + i * 1.6, 1.2 + i * 1.6); if (k > 0 && k < 1) { const p = arcPt([x + 34, y], [-10, -90], 10, k); rr(g, p[0] - 8, p[1] - 5, 16, 10, 2); inkFill(g, C.butterSoft, 1); } if (T > 1.4 + i * 1.6) dishes = i + 1; });
      const chef = stand(mix(breathe(REST(), S.t), P({ hF: [26, -70 + Math.sin(S.t * 8) * 3], hB: [20, -70], head: [10, -112], hang: 0 }), 1));
      rr(g, 20, -56, 80, 56, 3); inkFill(g, C.steel, 1.4);
      fig(g, chef, -10, 0, { sx: 1, hat: true, wave: S.wave, wt: S.wt });
      text(g, 'Resource Manager', -10, 16, 9, C.umber);
      for (let i = 0; i < dishes; i++) { const x = 130 + i * 24; g.beginPath(); g.ellipse(x, -60, 10, 4, 0, 0, Math.PI * 2); inkFill(g, C.paper, 1.2); rr(g, x - 6, -72, 12, 10, 3); inkFill(g, '#e0ecfb', 1); }
      faded(g, dishes === 3 ? 1 : 0, () => pill(g, 150, -110, 'same result each time', '#dafbe1', C.greenInk, 9));
    },
  };

  /* -------------------------------------------- IaC: LEGO instructions */
  SC['az-iac-lego'] = {
    dur: 7.6, width: 400,
    label: 'Infrastructure as code is like LEGO instructions: follow them and you build the exact same model every time. If it breaks, rebuild it from the instructions in minutes.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let n = 0, broken = 0, out = 0;
      if (T >= 0) { out = seg(T, 7.0, 7.5); n = T < 3.2 ? rowsShown(T, 0.4, 0.5, 5) : T < 4.2 ? 5 : rowsShown(T, 4.4, 0.4, 5); broken = seg(T, 3.2, 3.4) * (1 - seg(T, 4.2, 4.4)); n = Math.round(n * (1 - out)); }
      rr(g, -196, -176, 110, 120, 4); inkFill(g, C.paper, 1.4); text(g, 'main.bicep', -141, -160, 9, C.umber);
      ['vnet', 'subnet', 'vm', 'disk', 'nsg'].forEach((t, i) => text(g, `${i + 1}. ${t}`, -186, -140 + i * 16, 8.5, i < n ? C.greenInk : C.muted, 'left'));
      const cols = ['#fca5a5', '#fde68a', '#93c5fd', '#86efac', '#c4b5fd'];
      for (let i = 0; i < 5; i++) {
        if (broken > 0.5) { const bx = 40 + (i - 2) * 34 + Math.sin(i * 3) * 10, by = -10 - (i % 2) * 6; rr(g, bx - 15, by - 10, 30, 10, 2); inkFill(g, cols[i], 1.2); continue; }
        if (i >= n) continue;
        rr(g, 10, -24 - i * 22, 60, 20, 2); inkFill(g, cols[i], 1.3);
        for (let k = 0; k < 3; k++) { rr(g, 16 + k * 18, -28 - i * 22, 10, 5, 1); inkFill(g, cols[i], 1); }
      }
      faded(g, broken, () => pill(g, 40, -140, 'broken? rebuild from the code', C.red, C.redInk, 9));
      fig(g, stand(point(idle(S), [30, -96], T < 0 ? 0 : bump(T, 4.2, 4.5, 6.0, 6.3))), 140, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };

  /* -------------------------------------------------- Advisor: the coach */
  SC['az-advisor-coach'] = {
    dur: 7.6, width: 400,
    label: 'Azure Advisor is like a football coach: based on how your team actually plays, it suggests fixes for cost, security, reliability and performance.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tips = [['cost', 'resize idle vm2: save $40'], ['security', 'turn on MFA'], ['reliability', 'add a backup'], ['performance', 'use premium disk']];
      const n = rowsShown(T, 0.6, 1.1, tips.length);
      let pose = idle(S); if (T >= 0) pose = point(pose, [30, -110], bump(T, 0.4, 0.7, 4.6, 4.9)); pose = stand(pose);
      board(g, -70, -176, 260, 120, 'Advisor tips for your setup');
      tips.forEach(([c, t], i) => { if (i >= n) return; pill(g, -26, -146 + i * 22, c, ['#dafbe1', '#fecaca', '#dbeafe', '#fef3c7'][i], C.ink, 8.5); text(g, t, 30, -142 + i * 22, 9, C.ink, 'left'); });
      fig(g, pose, -140, 0, { sx: 1, hat: true, wave: S.wave, wt: S.wt });
      ln(g, -100, -80, -100, -30, 1.6, C.muted); circle(g, -100, -84, 2); fillC(g, C.muted);
    },
  };

  /* ------------------------------------------- Service Health: weather */
  SC['az-health-weather'] = {
    dur: 7.6, width: 400,
    label: 'Azure status is the national weather report, Service Health is your town\'s forecast, and Resource Health is looking out of your own window: is it raining on your VM right now?',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const hi = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.3));
      const panels = [['Azure status', 'storms anywhere?', -130], ['Service Health', 'your regions', 0], ['Resource Health', 'your VM', 130]];
      panels.forEach(([n, d, x], i) => {
        rr(g, x - 58, -170, 116, 140, 5); inkFill(g, hi === i ? C.butterSoft : C.paper, hi === i ? 2 : 1.4);
        text(g, n, x, -154, 9.5, C.umber); text(g, d, x, -140, 8, C.muted);
      });
      // national: map with one storm far away; town: sun; window: rain drops
      rr(g, -176, -124, 92, 70, 3); fillC(g, '#eef2f6'); cloud(g, -150, -96, 1, true); R.circle(g, -100, -80, 8); fillC(g, '#fde68a');
      R.circle(g, 0, -90, 16); fillC(g, '#fde68a');
      rr(g, 96, -124, 68, 70, 2); inkFill(g, '#dbeafe', 1.4); ln(g, 130, -124, 130, -54, 1.2); ln(g, 96, -89, 164, -89, 1.2);
      if (hi === 2) for (let i = 0; i < 8; i++) { const x = 100 + ((i * 17) % 60), y = -120 + ((S.t * 60 + i * 13) % 62); ln(g, x, y, x - 2, y + 6, 1.2, '#3b82f6'); }
      text(g, hi === 2 ? 'vm1: degraded' : 'vm1: ok', 130, -40, 8.5, hi === 2 ? C.redInk : C.greenInk);
      text(g, 'all fine here', 0, -50, 8.5, C.greenInk);
    },
  };

  /* --------------------------------------------- Monitor: fitness tracker */
  SC['az-monitor-tracker'] = {
    dur: 7.6, width: 400,
    label: 'Azure Monitor is like a fitness tracker for your computers: it counts heartbeats (metrics), keeps a diary (logs), and buzzes (alerts) when something looks wrong.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let alert = 0, logs = 0;
      if (T >= 0) { alert = T > 3.6 && T < 6.2 ? 1 : 0; logs = rowsShown(T, 0.6, 0.9, 4); }
      board(g, -80, -176, 160, 90, 'CPU (metrics)');
      g.beginPath();
      for (let i = 0; i <= 60; i++) { const x = -70 + i * 2.33, tt = (T < 0 ? S.t : T) * 2 - i * 0.12; let v = 30 + Math.sin(tt * 3) * 6; if (T >= 0 && T > 3.4 && i > 40) v = 70 + Math.sin(tt * 5) * 4; const y = -96 - v * 0.6; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.lineWidth = 1.8; g.strokeStyle = alert ? C.redInk : C.greenInk; g.stroke();
      board(g, 100, -176, 96, 90, 'logs (diary)');
      ['09:00 start', '09:05 login', '09:10 order', '09:12 slow!'].slice(0, logs).forEach((t, i) => text(g, t, 108, -146 + i * 13, 8, i === 3 ? C.redInk : C.ink, 'left'));
      faded(g, alert, () => { pill(g, 0, -60, 'buzz! CPU above 80%: alert sent', '#fecaca', C.redInk, 9.5); });
      const wrist = stand(mix(breathe(REST(), S.t), P({ hF: [22, -86 + (alert ? Math.sin(S.t * 30) * 1.5 : 0)], hB: [-4, -52], head: [12, -110] }), 1));
      fig(g, wrist, -150, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ----------------------------------------- SLA and lifecycle: game release */
  SC['az-sla-release'] = {
    dur: 7.6, width: 400,
    label: 'A new feature is like a video game: in preview (beta) it is fun to try but may change or crash; at general availability (the full release) it comes with support and a promise it will work: the SLA.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const stages = [['private preview', '#e5e7eb'], ['public preview', '#fde68a'], ['GA + SLA 99.9%', '#bbf7d0']];
      const at = T < 0 ? 0 : Math.min(2, Math.floor(seg(T, 0.4, 5.0) * 2.99));
      stages.forEach(([n, col], i) => { rr(g, -170 + i * 120, -60, 104, 40, 5); inkFill(g, i <= at ? col : C.paper, 1.4); text(g, n, -118 + i * 120, -36, 9, C.ink); if (i < 2) R.arrow(g, [[-64 + i * 120, -40], [-52 + i * 120, -40]], { lw: 1.4, col: C.muted, head: 4 }); });
      const crash = at < 2 && T >= 0 && Math.sin(T * 4) > 0.6;
      rr(g, -60, -160, 120, 80, 6); inkFill(g, '#1f2937', 1.4); rr(g, -52, -152, 104, 60, 3); inkFill(g, crash ? '#7f1d1d' : '#1d4ed8', 0.6);
      text(g, crash ? 'crashed!' : at === 2 ? 'stable' : 'beta', 0, -118, 10, '#fff');
      if (at === 2) { poly(g, [[80, -150], [104, -150], [104, -126], [92, -112], [80, -126]], true); inkFill(g, '#bbf7d0', 1.4, C.greenInk); R.tick(g, 92, -134, 1, 0.8, C.greenInk); text(g, 'SLA', 92, -100, 8.5, C.greenInk); }
    },
  };
})();
