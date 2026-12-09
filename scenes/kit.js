// Shared drawing kit for MSDEVBUILD lesson scenes (templates.js and the
// hand-made scenes). Load after stick.js; exposes window.STICK_KIT.
(function () {
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, breathe, pulse, lp, seg } = R;
  const GREEN = '#dafbe1';
  /* ------------------------------------------------------------ helpers */
  const str = (v, n = 60) => String(v ?? '').slice(0, n);
  const bump = (T, a, b, c, d) => E.soft(seg(T, a, b)) * (1 - E.soft(seg(T, c, d)));
  function fit(g, s, maxW, size) {
    let z = size;
    while (z > 7 && R.tw(g, s, z) > maxW) z -= 0.5;
    let t = s;
    if (R.tw(g, t, z) > maxW) {
      while (t.length > 1 && R.tw(g, `${t}…`, z) > maxW) t = t.slice(0, -1);
      t = `${t.trimEnd()}…`;
    }
    return [t, z];
  }
  function label(g, s, x, y, maxW, size, col, align) {
    const [t, z] = fit(g, s, maxW, size);
    text(g, t, x, y, z, col, align);
  }
  /** Up to `max` lines that each fit maxW at `size` (the last one may be truncated). */
  function wrap(g, s, maxW, size, max) {
    const words = s.split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    for (const w of words) {
      const next = cur ? `${cur} ${w}` : w;
      if (R.tw(g, next, size) <= maxW || !cur) cur = next;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    if (lines.length > max) { lines.length = max; lines[max - 1] += ' …'; }
    return lines.map((l) => fit(g, l, maxW, size)[0]);
  }
  function lines(g, s, cx, y, maxW, size, col, max, lh) {
    const ls = wrap(g, s, maxW, size, max);
    const top = y - ((ls.length - 1) * lh) / 2;
    ls.forEach((l, i) => text(g, l, cx, top + i * lh, size, col));
  }
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  /** The presenter: holds a pointer stick and aims it at world points. aims = [[point, k], …]. */
  function presenter(g, S, x, sx, aims, extra) {
    let pose = breathe(REST(), S.t);
    const T = S.on ? S.u * S.dur : -1;
    if (T < 0) {
      const look = pulse(S.t, 6, 2.5, 1.6);
      pose.head = [8 + look * 3, -116 + look * 2];
    }
    for (const [pt, k] of aims) {
      if (k <= 0.001) continue;
      const sh = [x + sx * 2, -82];
      const d = Math.hypot(pt[0] - sh[0], pt[1] - sh[1]) || 1;
      const hand = [sh[0] + ((pt[0] - sh[0]) / d) * 30, sh[1] + ((pt[1] - sh[1]) / d) * 30];
      pose = mix(pose, P({ hF: lp(hand, x, 0, sx), hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
    }
    if (extra) pose = extra(pose);
    pose = legs(pose, 0, 0, { arms: false });
    const J = fig(g, pose, x, 0, { sx, wave: S.wave, wt: S.wt });
    if (J && J.w && J.w.handF) {
      const h = J.w.handF;
      const sh = [x + sx * 2, -82];
      const d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
      const u = [(h[0] - sh[0]) / d, (h[1] - sh[1]) / d];
      ln(g, h[0], h[1], h[0] + u[0] * 30, h[1] + u[1] * 30, 2.2, C.umber);
      circle(g, h[0] + u[0] * 31, h[1] + u[1] * 31, 2.2);
      inkFill(g, C.butterHi, 1);
      R.frontArm(g, J);
    }
    return J;
  }
  const cheerPose = (k) => (pose) => mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), k);
  function box(g, x, y, w, h, fill, lw) {
    rr(g, x, y, w, h, 5);
    inkFill(g, fill || C.paper, lw || 1.5);
  }
  function parcel(g, cx, y, s, fill, alpha) {
    if (alpha <= 0.01) return 0;
    g.save();
    g.globalAlpha = alpha;
    const [t, z] = fit(g, s, 70, 8.5);
    const w = Math.max(30, R.tw(g, t, z) + 12);
    rr(g, cx - w / 2, y - 20, w, 20, 3);
    inkFill(g, fill || C.wood, 1.3);
    text(g, t, cx, y - 6.5, z, C.umber);
    g.restore();
    return w;
  }
  const xMark = (g, x, y, k) => {
    if (k <= 0.01) return;
    g.save(); g.translate(x, y); g.scale(k, k);
    circle(g, 0, 0, 7); inkFill(g, C.red, 1.2, C.redInk);
    ln(g, -3, -3, 3, 3, 1.6, C.redInk); ln(g, 3, -3, -3, 3, 1.6, C.redInk);
    g.restore();
  };


  /* ------------------------------------------------- extra props */
  /** A small server box with a load bar (0..1). */
  function server(g, x, y, w, h, name, load, down) {
    rr(g, x - w / 2, y - h, w, h, 4);
    inkFill(g, down ? '#e5e7eb' : C.paper, 1.4);
    if (name) label(g, name, x, y - h + 13, w - 8, 9, C.umber);
    for (let i = 0; i < 2; i++) { rr(g, x - w / 2 + 8, y - h + 20 + i * 9, w - 16, 5, 2); inkFill(g, C.chip, 0.9); }
    if (load != null) {
      rr(g, x - w / 2 + 8, y - 12, w - 16, 6, 3); inkFill(g, C.paper, 0.9);
      if (load > 0.02) { rr(g, x - w / 2 + 9, y - 11, Math.max(4, (w - 18) * load), 4, 2); inkFill(g, load > 0.7 ? C.redInk : load > 0.5 ? C.amber : C.greenInk, 0); }
    }
  }
  /** A sheet of paper with a title and grey lines. */
  function sheet(g, x, y, w, h, title, fill) {
    rr(g, x - w / 2, y - h, w, h, 3);
    inkFill(g, fill || C.paper, 1.3);
    if (title) label(g, title, x, y - h + 12, w - 8, 8.5, C.umber);
    for (let i = 0; i < Math.floor((h - 18) / 7); i++) ln(g, x - w / 2 + 6, y - h + 19 + i * 7, x + w / 2 - 6 - (i % 3) * 5, y - h + 19 + i * 7, 1.2, C.faint);
  }
  /** A padlock (k = scale 0..1), open when `open`. */
  function lock(g, x, y, k, open) {
    if (k <= 0.01) return;
    g.save(); g.translate(x, y); g.scale(k, k);
    g.beginPath(); g.arc(open ? 3 : 0, -6, 4.5, Math.PI, 0); g.lineWidth = 1.8; g.strokeStyle = C.ink; g.stroke();
    rr(g, -6, -6, 12, 10, 2); inkFill(g, open ? C.green : C.butterHi, 1.2);
    g.restore();
  }
  /** A cloud (storm when dark). */
  function cloud(g, x, y, a, dark) {
    if (a <= 0.01) return;
    g.save(); g.globalAlpha = a;
    for (const [dx, dy, r] of [[-14, 2, 11], [0, -6, 14], [15, 1, 11], [4, 6, 10]]) { circle(g, x + dx, y + dy, r); inkFill(g, dark ? '#9ca3af' : '#eef2f6', dark ? 0 : 1); }
    g.restore();
  }
  /** A tick badge or a cross badge. */
  const okBadge = (g, x, y, k) => R.tickBadge(g, x, y, k);
  /** Fade helper: draw fn with alpha. */
  function faded(g, a, fn) { if (a <= 0.01) return; g.save(); g.globalAlpha = Math.min(1, a); fn(); g.restore(); }
  /** A thrown item: pose bump toward a point plus the plane. */
  const throwPose = (aimLocal) => P({ hF: aimLocal, hB: [-4, -52], head: [10, -116], chest: [3, -90] });

  /** Fill the current path with no outline. */
  const fillOnly = (g, col) => { g.fillStyle = col; g.fill(); };
  /** A stick figure walking from x0 to x1 between times a and b (returns x and the gait). */
  const walk = (T, a, b, x0, x1) => R.walkSeg(T, a, b, x0, x1);

  window.STICK_KIT = { fillOnly, walk, GREEN, str, bump, fit, label, wrap, lines, REST, presenter, cheerPose, box, parcel, xMark, server, sheet, lock, cloud, okBadge, faded, throwPose };
})();
