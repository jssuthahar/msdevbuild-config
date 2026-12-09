// CapEx vs OpEx: the months tick by. CapEx pays a tall stack of coins up front
// in month 1; OpEx pays one small coin each month for what is used.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, bubble, pill } = R;
  const { bump, faded } = window.STICK_KIT;

  const COLS = [{ x: -120, name: 'CapEx: buy servers' }, { x: 40, name: 'OpEx: pay as you go' }];
  const MONTHS = 6, STEP = 0.7, T0 = 0.6;
  const FX = 150;

  function coin(g, x, y) {
    g.beginPath(); g.ellipse(x, y, 11, 4, 0, 0, Math.PI * 2);
    inkFill(g, C.butterHi, 1.1, C.umber);
  }

  SC['az-capex-opex'] = {
    dur: T0 + MONTHS * STEP + 2.4,
    width: 400,
    label: 'CapEx pays a big stack of money up front in the first month. OpEx pays a small amount every month, only for what is used.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let month = 0, capex = 0, opex = 0, say = 0, out = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116];
      } else {
        out = seg(T, this.dur - 0.6, this.dur - 0.1);
        month = Math.min(MONTHS, Math.floor((T - T0) / STEP) + 1);
        if (T < T0) month = 0;
        capex = month >= 1 ? 10 * E.out3(seg(T, T0, T0 + 0.5)) : 0;
        opex = Math.max(0, month) * 1;
        say = seg(T, T0 + MONTHS * STEP + 0.2, T0 + MONTHS * STEP + 0.4) * (1 - out);
        const p1 = bump(T, T0 - 0.2, T0 + 0.1, T0 + 0.7, T0 + 1.0), p2 = bump(T, T0 + 1.6, T0 + 1.9, T0 + 3.0, T0 + 3.3);
        pose = mix(pose, P({ hF: [36, -100], hB: [-4, -52], head: [10, -116], chest: [3, -90] }), Math.max(p1, p2));
      }
      pose = legs(pose, 0, 0, { arms: false });

      pill(g, -40, -176, `month ${month}`, C.paper, C.ink, 10);
      COLS.forEach((col, i) => {
        text(g, col.name, col.x, 16, 9, C.ink);
        ln(g, col.x - 40, 0, col.x + 40, 0, 1.2, C.faint);
        const n = i === 0 ? Math.round(capex) : opex;
        faded(g, 1 - out, () => { for (let k = 0; k < n; k++) coin(g, col.x, -4 - k * 9); });
        if (i === 1) for (let m = 1; m <= Math.min(month, MONTHS); m++) faded(g, 1 - out, () => text(g, `m${m}`, col.x + 32, -2 - (m - 1) * 9, 7.5, C.muted, 'left'));
      });
      faded(g, (T >= T0 && T < T0 + 1.5 ? 1 : 0) * (1 - out), () => pill(g, -120, -120, 'all at once', C.red, C.redInk, 9));
      fig(g, pose, FX, 0, { sx: -1, wave: S.wave, wt: S.wt });
      bubble(g, 96, -150, 'cloud = OpEx', say, { tail: 40 });
    },
  };
})();
