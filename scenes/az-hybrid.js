// Hybrid cloud: your favourite (secret) books stay on the shelf at home; when
// you need more, you borrow them from the public library. Both work together.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, pill, arcPt } = R;
  const { bump, faded, lock } = window.STICK_KIT;

  const HOME = -140, LIB = 130, FX = -10;
  const COLS = ['#e0ecfb', '#e7f6ea', '#fdf0d5', '#f3e8fd', '#fde4e4'];

  function book(g, x, y, col, h) { rr(g, x - 5, y - h, 10, h, 1.5); inkFill(g, col, 1.1); }

  SC['az-hybrid'] = {
    dur: 7.4,
    width: 400,
    label: 'Hybrid cloud: the secret books stay on the shelf at home (on-premises), and extra books are borrowed from the public library (the cloud). Both are used together.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let lk = 0, borrow = 0, say = 0, out = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116];
      } else {
        out = seg(T, 6.6, 7.1);
        const pHome = bump(T, 0.4, 0.7, 1.6, 1.9), pLib = bump(T, 2.2, 2.5, 3.4, 3.7);
        pose = mix(pose, P({ hF: [-30, -100], hB: [-4, -52], head: [-2, -116], chest: [-2, -90] }), 0);
        pose = mix(pose, P({ hF: [34, -104], hB: [-4, -52], head: [10, -116], chest: [3, -90] }), pLib);
        lk = E.back(seg(T, 0.6, 0.9)) * (1 - out);
        borrow = E.sm(seg(T, 2.6, 3.6)) * (1 - out);
        say = seg(T, 4.0, 4.2) * (1 - seg(T, 6.0, 6.2));
        void pHome;
      }
      pose = legs(pose, 0, 0, { arms: false });

      // home shelf
      rr(g, HOME - 50, -96, 100, 96, 4); inkFill(g, '#fbf7ef', 1.5);
      ln(g, HOME - 50, -50, HOME + 50, -50, 2, C.umber);
      text(g, 'home (on-premises)', HOME, -104, 8.5, C.umber);
      for (let i = 0; i < 5; i++) book(g, HOME - 36 + i * 12, -52, COLS[i], 30 + (i % 2) * 4);
      for (let i = 0; i < 3; i++) book(g, HOME - 36 + i * 12, -2, COLS[i + 2], 28);
      lock(g, HOME + 30, -60, lk, false);
      // library
      rr(g, LIB - 58, -120, 116, 120, 4); inkFill(g, C.paper, 1.6);
      ln(g, LIB - 66, -120, LIB, -146, 2); ln(g, LIB, -146, LIB + 66, -120, 2);
      text(g, 'library (cloud)', LIB, -126, 8.5, C.umber);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
        const taken = r === 1 && (i === 2 || i === 3) && borrow > 0.02;
        if (!taken) book(g, LIB - 42 + i * 14, -82 + r * 34, COLS[(i + r) % 5], 26);
      }
      // borrowed books fly to the reading table
      rr(g, 20, -46, 60, 5, 2); inkFill(g, C.wood, 1.2);
      ln(g, 26, -41, 24, 0, 2); ln(g, 74, -41, 76, 0, 2);
      [0, 1].forEach((i) => {
        if (borrow <= 0.02) return;
        const p = arcPt([LIB - 14 + i * 14, -48], [40 + i * 16, -46], 40, borrow);
        book(g, p[0], p[1], COLS[(i + 3) % 5], 26);
      });
      fig(g, pose, FX, 0, { sx: 1, wave: S.wave, wt: S.wt });
      faded(g, say, () => pill(g, 0, -160, 'keep some at home, borrow the rest', C.sky, C.ink, 9.5));
    },
  };
})();
