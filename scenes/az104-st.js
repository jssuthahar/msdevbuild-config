// AZ-104 storage: file snapshots, identity-based Files access, blob
// lifecycle, soft delete + versioning, new account choices, SAS, access keys,
// AzCopy, storage firewall, redundancy + object replication.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, label, cloud } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const idle = (S, o = 0) => { const p = breathe(REST(), S.t + o); const l = pulse(S.t + o, 6, 2.5, 1.6); p.head = [8 + l * 4, -116]; return p; };
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const rows = (T, t0, dt, n) => (T < 0 ? 0 : Math.max(0, Math.min(n, Math.floor((T - t0) / dt) + 1)));
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); };
  const doc = (g, x, y, n, col) => { rr(g, x - 13, y - 18, 26, 30, 2); inkFill(g, col || C.paper, 1.2); text(g, n, x, y, 6.5, C.ink); };
  const person = (g, S, x, col, sx = 1, o = 0, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, { sx, ink: col, far: '#d1d5db' });

  /* ---------------------------------------- file share snapshot: the photo */
  SC['az104-share-snapshot'] = {
    dur: 7.6, width: 400,
    label: 'A share snapshot is a photo of the class cupboard taken at 2 o\'clock. If someone throws away your drawing at 3, you take it back from the 2 o\'clock photo.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let snap = 0, gone = 0, back = 0;
      if (T >= 0) { snap = T > 0.8 && T < 1.0 ? 1 : 0; gone = seg(T, 2.0, 2.4); back = E.sm(seg(T, 3.8, 5.0)) * (1 - seg(T, 7.0, 7.4)); }
      pill(g, -100, -176, T < 0 || T < 1.8 ? '2:00 pm' : '3:00 pm', C.paper, C.ink, 10);
      rr(g, -170, -130, 130, 130, 3); inkFill(g, C.wood, 1.5); text(g, 'file share', -105, -116, 9, C.umber);
      ['a.docx', 'b.xlsx', 'drawing.png'].forEach((n, i) => { if (i === 2 && gone > 0.5 && back < 0.99) return; doc(g, -140 + i * 34, -60, n, i === 2 ? '#fde68a' : C.paper); });
      rr(g, 50, -130, 120, 100, 3); inkFill(g, C.paper, 1.4); text(g, 'snapshot 2:00 pm', 110, -116, 8.5, C.umber);
      ['a.docx', 'b.xlsx', 'drawing.png'].forEach((n, i) => { g.save(); g.translate(110 + (i - 1) * 32, -60); g.scale(0.8, 0.8); doc(g, 0, 0, n, i === 2 ? '#fde68a' : '#f3f4f6'); g.restore(); });
      xMark(g, -72, -94, gone > 0.5 && back < 0.5 ? 1 : 0);
      if (back > 0.01 && back < 0.99) { const p = arcPt([142, -60], [-72, -60], 40, back); doc(g, p[0], p[1], 'drawing.png', '#fde68a'); }
      if (snap) { rr(g, -200, -200, 400, 240, 0); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill(); }
    },
  };

  /* --------------------------------- identity-based Files: library names */
  SC['az104-files-identity'] = {
    dur: 7.6, width: 400,
    label: 'With the storage key, anyone holding the master key can open every shelf. With identity-based access, the library checks your name and your group, and opens only the shelves you are allowed.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let x = -170, pp = stand(idle(S)), check = 0;
      if (T >= 0) { const ws = walk(T, 0.3, 1.6, -170, -60); x = ws.x; pp = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride }); check = seg(T, 1.8, 2.2); if (T > 7.0) { x = -170; pp = stand(idle(S)); } }
      rr(g, -30, -150, 220, 150, 4); inkFill(g, '#f4f4f2', 1.5); text(g, 'file share', 80, -136, 9, C.umber);
      [['Sales', true], ['HR', false], ['Finance', false]].forEach(([n, ok], i) => {
        const sx = 10 + i * 66;
        rr(g, sx - 26, -120, 52, 110, 3); inkFill(g, check > 0.5 ? (ok ? '#dafbe1' : '#e5e7eb') : C.wood, 1.3);
        text(g, n, sx, -104, 8.5, C.ink);
        if (check > 0.5 && !ok) lock(g, sx, -60, 1, false);
        if (check > 0.5 && ok) tickBadge(g, sx + 20, -120, 1);
      });
      faded(g, check, () => pill(g, -110, -150, 'Ana (Sales group)', C.sky, C.ink, 9));
      const a = T > 6.7 && T < 7.3 ? Math.abs(1 - 2 * seg(T, 6.7, 7.3)) : 1;
      faded(g, a, () => fig(g, pp, x, 0, { sx: 1, wave: S.wave, wt: S.wt }));
    },
  };

  /* ---------------------------------------- blob lifecycle: toys by age */
  SC['az104-blob-lifecycle'] = {
    dur: 8, width: 400,
    label: 'A lifecycle rule moves blobs as they age, like toys: the toy box by your bed (Hot), then the cupboard (Cool) after 30 days, then the garage (Cold), and the attic (Archive) for toys you hardly ever use.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const places = [['Hot', 'toy box', -150], ['Cool', '30 days', -50], ['Cold', '90 days', 50], ['Archive', '180 days', 150]];
      const k = T < 0 ? 0 : 3 * E.sm(seg(T, 0.5, 6.5)) * (1 - seg(T, 7.4, 7.9));
      places.forEach(([n, d, x], i) => { rr(g, x - 40, -110, 80, 110, 4); inkFill(g, Math.abs(k - i) < 0.5 ? ['#fecaca', '#fde68a', '#bfdbfe', '#e5e7eb'][i] : C.paper, 1.4); text(g, n, x, -94, 10, C.ink); text(g, d, x, -80, 8, C.muted); });
      const x = -150 + 100 * k;
      doc(g, x, -40, 'logs.zip', C.butterSoft);
      pill(g, 0, -150, `age: ${Math.round((k / 3) * 200)} days`, C.sky, C.ink, 9.5);
    },
  };

  /* --------------------------------- soft delete + versions: the bin */
  SC['az104-soft-delete'] = {
    dur: 7.8, width: 400,
    label: 'Soft delete is a bin that is not emptied for two weeks: throw your homework away by mistake and take it back out. Versioning keeps every earlier draft, so you can go back to any of them.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let toss = 0, back = 0, vers = 1, pose = idle(S);
      if (T >= 0) { toss = E.sm(seg(T, 0.5, 1.3)); back = E.sm(seg(T, 2.4, 3.4)); vers = rows(T, 4.2, 0.6, 3); pose = point(pose, [30, -60], Math.max(bump(T, 0.3, 0.5, 1.0, 1.3), bump(T, 2.2, 2.5, 3.2, 3.5))); }
      // bin
      poly(g, [[-30, -60], [30, -60], [22, 0], [-22, 0]], true); inkFill(g, '#d1d5db', 1.4); rr(g, -34, -66, 68, 8, 2); inkFill(g, '#9ca3af', 1.2);
      text(g, 'kept 14 days', 0, 16, 8.5, C.muted);
      const p = back > 0 ? arcPt([0, -40], [-120, -60], 40, back) : arcPt([-120, -60], [0, -40], 40, toss);
      if (T < 0 || toss < 0.99 || back > 0.01) doc(g, p[0], p[1], 'hw.docx', '#fde68a');
      board(g, 70, -176, 126, 100, 'versions');
      ['v1: draft', 'v2: + intro', 'v3: final'].slice(0, Math.max(1, vers)).forEach((t, i) => text(g, t, 80, -148 + i * 18, 9, C.ink, 'left'));
      fig(g, stand(pose), -160, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------ new storage account: the locker */
  SC['az104-account-choices'] = {
    dur: 7.6, width: 400,
    label: 'Creating a storage account is like getting a new school locker: choose its name tag, how big and fast it is (performance), and how many spare copies to keep (redundancy). Everything inside is locked (encrypted) automatically.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.5, 1.0, 4);
      board(g, -196, -176, 170, 110, 'new storage account');
      [['name', 'contosodata'], ['performance', 'Standard'], ['redundancy', 'ZRS'], ['encryption', 'on (default)']].forEach(([k, v], i) => { text(g, k, -186, -148 + i * 18, 8.5, C.muted, 'left'); if (i < n) text(g, v, -40, -148 + i * 18, 9, i === 3 ? C.greenInk : C.ink, 'right'); });
      rr(g, 40, -140, 90, 140, 3); inkFill(g, '#d1d5db', 1.6);
      if (n >= 1) { rr(g, 56, -130, 58, 16, 2); inkFill(g, C.paper, 1); text(g, 'contosodata', 85, -119, 7, C.ink); }
      if (n >= 3) { for (let i = 0; i < 2; i++) { rr(g, 142 + i * 22, -60 - i * 6, 18, 60, 2); faded(g, 0.6, () => inkFill(g, '#d1d5db', 1)); } text(g, 'copies', 162, 14, 8, C.muted); }
      if (n >= 4) lock(g, 85, -66, 1.6, false);
    },
  };

  /* ------------------------------------------------- SAS: permission slip */
  SC['az104-sas-slip'] = {
    dur: 7.8, width: 400,
    label: 'A SAS token is a permission slip: it says what you may do (read, not write), where (only one container) and until when (home time). Try something else and it is refused; after the time, the slip stops working.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let read = 0, del = 0, late = 0;
      if (T >= 0) { read = seg(T, 1.0, 1.3) * (1 - seg(T, 2.4, 2.7)); del = E.back(seg(T, 3.0, 3.3)) * (1 - seg(T, 4.0, 4.3)); late = seg(T, 5.0, 5.3) * (1 - seg(T, 7.2, 7.6)); }
      rr(g, -196, -150, 120, 90, 3); inkFill(g, '#fef9c3', 1.4); text(g, 'permission slip (SAS)', -136, -134, 8.5, C.umber);
      [['may: read', C.greenInk], ['where: photos/', C.ink], ['until: 17:00', C.ink]].forEach(([t, col], i) => text(g, t, -186, -114 + i * 18, 9, col, 'left'));
      pill(g, 40, -176, late > 0.5 ? 'time: 17:05' : 'time: 15:00', late > 0.5 ? C.red : C.paper, late > 0.5 ? C.redInk : C.ink, 10);
      rr(g, 60, -120, 120, 110, 4); inkFill(g, '#e0ecfb', 1.4); text(g, 'container: photos', 120, -104, 8.5, '#1e3a8a');
      doc(g, 120, -50, 'cat.jpg', C.paper);
      faded(g, read, () => { pill(g, -30, -40, 'read cat.jpg', '#dafbe1', C.greenInk, 9); tickBadge(g, 172, -120, 1); });
      faded(g, del, () => { pill(g, -30, -40, 'delete cat.jpg', C.red, C.redInk, 9); xMark(g, 172, -120, 1); });
      faded(g, late, () => { pill(g, -30, -40, 'read after 17:00', C.red, C.redInk, 9); xMark(g, 172, -120, 1); });
    },
  };

  /* ---------------------------------------------- access keys: two keys */
  SC['az104-key-rotate'] = {
    dur: 8, width: 400,
    label: 'A storage account has two keys that both open the chest. Move your app to the blue key, swap the red key for a new one, then move back. The app never stops working.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const stage = T < 0 ? 0 : T < 1.6 ? 0 : T < 3.4 ? 1 : T < 5.2 ? 2 : 3;
      rr(g, -40, -90, 90, 70, 5); inkFill(g, C.wood, 1.6); lock(g, 5, -60, 1.4, false); text(g, 'storage', 5, -100, 9, C.umber);
      const key = (x, y, col, n) => { circle(g, x, y, 8); inkFill(g, col, 1.2); rr(g, x + 6, y - 2, 22, 5, 2); inkFill(g, col, 1); text(g, n, x, y + 22, 8, C.ink); };
      key(-150, -40, stage === 2 ? '#fde68a' : '#f87171', stage >= 2 ? 'key1 (new)' : 'key1');
      key(110, -40, '#60a5fa', 'key2');
      const appX = stage === 1 || stage === 2 ? 110 : -150;
      rr(g, appX - 20, -150, 40, 24, 4); inkFill(g, '#dafbe1', 1.3); text(g, 'app', appX, -134, 9, C.greenInk);
      ln(g, appX, -126, appX, -52, 1.2, C.greenInk);
      pill(g, 0, -176, ['app uses key1', 'switch app to key2', 'regenerate key1', 'switch back: done'][stage], C.sky, C.ink, 9.5);
    },
  };

  /* --------------------------------------------- AzCopy: robot vs trolley */
  SC['az104-azcopy-robot'] = {
    dur: 7.6, width: 400,
    label: 'Moving 1,000 books: carry them one by one (the portal), push a trolley (Storage Explorer), or give a robot a list and let it carry everything at once (AzCopy).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 0.6, 5.0);
      const done = Math.round(1000 * k);
      rr(g, 110, -120, 86, 120, 3); inkFill(g, '#fbf7ef', 1.4); text(g, 'Blob storage', 153, -126, 8.5, C.umber);
      const filled = Math.floor(k * 18);
      for (let i = 0; i < filled; i++) { rr(g, 116 + (i % 6) * 13, -110 + Math.floor(i / 6) * 36, 10, 30, 1); inkFill(g, ['#e0ecfb', '#e7f6ea', '#fdf0d5'][i % 3], 0.8); }
      if (T >= 0 && k > 0 && k < 1) for (let i = 0; i < 4; i++) { const p = arcPt([-60, -60], [130, -70], 30, (k * 6 + i / 4) % 1); rr(g, p[0] - 4, p[1] - 8, 8, 16, 1); fillC(g, '#93c5fd'); }
      board(g, -196, -176, 130, 60, 'azcopy copy ./books');
      text(g, `${done} / 1000`, -131, -140, 10, done === 1000 ? C.greenInk : C.ink);
      fig(g, stand(point(breathe(REST(), S.t), [30, -60], 0.8)), -100, 0, { sx: 1, ink: '#3d7a8c', far: '#a9c9d1', bot: { col: '#3d7a8c', dark: '#2a5866', glow: k > 0 && k < 1 ? 1 : 0, blink: false, happy: k >= 1 } });
    },
  };

  /* ---------------------------------------------- storage firewall: hall */
  SC['az104-storage-firewall'] = {
    dur: 7.8, width: 400,
    label: 'A storage firewall: the hall door starts wide open, so anyone with the password can walk in. Switch the default to deny, then let in only your own class (a VNet) and your teacher\'s house (an IP).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let closed = 0, stranger = 0, cls = 0;
      if (T >= 0) { closed = seg(T, 1.0, 1.4) * (1 - seg(T, 7.2, 7.6)); stranger = E.back(seg(T, 2.2, 2.5)) * (1 - seg(T, 3.2, 3.5)); cls = seg(T, 4.0, 4.4) * (1 - seg(T, 6.8, 7.2)); }
      rr(g, 30, -140, 160, 140, 4); inkFill(g, '#e0ecfb', 1.5); text(g, 'storage account', 110, -126, 9, '#1e3a8a');
      rr(g, 24, -80, 12, 80, 2); inkFill(g, closed > 0.5 ? '#9ca3af' : C.wood, 1.3);
      pill(g, -80, -176, closed > 0.5 ? 'default: deny' : 'default: allow all', closed > 0.5 ? C.red : '#dafbe1', closed > 0.5 ? C.redInk : C.greenInk, 9.5);
      board(g, -196, -150, 150, 56, 'allowed');
      if (closed > 0.5) { text(g, 'VNet: app-subnet', -186, -122, 8.5, C.greenInk, 'left'); text(g, 'IP: 203.0.113.7', -186, -106, 8.5, C.greenInk, 'left'); }
      person(g, S, -40, '#6b7280', 1, 1);
      xMark(g, -20, -130, stranger);
      faded(g, cls, () => { person(g, S, 70, '#3d7a8c', 1, 2); tickBadge(g, 90, -126, 1); text(g, 'from app-subnet', 70, 14, 8, C.greenInk); });
    },
  };

  /* ---------------------------------------- object replication: copies */
  SC['az104-object-replication'] = {
    dur: 7.6, width: 400,
    label: 'Redundancy copies the whole drawer for you (LRS, ZRS, GRS). Object replication copies the drawings from one chosen folder to a folder in another school, as soon as they are added.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.4, 3);
      rr(g, -190, -120, 130, 110, 4); inkFill(g, '#fef9c3', 1.4); text(g, 'account A: photos/', -125, -104, 9, C.umber);
      rr(g, 60, -120, 130, 110, 4); inkFill(g, '#e0ecfb', 1.4); text(g, 'account B: photos/', 125, -104, 9, '#1e3a8a');
      text(g, 'West Europe', -125, 16, 8.5, C.muted); text(g, 'East US', 125, 16, 8.5, C.muted);
      for (let i = 0; i < n; i++) {
        doc(g, -160 + i * 32, -50, `p${i + 1}.jpg`, '#fde68a');
        const k = T < 0 ? 1 : seg(T, 0.9 + i * 1.4, 1.6 + i * 1.4);
        if (k >= 1) doc(g, 90 + i * 32, -50, `p${i + 1}.jpg`, '#fde68a');
        else if (k > 0) plane(g, [-60, -70], [60, -70], k, 30, 1);
      }
      pill(g, 0, -170, 'replication rule: photos/ → photos/', C.sky, C.ink, 9.5);
    },
  };
})();
