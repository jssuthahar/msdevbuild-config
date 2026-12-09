// AZ-900 architecture, part C: ExpressRoute, DNS, Virtual WAN, NSGs,
// endpoints, load balancing, storage accounts, storage redundancy.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, bubble, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, label, cloud } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const car = (g, x, y, col) => { rr(g, x - 13, y - 10, 26, 10, 3); fillC(g, col); circle(g, x - 7, y, 3); circle(g, x + 7, y, 3); fillC(g, '#374151'); };

  /* ---------------------------------------- ExpressRoute: private road */
  SC['az-expressroute-road'] = {
    dur: 6.8, width: 400,
    label: 'A VPN drives on the public motorway, stuck in traffic. ExpressRoute is your own private road straight to Microsoft: no jams, no strangers.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k1 = T < 0 ? 0 : seg(T, 0.4, 6.0), k2 = T < 0 ? 0 : E.sm(seg(T, 0.4, 2.4));
      rr(g, -150, -120, 300, 26, 2); fillC(g, '#e5e7eb'); text(g, 'public motorway (VPN)', 0, -126, 8.5, C.muted);
      rr(g, -150, -50, 300, 26, 2); fillC(g, '#dcfce7'); text(g, 'private road (ExpressRoute)', 0, -56, 8.5, C.greenInk);
      for (let i = 0; i < 7; i++) car(g, -120 + i * 34 + Math.sin(S.t + i) * 2, -102, ['#f87171', '#60a5fa', '#fbbf24', '#a78bfa', '#f472b6', '#34d399', '#9ca3af'][i]);
      car(g, -130 + 120 * k1, -102 + 12, '#111827');
      car(g, -130 + 260 * k2, -32, '#111827');
      rr(g, -196, -130, 40, 110, 3); inkFill(g, C.paper, 1.3); text(g, 'office', -176, -76, 8.5, C.umber);
      rr(g, 156, -130, 40, 110, 3); inkFill(g, '#e0ecfb', 1.3); text(g, 'Microsoft', 176, -76, 8, '#1e3a8a');
      if (T >= 0) { tickBadge(g, 150, -52, seg(T, 2.4, 2.7) * (1 - seg(T, 6.2, 6.6))); }
      faded(g, T < 0 ? 0 : seg(T, 2.6, 2.8) * (1 - seg(T, 6.2, 6.6)), () => pill(g, 0, -170, 'private, steady, never on the internet', '#dafbe1', C.greenInk, 9));
    },
  };

  /* -------------------------------------------- DNS: phone contacts */
  SC['az-dns-contacts'] = {
    dur: 7, width: 400,
    label: 'DNS is the contacts app of the internet. You type a name; it finds the number (the IP address) and connects you.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), typed = 0, found = 0, call = 0, out = 0;
      if (T >= 0) { out = seg(T, 6.4, 6.9); typed = seg(T, 0.3, 1.6); found = seg(T, 2.0, 2.3) * (1 - out); call = E.sm(seg(T, 2.8, 4.0)) * (1 - out); pose = mix(pose, P({ hF: [24, -84], hB: [18, -82], head: [10, -110], hang: 0 }), 1); }
      else pose = mix(pose, P({ hF: [24, -84], hB: [18, -82], head: [10, -110], hang: 0 }), 1);
      pose = stand(pose);
      const name = 'shop.contoso.com';
      rr(g, -60, -176, 150, 92, 6); inkFill(g, C.paper, 1.4);
      text(g, 'contacts (DNS)', 15, -160, 9, C.umber);
      rr(g, -50, -150, 130, 18, 3); inkFill(g, '#f3f4f6', 1);
      text(g, name.slice(0, Math.round(name.length * (T < 0 ? 0 : typed))), -44, -137, 9, C.ink, 'left');
      faded(g, found, () => { text(g, '→ 20.50.12.7', 15, -112, 11, C.greenInk); });
      rr(g, 130, -110, 60, 110, 3); inkFill(g, '#e0ecfb', 1.4); text(g, 'shop', 160, -92, 9, '#1e3a8a'); text(g, '20.50.12.7', 160, -78, 7.5, C.muted);
      if (call > 0.01 && call < 0.99) plane(g, [-100, -96], [130, -70], call, 40, 1);
      tickBadge(g, 186, -112, T < 0 ? 0 : seg(T, 4.0, 4.3) * (1 - out));
      fig(g, pose, -120, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ---------------------------------------- Virtual WAN: train station */
  SC['az-vwan-station'] = {
    dur: 7, width: 400,
    label: 'Instead of building a road from every town to every other town, Virtual WAN is one central train station: every site connects to it, and from there you can reach anywhere.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const towns = [['branch 1', -160, -140], ['branch 2', -160, -30], ['Azure VNet', 160, -140], ['remote users', 160, -30]];
      const hub = [0, -84];
      let lines = T < 0 ? 4 : Math.min(4, Math.floor(seg(T, 0.3, 2.3) * 4.99));
      const trainK = T < 0 ? 0 : seg(T, 2.6, 5.6);
      rr(g, hub[0] - 46, hub[1] - 26, 92, 46, 6); inkFill(g, C.butterSoft, 1.6); text(g, 'Virtual WAN hub', hub[0], hub[1], 9, C.umber);
      towns.forEach(([n, x, y], i) => {
        if (i < lines) ln(g, x, y + 10, hub[0] + Math.sign(x) * 46, hub[1], 2.5, '#9ca3af');
        rr(g, x - 34, y - 6, 68, 28, 4); inkFill(g, C.paper, 1.4); text(g, n, x, y + 12, 8.5, C.ink);
      });
      if (T >= 0 && trainK > 0 && trainK < 1) {
        const p = trainK < 0.5 ? arcPt([-160, -20], hub, 0, trainK * 2) : arcPt(hub, [160, -130], 0, (trainK - 0.5) * 2);
        rr(g, p[0] - 10, p[1] - 6, 20, 12, 3); inkFill(g, C.redInk, 1);
      }
      faded(g, T < 0 ? 0 : seg(T, 5.6, 5.8) * (1 - seg(T, 6.4, 6.8)), () => pill(g, 0, -176, 'branch 2 to Azure, via the hub', '#dafbe1', C.greenInk, 9));
    },
  };

  /* --------------------------------------------- NSG: party bouncer */
  SC['az-nsg-bouncer'] = {
    dur: 7.6, width: 400,
    label: 'A network security group is like the bouncer at a party with a guest list. He checks each visitor against the rules from the top; the first rule that matches wins.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let gpose = idle(S), a = 0, b = 0, ax = -190, bx = -190, ap = stand(breathe(REST(), S.t + 1)), bp = stand(breathe(REST(), S.t + 2)), aOk = 0, bNo = 0, hl = -1, bDir = 1;
      if (T >= 0) {
        a = seg(T, 0.1, 0.4) * (1 - seg(T, 2.5, 2.9));
        let ws = walk(T, 0.3, 1.3, -190, -70); ax = ws.x; ap = legs(breathe(REST(), S.t + 1), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        if (T > 2.2) { ws = walk(T, 2.2, 2.9, -70, -40); ax = ws.x; ap = legs(breathe(REST(), S.t + 1), ws.ph, ws.amp, { arms: false, stride: ws.stride }); }
        aOk = seg(T, 1.6, 1.9) * (1 - seg(T, 2.6, 2.9));
        b = seg(T, 3.6, 3.9) * (1 - seg(T, 6.4, 6.8));
        ws = T < 5.6 ? walk(T, 3.8, 4.8, -190, -70) : walk(T, 5.6, 6.6, -70, -190); bx = ws.x; bDir = T < 5.6 ? 1 : -1; bp = legs(breathe(REST(), S.t + 2), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        bNo = E.back(seg(T, 5.1, 5.4)) * (1 - seg(T, 5.8, 6.1));
        hl = T > 1.2 && T < 2.4 ? 0 : T > 4.6 && T < 5.8 ? 2 : -1;
        gpose = point(gpose, [30, -110], Math.max(bump(T, 1.0, 1.3, 2.2, 2.5), bump(T, 4.4, 4.7, 5.6, 5.9)));
      }
      gpose = stand(gpose);
      // rule list
      rr(g, 40, -178, 156, 70, 4); inkFill(g, C.paper, 1.4);
      [['100 allow: school friends', C.greenInk], ['200 allow: family', C.greenInk], ['999 deny: everyone else', C.redInk]].forEach(([t, col], i) => {
        if (hl === i) { rr(g, 44, -168 + i * 20, 148, 17, 3); fillC(g, '#fef3c7'); }
        text(g, t, 50, -156 + i * 20, 8.5, col, 'left');
      });
      rr(g, -26, -120, 14, 120, 2); inkFill(g, C.wood, 1.3);
      faded(g, a, () => { fig(g, ap, ax, 0, { sx: 1, ink: '#3d7a8c', far: '#a9c9d1' }); text(g, 'school friend', ax, 16, 8, '#3d7a8c'); });
      faded(g, b, () => { fig(g, bp, bx, 0, { sx: bDir, ink: '#6b7280', far: '#d1d5db' }); text(g, 'stranger', bx, 16, 8, C.muted); });
      tickBadge(g, -66, -134, aOk); xMark(g, -66, -134, bNo);
      fig(g, gpose, 2, 0, { sx: -1, hat: true, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------- endpoints: street door vs inside */
  SC['az-endpoints-doors'] = {
    dur: 7.4, width: 400,
    label: 'A public endpoint is a shop door on the main street: anyone can walk up to it. A private endpoint is a door that opens only from inside your own house, through your hallway.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let sA = 0, sx = -190, sp = stand(breathe(REST(), S.t + 1)), closed = 0, me = 0, mx = 40, mp = stand(breathe(REST(), S.t)), no = 0, sDir = 1;
      if (T >= 0) {
        sA = seg(T, 0.1, 0.4) * (1 - seg(T, 3.6, 4.0));
        const ws = T < 2.6 ? walk(T, 0.3, 1.4, -190, -70) : walk(T, 2.6, 3.6, -70, -190); sx = ws.x; sDir = T < 2.6 ? 1 : -1; sp = legs(breathe(REST(), S.t + 1), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        closed = seg(T, 0.2, 0.6);
        no = E.back(seg(T, 1.6, 1.9)) * (1 - seg(T, 2.6, 2.9));
        const w2 = T < 5.4 ? walk(T, 4.2, 5.2, 40, 4) : walk(T, 5.8, 6.8, 4, 40); mx = w2.x; mp = legs(breathe(REST(), S.t), w2.ph, w2.amp, { arms: false, stride: w2.stride });
        me = seg(T, 5.0, 5.3) * (1 - seg(T, 6.6, 7.0));
      }
      // street, the service building, your house with hallway
      text(g, 'street (internet)', -130, 16, 8.5, C.muted);
      rr(g, -40, -130, 80, 130, 3); inkFill(g, '#e0ecfb', 1.5); text(g, 'storage', 0, -112, 9, '#1e3a8a');
      rr(g, -44, -70, 8, 70, 1); inkFill(g, closed > 0.5 ? '#9ca3af' : C.wood, 1.2);
      faded(g, closed, () => text(g, 'public door: closed', -70, -140, 8, C.redInk));
      rr(g, 40, -110, 150, 110, 3); inkFill(g, '#fef9c3', 1.5); text(g, 'your VNet (house)', 115, -96, 9, C.umber);
      rr(g, 36, -70, 8, 70, 1); inkFill(g, me > 0.5 ? '#bbf7d0' : C.wood, 1.2);
      text(g, 'private endpoint', 40, -76, 7.5, C.greenInk);
      faded(g, sA, () => fig(g, sp, sx, 0, { sx: sDir, ink: '#6b7280', far: '#d1d5db' }));
      xMark(g, -70, -120, no);
      fig(g, mp, mx + 40, 0, { sx: T >= 5.8 && T < 6.85 ? 1 : -1, wave: S.wave, wt: S.wt });
      tickBadge(g, 40, -84, me);
    },
  };

  /* --------------------------------- load balancing: lollipop + note reader */
  SC['az-lb-appgw'] = {
    dur: 7.4, width: 400,
    label: 'Load Balancer is like a lollipop lady sending children to any open classroom. Application Gateway reads each child\'s note: art goes to the art room, maths to the maths room.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S);
      const kids = [['art', 0.4, 0], ['maths', 1.6, 1], ['art', 2.8, 0], ['music', 4.0, 2]];
      const rooms = [['art room', 120, -150], ['maths room', 120, -96], ['music room', 120, -42]];
      if (T >= 0) kids.forEach(([, s, r]) => { pose = point(pose, [30, -120 + r * 26], bump(T, s, s + 0.3, s + 0.7, s + 1.0)); });
      pose = stand(pose);
      rooms.forEach(([n, x, y], i) => { rr(g, x - 44, y - 4, 88, 40, 3); const busy = T >= 0 && kids.some(([, s, r]) => r === i && T > s + 0.9 && T < s + 1.4); inkFill(g, busy ? '#dafbe1' : C.paper, 1.4); text(g, n, x, y + 20, 9, C.ink); });
      text(g, 'Application Gateway: reads the note', -60, -176, 9, C.umber);
      if (T >= 0) kids.forEach(([note, s, r]) => {
        const k = seg(T, s + 0.2, s + 1.0);
        if (k <= 0 || k >= 1) return;
        const p = arcPt([-60, -30], [rooms[r][1] - 44, rooms[r][2] + 16], 30, k);
        circle(g, p[0], p[1] - 10, 5); fillC(g, '#3d7a8c'); ln(g, p[0], p[1] - 5, p[0], p[1] + 6, 2.4, '#3d7a8c');
        rr(g, p[0] + 4, p[1] - 8, 28, 11, 2); inkFill(g, C.butterSoft, 0.8); text(g, note, p[0] + 18, p[1], 7, C.umber);
      });
      fig(g, pose, -100, 0, { sx: 1, hat: true, wave: S.wave, wt: S.wt });
    },
  };

  /* ---------------------------------------- storage account: locker room */
  SC['az-storage-lockers'] = {
    dur: 7.2, width: 400,
    label: 'A storage account is like your own locker room with one name on the door. Inside are lockers for pictures (blobs), shared folders (files), notes to pass on (queues) and lists (tables).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), open = -1;
      const L = [['blobs', 'photo.jpg', '#e0ecfb'], ['files', 'shared/', '#e7f6ea'], ['queues', 'msg', '#fdf0d5'], ['tables', 'rows', '#f3e8fd']];
      if (T >= 0) { L.forEach((_, i) => { const s = 0.4 + i * 1.4; if (T > s && T < s + 1.2) open = i; pose = point(pose, [32, -96 + (i % 2) * 6], bump(T, s - 0.2, s + 0.1, s + 0.9, s + 1.2)); }); }
      pose = stand(pose);
      rr(g, -184, -170, 250, 170, 4); inkFill(g, '#f4f4f2', 1.6);
      pill(g, -59, -170, 'storage account: contosodata', C.butterSoft, C.umber, 9);
      L.forEach(([n, item, col], i) => {
        const x = -150 + i * 62;
        rr(g, x - 24, -140, 48, 130, 3); inkFill(g, col, 1.4);
        text(g, n, x, -124, 9, C.ink);
        if (open === i) { rr(g, x - 20, -110, 40, 90, 2); inkFill(g, C.paper, 1); label(g, item, x, -60, 36, 8.5, C.umber); }
        else { circle(g, x + 16, -76, 2); inkFill(g, C.ink, 0); }
      });
      fig(g, pose, 130, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };

  /* ----------------------------------- redundancy: homework copies, fire */
  SC['az-redundancy-copies'] = {
    dur: 7.6, width: 400,
    label: 'Storage redundancy: LRS keeps three copies in one room, ZRS spreads them across three buildings in town, GRS adds copies in another city. When fire hits the town, the far copies survive.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let lrs = 1, zrs = 0, grs = 0, fire = 0, out = 0;
      if (T >= 0) { out = seg(T, 7.0, 7.5); zrs = E.sm(seg(T, 0.6, 1.8)) * (1 - out); grs = E.sm(seg(T, 2.2, 3.4)) * (1 - out); fire = seg(T, 4.0, 4.3) * (1 - seg(T, 6.4, 6.9)); }
      const town = [-150, -90, -30], city = 130;
      text(g, 'your town (one region)', -90, 16, 8.5, C.ink); text(g, 'another city', city, 16, 8.5, C.ink);
      town.forEach((x, i) => { rr(g, x - 24, -70, 48, 70, 3); inkFill(g, fire > 0.5 ? '#e5e7eb' : C.paper, 1.4); text(g, ['bedroom', "gran's", 'school'][i], x, -56, 8, C.umber); });
      rr(g, city - 30, -70, 60, 70, 3); inkFill(g, C.paper, 1.4); text(g, "cousin's", city, -56, 8, C.umber);
      const doc = (x, y, k, col) => { if (k <= 0.01) return; faded(g, k, () => { rr(g, x - 6, y - 16, 12, 16, 1); inkFill(g, col || C.butterSoft, 1); }); };
      // copies
      [0, 1, 2].forEach((i) => { const p = arcPt([-150 - 10 + i * 10, -20], [town[i], -20], 30, zrs); doc(p[0], p[1], 1, fire > 0.5 ? '#9ca3af' : C.butterSoft); });
      [0, 1, 2].forEach((i) => doc(city - 12 + i * 12, -20, grs, '#bbf7d0'));
      if (T >= 0 && grs > 0.01 && grs < 0.99) plane(g, [-30, -80], [city, -80], grs, 30, 1);
      if (fire > 0.01) faded(g, fire, () => { town.forEach((x) => { for (let k = 0; k < 3; k++) { circle(g, x - 10 + k * 10, -76 - Math.abs(Math.sin(S.t * 7 + k + x)) * 10, 6); fillC(g, '#f97316'); } }); });
      const lbl = grs > 0.5 ? 'GRS: + 3 copies in another city' : zrs > 0.5 ? 'ZRS: 3 buildings in town' : 'LRS: 3 copies, one room';
      pill(g, -10, -170, lbl, C.sky, C.ink, 9.5);
      faded(g, fire, () => pill(g, city, -110, 'still safe here', '#dafbe1', C.greenInk, 9));
      void lrs;
    },
  };
})();
