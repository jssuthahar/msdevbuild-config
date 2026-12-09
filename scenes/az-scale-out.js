// Azure scalability: users pile in, one server turns red; the figure pulls the
// "scale out" lever, two more servers rise and the load spreads out green;
// when the rush is over the extra servers sink again (scale in).
// Load after stick.js. Use as <stick-scene scene="az-scale-out" play="view">.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, lerp, seg, breathe, pulse, lp, sparks, tickBadge, bubble, pill } = R;

  const SERVERS = [-150, -88, -26];
  const SH = 84; // server height
  const PIVOT = [74, -70];
  const UPA = -1.2, DNA = 0.9;
  const FX = 116, SX = -1; // figure stands right of the lever, facing left

  const loadCol = (l) => (l > 0.7 ? C.redInk : l > 0.5 ? C.amber : C.greenInk);

  function server(g, x, load, shake, name) {
    x += shake;
    rr(g, x - 26, -SH, 52, SH, 5);
    inkFill(g, C.paper, 1.5);
    text(g, name, x, -SH + 14, 9, C.umber);
    for (let i = 0; i < 3; i++) {
      rr(g, x - 18, -SH + 22 + i * 10, 36, 6, 2);
      inkFill(g, C.chip, 1);
      circle(g, x + 13, -SH + 25 + i * 10, 1.3);
      inkFill(g, load > 0.01 ? loadCol(load) : C.faint, 0.6);
    }
    text(g, `${Math.round(load * 100)}%`, x, -22, 8.5, C.muted);
    rr(g, x - 18, -16, 36, 7, 3);
    inkFill(g, C.paper, 1);
    if (load > 0.02) {
      rr(g, x - 17, -15, Math.max(5, 34 * load), 5, 2.5);
      inkFill(g, loadCol(load), 0);
    }
  }

  SC['az-scale-out'] = {
    dur: 8,
    width: 380,
    label: 'More users arrive and one server goes red. A person pulls the scale out lever, two more servers appear and the load drops to green on all three. When the users leave, the extra servers go away again.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const REST = P({ hF: [10, -58], hB: [-4, -53], head: [8, -116] });
      let pose = breathe(REST, t);
      let la = UPA, users = 120, l1 = 0.4, l2 = 0, l3 = 0, up2 = 0, up3 = 0, shake = 0, ticks = 0;
      let cheer = 0, sayOut = 0, sayIn = 0, burst = -1;
      const knobAt = (a) => [PIVOT[0] + Math.cos(a) * 30, PIVOT[1] + Math.sin(a) * 30];

      if (T < 0) {
        // Idle: a glance at the servers now and then; the load wobbles a little.
        const look = pulse(t, 6, 2.5, 1.8);
        pose.head = [8 + look * 4, -116 - look * 2];
        l1 = 0.4 + Math.sin(t * 0.9) * 0.03;
      } else {
        const rush = E.soft(seg(T, 0.1, 1.2)), calm = E.soft(seg(T, 5.0, 5.8));
        users = Math.round(lerp(120, 900, rush) - (900 - 120) * calm);
        const spread = E.soft(seg(T, 2.6, 3.3));
        l1 = lerp(lerp(0.4, 0.95, rush), 0.32, spread);
        l2 = l3 = 0.32 * spread;
        if (T > 5.0) {
          const k = E.soft(seg(T, 5.0, 5.8));
          l1 = lerp(0.32, 0.4, k);
          l2 = l3 = 0.32 * (1 - k);
        }
        shake = Math.sin(T * 40) * 1.3 * seg(T, 0.8, 1.2) * (1 - seg(T, 2.7, 3.1));
        up2 = E.out3(seg(T, 2.0, 2.5)) * (1 - E.in(seg(T, 5.7, 6.2)));
        up3 = E.out3(seg(T, 2.3, 2.8)) * (1 - E.in(seg(T, 5.9, 6.4)));
        ticks = seg(T, 3.3, 3.6) * (1 - seg(T, 4.8, 5.1));
        burst = seg(T, 3.3, 3.9);

        const hold = E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 1.9, 2.2)));
        la = T < 2.2 ? lerp(UPA, DNA, E.io(seg(T, 1.4, 1.85))) : lerp(DNA, UPA, E.out3(seg(T, 2.2, 2.5)));
        const lean = lerp(1, -0.6, E.soft(seg(T, 1.4, 1.8)));
        pose = mix(pose, P({ hF: lp(knobAt(T < 1.85 ? la : DNA), FX, 0, SX), hB: [-4, -53], head: [9 + lean * 7, -114 + Math.abs(lean) * 1.5], chest: [2 + lean * 6, -90] }), hold);
        cheer = E.back(seg(T, 3.3, 3.8)) * (1 - E.soft(seg(T, 4.3, 4.8)));
        pose = mix(pose, P({ hF: [10, -58], hB: [-6, -132], head: [6, -118] }), cheer); // back arm only: the front one stays clear of the lever
        sayOut = seg(T, 3.6, 3.8) * (1 - seg(T, 4.7, 4.9));
        sayIn = seg(T, 6.2, 6.4) * (1 - seg(T, 7.3, 7.5));
      }
      pose = legs(pose, 0, 0, { arms: false });

      // Users counter above the servers.
      pill(g, -88, -150, `users: ${users}`, users > 500 ? C.red : C.butterSoft, users > 500 ? C.redInk : C.umber, 9);

      // Servers: the first is always there, the other two rise out of the ground.
      server(g, SERVERS[0], l1, shake, 'VM 1');
      for (const [x, up, l, n] of [[SERVERS[1], up2, l2, 'VM 2'], [SERVERS[2], up3, l3, 'VM 3']]) {
        if (up <= 0.01) continue;
        g.save();
        g.beginPath();
        g.rect(x - 40, -200, 80, 200);
        g.clip();
        g.translate(0, (1 - up) * (SH + 6));
        server(g, x, l, 0, n);
        g.restore();
      }
      for (let i = 0; i < 3; i++) {
        if (i > 0 && (i === 1 ? up2 : up3) < 0.9) continue;
        tickBadge(g, SERVERS[i] + 22, -SH - 2, ticks);
      }

      // Control box with the lever on its right edge.
      rr(g, 24, -100, 50, 100, 6);
      inkFill(g, '#f4f4f2', 1.6);
      pill(g, 49, -112, 'scale out', C.butterSoft, C.umber, 9);
      for (let i = 0; i < 3; i++) {
        circle(g, 36 + i * 13, -86, 2.4);
        inkFill(g, T > 2.0 && T < 3.4 && Math.sin(T * 22 + i) > 0 ? C.butterHi : C.paper, 0.9);
      }
      words(g, 32, -62, 30, 3);
      rr(g, PIVOT[0] - 4, PIVOT[1] - 8, 8, 16, 2);
      inkFill(g, C.steel, 1.3);

      const J = fig(g, pose, FX, 0, { sx: SX, wave: S.wave, wt: S.wt });
      const kp = knobAt(la);
      ln(g, PIVOT[0], PIVOT[1], kp[0], kp[1], 3.4);
      circle(g, kp[0], kp[1], 5);
      inkFill(g, C.redInk, 1.2);
      if (J) R.frontArm(g, J);

      sparks(g, -88, -SH - 26, burst, 12, 8, C.greenInk);
      bubble(g, 92, -140, 'scale out!', sayOut, { tail: 14 });
      bubble(g, 92, -140, 'and back in', sayIn, { tail: 14 });
    },
  };

  function words(g, x, y, w, n) { R.words(g, x, y, w, n); }
})();
