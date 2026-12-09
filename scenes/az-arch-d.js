// AZ-900 architecture, part D: blob tiers, other storage types, moving files,
// Migrate + Data Box, databases, Entra ID, MFA/SSO, external identities,
// Conditional Access, RBAC, Zero Trust, defense in depth, Defender for Cloud.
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
  const walker = (S, T, a, b, x0, x1, o = 0) => { const ws = walk(T, a, b, x0, x1); return { x: ws.x, pose: legs(breathe(REST(), S.t + o), ws.ph, ws.amp, { arms: false, stride: ws.stride }) }; };
  function door(g, x, w, h, name, open, col) {
    rr(g, x - w / 2, -h, w, h, 2); inkFill(g, '#f4f4f2', 1.4);
    g.save(); g.translate(x - w / 2 + 2, 0); g.scale(1 - open * 0.8, 1); rr(g, 0, -h + 2, w - 4, h - 2, 1); inkFill(g, col || C.wood, 1.2); g.restore();
    if (name) label(g, name, x, -h - 6, w + 20, 8.5, C.ink);
  }
  const card = (g, x, y, txt, col) => { rr(g, x - 13, y - 9, 26, 18, 2); inkFill(g, col || '#e0ecfb', 1.1); text(g, txt, x, y + 3, 7, C.ink); };

  /* -------------------------------------------- blob tiers: where to keep it */
  SC['az-blob-tiers'] = {
    dur: 7.6, width: 400,
    label: 'Blob access tiers: the school bag (Hot) for daily things, the cupboard (Cool) for this term, the attic (Cold) for next year, and a cheap storage unit across town (Archive) that takes a while to fetch from.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tiers = [['Hot', 'school bag', '$$$', '#fecaca'], ['Cool', 'cupboard', '$$', '#fde68a'], ['Cold', 'attic', '$', '#bfdbfe'], ['Archive', 'unit across town', '¢', '#e5e7eb']];
      const X = (i) => -150 + i * 100;
      let at = 0, out = 0;
      if (T >= 0) { out = seg(T, 7.0, 7.5); at = Math.min(3, seg(T, 0.6, 5.6) * 3.4); at = at * (1 - out); }
      tiers.forEach(([n, where, cost, col], i) => {
        rr(g, X(i) - 40, -110, 80, 110, 4); inkFill(g, Math.abs(at - i) < 0.5 ? col : C.paper, 1.4);
        text(g, n, X(i), -94, 10, C.ink); text(g, where, X(i), -80, 8, C.muted);
        text(g, `keep: ${cost}`, X(i), -20, 8.5, C.umber);
      });
      const fx = X(0) + (X(3) - X(0)) * (at / 3), fy = -56;
      rr(g, fx - 16, fy - 12, 32, 22, 2); inkFill(g, C.paper, 1.3); text(g, 'old.jpg', fx, fy + 3, 7.5, C.ink);
      const age = Math.round((T < 0 ? 0 : seg(T, 0.6, 5.6)) * 365 * (1 - out));
      pill(g, 0, -150, `file age: ${age} days`, C.sky, C.ink, 9.5);
      faded(g, at > 2.6 ? 1 : 0, () => text(g, 'cheap to keep, slow to fetch', X(3) - 40, 16, 8.5, C.redInk));
    },
  };

  /* --------------------------------- files, queues, tables, disks: 4 rooms */
  SC['az-storage-types'] = {
    dur: 8, width: 400,
    label: 'More storage types: Files is a shared class cupboard; Queues is the teacher\'s in-tray where notes wait in line; Tables is a register of names and ticks; Disks are the hard drives inside the computers.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const X = [-150, -50, 50, 150];
      const hi = T < 0 ? -1 : Math.min(3, Math.floor(T / 1.8));
      [['Files', 'shared cupboard'], ['Queues', 'in-tray'], ['Tables', 'register'], ['Disks', 'hard drive']].forEach(([n, d], i) => {
        const x = X[i];
        rr(g, x - 44, -150, 88, 150, 4); inkFill(g, hi === i ? C.butterSoft : C.paper, hi === i ? 2 : 1.3);
        text(g, n, x, -134, 10, C.umber); text(g, d, x, -120, 8, C.muted);
      });
      // files: cupboard with two folders, a second person takes one
      rr(g, -176, -100, 52, 80, 3); inkFill(g, C.wood, 1.2); for (let k = 0; k < 3; k++) { rr(g, -170 + k * 15, -90, 10, 30, 1); inkFill(g, ['#fde68a', '#bfdbfe', '#bbf7d0'][k], 1); }
      text(g, 'anyone in class', -150, -8, 7.5, C.muted);
      // queues: notes waiting in a line, one taken every second
      const n = hi === 1 ? 4 - Math.floor(((T - 1.8) / 0.45) % 4) : 4;
      rr(g, -76, -46, 52, 10, 2); inkFill(g, C.steel, 1.2);
      for (let k = 0; k < Math.max(1, n); k++) { rr(g, -72 + k * 12, -60, 10, 14, 1); inkFill(g, C.paper, 1); }
      text(g, 'first in, first out', -50, -8, 7.5, C.muted);
      // tables: register rows with ticks
      for (let r = 0; r < 4; r++) { ln(g, 14, -96 + r * 16, 86, -96 + r * 16, 1, C.faint); text(g, ['Ana', 'Ben', 'Chen', 'Dev'][r], 18, -100 + r * 16, 8, C.ink, 'left'); if (hi === 2 && T - 3.6 > r * 0.3) R.tick(g, 76, -104 + r * 16, 1, 0.6, C.greenInk); }
      text(g, 'simple rows', 50, -8, 7.5, C.muted);
      // disks: a drive with spinning platter inside a VM
      rr(g, 116, -96, 68, 60, 4); inkFill(g, '#374151', 1.2); circle(g, 150, -66, 20); inkFill(g, '#9ca3af', 1);
      ln(g, 150, -66, 150 + Math.cos(S.t * (hi === 3 ? 12 : 2)) * 18, -66 + Math.sin(S.t * (hi === 3 ? 12 : 2)) * 18, 1.6, '#111827');
      text(g, 'inside a VM', 150, -8, 7.5, C.muted);
    },
  };

  /* -------------------------------------------- moving files: File Sync twins */
  SC['az-filesync-twins'] = {
    dur: 7, width: 400,
    label: 'Azure File Sync is a magic folder that always matches its twin in the cloud: add a file at the office and it appears in Azure Files, and back again.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), f1 = 0, s1 = 0, f2 = 0, s2 = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 6.4, 6.9);
        f1 = seg(T, 0.6, 0.9) * (1 - out); s1 = E.sm(seg(T, 1.2, 2.4)) * (1 - out);
        f2 = seg(T, 3.0, 3.3) * (1 - out); s2 = E.sm(seg(T, 3.6, 4.8)) * (1 - out);
        pose = point(pose, [30, -70], bump(T, 0.3, 0.6, 0.9, 1.2));
      }
      pose = stand(pose);
      const folder = (x, n, col) => { rr(g, x - 60, -110, 120, 90, 5); inkFill(g, col, 1.5); rr(g, x - 60, -120, 40, 14, 4); inkFill(g, col, 1.5); text(g, n, x, -94, 9, C.umber); };
      folder(-90, 'office server', '#fef9c3'); folder(100, 'Azure Files', '#dbeafe');
      const doc = (x, y, n, k) => { if (k <= 0.01) return; faded(g, k, () => { rr(g, x - 14, y - 18, 28, 36, 2); inkFill(g, C.paper, 1.2); text(g, n, x, y + 4, 7, C.ink); }); };
      doc(-110, -56, 'a.docx', f1); doc(80, -56, 'a.docx', s1 > 0.98 ? 1 : 0);
      if (s1 > 0.02 && s1 < 0.98) { const p = arcPt([-110, -56], [80, -56], 50, s1); doc(p[0], p[1], 'a.docx', 1); }
      doc(120, -56, 'b.xlsx', f2); doc(-70, -56, 'b.xlsx', s2 > 0.98 ? 1 : 0);
      if (s2 > 0.02 && s2 < 0.98) { const p = arcPt([120, -56], [-70, -56], 50, s2); doc(p[0], p[1], 'b.xlsx', 1); }
      R.arcArrow(g, 5, -40, 60, Math.PI * 1.2, Math.PI * 1.8, { lw: 1.4, col: C.muted });
      text(g, 'always in sync', 5, -146, 9, C.greenInk);
      fig(g, pose, -180, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* --------------------------------------- Migrate + Data Box: moving house */
  SC['az-migrate-move'] = {
    dur: 7.6, width: 400,
    label: 'Moving house: Azure Migrate is the moving company that visits first, lists everything and plans the move. Data Box is the giant van for heavy data too big to send over the network.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), listed = 0, van = 0, out = 0;
      if (T >= 0) { out = seg(T, 7.0, 7.5); listed = Math.min(3, Math.floor(seg(T, 0.4, 2.4) * 3.99)) * (1 - out); van = E.sm(seg(T, 3.2, 5.6)); pose = point(pose, [30, -100], bump(T, 0.3, 0.6, 2.3, 2.6)); }
      pose = stand(pose);
      rr(g, -190, -110, 110, 110, 3); inkFill(g, C.paper, 1.5); text(g, 'old datacenter', -135, -96, 8.5, C.umber);
      server(g, -160, 0, 30, 70, '', null); server(g, -120, 0, 30, 70, '', null);
      rr(g, -60, -176, 100, 70, 4); inkFill(g, C.paper, 1.4); text(g, 'Migrate: plan', -10, -160, 9, C.umber);
      ['2 servers ✓', '1 database ✓', '40 TB files ✓'].forEach((t, i) => { if (i < listed) text(g, t, -50, -144 + i * 13, 8.5, C.ink, 'left'); });
      const vx = -60 + 220 * van;
      rr(g, vx - 40, -54, 60, 44, 4); inkFill(g, C.paper, 1.4); rr(g, vx + 20, -42, 24, 32, 3); inkFill(g, C.sky, 1.2);
      circle(g, vx - 24, -10, 8); circle(g, vx + 30, -10, 8); inkFill(g, '#374151', 1);
      text(g, 'Data Box', vx - 10, -30, 8.5, C.umber); text(g, '40 TB', vx - 10, -18, 7.5, C.muted);
      cloud(g, 160, -140, 1); cloud(g, 186, -134, 1); text(g, 'Azure', 172, -136, 8.5, C.muted);
      fig(g, pose, -40, 0, { sx: 1, wave: S.wave, wt: S.wt });
      void out;
    },
  };

  /* ------------------------------------------------ databases: bookshelves */
  SC['az-db-shelves'] = {
    dur: 7.6, width: 400,
    label: 'Databases: SQL on a VM is building and looking after your own bookshelf; Managed Instance is the library copying your exact shelf and looking after it; SQL Database is a modern shelf where the library does everything.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S);
      const X = [-96, 10, 116];
      const who = [1, 0.4, 0];
      if (T >= 0) X.forEach((x, i) => { pose = point(pose, [30, -96], bump(T, 0.4 + i * 1.8, 0.7 + i * 1.8, 1.6 + i * 1.8, 1.9 + i * 1.8)); });
      pose = stand(pose);
      [['SQL on a VM', 'you build and fix it'], ['Managed Instance', 'library copies yours'], ['SQL Database', 'library does it all']].forEach(([n, d], i) => {
        const x = X[i];
        rr(g, x - 46, -130, 92, 120, 3); inkFill(g, '#fbf7ef', 1.4);
        ln(g, x - 46, -90, x + 46, -90, 2, C.umber); ln(g, x - 46, -50, x + 46, -50, 2, C.umber);
        for (let r = 0; r < 2; r++) for (let b = 0; b < 6; b++) { rr(g, x - 40 + b * 13, -90 + r * 40 - 30, 10, 30, 1); inkFill(g, ['#e0ecfb', '#e7f6ea', '#fdf0d5'][(b + r + i) % 3], 0.8); }
        text(g, n, x, -144, 9, C.umber); text(g, d, x, 6, 8, C.muted);
        // the wrench: who maintains it
        const you = who[i];
        rr(g, x - 30, -26, 60 * you + 0.01, 8, 2); fillC(g, '#374151');
        rr(g, x - 30 + 60 * you, -26, 60 * (1 - you), 8, 2); fillC(g, C.greenInk);
      });
      text(g, 'dark = your work, green = Azure\'s', -10, 20, 8, C.muted);
      fig(g, pose, -186, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* -------------------------------------------------- Entra ID: ID card */
  SC['az-entra-card'] = {
    dur: 7.4, width: 400,
    label: 'Microsoft Entra ID is like your school ID card: show it once at the gate and the library, canteen and computer room let you in without a new pass each time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let x = -170, pose = stand(idle(S)), shown = 0, out = 0;
      const doors = [['library', -30], ['canteen', 50], ['computers', 130]];
      const open = [0, 0, 0];
      if (T >= 0) {
        out = seg(T, 6.8, 7.3);
        const w = walker(S, T, 1.2, 5.6, -170, 150); x = w.x; pose = w.pose;
        shown = bump(T, 0.2, 0.5, 0.9, 1.2);
        pose = mix(pose, P({ hF: [26, -86], hB: [-4, -52], head: [10, -114] }), shown);
        doors.forEach(([, dx], i) => { open[i] = seg(T, 1.2 + ((dx + 170) / 320) * 4.4 - 0.4, 1.2 + ((dx + 170) / 320) * 4.4) * (1 - out); });
        if (out > 0) { x = -170; pose = stand(idle(S)); }
      }
      pill(g, -120, -150, 'sign in once', C.butterSoft, C.umber, 9.5);
      rr(g, -120, -60, 14, 60, 1); inkFill(g, C.steel, 1.2); text(g, 'gate', -113, -66, 8, C.muted);
      doors.forEach(([n, dx], i) => door(g, dx, 36, 96, n, open[i], C.wood));
      const fade = T >= 0 && T > 6.4 && T < 6.9 ? 1 - seg(T, 6.4, 6.8) : 1;
      faded(g, fade, () => fig(g, pose, x, 0, { sx: 1, wave: S.wave, wt: S.wt }));
      if (shown > 0.3) card(g, x + 30, -94, 'ID', '#e0ecfb');
    },
  };

  /* ------------------------------------- auth: password + badge, wristband */
  SC['az-auth-mfa'] = {
    dur: 7.4, width: 400,
    label: 'MFA is like a clubhouse that needs the password and the special badge. A stranger who only knows the password stays outside; you, with both, get in.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let s = { x: -150, pose: stand(breathe(REST(), S.t + 1)) }, sA = 0, no = 0, m = { x: -185, pose: stand(idle(S)) }, mA = 1, open = 0, sDir = 1;
      if (T >= 0) {
        sA = seg(T, 0.1, 0.4) * (1 - seg(T, 3.0, 3.4));
        s = T < 2.2 ? walker(S, T, 0.3, 1.3, -150, -40, 1) : walker(S, T, 2.2, 3.2, -40, -150, 1); sDir = T < 2.2 ? 1 : -1;
        no = E.back(seg(T, 1.5, 1.8)) * (1 - seg(T, 2.2, 2.5));
        mA = T < 6.3 ? 1 : T < 6.75 ? 1 - seg(T, 6.3, 6.7) : seg(T, 6.85, 7.3);
        m = T < 6.8 ? walker(S, T, 3.6, 4.6, -185, -40) : { x: -185, pose: stand(idle(S)) };
        open = seg(T, 4.9, 5.3) * (1 - seg(T, 6.2, 6.6));
      }
      rr(g, -10, -140, 150, 140, 3); inkFill(g, '#fef3c7', 1.5); text(g, 'clubhouse', 65, -124, 9, C.umber);
      door(g, 0, 22, 90, '', open);
      rr(g, 20, -110, 110, 48, 4); inkFill(g, C.paper, 1.2);
      text(g, '1. password  ✓', 30, -92, 8.5, C.ink, 'left'); text(g, '2. badge (code)', 30, -76, 8.5, C.ink, 'left');
      faded(g, sA, () => { fig(g, s.pose, s.x, 0, { sx: sDir, ink: '#6b7280', far: '#d1d5db' }); text(g, 'password only', s.x, 16, 8, C.muted); });
      xMark(g, -36, -130, no);
      faded(g, mA, () => { fig(g, m.pose, m.x, 0, { sx: 1, wave: S.wave, wt: S.wt }); if (T >= 3.4 && T < 6.3) card(g, m.x + 24, -80, 'code', '#bbf7d0'); });
      tickBadge(g, 0, -100, open);
    },
  };

  /* ------------------------------------ external identities: visitor sticker */
  SC['az-guest-sticker'] = {
    dur: 7.4, width: 400,
    label: 'External identities: a friend from another school shows their own school card and gets a visitor sticker for the rooms they may enter, instead of a new student card.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let v = { x: -190, pose: stand(breathe(REST(), S.t + 1)) }, vA = 0, sticker = 0, room = 0, no = 0;
      let pose = idle(S);
      if (T >= 0) {
        vA = seg(T, 0.1, 0.4) * (1 - seg(T, 6.3, 6.75));
        v = T < 2.6 ? walker(S, T, 0.3, 1.4, -190, -70, 1) : walker(S, T, 2.6, 4.2, -70, 60, 1);
        if (T > 6.8) v = { x: -190, pose: stand(breathe(REST(), S.t + 1)) };
        v.pose = mix(v.pose, P({ hF: [26, -86], hB: [-4, -52], head: [10, -114] }), bump(T, 1.4, 1.6, 2.0, 2.2));
        sticker = seg(T, 2.0, 2.3);
        pose = point(pose, [30, -96], bump(T, 1.8, 2.0, 2.4, 2.6));
        room = seg(T, 4.0, 4.4) * (1 - seg(T, 6.0, 6.4));
        no = E.back(seg(T, 4.6, 4.9)) * (1 - seg(T, 5.6, 5.9));
      }
      pose = stand(pose);
      door(g, 90, 36, 96, 'shared project room', room, '#bbf7d0');
      door(g, 160, 36, 96, 'staff room', 0, C.wood);
      xMark(g, 160, -120, no);
      faded(g, vA, () => { fig(g, v.pose, v.x, 0, { sx: 1, ink: '#3d7a8c', far: '#a9c9d1' }); card(g, v.x + 2, -64, 'other', '#fde68a'); if (sticker > 0.5) { circle(g, v.x - 2, -84, 6); inkFill(g, '#bbf7d0', 1); text(g, 'V', v.x - 2, -81, 7, C.greenInk); } });
      rr(g, -40, -44, 50, 44, 3); inkFill(g, C.paper, 1.4); text(g, 'reception', -15, -26, 8, C.umber); text(g, 'visitor stickers', -15, -14, 7, C.muted);
      void pose;
    },
  };

  /* --------------------------------------------- Conditional Access: smart gate */
  SC['az-ca-gate'] = {
    dur: 8.2, width: 400,
    label: 'Conditional Access is a smart gate: a student arriving at 8 a.m. on a school laptop goes straight in; at midnight from an unknown place it asks for extra proof; an unrecognised device stays shut.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cases = [['08:00, school laptop', 'allow', '#dafbe1', C.greenInk], ['00:00, new country', 'ask for MFA', '#fef3c7', C.amber], ['unknown device', 'block', '#fecaca', C.redInk]];
      const i = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.4));
      const k = T < 0 ? 0 : seg(T - i * 2.4, 0.2, 1.6);
      rr(g, 40, -150, 60, 150, 4); inkFill(g, '#e5e7eb', 1.5);
      text(g, 'smart gate', 70, -136, 8.5, C.umber);
      const res = i >= 0 ? cases[i] : null;
      if (res && k > 0.9) { rr(g, 46, -120, 48, 36, 4); inkFill(g, res[2], 1.2); text(g, res[1].split(' ')[0], 70, -98, 9, res[3]); }
      const loc = T - i * 2.4;
      let ws = i >= 0 ? walk(loc, 0.2, 1.6, -180, -10) : { x: -180, ph: 0, amp: 0, stride: 0 };
      let a = i < 0 ? 1 : (i === 0 ? 1 : seg(loc, 0, 0.2)) * (1 - seg(loc, 2.0, 2.3));
      if (i === 2 && loc > 2.3) { ws = { x: -180, ph: 0, amp: 0, stride: 0 }; a = seg(loc, 2.4, 2.8); }
      const pose = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride });
      faded(g, a, () => fig(g, pose, ws.x, 0, { sx: 1, wave: S.wave, wt: S.wt }));
      if (res) pill(g, -80, -170, res[0], C.paper, C.ink, 9.5);
      if (res && k > 0.9) pill(g, 150, -100, res[1], res[2], res[3], 9.5);
      if (res && res[1] === 'allow' && k > 0.9) tickBadge(g, 100, -150, 1);
      if (res && res[1] === 'block' && k > 0.9) xMark(g, 100, -150, 1);
    },
  };

  /* -------------------------------------------------- RBAC: keys per role */
  SC['az-rbac-keys'] = {
    dur: 8.4, width: 400,
    label: 'RBAC: the caretaker (Owner) has keys to every room, a teacher (Contributor) has keys to their classroom, and a student (Reader) can only look through the window.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const roles = [['Owner', 'every room', '#3d7a8c'], ['Contributor', 'own classroom', '#d97757'], ['Reader', 'look only', '#6b7280']];
      const i = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.5));
      const local = T < 0 ? 0 : T - i * 2.5;
      const rooms = [['office', 20], ['class 5B', 80], ['lab', 140]];
      const openSet = i === 0 ? [1, 1, 1] : i === 1 ? [0, 1, 0] : [0, 0, 0];
      const k = seg(local, 0.6, 1.0);
      rooms.forEach(([n, x], j) => { door(g, x, 40, 100, n, openSet[j] * k, C.wood); if (i === 2) { rr(g, x - 10, -80, 20, 14, 2); inkFill(g, '#bfdbfe', 1); } });
      if (i >= 0) {
        const [n, what, col] = roles[i];
        let ws = walk(local, 0.1, 0.8, -190, -90);
        let a = (i === 0 ? 1 : seg(local, 0, 0.2)) * (1 - seg(local, 2.1, 2.4));
        if (i === 2 && local > 2.4) { ws = { x: -190, ph: 0, amp: 0, stride: 0 }; a = seg(local, 2.5, 2.9); }
        const pose = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride });
        faded(g, a, () => fig(g, pose, ws.x, 0, { sx: 1, ink: i === 2 && local > 2.4 ? C.ink : col, far: '#d1d5db' }));
        pill(g, -90, -160, `${n}: ${what}`, C.paper, col, 9.5);
        if (i < 2) for (let kk = 0; kk < (i === 0 ? 3 : 1); kk++) { circle(g, ws.x + 22 + kk * 6, -70, 3); inkFill(g, C.butterHi, 1); }
      } else fig(g, stand(breathe(REST(), S.t)), -190, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ----------------------------------------------- Zero Trust: every door */
  SC['az-zero-trust'] = {
    dur: 7.6, width: 400,
    label: 'Zero Trust: you show your ID at every door, not just the front gate. Even inside, each room checks you again and gives only the access you need today.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const doors = [-110, -10, 90];
      let w = { x: -180, pose: stand(idle(S)) }, open = [0, 0, 0];
      if (T >= 0) {
        const stops = [-180, -40, 60, 170];
        let seg_i = 0;
        for (let j = 0; j < 3; j++) if (T > 0.3 + j * 2.2) seg_i = j;
        const a = 0.3 + seg_i * 2.2;
        w = walker(S, T, a + 0.9, a + 2.0, stops[seg_i], stops[seg_i + 1]);
        if (T < a + 0.9) w = { x: stops[seg_i], pose: mix(stand(breathe(REST(), S.t)), P({ hF: [26, -86], hB: [-4, -52], head: [10, -114] }), bump(T, a, a + 0.2, a + 0.6, a + 0.8)) };
        doors.forEach((_, j) => { open[j] = seg(T, 0.3 + j * 2.2 + 0.6, 0.3 + j * 2.2 + 0.9) * (1 - seg(T, 0.3 + j * 2.2 + 2.0, 0.3 + j * 2.2 + 2.3)); });
        if (T > 7.05) w = { x: -180, pose: stand(idle(S)) };
      }
      doors.forEach((x, j) => { door(g, x, 28, 104, ['front gate', 'library', 'lab'][j], open[j]); tickBadge(g, x + 16, -112, open[j] > 0.5 ? 1 : 0); });
      pill(g, 10, -170, 'verify at every door, every time', C.sky, C.ink, 9.5);
      const fade = T > 6.7 && T < 7.4 ? Math.abs(1 - 2 * seg(T, 6.7, 7.4)) : 1;
      faded(g, fade, () => fig(g, w.pose, w.x, 0, { sx: 1, wave: S.wave, wt: S.wt }));
      if (T >= 0 && T < 6.7) card(g, w.x + 26, -90, 'ID');
    },
  };

  /* -------------------------------------------- defense in depth: layers */
  SC['az-defense-layers'] = {
    dur: 7.6, width: 400,
    label: 'Defense in depth: the treasure is in a box, in a locked drawer, in a locked room, in a house with an alarm. A thief would have to beat every layer, and gets stopped.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const layers = [['house + alarm', 150, '#f4f4f2'], ['locked room', 116, '#fef9c3'], ['locked drawer', 82, '#fde68a'], ['box', 48, '#fca5a5']];
      let tx = -190, beaten = 0, stopped = 0, tA = 0, tp = stand(breathe(REST(), S.t + 1)), tDir = 1;
      if (T >= 0) {
        tA = seg(T, 0.1, 0.4) * (1 - seg(T, 6.4, 6.9));
        const w = T < 4.6 ? walker(S, T, 0.3, 3.8, -190, -40, 1) : walker(S, T, 5.2, 6.6, -40, -190, 1);
        tx = w.x; tp = w.pose; tDir = T < 4.6 ? 1 : -1;
        beaten = Math.min(2, Math.floor(seg(T, 1.6, 3.8) * 2.99));
        stopped = E.back(seg(T, 4.0, 4.3)) * (1 - seg(T, 5.4, 5.8));
      }
      layers.forEach(([n, h, col], i) => {
        const w = h * 1.3;
        rr(g, 70 - w / 2, -h, w, h, 4); inkFill(g, i < beaten ? '#e5e7eb' : col, 1.5);
        text(g, n, 70, -h + 12, 8, C.umber);
      });
      R.star(g, 70, -20, 8); inkFill(g, C.butterHi, 1.2);
      faded(g, tA, () => fig(g, tp, tx, 0, { sx: tDir, ink: '#4b5563', far: '#d1d5db' }));
      xMark(g, -10, -130, stopped);
      faded(g, stopped, () => pill(g, -60, -170, 'stopped at the 3rd layer', '#dafbe1', C.greenInk, 9));
    },
  };

  /* ------------------------------------------- Defender: health check-up */
  SC['az-defender-checkup'] = {
    dur: 7.6, width: 400,
    label: 'Defender for Cloud is like a health check-up for your computers: it gives a score, tells you what to fix, and raises the alarm if an attacker gets in.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pose = idle(S), score = 58, fixed = 0, alarm = 0, out = 0;
      if (T >= 0) {
        out = seg(T, 7.0, 7.5);
        fixed = Math.min(3, Math.floor(seg(T, 0.8, 3.4) * 3.99));
        score = Math.round(58 + fixed * 11 * (1 - out));
        pose = point(pose, [34, -96], bump(T, 0.6, 0.9, 3.2, 3.5));
        alarm = seg(T, 4.2, 4.4) * (1 - seg(T, 6.0, 6.3));
      }
      pose = stand(pose);
      rr(g, -40, -176, 200, 150, 5); inkFill(g, C.paper, 1.5);
      text(g, `secure score: ${score}%`, 60, -156, 11, score > 80 ? C.greenInk : C.amber);
      rr(g, -26, -146, 172, 8, 3); inkFill(g, '#f3f4f6', 1); rr(g, -26, -146, 172 * score / 100, 8, 3); fillC(g, score > 80 ? C.greenInk : C.amber);
      ['turn on MFA', 'close open port 3389', 'patch 2 VMs'].forEach((t, i) => { rr(g, -26, -128 + i * 22, 12, 12, 2); inkFill(g, C.paper, 1.1); text(g, t, -8, -118 + i * 22, 9, C.ink, 'left'); if (i < fixed && out < 0.5) R.tick(g, -20, -122 + i * 22, 1, 0.7, C.greenInk); });
      faded(g, alarm, () => { rr(g, -26, -56, 172, 22, 4); inkFill(g, '#fecaca', 1.2, C.redInk); text(g, 'alert: suspicious sign-in on vm2', 60, -41, 8.5, C.redInk); });
      fig(g, pose, -110, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };
})();
