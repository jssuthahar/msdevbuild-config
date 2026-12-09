// Cloud pricing models as bowling: every game the figure rolls, the board adds
// the cost under each plan. Pay-as-you-go is full price, a reservation (season
// pass) is cheaper, a spot lane is cheapest but you can be bumped.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, bubble } = R;
  const { bump, faded } = window.STICK_KIT;

  const PLANS = [['Pay-as-you-go', 10], ['Reservation', 4], ['Spot', 2]];
  const GAMES = [0.4, 2.0, 3.6];
  const FX = -150;

  SC['az-pricing'] = {
    dur: 7.2,
    width: 400,
    label: 'Bowling as cloud pricing. After each game the board adds the cost: pay-as-you-go costs the most, a reservation costs less, and spot is cheapest but you can be bumped off the lane.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let games = 0, ball = null, pins = 0, bumped = 0, out = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116];
      } else {
        out = seg(T, 6.6, 7.1);
        GAMES.forEach((s) => {
          const swing = bump(T, s, s + 0.25, s + 0.4, s + 0.7);
          pose = mix(pose, P({ hF: [30, -40], hB: [-14, -60], head: [14, -108], chest: [8, -86] }), swing);
          const k = seg(T, s + 0.35, s + 1.15);
          if (k > 0 && k < 1) ball = [FX + 30 + k * 150, -8];
          if (T > s + 1.15) games++;
          if (T > s + 1.15 && T < s + 1.6) pins = 1;
        });
        bumped = seg(T, 5.0, 5.2) * (1 - out);
      }
      pose = legs(pose, 0, 0, { arms: false });

      // lane and pins
      rr(g, FX + 20, -4, 176, 6, 3); inkFill(g, C.wood, 1.2);
      for (let i = 0; i < 3; i++) {
        const x = FX + 180 + i * 6, tilt = pins ? 0.6 + i * 0.3 : 0;
        g.save(); g.translate(x, -4); g.rotate(tilt);
        rr(g, -2.5, -18, 5, 18, 2.5); inkFill(g, C.paper, 1.1); g.restore();
      }
      if (ball) { circle(g, ball[0], ball[1], 6); inkFill(g, '#374151', 1); }
      // the board
      rr(g, -60, -176, 196, 96, 5); inkFill(g, C.paper, 1.5);
      text(g, `games played: ${Math.round(games * (1 - out))}`, 38, -160, 9.5, C.ink);
      PLANS.forEach(([name, price], i) => {
        const y = -138 + i * 20;
        text(g, name, -48, y, 9.5, C.umber, 'left');
        const cost = Math.round(games * (1 - out)) * price;
        text(g, `$${cost}`, 120, y, 10, i === 1 ? C.greenInk : C.ink, 'right');
      });
      faded(g, bumped, () => text(g, 'bumped once!', 84, -96, 8.5, C.redInk, 'right'));
      fig(g, pose, FX, 0, { sx: 1, wave: S.wave, wt: S.wt });
      bubble(g, 4, -60, 'steady use: reserve', T < 0 ? 0 : seg(T, 5.4, 5.6) * (1 - out), { tail: -40 });
    },
  };
})();
