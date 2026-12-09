// SaaS: pizza delivery. No ingredients, no oven, no washing up: the pizza
// arrives at the door ready to eat. The figure opens the box and eats.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, arcPt } = R;
  const { bump, faded, walk, xMark } = window.STICK_KIT;

  const DOOR = 40, FX = -20;

  SC['az-saas'] = {
    dur: 7,
    width: 400,
    label: 'SaaS is like pizza delivery. You do not buy ingredients, own an oven or wash up: the pizza arrives ready to eat. The software is ready to use.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let cx = 200, carry = 0, box = 0, open = 0, eat = 0, out = 0, cDir = -1;
      let cPose = breathe(P({ hF: [22, -72], hB: [18, -70], head: [8, -116], hang: 0 }), S.t + 2);
      if (T < 0) { const l = pulse(S.t, 6, 2.5, 1.6); pose.head = [8 + l * 4, -116]; } else {
        out = seg(T, 6.4, 6.9);
        const ws = T < 2.0 ? walk(T, 0.2, 1.4, 200, DOOR + 46) : walk(T, 2.2, 3.4, DOOR + 46, 200);
        cx = ws.x; cDir = T < 2.0 ? -1 : 1;
        cPose = legs(cPose, ws.ph, ws.amp, { arms: false, stride: ws.stride });
        carry = T < 1.6 ? 1 : 0;
        box = E.sm(seg(T, 1.5, 2.1));
        pose = mix(pose, P({ hF: [34, -76], hB: [-4, -52], head: [12, -112], chest: [4, -88] }), bump(T, 1.3, 1.6, 2.0, 2.3));
        open = seg(T, 2.6, 3.0) * (1 - out);
        eat = bump(T, 3.2, 3.5, 5.6, 5.9);
        pose = mix(pose, P({ hF: [14, -98], hB: [-4, -52], head: [10, -114] }), eat);
      }
      if (T < 0) cPose = legs(cPose, 0, 0, { arms: false });
      else if (T >= 3.4) cPose = legs(cPose, 0, 0, { arms: false });
      pose = legs(pose, 0, 0, { arms: false });

      // the door
      rr(g, DOOR - 2, -120, 28, 120, 3); inkFill(g, C.wood, 1.5);
      circle(g, DOOR + 4, -60, 2); inkFill(g, C.ink, 0);
      // things you do not need
      [['ingredients', -170], ['oven', -130], ['washing up', -90]].forEach(([t, x], i) => {
        text(g, t, x, -150 + i * 0, 8.5, C.muted);
        xMark(g, x, -132, T < 0 ? 1 : 1 - out * 0);
      });
      // the courier and the box
      faded(g, T < 0 || T > 3.4 ? 0 : seg(T, 0, 0.3) * (1 - seg(T, 3.1, 3.4)), () => fig(g, cPose, cx, 0, { sx: cDir, ink: '#d97757', far: '#e8b7a3' }));
      const bp = T < 0 ? null : carry ? [cx - 14, -74] : arcPt([DOOR + 30, -74], [FX + 28, -60], 26, box);
      if (bp && out < 0.99) {
        faded(g, 1 - out, () => {
          rr(g, bp[0] - 16, bp[1] - 6, 32, 8, 2); inkFill(g, C.wood, 1.3);
          if (open > 0.5 && !carry) { circle(g, bp[0], bp[1] - 10, 10); inkFill(g, '#fdba74', 1.2, C.amber); for (let i = 0; i < 4; i++) { circle(g, bp[0] - 5 + (i % 2) * 9, bp[1] - 13 + Math.floor(i / 2) * 6, 1.8); inkFill(g, C.redInk, 0); } }
        });
      }
      fig(g, pose, FX, 0, { sx: 1, wave: S.wave, wt: S.wt });
      faded(g, open * (1 - out), () => pill(g, -40, -170, 'ready to use: just sign in', '#dafbe1', C.greenInk, 9.5));
    },
  };
})();
