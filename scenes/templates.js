// Reusable lesson scenes: one drawing and motion per template, filled with a
// lesson's own words. Load after stick.js. StickScene.astro registers each use:
//   SCENES[id] = STICK_TPL[name](data)
// Templates: checklist, compare, flow, gate, router, stack, store, lever, belt.
// Every template fits its labels (shrinks to 7px, then truncates with …).
(function () {
  const R = window.RIG;
  const TPL = (window.STICK_TPL = window.STICK_TPL || {});
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, lp, sparks, bubble, pill, tick, tickBadge, plane, arcPt, stand } = R;
  const GREEN = '#dafbe1';
  const W = 400;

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

  /* ------------------------------------------------------- 1. checklist */
  // { title, items: [2..4] } : the presenter ticks each key point on a board.
  TPL.checklist = (d) => {
    const items = (d.items || []).slice(0, 4).map((s) => str(s, 70));
    const n = Math.max(1, items.length);
    const at = (i) => 0.6 + i * 1.2;
    const rowY = (i) => -128 + i * 24 + (4 - n) * 8;
    return {
      dur: at(n) + 2.4, width: W,
      label: `${str(d.title, 80)}: ${items.join('; ')}.`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        const out = T < 0 ? 0 : seg(T, this.dur - 0.6, this.dur - 0.1);
        stand(g, -170, 40, -34);
        box(g, -188, -176, 246, 142);
        label(g, str(d.title, 60), -65, -156, 226, 10.5, C.ink);
        ln(g, -176, -146, 46, -146, 1, C.faint);
        const aims = [];
        items.forEach((s, i) => {
          const y = rowY(i);
          rr(g, -176, y - 9, 12, 12, 2);
          inkFill(g, C.paper, 1.2);
          label(g, s, -156, y + 1, 196, 9.5, C.ink, 'left');
          const k = T < 0 ? 0 : seg(T, at(i), at(i) + 0.3) * (1 - out);
          if (k > 0) tick(g, -170, y - 3, k, 0.75, C.greenInk);
          if (T >= 0) aims.push([[-170, y - 3], bump(T, at(i) - 0.45, at(i), at(i) + 0.4, at(i) + 0.75)]);
        });
        const done = T < 0 ? 0 : seg(T, at(n), at(n) + 0.3) * (1 - out);
        presenter(g, S, 122, -1, aims, cheerPose(T < 0 ? 0 : bump(T, at(n), at(n) + 0.4, at(n) + 1.2, at(n) + 1.6)));
        tickBadge(g, 50, -172, done);
        if (T >= 0) sparks(g, 50, -172, seg(T, at(n), at(n) + 0.5), 14, 7, C.greenInk);
      },
    };
  };

  /* --------------------------------------------------------- 2. compare */
  // { a: {title, note}, b: {title, note}, pick: 'a'|'b'|'both'|'none', verdict }
  TPL.compare = (d) => {
    const A = d.a || {}, B = d.b || {};
    const pick = d.pick || 'none';
    const verdict = str(d.verdict, 30);
    const cards = [{ c: A, x: -188 }, { c: B, x: -64 }];
    const CW = 112;
    return {
      dur: 7, width: W,
      label: `${str(A.title)}: ${str(A.note, 90)}. ${str(B.title)}: ${str(B.note, 90)}.${verdict ? ` ${verdict}.` : ''}`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        const out = T < 0 ? 0 : seg(T, 6.4, 6.9);
        const hiA = T < 0 ? 0 : bump(T, 0.5, 0.8, 1.8, 2.0);
        const hiB = T < 0 ? 0 : bump(T, 2.0, 2.3, 3.3, 3.5);
        const decide = T < 0 ? 0 : seg(T, 3.7, 4.0) * (1 - out);
        cards.forEach(({ c, x }, i) => {
          const hi = i === 0 ? hiA : hiB;
          const chosen = pick === 'both' || (pick === 'a' && i === 0) || (pick === 'b' && i === 1);
          stand(g, x + 16, x + CW - 16, -40);
          box(g, x, -168, CW, 128, hi > 0.3 ? C.butterSoft : chosen && decide > 0.5 ? GREEN : C.paper, hi > 0.3 ? 2.2 : 1.5);
          lines(g, str(c.title, 40), x + CW / 2, -150, CW - 14, 10, C.umber, 2, 12);
          ln(g, x + 10, -132, x + CW - 10, -132, 1, C.faint);
          lines(g, str(c.note, 110), x + CW / 2, -96, CW - 14, 8.5, C.ink, 4, 12);
          if (chosen) tickBadge(g, x + CW - 6, -166, decide);
        });
        circle(g, -70, -104, 9);
        inkFill(g, C.paper, 1.2);
        text(g, 'vs', -70, -101, 8.5, C.muted);
        presenter(g, S, 120, -1, [[[-132, -110], hiA], [[-8, -110], hiB]], cheerPose(T < 0 ? 0 : bump(T, 3.8, 4.2, 5.2, 5.6) * (pick === 'none' ? 0 : 1)));
        if (verdict) bubble(g, 92, -146, verdict, T < 0 ? 0 : seg(T, 4.0, 4.2) * (1 - seg(T, 5.9, 6.1)), { tail: 20 });
      },
    };
  };

  /* ------------------------------------------------------------ 3. flow */
  // { steps: [2..5], item } : a parcel travels through each step in order.
  TPL.flow = (d) => {
    const steps = (d.steps || []).slice(0, 5).map((s) => str(s, 40));
    const n = Math.max(2, steps.length);
    const item = str(d.item || 'item', 24);
    const gap = 16, x0 = -118, x1 = 192;
    const w = Math.min(78, (x1 - x0 - gap * (n - 1)) / n);
    const cx = (i) => x0 + w / 2 + i * (w + gap) + ((x1 - x0) - (n * w + (n - 1) * gap)) / 2;
    const arrive = (i) => 1.3 + i * 0.95;
    const TOP = -104;
    return {
      dur: arrive(n - 1) + 2.6, width: W,
      label: `${item} goes through: ${steps.join(', then ')}.`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        const out = T < 0 ? 0 : seg(T, this.dur - 0.6, this.dur - 0.15);
        // shelf
        rr(g, x0 - 6, -50, x1 - x0 + 12, 6, 3);
        inkFill(g, C.wood, 1.3);
        ln(g, x0 + 10, -44, x0 + 6, 0, 2); ln(g, x1 - 10, -44, x1 - 6, 0, 2);
        steps.forEach((s, i) => {
          const lit = T < 0 ? 0 : seg(T, arrive(i), arrive(i) + 0.2) * (1 - out);
          box(g, cx(i) - w / 2, TOP + 4, w, 50, lit > 0.5 ? GREEN : C.paper);
          text(g, String(i + 1), cx(i) - w / 2 + 6, TOP + 15, 8, C.muted, 'left');
          lines(g, s, cx(i), TOP + 31, w - 10, 9, C.ink, 2, 11);
          if (i < n - 1) R.arrow(g, [[cx(i) + w / 2 + 2, TOP + 29], [cx(i + 1) - w / 2 - 2, TOP + 29]], { lw: 1.4, col: C.muted, head: 4 });
        });
        // the parcel: thrown in, then hops step to step
        let p = null;
        if (T >= 0) {
          const from = [-136, -20];
          if (T < arrive(0)) {
            const k = seg(T, 0.6, arrive(0));
            if (k > 0) p = arcPt(from, [cx(0), TOP + 4], 40, E.sm(k));
          } else {
            let i = 0;
            while (i < n - 1 && T >= arrive(i + 1)) i++;
            if (i < n - 1) {
              const k = seg(T, arrive(i + 1) - 0.55, arrive(i + 1));
              p = arcPt([cx(i), TOP + 4], [cx(i + 1), TOP + 4], 22, E.sm(k));
            } else p = [cx(n - 1), TOP + 4];
          }
        }
        const throwK = T < 0 ? 0 : bump(T, 0.15, 0.5, 0.7, 1.0);
        presenter(g, S, -172, 1, [[[cx(0), TOP], throwK]], cheerPose(T < 0 ? 0 : bump(T, arrive(n - 1), arrive(n - 1) + 0.4, arrive(n - 1) + 1.2, arrive(n - 1) + 1.6)));
        if (T < 0 || T < 0.6) parcel(g, -136, 0, item, C.wood, 1);
        if (p) parcel(g, p[0], p[1], item, C.butterSoft, 1 - out);
        const done = T < 0 ? 0 : seg(T, arrive(n - 1) + 0.1, arrive(n - 1) + 0.4) * (1 - out);
        tickBadge(g, cx(n - 1) + w / 2 - 4, TOP + 2, done);
        if (T >= 0) sparks(g, cx(n - 1), TOP - 22, seg(T, arrive(n - 1), arrive(n - 1) + 0.5), 14, 7, C.greenInk);
      },
    };
  };

  /* ------------------------------------------------------------ 4. gate */
  // { gate, good, bad, target } : a check turns the bad one away and lets the good one through.
  TPL.gate = (d) => {
    const gate = str(d.gate, 30), good = str(d.good, 24), bad = str(d.bad, 24), target = str(d.target, 24);
    const GX = 20, BY = -50, START = -165, STOP = -28, END = 120;
    return {
      dur: 7.2, width: W,
      label: `${gate} checks what comes in. ${bad} is refused; ${good} is allowed through to ${target}.`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        // belt
        rr(g, -192, BY, 330, 8, 4);
        inkFill(g, C.steel, 1.4);
        for (const lx of [-170, 120]) { ln(g, lx - 5, BY + 8, lx - 8, 0, 2); ln(g, lx + 5, BY + 8, lx + 8, 0, 2); }
        // target
        box(g, 146, -96, 50, 96, C.paper);
        lines(g, target, 171, -72, 42, 9, C.umber, 3, 11);
        let xb = START, ab = 0, xg = START, ag = 0, bar = 0, noK = 0, okK = 0, inK = 0;
        if (T >= 0) {
          ab = 1 - seg(T, 2.3, 2.8);
          xb = T < 1.9 ? START + (STOP - START) * E.soft(seg(T, 0.3, 1.3)) : STOP - (STOP - START) * E.soft(seg(T, 1.9, 2.8));
          noK = E.back(seg(T, 1.4, 1.7)) * ab;
          ag = seg(T, 2.5, 2.8) * (1 - seg(T, 6.2, 6.7));
          xg = T < 4.2 ? START + (STOP - START) * E.soft(seg(T, 2.6, 3.5)) : STOP + (END - STOP) * E.soft(seg(T, 4.2, 5.0));
          okK = E.back(seg(T, 3.7, 4.0)) * (1 - seg(T, 4.2, 4.4));
          bar = E.soft(seg(T, 3.9, 4.2)) * (1 - E.soft(seg(T, 5.4, 5.8)));
          inK = seg(T, 5.0, 5.3) * (1 - seg(T, 6.2, 6.7));
        }
        if (T < 0) { ab = 1; xb = START; }
        parcel(g, xb, BY, bad, C.red, ab);
        xMark(g, STOP, BY - 34, noK);
        parcel(g, xg, BY, good, C.wood, ag);
        if (okK > 0.01) tickBadge(g, STOP, BY - 34, okK);
        // gate posts, sign and barrier
        ln(g, GX - 4, 0, GX - 4, -130, 3); ln(g, GX + 22, 0, GX + 22, -130, 3);
        const ang = -bar * 1.35;
        ln(g, GX - 4, -74, GX - 4 - Math.cos(ang) * 46, -74 + Math.sin(ang) * 46, 4, C.redInk);
        pill(g, GX + 9, -142, gate, C.butterSoft, C.umber, 9.5);
        tickBadge(g, 190, -98, inK);
        const look = T < 0 ? 0 : Math.max(bump(T, 1.0, 1.3, 1.9, 2.2), bump(T, 3.3, 3.6, 4.2, 4.5));
        presenter(g, S, -104, 1, [[[STOP, BY - 14], look]]);
      },
    };
  };

  /* ---------------------------------------------------------- 5. router */
  // { hub, targets: [2..4], tags?: [one per target] } : the hub sends each request to its target.
  TPL.router = (d) => {
    const targets = (d.targets || []).slice(0, 4).map((s) => str(s, 30));
    const tags = (d.tags || []).map((s) => str(s, 18));
    const n = Math.max(2, targets.length);
    const hub = str(d.hub, 24);
    const FX = -70, BH = 84;
    const bw = Math.min(56, (190 - 4 - 8 * (n - 1)) / n);
    const tx = (i) => 4 + bw / 2 + i * (bw + 8);
    const send = (i) => 0.6 + i * 1.1;
    return {
      dur: send(n - 1) + 2.6, width: W,
      label: `${hub} sends each request to the right place: ${targets.map((t, i) => (tags[i] ? `${tags[i]} to ${t}` : t)).join(', ')}.`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        const out = T < 0 ? 0 : seg(T, this.dur - 0.7, this.dur - 0.2);
        targets.forEach((t, i) => {
          const got = T >= 0 && T > send(i) + 0.6 ? 1 - out : 0;
          box(g, tx(i) - bw / 2, -BH, bw, BH, got > 0.5 ? GREEN : C.paper);
          lines(g, t, tx(i), -BH + 22, bw - 8, 9, C.umber, 3, 11);
          tickBadge(g, tx(i) + bw / 2 - 4, -BH - 2, got);
        });
        const left = T < 0 ? n : n - targets.filter((_, i) => T >= send(i) - 0.1).length + Math.round(n * out);
        for (let i = 0; i < Math.min(n, left); i++) {
          const y = -14 - i * 13, x = -152 + (i % 2 ? 2 : -2);
          rr(g, x - 13, y, 26, 13, 2); inkFill(g, C.paper, 1.3);
          ln(g, x - 13, y, x, y + 7, 1, C.muted); ln(g, x + 13, y, x, y + 7, 1, C.muted);
        }
        text(g, 'requests', -152, -82, 9, C.muted);
        const aims = targets.map((_, i) => [[tx(i), -BH - 20], T < 0 ? 0 : bump(T, send(i) - 0.35, send(i), send(i) + 0.3, send(i) + 0.65)]);
        presenter(g, S, FX, 1, aims);
        label(g, hub, FX, 16, 110, 9.5, C.ink);
        targets.forEach((_, i) => {
          if (T < 0) return;
          const k = seg(T, send(i), send(i) + 0.6);
          if (k > 0 && k < 1) plane(g, [FX + 30, -112], [tx(i), -BH - 10], k, 18, 1);
          if (tags[i]) {
            const tk = bump(T, send(i) - 0.5, send(i) - 0.3, send(i) + 0.4, send(i) + 0.6);
            if (tk > 0.01) { g.save(); g.globalAlpha = tk; pill(g, FX + 40, -150, tags[i], C.butterSoft, C.umber, 9); g.restore(); }
          }
        });
      },
    };
  };

  /* ----------------------------------------------------------- 6. stack */
  // { title, layers: [2..5] top→bottom } : the stack is built from the bottom up.
  TPL.stack = (d) => {
    const layers = (d.layers || []).slice(0, 5).map((s) => str(s, 40));
    const n = Math.max(2, layers.length);
    const BW = 190, CX = -70, BHt = Math.min(26, 128 / n);
    const at = (k) => 0.6 + k * 0.9; // k-th block to land, bottom first
    const FILLS = ['#e0ecfb', '#e7f6ea', '#fdf0d5', '#f3e8fd', '#fde4e4'];
    return {
      dur: at(n) + 2.2, width: W,
      label: `${str(d.title, 80)}, from the top: ${layers.join(', ')}.`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        const clear = T < 0 ? 0 : seg(T, 0, 0.35);
        let aims = [];
        for (let k = 0; k < n; k++) {
          const i = n - 1 - k; // layer index (0 = top)
          const yb = -k * BHt;
          let a = 1, dy = 0;
          if (T >= 0) {
            const land = seg(T, at(k) - 0.45, at(k));
            a = T < 0.35 ? 1 - clear : land;
            dy = T < 0.35 ? 0 : -60 * (1 - E.out3(land));
            aims.push([[CX + BW / 2, yb - BHt / 2], bump(T, at(k) - 0.5, at(k) - 0.2, at(k) + 0.2, at(k) + 0.5)]);
          }
          if (a <= 0.01) continue;
          g.save();
          g.globalAlpha = a;
          rr(g, CX - BW / 2, yb - BHt + dy, BW, BHt - 2, 4);
          inkFill(g, FILLS[i % FILLS.length], 1.4);
          label(g, layers[i], CX, yb - BHt / 2 + 3.5 + dy, BW - 16, 9.5, C.ink);
          g.restore();
        }
        pill(g, CX, -n * BHt - 18, str(d.title, 40), C.butterSoft, C.umber, 9.5);
        presenter(g, S, 112, -1, aims, cheerPose(T < 0 ? 0 : bump(T, at(n), at(n) + 0.4, at(n) + 1.1, at(n) + 1.5)));
        const done = T < 0 ? 0 : seg(T, at(n - 1) + 0.2, at(n - 1) + 0.5) * (1 - seg(T, this.dur - 0.5, this.dur - 0.1));
        tickBadge(g, CX + BW / 2 - 2, -n * BHt - 4, done);
      },
    };
  };

  /* ----------------------------------------------------------- 7. store */
  // { box, item, op: 'put'|'both' } : put an item in a container (and get it back).
  TPL.store = (d) => {
    const name = str(d.box, 30), item = str(d.item, 24), both = d.op === 'both';
    const CX = -60, FX = 70, DY = -62;
    return {
      dur: both ? 7 : 5.6, width: W,
      label: `${item} is stored in ${name}${both ? ' and read back later' : ''}.`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        const open = T < 0 ? 0 : Math.max(bump(T, 0.4, 0.7, 1.5, 1.8), both ? bump(T, 3.0, 3.3, 4.1, 4.4) : 0);
        const inside = T >= 0 && T > 1.4 && (!both || T < 3.3) && T < this.dur - 0.4;
        box(g, CX - 50, -132, 100, 132, '#f4f4f2');
        pill(g, CX, -146, name, C.butterSoft, C.umber, 9.5);
        // drawer: slides out to the right toward the presenter
        const ox = open * 28;
        rr(g, CX - 40 + ox, DY - 22, 80, 34, 3);
        inkFill(g, C.paper, 1.4);
        rr(g, CX - 8 + ox, DY - 8, 16, 5, 2);
        inkFill(g, C.steel, 1);
        if (inside) label(g, item, CX + ox, DY + 7, 70, 8, C.muted);
        ln(g, CX - 40, -100, CX + 40, -100, 1, C.faint);
        ln(g, CX - 40, -24, CX + 40, -24, 1, C.faint);
        const k1 = T < 0 ? 0 : bump(T, 0.2, 0.5, 1.2, 1.5);
        const k2 = both && T >= 0 ? bump(T, 3.0, 3.3, 4.3, 4.6) : 0;
        const J = presenter(g, S, FX, -1, [[[CX + 30, DY - 10], k1], [[CX + 30, DY - 10], k2]]);
        const hand = J && J.w && J.w.handF ? J.w.handF : [FX - 12, -60];
        let card = null;
        if (T < 0 || T < 0.7) card = hand;
        else if (T < 1.4) card = arcPt(hand, [CX + ox, DY - 4], 30, E.sm(seg(T, 0.7, 1.4)));
        else if (both && T >= 3.4 && T < 4.2) card = arcPt([CX + ox, DY - 4], hand, 30, E.sm(seg(T, 3.4, 4.2)));
        else if (both && T >= 4.2) card = hand;
        else if (!both && T > this.dur - 0.5) card = hand;
        if (card) {
          const fade = !both && T > this.dur - 0.5 ? seg(T, this.dur - 0.5, this.dur - 0.1) : 1;
          parcel(g, card[0], card[1] + 6, item, C.butterSoft, fade);
        }
        const okK = T < 0 ? 0 : (both ? seg(T, 4.2, 4.5) : seg(T, 1.5, 1.8)) * (1 - seg(T, this.dur - 0.6, this.dur - 0.2));
        tickBadge(g, CX + 46, -130, okK);
        if (both) bubble(g, 42, -150, 'got it back', T < 0 ? 0 : seg(T, 4.3, 4.5) * (1 - seg(T, 5.8, 6.0)), { tail: 20 });
      },
    };
  };

  /* ----------------------------------------------------------- 8. lever */
  // { machine, from, to } : pulling the lever changes the setting from → to.
  TPL.lever = (d) => {
    const machine = str(d.machine, 30), from = str(d.from, 26), to = str(d.to, 26);
    const PIV = [28, -70], FX = 70, UPA = -1.2, DNA = 0.9;
    return {
      dur: 6.4, width: W,
      label: `${machine}: one pull changes ${from} to ${to}.`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        const knobAt = (a) => [PIV[0] + Math.cos(a) * 30, PIV[1] + Math.sin(a) * 30];
        let la = UPA, roll = 0, hold = 0;
        if (T >= 0) {
          hold = bump(T, 0.5, 0.9, 1.4, 1.7);
          la = T < 1.7 ? R.lerp(UPA, DNA, E.io(seg(T, 0.9, 1.35))) : R.lerp(DNA, UPA, E.out3(seg(T, 1.7, 2.0)));
          roll = E.out3(seg(T, 1.3, 2.3)) * (1 - E.soft(seg(T, 5.6, 6.2)));
        }
        box(g, -186, -150, 206, 150, '#f4f4f2', 1.6);
        pill(g, -83, -162, machine, C.butterSoft, C.umber, 9.5);
        for (let i = 0; i < 5; i++) {
          circle(g, -150 + i * 16, -128, 2.6);
          inkFill(g, T > 2.2 && T < 3.4 && Math.sin(T * 22 + i) > 0 ? C.butterHi : C.paper, 0.9);
        }
        box(g, -172, -110, 178, 44, C.paper, 1.4);
        g.save();
        rr(g, -171, -109, 176, 42, 4);
        g.clip();
        const y0 = -84;
        if (roll < 0.99) label(g, from, -83, y0 - roll * 40, 164, 11, C.ink);
        if (roll > 0.01) label(g, to, -83, y0 + (1 - roll) * 40, 164, 11, C.greenInk);
        g.restore();
        text(g, roll > 0.5 ? 'now' : 'before', -83, -52, 8.5, C.muted);
        rr(g, PIV[0] - 4, PIV[1] - 8, 8, 16, 2);
        inkFill(g, C.steel, 1.3);
        const kp = knobAt(la);
        const extra = (pose) => mix(pose, P({ hF: lp(knobAt(T < 1.4 ? la : DNA), FX, 0, -1), hB: [-4, -53], head: [12, -114], chest: [4, -90] }), hold);
        const J = presenter(g, S, FX, -1, [], (p) => cheerPose(T < 0 ? 0 : bump(T, 2.3, 2.7, 3.4, 3.8))(extra(p)));
        ln(g, PIV[0], PIV[1], kp[0], kp[1], 3.4);
        circle(g, kp[0], kp[1], 5);
        inkFill(g, C.redInk, 1.2);
        if (J) R.frontArm(g, J);
        tickBadge(g, 14, -146, T < 0 ? 0 : seg(T, 2.3, 2.6) * (1 - seg(T, 5.6, 6.0)));
        if (T >= 0) sparks(g, -83, -120, seg(T, 2.3, 2.9), 16, 7, C.greenInk);
      },
    };
  };

  /* ------------------------------------------------------------ 9. belt */
  // { items: [2..4], code, var, out } : a loop takes each item in turn. out may use {x}.
  TPL.belt = (d) => {
    const items = (d.items || []).slice(0, 4).map((s) => str(s, 14));
    const n = Math.max(2, items.length);
    const code = str(d.code || 'for x in items:', 30), v = str(d.var || 'x', 12), out = d.out ? str(d.out, 30) : '';
    const ROUND = 1.9, STATION = 50, FX = 22, BY = -58, CW = 46;
    const START = items.map((_, i) => -30 - i * 50);
    const off = (T) => items.reduce((s, _, k) => s + (k === 0 ? 80 : 50) * E.soft(seg(T, k * ROUND, k * ROUND + 0.6)), 0);
    return {
      dur: n * ROUND + 2.4, width: W,
      label: `${code} takes each item in turn: ${items.join(', ')}, then the loop ends.`,
      draw(g, S) {
        S.dur = this.dur;
        const T = S.on ? S.u * this.dur : -1;
        let cur = -1, o = 0, done = 0;
        const fadeOut = T < 0 ? 0 : seg(T, this.dur - 0.9, this.dur - 0.55);
        const fadeIn = T < 0 ? 0 : seg(T, this.dur - 0.55, this.dur - 0.1);
        const aims = [];
        const stamped = items.map(() => 0);
        if (T >= 0) {
          o = off(T);
          items.forEach((_, k) => {
            const s = k * ROUND;
            if (T >= s) cur = k;
            stamped[k] = seg(T, s + 0.9, s + 1.1);
            aims.push([[STATION + 8, BY - 26], bump(T, s + 0.45, s + 0.85, s + 1.05, s + 1.4)]);
          });
          done = seg(T, n * ROUND, n * ROUND + 0.2) * (1 - fadeOut);
        }
        pill(g, 118, -174, code, C.butterSoft, C.umber, 9);
        const vt = done > 0.5 ? 'loop done' : cur < 0 || fadeOut > 0.5 ? `${v} = ?` : `${v} = ${items[cur]}`;
        pill(g, 118, -150, vt, done > 0.5 ? GREEN : C.paper, done > 0.5 ? C.greenInk : C.ink, 9);
        if (out) {
          box(g, -188, -182, 124, 74);
          ln(g, -188, -168, -64, -168, 1.2);
          text(g, 'output', -126, -172, 8.5, C.muted);
          items.forEach((it, i) => {
            const k = T < 0 ? 0 : seg(T, i * ROUND + 1.0, i * ROUND + 1.3) * (1 - fadeOut);
            if (k <= 0.01 || i > 3) return;
            g.save(); g.globalAlpha = k;
            label(g, out.replace(/\{x\}/g, it), -180, -153 + i * 13, 110, 8.5, C.ink, 'left');
            g.restore();
          });
        }
        rr(g, -182, BY, 364, 10, 5);
        inkFill(g, C.steel, 1.5);
        for (const lx of [-160, 160]) { ln(g, lx - 6, BY + 10, lx - 10, 0, 2); ln(g, lx + 6, BY + 10, lx + 10, 0, 2); }
        items.forEach((it, i) => {
          const draw = (x, st, a) => {
            if (a <= 0.01) return;
            g.save(); g.globalAlpha = a;
            rr(g, x - CW / 2, BY - 26, CW, 26, 3);
            inkFill(g, st > 0 ? GREEN : C.wood, 1.4);
            label(g, it, x, BY - 9, CW - 8, 9, C.umber);
            if (st > 0) tick(g, x + CW / 2 - 7, BY - 19, st, 0.7, C.greenInk);
            g.restore();
          };
          if (T < 0) draw(START[i], 0, 1);
          else { draw(START[i] + o, stamped[i], 1 - fadeOut); draw(START[i], 0, fadeIn); }
        });
        presenter(g, S, FX, 1, aims, cheerPose(T < 0 ? 0 : bump(T, n * ROUND, n * ROUND + 0.4, n * ROUND + 1.0, n * ROUND + 1.4)));
      },
    };
  };
})();
