// SC-500 storage, databases and networking: Firewall, SQL, Defender for Databases, Private Access, Network Watcher, NSG/ASG, Private Link, storage security, AVNM, Virtual WAN.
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

  /* 1. Azure Firewall: the guard who reads the envelope */
  SC['sc500-fw-envelope'] = {
    dur: 8, width: 400,
    label: 'An NSG guard checks the house number and the door. Azure Firewall also reads the name on the envelope, so it can allow a letter to one trusted address and stop the same door leading somewhere bad.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 90, -100, 100, 100, '#eef2ff', 'your network', '#3730a3');
      rr(g, 30, -92, 16, 92, 2); inkFill(g, '#bfdbfe', 1.4); text(g, 'firewall', 38, 16, 8, C.muted);
      pres(g, S, 0, point(idle(S), [-22, -96], Z(T, 1.8, 2.2, 6.6, 7.0)), -1);
      const env = (x, t, bad) => { rr(g, x - 40, -66, 84, 24, 3); inkFill(g, C.paper, 1.3, bad ? C.redInk : C.greenInk); text(g, t, x + 2, -50, 7, bad ? C.redInk : C.greenInk); };
      faded(g, 1 - A(T, 4.0, 4.6), () => env(-150 + 230 * E.sm(A(T, 0.4, 3.8)), 'to: learn.microsoft.com', false));
      faded(g, A(T, 3.2, 3.6) * (1 - A(T, 4.8, 5.2)), () => chip(g, 140, -120, 'allowed by name', '#dafbe1', C.greenInk, 8));
      const k2 = E.sm(A(T, 5.0, 6.8)); faded(g, A(T, 5.0, 5.2), () => env(-150 + 150 * k2, 'to: evil.example', true));
      xMark(g, 30, -76, E.back(A(T, 6.8, 7.1)));
      faded(g, A(T, 6.9, 7.2), () => chip(g, -90, -150, 'blocked: bad name', C.red, C.redInk, 8.5));
    },
  };

  /* 2. Azure SQL security and auditing: the filing room */
  SC['sc500-filing-room'] = {
    dur: 8, width: 400,
    label: 'A database is a big filing room. The door lock is who may come in, TDE is a safe around the whole room, and Always Encrypted is a locked envelope on one page that only you hold the key to.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.6));
      rr(g, -60, -140, 230, 140, 5); inkFill(g, '#f9fafb', 1.4); text(g, 'Azure SQL database', 55, -124, 9, C.umber);
      for (let i = 0; i < 3; i++) { rr(g, -40 + i * 48, -112, 40, 50, 2); inkFill(g, C.paper, 1.2); lines(g, -34 + i * 48, -100, 28, 4); }
      rr(g, 110, -112, 40, 50, 2); inkFill(g, C.paper, 1.2); lines(g, 116, -100, 28, 4);
      const env = A(T, 5.4, 5.8); faded(g, env, () => { rr(g, 114, -92, 32, 16, 2); inkFill(g, C.butterHi, 1.3); lock(g, 130, -78, 0.7, false); });
      const safe = A(T, 2.8, 3.2); faded(g, safe, () => { rr(g, -66, -146, 242, 150, 7); g.lineWidth = 3; g.strokeStyle = '#3b82f6'; g.stroke(); });
      const doorK = A(T, 0.4, 0.8); faded(g, doorK, () => { rr(g, -100, -70, 30, 70, 3); inkFill(g, C.wood, 1.4); lock(g, -85, -35, 1.1, false); });
      kid(g, S, -165, '#3d7a8c', 1, 1);
      faded(g, Z(T, 0.5, 0.8, 2.4, 2.7), () => chip(g, -130, -150, 'Entra sign-in + firewall', C.sky, C.ink, 8));
      faded(g, Z(T, 3.0, 3.3, 5.0, 5.3), () => chip(g, 55, -170, 'TDE: whole file encrypted', '#dbeafe', '#1e3a8a', 8.5));
      faded(g, A(T, 5.6, 6.0), () => chip(g, 55, -170, 'Always Encrypted: one column', C.butterSoft, C.umber, 8.5));
    },
  };

  /* 3. Defender for Databases: playground monitors */
  SC['sc500-playgrounds'] = {
    dur: 7.6, width: 400,
    label: 'Four playgrounds, one for SQL, one for the computer lab, one for open-source databases and one for Cosmos. A monitor from the Defender plan watches each, and shouts when someone behaves oddly.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pl = ['Azure SQL', 'SQL on VMs', 'PostgreSQL / MySQL', 'Cosmos DB'];
      const hot = T < 0 ? -1 : Math.min(3, Math.floor(T / 1.8));
      pl.forEach((n, i) => { const x = -190 + i * 98; rr(g, x, -130, 90, 130, 4); inkFill(g, i === hot ? '#fef2f2' : '#f0fdf4', 1.4); text(g, n, x + 45, 14, 8, C.ink); kid(g, S, x + 45, '#9ca3af', 1, i); });
      pl.forEach((n, i) => { const x = -190 + i * 98; shield(g, x + 45, -152, 1, i === hot ? '#fecaca' : '#dbeafe', i === hot ? C.redInk : C.ink); eye(g, x + 45, -152, 0.7); });
      if (hot >= 0) { const x = -190 + hot * 98; faded(g, A(T, hot * 1.8 + 0.3, hot * 1.8 + 0.6), () => chip(g, x + 45, -178, ['odd login', 'brute force', 'odd query', 'odd export'][hot], C.red, C.redInk, 8.5)); }
      text(g, 'one Defender plan per database type', 0, 28, 9, C.muted);
    },
  };

  /* 4. Entra Private Access: the guide to one room */
  SC['sc500-guide-room'] = {
    dur: 8, width: 400,
    label: 'A VPN hands a visitor the key to the whole building. Private Access is a guide who checks the ID, then walks them to the one meeting room they were invited to.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, 20, -140, 170, 140, 5); inkFill(g, '#f3f4f6', 1.5); text(g, 'private network', 105, -126, 8.5, C.muted);
      const g1 = walker(g, S, T, 2.4, 5.0, -80, 130, '#16a34a', 2);
      const vx = walker(g, S, T, 2.4, 5.0, -120, 90, '#3d7a8c', 1);
      [['finance app', 36], ['hr app', 96], ['wiki', 146]].forEach(([n, x], i) => { rr(g, x - 6, -104, 50, 56, 3); inkFill(g, n === 'wiki' ? C.butterSoft : C.paper, 1.3); text(g, n, x + 19, -80, 7.5, C.ink); lock(g, x + 19, -60, 0.9, n === 'wiki' && A(T, 4.8, 5.2) > 0.5); });
      faded(g, Z(T, 0.8, 1.2, 2.2, 2.6), () => { rr(g, -170, -90, 38, 28, 3); inkFill(g, C.paper, 1.3); circle(g, -160, -80, 4); inkFill(g, C.sky, 1); lines(g, -152, -83, 16, 2); R.tickBadge(g, -150, -62, A(T, 1.4, 2.0), 7); });
      faded(g, A(T, 5.2, 5.6) * (1 - A(T, 7.2, 7.6)), () => chip(g, 60, -156, 'only the wiki, no other room', '#dafbe1', C.greenInk, 8.5));
      faded(g, A(T, 0.3, 0.6) * (1 - A(T, 2.4, 2.8)), () => chip(g, -90, -150, 'no VPN, outbound only', C.sky, C.ink, 8));
    },
  };

  /* 5. Network Watcher: which clerk stopped parcel 7 */
  SC['sc500-parcel-verify'] = {
    dur: 8, width: 400,
    label: 'A parcel is lost. IP flow verify asks the post office whether parcel 7 would be let through, and answers with the name of the clerk (the exact rule) who stops it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 20, -110, 170, 110, '#eef2ff', null); text(g, 'VM: NIC + NSG rules', 105, -96, 8.5, '#3730a3');
      [['100 allow 443', 1.4, true], ['200 deny 22', 2.4, false], ['65500 deny all', 3.4, false]].forEach(([t, at, ok], i) => { rr(g, 32, -84 + i * 22, 146, 18, 3); inkFill(g, A(T, at, at + 0.3) && !ok && i === 1 ? '#fecaca' : C.paper, 1.2); text(g, t, 105, -71 + i * 22, 8.5, i === 1 && A(T, 2.4, 2.7) > 0 ? C.redInk : C.ink); });
      const k = E.sm(A(T, 0.4, 2.6));
      faded(g, 1 - A(T, 3.0, 3.3), () => { rr(g, -170 + 170 * k, -46, 40, 22, 3); inkFill(g, C.wood, 1.3); text(g, 'parcel 7', -150 + 170 * k, -31, 7.5, C.umber); });
      xMark(g, 10, -56, E.back(A(T, 2.6, 2.9)));
      faded(g, A(T, 3.6, 4.0), () => chip(g, -20, -150, 'denied by rule: 200 deny 22', C.red, C.redInk, 8.5));
      faded(g, A(T, 5.2, 5.6), () => chip(g, -20, -128, 'IP flow verify', C.sky, C.ink, 8.5));
      pres(g, S, -140, point(idle(S), [30, -92], Z(T, 0.6, 0.9, 3.4, 3.8)));
    },
  };

  /* 6. NSG and ASG: two doors with lists */
  SC['sc500-nsg-doors'] = {
    dur: 8.4, width: 400,
    label: 'An NSG is a list taped to a door. Each numbered line says let this kid in or keep this kid out, and you stop at the first line that fits. An ASG is a team name so you write web or db on the list, not every address.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const doors = [['web door (NSG)', -150, [['100 allow web, 443', true], ['65000 deny all', false]]], ['db door (NSG)', 30, [['100 allow web, 1433', true], ['110 deny all', false]]]];
      faded(g, 1, () => { chip(g, -100, -135, 'ASG: web', '#dbeafe', '#1e3a8a', 8); chip(g, 80, -135, 'ASG: db', '#fce7f3', '#9d174d', 8); });
      walker(g, S, T, 0.4, 2.0, -200, -110, '#3b82f6', 1);
      walker(g, S, T, 2.4, 4.4, -130, 70, '#3b82f6', 2, A(T, 2.3, 2.5));
      faded(g, A(T, 4.4, 4.8) * (1 - A(T, 6.0, 6.4)), () => { walker(g, S, T, 4.4, 5.4, 200, 160, '#6b7280', 3); xMark(g, 160, -140, A(T, 5.4, 5.8)); });
      doors.forEach(([n, x, ls]) => { rr(g, x, -110, 100, 110, 4); inkFill(g, C.wood, 1.4); text(g, n, x + 50, -96, 8, C.umber); rr(g, x + 8, -86, 84, 52, 2); inkFill(g, C.paper, 1.1); ls.forEach(([t], i) => text(g, t, x + 12, -70 + i * 18, 7, C.ink, 'left')); });
      faded(g, A(T, 5.6, 6.0), () => chip(g, 110, -165, 'not on the list: out', C.red, C.redInk, 8));
      faded(g, A(T, 3.4, 3.8) * (1 - A(T, 5.2, 5.6)), () => chip(g, 0, -165, 'web may reach db', '#dafbe1', C.greenInk, 8));
    },
  };

  /* 7. Private endpoints: a private phone line */
  SC['sc500-private-phone'] = {
    dur: 8, width: 400,
    label: 'A private endpoint is a private phone line from your classroom straight to one person in another building. The public number can be switched off, so strangers cannot call at all.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, -190, -90, 90, 90, '#eef2ff', null); text(g, 'your VNet', -165, -98, 8.5, '#3730a3'); kid(g, S, -120, '#3d7a8c', 1, 1);
      box(g, 100, -90, 90, 90, C.steel, 'storage', C.umber);
      const pub = 1 - A(T, 3.6, 4.2);
      faded(g, pub * (T < 0 ? 0.5 : 1), () => { ln(g, -100, -60, 100, -60, 1.6, '#9ca3af'); chip(g, 0, -70, 'public internet', C.paper, C.muted, 8); });
      faded(g, A(T, 3.8, 4.2), () => xMark(g, 0, -60, 1));
      const k = A(T, 1.0, 3.2); if (k > 0) { R.strokePath(g, [[-100, -30], [-40, -30], [60, -30], [100, -30]].slice(0, 1 + Math.ceil(k * 3)), 3, '#16a34a'); }
      faded(g, A(T, 2.4, 2.8), () => chip(g, 0, -20, 'private IP 10.0.1.5', '#dafbe1', C.greenInk, 8));
      faded(g, A(T, 4.6, 5.0), () => chip(g, 0, -120, 'public access: off', C.red, C.redInk, 8.5));
      faded(g, A(T, 5.6, 6.0), () => chip(g, 0, -146, 'DNS gives the private IP', C.butterSoft, C.umber, 8.5));
    },
  };

  /* 8. Storage account security: master key vs named ticket */
  SC['sc500-master-key'] = {
    dur: 8.4, width: 400,
    label: 'The account key is a master key that opens every cupboard and never says who used it. Entra ID with RBAC is a named key per person, and a SAS is a ticket that opens one cupboard for a short time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      for (let i = 0; i < 4; i++) { rr(g, 40 + i * 36, -100, 32, 100, 2); inkFill(g, C.wood, 1.2); circle(g, 56 + i * 36, -50, 2.5); }
      text(g, 'storage account', 110, -108, 8.5, C.umber);
      const ph = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.8));
      const items = [['account key: all cupboards, no name', C.redInk, '#fecaca', -1], ['Entra ID + RBAC: named, least access', C.greenInk, '#dafbe1', 1], ['SAS: one cupboard, 1 hour', C.amber, '#fef3c7', 2]];
      items.forEach(([t, col, bg], i) => { rr(g, -190, -176 + i * 26, 200, 22, 4); inkFill(g, i === ph ? bg : C.paper, i === ph ? 1.8 : 1.1, i === ph ? col : C.ink); text(g, t, -90, -161 + i * 26, 8, i === ph ? col : C.muted); });
      if (ph >= 0) { const loc = T - ph * 2.8; const col = items[ph][1]; const x = -120 + 100 * E.sm(A(loc, 0.2, 1.0)); kid(g, S, x, col, 1, ph); keyP(g, x + 12, -60, 1, ph === 0 ? '#fca5a5' : ph === 1 ? '#86efac' : C.butterHi);
        const opened = ph === 0 ? [0, 1, 2, 3] : ph === 1 ? [0, 1] : [2]; opened.forEach((c) => faded(g, A(loc, 1.2 + c * 0.15, 1.5 + c * 0.15), () => { ln(g, 42 + c * 36, -98, 60 + c * 36, -90, 2.6, col); })); }
      else kid(g, S, -120, C.ink, 1, 1);
    },
  };

  /* 9. Storage firewall: the guest list */
  SC['sc500-guest-list'] = {
    dur: 8, width: 400,
    label: 'The storage room opens onto the street, so the firewall guard keeps a guest list: kids from one classroom (a subnet), parents from one address (an IP rule), and the cleaners. Everyone else is turned away.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 90, -100, 100, 100, C.steel, 'storage', C.umber);
      pres(g, S, 20, point(idle(S), [-22, -92], Z(T, 3.8, 4.2, 6.6, 7.0)), -1);
      board(g, -190, -190, 140, 64, 'guest list (default: deny)');
      [['subnet: web', 0.8], ['IP: 203.0.113.7', 1.5], ['trusted: backup', 2.2]].forEach(([t, at], i) => { text(g, t, -180, -154 + i * 11, 7.5, C.ink, 'left'); R.tick(g, -64, -157 + i * 11, A(T, at, at + 0.3), 0.55); });
      walker(g, S, T, 0.6, 2.8, -200, -20, '#16a34a', 1, 1 - A(T, 3.2, 3.5));
      faded(g, A(T, 2.8, 3.1) * (1 - A(T, 3.5, 3.8)), () => R.tickBadge(g, -30, -70, 1, 8));
      faded(g, A(T, 4.0, 4.4), () => { walker(g, S, T, 4.0, 5.2, -200, -40, '#6b7280', 2); });
      xMark(g, -20, -80, E.back(A(T, 5.2, 5.5)));
      faded(g, A(T, 5.4, 5.8), () => chip(g, -100, -90, 'not on the list', C.red, C.redInk, 8.5));
    },
  };

  /* 10. AVNM security admin rules: the principal's rule first */
  SC['sc500-principal-rule'] = {
    dur: 8, width: 400,
    label: 'Each classroom has its own door list (the NSGs). The principal adds a school-wide rule that is checked first: nobody leaves by the back gate. Classroom lists cannot undo it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      for (let i = 0; i < 3; i++) { const x = -96 + i * 98; rr(g, x, -90, 92, 90, 4); inkFill(g, C.paper, 1.4); text(g, `VNet ${i + 1}`, x + 46, -76, 8, C.umber); rr(g, x + 8, -64, 76, 30, 2); inkFill(g, '#f9fafb', 1.1); text(g, 'NSG: allow SSH', x + 46, -45, 7.5, C.muted); }
      const k = E.sm(A(T, 0.8, 2.2));
      faded(g, A(T, 0.5, 0.9), () => { rr(g, -130, -150 - 20 * (1 - k), 312, 32, 5); inkFill(g, '#fef3c7', 1.8, C.amber); text(g, 'admin rule: deny SSH out, checked FIRST', 26, -130 - 20 * (1 - k), 9, C.umber); });
      pres(g, S, -150, point(idle(S), [30, -112], Z(T, 0.8, 1.2, 4.0, 4.4)));
      for (let i = 0; i < 3; i++) faded(g, A(T, 3.0 + i * 0.6, 3.4 + i * 0.6), () => { const x = -96 + i * 98; xMark(g, x + 46, -22, 1); });
      faded(g, A(T, 5.4, 5.8), () => chip(g, 26, -176, 'one rule, many networks', '#dafbe1', C.greenInk, 9));
      faded(g, A(T, 6.4, 6.8), () => chip(g, 26, -106, 'or use "Always allow"', C.sky, C.ink, 8));
    },
  };

  /* 11. Virtual WAN: the airport hub */
  SC['sc500-airport-hub'] = {
    dur: 8, width: 400,
    label: 'A Virtual WAN hub is an airport. Every plane (branch, laptop, VNet) lands at the hub instead of flying to every other city, and a secured hub puts Azure Firewall at the gate to inspect each one.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      circle(g, 0, -80, 36); inkFill(g, '#dbeafe', 1.6); text(g, 'secured hub', 0, -84, 8.5, '#1e3a8a'); text(g, 'firewall inside', 0, -72, 7, C.muted);
      const pts = [[-160, -150, 'branch'], [160, -150, 'VNet'], [-160, -30, 'laptop'], [160, -30, 'VNet 2']];
      pts.forEach(([x, y, n], i) => { box(g, x - 26, y - 14, 52, 26, C.paper, n, C.ink); const k = E.sm(A(T, 0.6 + i * 0.5, 2.4 + i * 0.5)); ln(g, x, y, x * (1 - k * 0.7) , -80 + (y + 80) * (1 - k * 0.7), 1, C.faint); const px = x + (0 - x) * k * 0.62, py = y + (-80 - y) * k * 0.62; faded(g, A(T, 0.6 + i * 0.5, 0.8 + i * 0.5) * (1 - A(T, 2.4 + i * 0.5, 2.6 + i * 0.5)), () => { poly(g, [[px - 6, py], [px + 8, py - 3], [px + 8, py + 3]], true); inkFill(g, C.butterHi, 1.1); }); });
      pres(g, S, -95, point(idle(S), [28, -92], Z(T, 3.8, 4.2, 6.0, 6.4)));
      faded(g, A(T, 4.4, 4.8), () => chip(g, 0, -150, 'inspected, then forwarded', '#dafbe1', C.greenInk, 8.5));
      faded(g, A(T, 5.6, 6.0), () => chip(g, 0, -20, 'one hub, not a mesh of links', C.butterSoft, C.umber, 8.5));
    },
  };
})();
