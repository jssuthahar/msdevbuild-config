// SC-500 identity, access and governance: app consent, Policy, Conditional Access, secure score, Key Vault, locks, managed identities, MFA, PIM, RBAC, over-privilege, security as code.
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

  /* 1. app registrations and consent: lend the house key for the plants */
  SC['sc500-app-consent'] = {
    dur: 7.6, width: 400,
    label: 'App consent: a stranger asks to borrow your house key to water the plants. You read what they want and say yes to the plants only, not the whole house.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      kid(g, S, -150, '#6b7280', 1, 1);
      chip(g, -125, -140, 'may I use your key?', C.paper, C.ink, 8.5);
      board(g, -70, -178, 150, 112, 'consent request');
      [['read plant schedule', 0.9], ['water the plants', 1.7], ['open every room', 2.5]].forEach(([t, at], i) => {
        const k = A(T, at, at + 0.3); if (k <= 0) { text(g, t, -62, -140 + i * 20, 8.5, C.faint, 'left'); return; }
        const bad = i === 2; text(g, (bad ? '✗ ' : '✓ ') + t, -62, -140 + i * 20, 8.5, bad ? C.redInk : C.greenInk, 'left');
      });
      faded(g, A(T, 3.4, 3.8), () => chip(g, 5, -84, 'Allow 2, deny 1', C.butterSoft, C.umber, 8.5));
      const k = E.sm(A(T, 4.4, 5.8)); keyP(g, 130 - 270 * k, -60 - 14 * Math.sin(k * Math.PI), T < 0 ? 1 : 1);
      faded(g, A(T, 5.8, 6.2) * (1 - A(T, 7.2, 7.5)), () => chip(g, -140, -40, 'plants only', '#dafbe1', C.greenInk, 8.5));
      pres(g, S, 150, point(idle(S), [-28, -92], Z(T, 3.0, 3.3, 4.2, 4.5)), -1);
    },
  };

  /* 2. Azure Policy security controls: no food in the library */
  SC['sc500-policy-library'] = {
    dur: 7.4, width: 400,
    label: 'Azure Policy is a school rule, no food in the library. The rule stops the sandwich at the door, writes down the one that got in earlier, and can fix a small thing for you.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 30, -130, 150, 130, '#eef2ff', null); text(g, 'library: storage accounts', 105, -115, 8.5, '#3730a3');
      rr(g, 40, -80, 130, 10, 2); inkFill(g, C.wood, 1.2); rr(g, 50, -108, 24, 28, 2); inkFill(g, '#c7d2fe', 1.1); rr(g, 80, -102, 24, 22, 2); inkFill(g, '#bbf7d0', 1.1);
      box(g, -40, -150, 64, 24, C.butterSoft, 'Rule: no public', C.umber);
      ln(g, 0, -126, 0, -4, 2.4, C.muted);
      const x = walker(g, S, T, 0.4, 2.2, -190, -22, '#6b7280', 1);
      faded(g, A(T, 0.5, 0.8), () => { rr(g, x - 6, -66, 18, 9, 3); inkFill(g, C.butterHi, 1.1); });
      xMark(g, -4, -70, E.back(A(T, 2.2, 2.5)));
      faded(g, A(T, 2.3, 2.7), () => chip(g, -95, -176, 'Deny: stopped at the door', C.red, C.redInk, 8.5));
      faded(g, A(T, 4.2, 4.6), () => { sheet(g, 150, -150, 60, 36, 'report'); chip(g, 100, -165, 'Audit: 1 noted', '#fef3c7', C.amber, 8); });
      faded(g, A(T, 5.4, 5.8), () => chip(g, 105, -42, 'Modify: tag added', '#dafbe1', C.greenInk, 8.5));
      pres(g, S, -150, point(idle(S), [24, -100], Z(T, 0.3, 0.6, 2.8, 3.1)));
    },
  };

  /* 3. Conditional Access: the bouncer */
  SC['sc500-ca-bouncer'] = {
    dur: 8.4, width: 400,
    label: 'Conditional Access is a bouncer at the door. They check who you are, what device you carry and where you come from, then let you in, ask for one more proof, or send you away.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, 40, -120, 120, 120, 4); inkFill(g, '#eef2ff', 1.4); text(g, 'app', 100, -100, 9, '#3730a3');
      board(g, -80, -190, 110, 74, 'signals');
      [['who', 0.9], ['device', 1.4], ['place', 1.9]].forEach(([t, at], i) => { text(g, t, -70, -150 + i * 14, 8.5, C.ink, 'left'); R.tick(g, 8, -153 + i * 14, A(T, at, at + 0.3), 0.7); });
      const bx = 6; fig(g, stand(point(idle(S), [-26, -84], Z(T, 0.5, 0.8, 2.6, 2.9))), bx, 0, { sx: -1, wave: S.wave, wt: S.wt });
      const x1 = walker(g, S, T, 0.4, 2.2, -190, -30, '#3d7a8c', 1, 1 - A(T, 3.6, 4.0));
      faded(g, A(T, 2.4, 2.7) * (1 - A(T, 3.6, 3.9)), () => chip(g, -40, -130, 'known, go in', '#dafbe1', C.greenInk, 8));
      faded(g, A(T, 4.1, 4.4), () => { walker(g, S, T, 4.1, 5.4, -190, -30, '#d97757', 2); });
      faded(g, A(T, 5.5, 5.9) * (1 - A(T, 7.6, 8.0)), () => chip(g, -50, -130, 'new place: prove it', C.butterSoft, C.umber, 8));
      faded(g, A(T, 6.2, 6.5) * (1 - A(T, 7.6, 8.0)), () => { rr(g, -20, -66, 26, 38, 4); inkFill(g, C.paper, 1.2); text(g, 'MFA', -7, -44, 7.5, C.ink); });
    },
  };

  /* 4. Defender for Cloud standards: report card */
  SC['sc500-report-card'] = {
    dur: 7.6, width: 400,
    label: 'The Defender for Cloud secure score is a report card for the whole cloud. Each fixed recommendation lifts the grade, and the compliance standards show which rules pass.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const sc = 0.46 + 0.28 * E.sm(A(T, 2.4, 6.0));
      board(g, -40, -184, 230, 150, 'secure score');
      text(g, `${Math.round(sc * 100)}%`, 150, -150, 15, sc > 0.65 ? C.greenInk : C.amber);
      [['MFA on admins', 1.0], ['Storage: no public', 2.0], ['Patch VMs', 3.4]].forEach(([t, at], i) => { text(g, t, -30, -148 + i * 16, 8.5, C.ink, 'left'); R.tick(g, 100, -151 + i * 16, A(T, at + 1.0, at + 1.4), 0.7); });
      [['CIS', 0.8], ['NIST', 0.6], ['ISO', 0.7]].forEach(([t, v], i) => { text(g, t, -30, -96 + i * 14, 8, C.muted, 'left'); bar(g, 4, -103 + i * 14, 150, 8, v + 0.12 * E.sm(A(T, 2.4, 6.0)), i === 1 ? C.amber : C.greenInk); });
      faded(g, A(T, 6.2, 6.6), () => chip(g, 150, -60, 'grade up', '#dafbe1', C.greenInk, 9));
      pres(g, S, -140, point(idle(S), [30, -100], Z(T, 0.5, 0.9, 6.0, 6.4)));
    },
  };

  /* 5. Defender for Key Vault: the strongbox guard */
  SC['sc500-vault-guard'] = {
    dur: 8, width: 400,
    label: 'One guard watches the strongbox door. A visitor sneaking in through a secret tunnel, or a crowd arriving at once, is odd, so the guard raises an alert.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 20, -100, 90, 100, C.steel, null); text(g, 'Key Vault', 65, -84, 9, C.umber); lock(g, 65, -44, 1.5, false);
      ln(g, 110, -20, 110, 0, 8, '#d1d5db');
      pres(g, S, -20, point(idle(S), [24, -92], Z(T, 3.6, 4.0, 7.0, 7.4)));
      const a = A(T, 0.3, 1.8) * (1 - A(T, 3.0, 3.3)); faded(g, 0.9 * a, () => { ln(g, 170, 0, 130, 0, 12, '#9ca3af'); walker(g, S, T, 0.3, 2.0, 190, 120, '#6b7280', 1, 1); chip(g, 150, -40, 'secret tunnel', C.paper, C.muted, 8); });
      [0, 1, 2, 3].forEach((i) => faded(g, A(T, 4.0 + i * 0.12, 4.3 + i * 0.12) * (1 - A(T, 7.2, 7.6)), () => kid(g, S, 150 + i * 14 - 14, ['#6b7280', '#d97757', '#6366f1', '#16a34a'][i], -1, i)));
      faded(g, A(T, 2.0, 2.3) * (1 - A(T, 3.2, 3.5)), () => chip(g, 80, -135, 'alert: odd path', C.red, C.redInk, 8.5));
      faded(g, A(T, 5.0, 5.3) * (1 - A(T, 7.4, 7.8)), () => chip(g, 80, -135, 'alert: many at once', C.red, C.redInk, 8.5));
    },
  };

  /* 6. Key Vault deploy and access: two doors */
  SC['sc500-keybox-access'] = {
    dur: 8, width: 400,
    label: 'A strongbox has a door for managing the box and a door for opening what is inside. Azure RBAC hands out the badge for each door, so a person can run the box without reading the keys.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 40, -110, 130, 110, C.steel, null); text(g, 'Key Vault', 105, -94, 9, C.umber);
      rr(g, 52, -78, 46, 56, 3); inkFill(g, C.wood, 1.3); text(g, 'manage', 75, -50, 7.5, C.umber);
      rr(g, 108, -78, 50, 56, 3); inkFill(g, C.butterSoft, 1.3); text(g, 'secrets', 133, -50, 7.5, C.umber);
      const pick = T < 0 ? 0 : (T < 4.2 ? 0 : 1);
      [['Admin', C.sky], ['Secrets User', '#dcfce7']].forEach(([t, f], i) => faded(g, A(T, 0.6 + i * 4.0, 1.0 + i * 4.0) * (1 - A(T, 3.6 + i * 3.6, 4.0 + i * 3.6)), () => { rr(g, -190, -150, 92, 22, 4); inkFill(g, f, 1.3); text(g, `badge: ${t}`, -144, -135, 8.5, C.ink); }));
      const x = walker(g, S, T, 1.0 + pick * 4, 2.4 + pick * 4, -150, -30, '#3d7a8c', 1, 1);
      const open = pick ? Z(T, 5.8, 6.2, 7.4, 7.8) : Z(T, 2.6, 3.0, 3.8, 4.2);
      faded(g, open, () => ln(g, x + 8, -60, pick ? 120 : 62, -48, 1.6, C.greenInk));
      faded(g, open, () => R.tick(g, pick ? 133 : 75, -88, 1, 0.8));
    },
  };

  /* 7. Key Vault keys, secrets, certificates: library card renewal */
  SC['sc500-library-card'] = {
    dur: 7.6, width: 400,
    label: 'A library card expires every year, so you renew it before the date. Keys, secrets and certificates have expiry dates too, and rotation swaps in a fresh one before the old one stops working.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const left = Math.round(30 - 29 * E.sm(A(T, 0.5, 3.4)));
      const newv = A(T, 4.0, 4.6);
      rr(g, -60, -140, 120, 70, 5); inkFill(g, C.paper, 1.5); text(g, 'secret: db-password', 0, -122, 8.5, C.umber); text(g, `expires in ${left} days`, 0, -100, 9, left < 6 ? C.redInk : C.ink);
      bar(g, -46, -88, 92, 8, left / 30, left < 6 ? C.redInk : C.greenInk);
      faded(g, newv, () => { rr(g, 90 - 20 * (1 - newv), -140, 100, 70, 5); inkFill(g, '#ecfdf5', 1.5, C.greenInk); text(g, 'version 2', 140 - 20 * (1 - newv), -122, 8.5, C.greenInk); text(g, 'expires in 365 days', 140 - 20 * (1 - newv), -100, 8.5, C.ink); });
      faded(g, A(T, 3.6, 3.9) * (1 - A(T, 6.6, 7.0)), () => chip(g, 0, -170, 'rotate: stamp a fresh one', C.butterSoft, C.umber, 8.5));
      faded(g, A(T, 5.4, 5.8), () => chip(g, 140, -50, 'apps read the latest', '#dafbe1', C.greenInk, 8.5));
      pres(g, S, -140, point(idle(S), [38, -92], Z(T, 3.4, 3.8, 5.0, 5.4)));
    },
  };

  /* 8. Locks and backup security: two keys at once */
  SC['sc500-two-key-vault'] = {
    dur: 8, width: 400,
    label: 'A bank vault needs two keys held by two different people. Backup protections such as soft delete, multi-user approval and immutable copies mean one person alone cannot delete the safety copy.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 0, -120, 100, 120, C.steel, null); text(g, 'backup vault', 50, -104, 8.5, C.umber);
      circle(g, 50, -56, 22); inkFill(g, C.butterSoft, 1.6); lock(g, 50, -48, 1.6, A(T, 4.8, 5.1) > 0.5);
      kid(g, S, -110, '#3d7a8c', 1, 1, stand(point(breathe(REST(), S.t), [30, -66], Z(T, 0.8, 1.2, 6.2, 6.6))));
      kid(g, S, 170, '#d97757', -1, 2, stand(point(breathe(REST(), S.t + 1), [-30, -66], Z(T, 3.4, 3.8, 6.2, 6.6))));
      const k1 = E.sm(A(T, 0.8, 1.6)), k2 = E.sm(A(T, 3.4, 4.2));
      if (T >= 0) { keyP(g, -80 + 98 * k1, -66, 1); keyP(g, 140 - 98 * k2, -56, 1, '#fca5a5'); }
      faded(g, A(T, 1.8, 2.1) * (1 - A(T, 3.4, 3.6)), () => chip(g, 50, -146, 'one key: stays shut', C.red, C.redInk, 8.5));
      faded(g, A(T, 4.8, 5.1), () => chip(g, 50, -146, 'two approvals: open', '#dafbe1', C.greenInk, 8.5));
    },
  };

  /* 9. Managed identities: the hotel front desk knows the guest */
  SC['sc500-hotel-desk'] = {
    dur: 7.6, width: 400,
    label: 'A hotel front desk knows each guest by sight, so the guest never carries a password. A managed identity lets an Azure app prove who it is without any secret stored in its code.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      pres(g, S, 150, point(idle(S), [-26, -96], Z(T, 3.0, 3.4, 5.4, 5.8)), -1);
      box(g, 100, -60, 90, 60, C.wood, 'front desk', C.umber);
      const x = walker(g, S, T, 0.4, 2.4, -190, 10, '#3d7a8c', 1);
      faded(g, 1, () => { rr(g, x - 16, -138, 34, 12, 3); inkFill(g, '#dbeafe', 1.2); text(g, 'my app', x + 1, -129, 7.5, '#1e3a8a'); });
      faded(g, A(T, 2.6, 2.9) * (1 - A(T, 4.6, 4.9)), () => chip(g, 75, -160, 'I know you', '#dafbe1', C.greenInk, 8.5));
      faded(g, A(T, 3.8, 4.2), () => { const k = E.sm(A(T, 3.8, 5.0)); keyP(g, 100 - 90 * k, -60, 1); });
      faded(g, A(T, 5.2, 5.6), () => chip(g, -90, -62, 'no password in code', C.butterSoft, C.umber, 8.5));
      faded(g, A(T, 0.3, 0.6) * (1 - A(T, 2.6, 2.9)), () => { rr(g, -190, -160, 80, 18, 3); inkFill(g, '#fecaca', 1.1); text(g, 'password.txt ✗', -150, -148, 8, C.redInk); });
    },
  };

  /* 10. MFA and passwordless: the secret handshake */
  SC['sc500-secret-handshake'] = {
    dur: 7.6, width: 400,
    label: 'A secret handshake only works with your real friend, because it happens face to face. Passwordless sign-in works the same way: the device and your face or fingerprint prove it is you, and nothing can be guessed or phished.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      faded(g, 1 - A(T, 0.6, 1.0), () => { rr(g, -190, -150, 86, 26, 3); inkFill(g, '#fde68a', 1.1); text(g, 'Pa$$w0rd1', -147, -133, 9, C.ink); });
      xMark(g, -108, -156, E.back(A(T, 0.4, 0.8)));
      const hs = Z(T, 1.8, 2.2, 5.0, 5.4);
      kid(g, S, -50, '#3d7a8c', 1, 1, stand(point(breathe(REST(), S.t), [26, -66 + Math.sin((T < 0 ? 0 : T) * 14) * 5 * hs], hs)));
      kid(g, S, 50, '#d97757', -1, 2, stand(point(breathe(REST(), S.t + 1), [-26, -66 + Math.sin((T < 0 ? 0 : T) * 14) * 5 * hs], hs)));
      rr(g, 100, -128, 54, 78, 8); inkFill(g, C.paper, 1.5); circle(g, 127, -98, 10); inkFill(g, C.sky, 1.2); text(g, 'ID', 127, -95, 8, C.ink);
      faded(g, A(T, 2.8, 3.2), () => R.tickBadge(g, 127, -70, A(T, 2.8, 3.6), 9));
      faded(g, A(T, 5.4, 5.8), () => chip(g, 0, -150, 'it is you: signed in', '#dafbe1', C.greenInk, 9));
    },
  };

  /* 11. PIM: the key that unlocks for an hour */
  SC['sc500-pim-key'] = {
    dur: 8.2, width: 400,
    label: 'Privileged Identity Management keeps the science-lab key in the office. You ask for it, say why, get it for one hour, and then it fades and goes back.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 80, -120, 100, 120, '#f3f4f6', null); text(g, 'lab', 130, -104, 9, C.umber); lock(g, 130, -56, 1.6, A(T, 3.2, 3.5) > 0.5 && A(T, 6.6, 7.0) < 0.5);
      box(g, -70, -90, 56, 50, C.wood, 'office', C.umber);
      const kk = T < 0 ? 0 : A(T, 2.4, 3.2);
      const fade = 1 - A(T, 5.8, 6.6);
      faded(g, (T < 0 ? 0.5 : (1 - kk) + kk * fade), () => keyP(g, -60 + 110 * kk, -64 - 20 * kk, 1));
      faded(g, A(T, 0.8, 1.2) * (1 - A(T, 2.6, 3.0)), () => chip(g, -100, -150, 'request: marking tests', C.paper, C.ink, 8.5));
      faded(g, A(T, 3.2, 3.6) * (1 - A(T, 6.2, 6.6)), () => { circle(g, 20, -150, 13); inkFill(g, C.paper, 1.5); const a = -Math.PI / 2 + 6.28 * A(T, 3.4, 6.2); ln(g, 20, -150, 20 + Math.cos(a) * 9, -150 + Math.sin(a) * 9, 1.6, C.ink); chip(g, 20, -172, '1 hour', C.butterSoft, C.umber, 8.5); });
      faded(g, A(T, 6.6, 7.0), () => chip(g, 20, -150, 'back in the office', C.sky, C.muted, 8.5));
      const x = walker(g, S, T, 2.4, 4.0, -150, 40, '#3d7a8c', 1);
    },
  };

  /* 12. RBAC built-in and custom roles: school keys */
  SC['sc500-role-keys'] = {
    dur: 8, width: 400,
    label: 'The caretaker has keys to every room, the teacher has keys to their own classroom, and a pupil opens only their own locker. A custom role is a key ring cut exactly to the job.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const roles = [['caretaker', 'Owner: all rooms', 150, '#d97757'], ['teacher', 'Contributor: class 5B', 90, '#16a34a'], ['pupil', 'Reader: own locker', 40, '#3b82f6'], ['custom', 'only restart VMs', 26, '#8b5cf6']];
      const i = T < 0 ? -1 : Math.min(3, Math.floor(T / 2));
      roles.forEach(([n, d, w], j) => { const x = -150 + j * 92; kid(g, S, x, roles[j][3], 1, j); box(g, x - 24, 8, 48, 14, j === i ? C.butterSoft : C.paper, n, C.ink); });
      roles.forEach(([, , w], j) => { const on = i === j; rr(g, -190 + j * 92, -190, 84, 22, 4); inkFill(g, on ? C.butterSoft : C.paper, on ? 1.8 : 1.1); });
      roles.forEach(([n, d, w], j) => text(g, d.split(': ')[0], -148 + j * 92, -175, 8, j === i ? C.umber : C.muted));
      if (i >= 0) { const [, d, w, col] = roles[i]; const loc = T - i * 2; bar(g, -100, -156, 200, 10, w / 150 * E.sm(A(loc, 0.2, 1.0)) , col); text(g, d, 0, -134, 9, C.ink); }
    },
  };

  /* 13. Remediate over-privileged access: collect the spare keys */
  SC['sc500-key-copies'] = {
    dur: 8, width: 400,
    label: 'Your bedroom key was copied for the babysitter, the neighbour and a friend who moved away. Review the copies, take back the ones nobody needs, and keep only what each person uses.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const hold = [['sitter', '#3d7a8c', 1.0, false], ['neighbour', '#6366f1', 2.0, true], ['moved away', '#9ca3af', 3.0, true]];
      hold.forEach(([n, col, at, take], j) => {
        const x = -40 + j * 86; kid(g, S, x, col, 1, j); text(g, n, x, 16, 8, C.muted);
        const back = take ? E.sm(A(T, 3.2 + j * 0.9, 4.2 + j * 0.9)) : 0;
        keyP(g, x + 10 - back * (x + 160), -62 - 40 * Math.sin(back * Math.PI) * 0.4, 1, take ? '#fca5a5' : C.butterHi);
      });
      faded(g, A(T, 0.5, 0.9), () => chip(g, 50, -150, 'last used: sitter yesterday, 2 others never', C.paper, C.ink, 8));
      box(g, -196, -50, 50, 40, C.wood, 'drawer', C.umber);
      faded(g, A(T, 6.4, 6.8), () => chip(g, 40, -170, '2 copies back, least access left', '#dafbe1', C.greenInk, 8.5));
      pres(g, S, -105, point(idle(S), [28, -90], Z(T, 3.0, 3.4, 6.0, 6.4)));
    },
  };

  /* 14. Security as code: LEGO instructions */
  SC['sc500-lego-instructions'] = {
    dur: 8, width: 400,
    label: 'Build a LEGO model from the instruction sheet and you can build the same model again, every time. Security as code puts your settings in a template file so any environment gets the same result.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      sheet(g, -120, -34, 70, 130, 'main.bicep');
      const cols = ['#fca5a5', '#fde68a', '#93c5fd', '#86efac'];
      [[40, 'dev'], [140, 'prod']].forEach(([x, n], m) => {
        const base = m ? 4.0 : 1.2;
        text(g, n, x + 20, 16, 9, C.muted); rr(g, x - 12, -6, 64, 6, 2); inkFill(g, C.wood, 1.1);
        for (let i = 0; i < 4; i++) faded(g, A(T, base + i * 0.5, base + i * 0.5 + 0.3), () => { rr(g, x - 6 + (i % 2) * 20, -24 - Math.floor(i / 2) * 20, 38 - (i % 2) * 14, 18, 2); inkFill(g, cols[i], 1.2); });
      });
      faded(g, A(T, 3.2, 3.5), () => arrow(g, [[-84, -70], [20, -70]], { lw: 1.6, col: C.amber, head: 5 }));
      faded(g, A(T, 6.4, 6.8), () => chip(g, 100, -110, 'same result, every time', '#dafbe1', C.greenInk, 9));
      faded(g, A(T, 7.0, 7.4), () => chip(g, 0, -170, 'a change goes through review', C.butterSoft, C.umber, 8.5));
    },
  };
})();
