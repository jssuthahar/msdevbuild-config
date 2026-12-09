// Why companies use the cloud: rent chairs for the party instead of buying 200
// and storing them all year. The days tick by; on party day the rental van
// drops chairs off, and they go back the next morning. Paid: 1 day.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, bubble, pill, arcPt, sparks } = R;
  const { bump, faded } = window.STICK_KIT;

  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat: party', 'Sun'];
  const SEATS = [-40, 0, 40, 80];
  const VAN = 152;
  const FX = -140;

  function chair(g, x, a) {
    faded(g, a, () => {
      ln(g, x - 8, 0, x - 8, -22, 2); ln(g, x + 8, 0, x + 8, -22, 2);
      rr(g, x - 10, -24, 20, 4, 2); inkFill(g, C.wood, 1.2);
      ln(g, x + 8, -24, x + 8, -46, 2); ln(g, x - 2, -46, x + 9, -46, 2);
    });
  }

  SC['az-why-cloud'] = {
    dur: 8,
    width: 400,
    label: 'Instead of buying 200 chairs and storing them all year, rent them for the party day. The van drops chairs off on Saturday and takes them back on Sunday. You pay for one day.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let day = 0, seats = 0, party = 0, paid = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116];
      } else {
        day = Math.min(6, Math.floor(T / 0.45));
        if (T > 2.7) day = 5;
        if (T > 5.6) day = 6;
        seats = E.out3(seg(T, 3.0, 4.0)) * (1 - E.sm(seg(T, 5.6, 6.4)));
        party = seg(T, 3.9, 4.1) * (1 - seg(T, 5.4, 5.6));
        paid = seg(T, 6.4, 6.6) * (1 - seg(T, 7.5, 7.8));
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), bump(T, 4.0, 4.4, 5.0, 5.4));
      }
      pose = legs(pose, 0, 0, { arms: false });

      pill(g, -140, -170, T < 0 ? 'Mon' : DAYS[day], day === 5 ? C.butterSoft : C.paper, day === 5 ? C.umber : C.ink, 10);
      // party table
      rr(g, -52, -40, 144, 6, 3);
      inkFill(g, C.paper, 1.4);
      ln(g, -44, -34, -46, 0, 2); ln(g, 84, -34, 86, 0, 2);
      // rental van
      rr(g, VAN - 34, -70, 54, 56, 4);
      inkFill(g, C.paper, 1.5);
      rr(g, VAN + 20, -52, 26, 38, 4);
      inkFill(g, C.sky, 1.4);
      circle(g, VAN - 18, -12, 8); circle(g, VAN + 30, -12, 8);
      inkFill(g, '#374151', 1);
      text(g, 'rent-a-chair', VAN - 7, -42, 8, C.umber);
      SEATS.forEach((x, i) => {
        const k = Math.max(0, Math.min(1, seats * 1.4 - i * 0.13));
        if (k <= 0.01) return;
        const [cx, cy] = arcPt([VAN - 10, -60], [x, 0], 46, k);
        g.save(); g.translate(cx - x, cy); chair(g, x, Math.min(1, k * 2)); g.restore();
      });
      if (T >= 0) sparks(g, 20, -90, seg(T, 4.0, 4.6), 18, 9, C.amber);
      fig(g, pose, FX, 0, { sx: 1, wave: S.wave, wt: S.wt });
      faded(g, party, () => pill(g, 20, -118, 'party!', C.butterSoft, C.umber, 10));
      bubble(g, -96, -150, 'paid for 1 day, not 365', paid, { tail: -40 });
    },
  };
})();
