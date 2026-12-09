// PaaS: a school science lab that is already set up. The technician (the
// provider) has checked the benches, gas and microscopes; the student just
// walks in and does the experiment (your app).
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, poly } = R;
  const { bump, faded, walk } = window.STICK_KIT;

  const BENCH = 40;

  SC['az-paas'] = {
    dur: 7,
    width: 400,
    label: 'PaaS is like a science lab that is already set up and checked. You walk in and just do your experiment: you bring the app, the platform is ready.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let x = -150, bubbles = 0, done = 0, out = 0;
      if (T < 0) { const l = pulse(S.t, 6, 2.5, 1.6); pose.head = [8 + l * 4, -116]; pose = legs(pose, 0, 0, { arms: false }); } else {
        out = seg(T, 6.4, 6.9);
        const ws = T < 3.5 ? walk(T, 0.3, 1.4, -150, BENCH - 40) : walk(T, 5.6, 6.6, BENCH - 40, -150);
        x = ws.x;
        const mixK = bump(T, 1.6, 1.9, 3.3, 3.6);
        pose = mix(pose, P({ hF: [30, -70], hB: [16, -66], head: [12, -110], chest: [4, -88], hang: 0 }), mixK);
        pose = legs(pose, ws.ph, ws.amp, { arms: false, stride: ws.stride });
        bubbles = seg(T, 2.0, 2.2) * (1 - seg(T, 4.4, 4.8));
        done = seg(T, 3.4, 3.6) * (1 - out);
      }
      const back = T > 5.5 && T < 6.65;

      // the lab bench, ready
      rr(g, BENCH - 10, -46, 130, 8, 3); inkFill(g, C.steel, 1.4);
      ln(g, BENCH, -38, BENCH - 2, 0, 2.2); ln(g, BENCH + 110, -38, BENCH + 112, 0, 2.2);
      ln(g, BENCH + 80, -46, BENCH + 80, -80, 2); ln(g, BENCH + 80, -80, BENCH + 94, -80, 2);
      rr(g, BENCH + 70, -100, 20, 14, 3); inkFill(g, C.paper, 1.2);
      text(g, 'microscope', BENCH + 84, -106, 7.5, C.muted);
      poly(g, [[BENCH + 6, -46], [BENCH + 26, -46], [BENCH + 20, -64], [BENCH + 20, -76], [BENCH + 12, -76], [BENCH + 12, -64]], true);
      inkFill(g, '#bbf7d0', 1.3);
      if (bubbles > 0.01) faded(g, bubbles, () => { for (let i = 0; i < 4; i++) circle(g, BENCH + 16 + Math.sin(S.t * 4 + i) * 4, -80 - ((S.t * 30 + i * 9) % 30), 2.4), inkFill(g, C.paper, 1); });
      pill(g, BENCH + 55, -150, 'ready: benches, gas, kit checked', C.sky, C.ink, 9);
      text(g, 'set up by the technician (provider)', BENCH + 55, -132, 8, C.muted);
      if (T >= 0) sparks(g, BENCH + 16, -90, seg(T, 3.4, 3.9), 12, 6, C.greenInk);
      faded(g, done, () => pill(g, -100, -150, 'you just did the experiment', '#dafbe1', C.greenInk, 9));
      fig(g, pose, x, 0, { sx: back ? -1 : 1, wave: S.wave, wt: S.wt });
    },
  };
})();
