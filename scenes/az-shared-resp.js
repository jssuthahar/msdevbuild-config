// Shared responsibility: a school sleepover in a hotel. The hotel (Microsoft)
// locks the building and runs the alarms; the teacher checks who is in which
// room (identity); you look after your own bag (your data).
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, text, seg, breathe, pulse, pill, sparks } = R;
  const { bump, faded, lock } = window.STICK_KIT;

  const FX = 120;
  const ROWS = [['building, power, guards', 'Microsoft', '#e0ecfb', 0.4], ['rooms and who is in them', 'shared', '#fdf0d5', 1.8], ['your bag: data and access', 'you, always', '#fde4e4', 3.2]];

  SC['az-shared-resp'] = {
    dur: 7,
    width: 400,
    label: 'Shared responsibility is like a hotel sleepover. The hotel (Microsoft) secures the building; some things are shared; and you always look after your own bag: your data and who can access it.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      const k = [0, 0, 0];
      let hug = 0, out = 0;
      if (T < 0) { const l = pulse(S.t, 6, 2.5, 1.6); pose.head = [8 + l * 4, -116]; } else {
        out = seg(T, 6.4, 6.9);
        ROWS.forEach((r, i) => { k[i] = seg(T, r[3], r[3] + 0.3) * (1 - out); pose = mix(pose, P({ hF: [36, -110 + i * 26], hB: [-4, -52], head: [10, -114], chest: [3, -90] }), bump(T, r[3] - 0.2, r[3] + 0.1, r[3] + 0.8, r[3] + 1.1)); });
        hug = bump(T, 4.4, 4.8, 5.8, 6.2);
        pose = mix(pose, P({ hF: [18, -66], hB: [12, -64], head: [10, -112], hang: 0 }), hug);
      }
      pose = legs(pose, 0, 0, { arms: false });
      ROWS.forEach(([what, who, col], i) => {
        const y = -150 + i * 44;
        rr(g, -180, y, 230, 36, 5); inkFill(g, k[i] > 0.5 ? col : C.paper, 1.4);
        text(g, what, -170, y + 15, 9.5, C.ink, 'left');
        faded(g, k[i], () => text(g, who, 40, y + 28, 9, i === 2 ? C.redInk : C.umber, 'right'));
      });
      // your bag, held
      rr(g, FX - 44, -40, 30, 24, 5); inkFill(g, '#fde4e4', 1.4);
      text(g, 'data', FX - 29, -24, 8, C.redInk);
      lock(g, FX - 29, -42, T < 0 ? 0.6 : 0.6 + hug * 0.6, false);
      if (T >= 0) sparks(g, FX - 29, -50, seg(T, 4.8, 5.3), 12, 6, C.greenInk);
      fig(g, pose, FX, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };
})();
