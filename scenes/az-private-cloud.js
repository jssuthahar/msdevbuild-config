// Private cloud as a pool in your own garden: only your family gets through the
// gate, a stranger is turned away, and you clean the pool yourself.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, bubble, pill } = R;
  const { bump, faded, walk, xMark } = window.STICK_KIT;

  const GATE = -30, FX = 110;

  SC['az-private-cloud'] = {
    dur: 7.4,
    width: 400,
    label: 'A private cloud is like a pool in your own garden. A stranger at the gate is turned away; only your organisation uses it, and you look after it yourself.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let sx = -170, sPose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t + 1);
      let noK = 0, sAlpha = 0, net = 0, say = 0, sDir = 1;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116];
      } else {
        sAlpha = seg(T, 0.2, 0.5) * (1 - seg(T, 3.2, 3.6));
        const ws = T < 2.2 ? walk(T, 0.3, 1.4, -170, GATE - 40) : walk(T, 2.4, 3.4, GATE - 40, -170);
        sx = ws.x;
        if (T >= 2.2) sDir = -1;
        sPose = legs(sPose, ws.ph, ws.amp, { arms: false, stride: ws.stride });
        noK = E.back(seg(T, 1.5, 1.8)) * (1 - seg(T, 2.5, 2.8));
        const stop = bump(T, 1.3, 1.6, 2.2, 2.5);
        pose = mix(pose, P({ hF: [34, -100], hB: [-4, -52], head: [10, -116], chest: [3, -90] }), stop);
        net = bump(T, 3.8, 4.1, 5.4, 5.7);
        say = seg(T, 4.2, 4.4) * (1 - seg(T, 6.0, 6.2));
      }
      pose = legs(pose, 0, 0, { arms: false });
      if (T < 0) sPose = legs(sPose, 0, 0, { arms: false });

      // garden fence and gate
      for (let x = GATE - 8; x <= 196; x += 14) { if (x > GATE + 6) { ln(g, x, 0, x, -46, 2, C.umber); } }
      ln(g, GATE + 6, -36, 196, -36, 2, C.umber); ln(g, GATE + 6, -14, 196, -14, 2, C.umber);
      rr(g, GATE - 10, -52, 16, 52, 2); inkFill(g, C.wood, 1.4);
      pill(g, 80, -150, 'our company only', C.butterSoft, C.umber, 9.5);
      // pool
      rr(g, 20, -10, 110, 10, 4); inkFill(g, '#bfdbfe', 1.4);
      faded(g, sAlpha, () => fig(g, sPose, sx, 0, { sx: sDir, ink: '#9ca3af', far: '#d1d5db' }));
      xMark(g, GATE - 26, -130, noK);
      // the owner, cleaning with a net
      const J = fig(g, net > 0.05 ? mix(pose, P({ hF: [-20, -40], hB: [-8, -50], head: [4, -110], chest: [-2, -86] }), net) : pose, FX, 0, { sx: -1, wave: S.wave, wt: S.wt });
      if (J && J.w && J.w.handF && net > 0.05) {
        const h = J.w.handF;
        ln(g, h[0], h[1], h[0] - 26 - Math.sin(S.t * 5) * 6, -6, 2, C.umber);
      }
      faded(g, say, () => pill(g, 80, -126, 'you run it yourself', C.paper, C.ink, 9));
    },
  };
})();
