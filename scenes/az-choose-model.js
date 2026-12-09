// Choosing IaaS, PaaS or SaaS: four ways to get pizza. As the presenter moves
// along from home-made to delivery, the "you do" bar shrinks and the
// "provider does" bar grows: more convenience, less control.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill } = R;
  const { bump, faded, walk } = window.STICK_KIT;

  const OPTS = [['On-prem', 'make at home', 1.0], ['IaaS', 'take and bake', 0.7], ['PaaS', 'dine in', 0.4], ['SaaS', 'delivery', 0.1]];
  const X = (i) => -130 + i * 86;

  SC['az-choose-model'] = {
    dur: 8,
    width: 400,
    label: 'Four ways to get pizza: make it at home, take and bake, dine in, or delivery. Moving from on-premises to IaaS, PaaS and SaaS, you do less and the provider does more: more convenience, less control.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let x = X(0) - 30, at = 0, out = 0;
      if (T < 0) { const l = pulse(S.t, 6, 2.5, 1.6); pose.head = [8 + l * 4, -116]; pose = legs(pose, 0, 0, { arms: false }); } else {
        out = seg(T, 7.3, 7.8);
        let ws = null;
        for (let i = 1; i < 4; i++) if (T >= 0.6 + (i - 1) * 1.8 && T < 0.6 + i * 1.8) ws = walk(T, 0.6 + (i - 1) * 1.8, 1.6 + (i - 1) * 1.8, X(i - 1) - 30, X(i) - 30);
        const done = [1, 2, 3].filter((i) => T >= 1.6 + (i - 1) * 1.8).length;
        x = X(done) - 30;
        if (ws) { x = ws.x; pose = legs(pose, ws.ph, ws.amp, { arms: false, stride: ws.stride }); } else pose = legs(pose, 0, 0, { arms: false });
        at = Math.max(0, Math.min(3, (x - (X(0) - 30)) / 86));
      }
      const back = false;
      const fadeA = T < 0 ? 1 : T < 7.0 ? 1 : T < 7.35 ? 1 - seg(T, 7.0, 7.35) : seg(T, 7.45, 7.9);
      if (T >= 7.4) { x = X(0) - 30; at = 0; }
      OPTS.forEach(([name, how, you], i) => {
        const hi = Math.max(0, 1 - Math.abs(at - i) * 1.5);
        rr(g, X(i) - 34, -190, 68, 66, 5); inkFill(g, hi > 0.4 ? C.butterSoft : C.paper, hi > 0.4 ? 2 : 1.4);
        text(g, name, X(i), -175, 10, C.umber);
        text(g, how, X(i), -162, 8, C.muted);
        // bars: you (dark) vs provider (green)
        rr(g, X(i) - 24, -152, 48, 10, 3); inkFill(g, C.paper, 1);
        rr(g, X(i) - 23, -151, 46 * you, 8, 2); inkFill(g, '#374151', 0);
        rr(g, X(i) - 23 + 46 * you, -151, 46 * (1 - you), 8, 2); inkFill(g, C.greenInk, 0);
        circle(g, X(i), -133, 6); inkFill(g, '#fdba74', 1.1, C.amber);
      });
      text(g, 'dark = you do it    green = provider does it', 0, 16, 8.5, C.muted);
      faded(g, T < 0 ? 0 : seg(T, 6.0, 6.2) * (1 - out), () => pill(g, -70, -106, 'more convenience, less control', C.sky, C.ink, 9));
      faded(g, fadeA, () => fig(g, pose, x, 0, { sx: back ? -1 : 1, wave: S.wave, wt: S.wt }));
    },
  };
})();
