// What is cloud computing: like electricity. Plug in a lamp, the meter counts;
// at a party more lamps go on and it counts faster; unplug and it stops. You
// pay only for the units you used.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, lp, bubble, pill, poly } = R;
  const { bump, faded } = window.STICK_KIT;

  const FX = -30, SOCKET = [2, -60];
  const LAMPS = [72, 122, 172];
  const ON = [[0.9, 5.3], [2.75, 4.8], [3.05, 4.8]]; // [on, off] per lamp
  const units = (T) => Math.round(ON.reduce((s, [a, b]) => s + Math.max(0, Math.min(T, b) - a), 0) * 2.2);

  function lamp(g, x, on) {
    ln(g, x, -40, x, -78, 2);
    if (on > 0.01) faded(g, on * 0.7, () => { circle(g, x, -76, 16); g.fillStyle = C.butterSoft; g.fill(); });
    poly(g, [[x - 13, -78], [x + 13, -78], [x + 8, -96], [x - 8, -96]], true);
    inkFill(g, on > 0.5 ? C.butterHi : C.paper, 1.4);
  }

  SC['az-cloud-power'] = {
    dur: 7.6,
    width: 400,
    label: 'Cloud computing is like electricity. A person plugs in a lamp and the meter counts. At a party more lamps go on and the meter counts faster. When they are switched off the meter stops, and you pay only for the units used.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      const on = LAMPS.map(() => 0);
      let n = 0, reset = 0, party = 0, bill = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116 + look];
      } else {
        const plug = bump(T, 0.3, 0.7, 1.0, 1.3) + bump(T, 4.9, 5.2, 5.4, 5.7);
        pose = mix(pose, P({ hF: lp(SOCKET, FX, 0, 1), hB: [-4, -52], head: [11, -112], chest: [4, -89] }), Math.min(1, plug));
        const point = bump(T, 2.4, 2.7, 3.1, 3.4);
        pose = mix(pose, P({ hF: [34, -104], hB: [-4, -52], head: [10, -116], chest: [3, -90] }), point);
        ON.forEach(([a, b], i) => { on[i] = seg(T, a, a + 0.15) * (1 - seg(T, b, b + 0.15)); });
        reset = seg(T, 6.9, 7.4);
        n = Math.round(units(T) * (1 - reset));
        party = seg(T, 2.2, 2.4) * (1 - seg(T, 4.6, 4.8));
        bill = seg(T, 5.6, 5.8) * (1 - seg(T, 6.8, 7.0));
      }
      pose = legs(pose, 0, 0, { arms: false });

      // the meter
      ln(g, -128, 0, -128, -96, 3);
      rr(g, -158, -142, 60, 46, 5);
      inkFill(g, C.paper, 1.5);
      text(g, 'meter', -128, -128, 8.5, C.muted);
      rr(g, -150, -122, 44, 18, 3);
      inkFill(g, '#1f2937', 1);
      text(g, String(n).padStart(3, '0'), -128, -108.5, 11, '#fde68a');
      // socket on a post and the table
      ln(g, SOCKET[0], 0, SOCKET[0], -52, 3);
      rr(g, SOCKET[0] - 8, -70, 16, 18, 3);
      inkFill(g, C.paper, 1.3);
      circle(g, SOCKET[0] - 3, -61, 1.4); inkFill(g, C.ink, 0);
      circle(g, SOCKET[0] + 3, -61, 1.4); inkFill(g, C.ink, 0);
      rr(g, 48, -42, 146, 6, 3);
      inkFill(g, C.wood, 1.3);
      ln(g, 56, -36, 54, 0, 2); ln(g, 186, -36, 188, 0, 2);
      if (on[0] > 0.01 || T < 0) {
        g.beginPath(); g.moveTo(SOCKET[0] + 6, -58); g.quadraticCurveTo(30, -20, 60, -42);
        g.lineWidth = 1.6; g.strokeStyle = C.ink; g.globalAlpha = T < 0 ? 0 : Math.max(on[0], 0.001); g.stroke(); g.globalAlpha = 1;
      }
      LAMPS.forEach((x, i) => lamp(g, x, on[i]));

      fig(g, pose, FX, 0, { sx: 1, wave: S.wave, wt: S.wt });
      faded(g, party, () => pill(g, 122, -128, 'party: 3 lamps on', C.butterSoft, C.umber, 9));
      bubble(g, -128, -152, `you pay for ${units(5.7)} units`, bill, { tail: 0 });
    },
  };
})();
