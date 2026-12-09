// Python for loop: crates ride a conveyor belt past the figure one at a time.
// For each one the variable label shows the current item, the figure stamps it
// and "I like <fruit>" prints on the output board. After the last item the loop ends.
// Load after stick.js. Use as <stick-scene scene="py-for-loop" play="view">.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, lp, sparks, bubble, pill, tick } = R;

  const FRUITS = ['apple', 'mango', 'kiwi'];
  const START = [-30, -80, -130]; // idle x of each crate: the first item is nearest the figure
  const STEP = [80, 50, 50]; // belt travel before each round
  const ROUND = 2.2;
  const STATION = 50;
  const FX = 22; // figure stands in front of the belt (like a counter), facing right
  const BELT = { x0: -180, x1: 182, y: -58 };
  const CW = 44, CH = 26;
  const GREEN = '#dafbe1';

  const off = (T) => STEP.reduce((s, d, k) => s + d * E.soft(seg(T, k * ROUND, k * ROUND + 0.7)), 0);
  const stampedAt = (k) => k * ROUND + 1.05;

  function crate(g, x, name, stamped, alpha) {
    if (alpha <= 0.01) return;
    g.save();
    g.globalAlpha = alpha;
    rr(g, x - CW / 2, BELT.y - CH, CW, CH, 3);
    inkFill(g, stamped > 0 ? GREEN : C.wood, 1.4);
    text(g, `"${name}"`, x, BELT.y - 9, 9, C.umber);
    if (stamped > 0) tick(g, x + CW / 2 - 7, BELT.y - CH + 7, stamped, 0.7, C.greenInk);
    g.restore();
  }

  function belt(g, moving) {
    for (const lx of [BELT.x0 + 20, BELT.x1 - 20]) {
      ln(g, lx - 6, BELT.y + 10, lx - 10, 0, 2);
      ln(g, lx + 6, BELT.y + 10, lx + 10, 0, 2);
    }
    rr(g, BELT.x0, BELT.y, BELT.x1 - BELT.x0, 10, 5);
    inkFill(g, C.steel, 1.5);
    for (let x = BELT.x0 + 8; x < BELT.x1 - 4; x += 18) {
      circle(g, x, BELT.y + 5, 2.6);
      inkFill(g, C.paper, 0.9);
      const a = moving * 3;
      ln(g, x, BELT.y + 5, x + Math.cos(a) * 2.4, BELT.y + 5 + Math.sin(a) * 2.4, 0.9);
    }
  }

  function board(g, lines, alpha) {
    rr(g, -186, -182, 118, 74, 5);
    inkFill(g, C.paper, 1.5);
    ln(g, -186, -168, -68, -168, 1.2);
    text(g, 'output', -127, -172, 8.5, C.muted);
    g.save();
    for (let i = 0; i < 3; i++) {
      const k = lines[i] * alpha;
      if (k <= 0.01) continue;
      g.globalAlpha = k;
      text(g, `I like ${FRUITS[i]}`, -178, -152 + i * 15, 9, C.ink, 'left');
    }
    g.restore();
  }

  SC['py-for-loop'] = {
    dur: 8.4,
    width: 380,
    label: 'A for loop: three crates, apple, mango and kiwi, ride a belt past a person one at a time. For each one the fruit variable changes, the person stamps it and "I like" plus the fruit prints on the output board. After the last crate the loop is done.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const REST = P({ hF: [12, -62], hB: [-4, -52], head: [8, -116] });
      const PREP = P({ hF: [20, -112], hB: [-4, -52], head: [9, -114] });
      let pose = breathe(REST, t);
      let o = 0, cur = -1, lines = [0, 0, 0], stamped = [0, 0, 0], doneK = 0, cheer = 0, out = 0, inn = 0, moving = 0;

      if (T < 0) {
        const look = pulse(t, 6, 2.5, 1.6);
        pose.head = [8 + look * 3, -116 + look * 2];
      } else {
        o = off(T);
        moving = o / 10;
        for (let k = 0; k < 3; k++) {
          const s = k * ROUND;
          if (T >= s) cur = k;
          const a = E.soft(seg(T, s + 0.5, s + 0.85));
          const h = E.in(seg(T, s + 0.85, s + 1.05));
          const b = E.soft(seg(T, s + 1.2, s + 1.6));
          pose = mix(pose, PREP, a * (1 - b));
          pose = mix(pose, P({ hF: lp([STATION + 8, BELT.y - CH - 6], FX, 0, 1), hB: [-4, -52], head: [11, -112], chest: [4, -89] }), h * (1 - b));
          stamped[k] = seg(T, stampedAt(k), stampedAt(k) + 0.25);
          lines[k] = seg(T, s + 1.1, s + 1.4);
        }
        doneK = seg(T, 6.7, 6.9);
        cheer = E.back(seg(T, 6.7, 7.1)) * (1 - E.soft(seg(T, 7.3, 7.6)));
        pose = mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), cheer);
        out = seg(T, 7.5, 7.85); // results fade out...
        inn = seg(T, 7.85, 8.35); // ...and the crates are back in the queue
      }
      pose = legs(pose, 0, 0, { arms: false });

      // Code and the loop variable.
      pill(g, 118, -174, 'for fruit in fruits:', C.butterSoft, C.umber, 9);
      const done = doneK > 0.5 && out < 0.5;
      const varText = done ? 'loop done' : cur < 0 || out >= 0.5 ? 'fruit = ?' : `fruit = "${FRUITS[cur]}"`;
      pill(g, 118, -150, varText, done ? GREEN : C.paper, done ? C.greenInk : C.ink, 9);
      if (done) tick(g, 160, -150, 1, 0.6, C.greenInk);

      board(g, lines, 1 - out);

      belt(g, moving);
      for (let i = 0; i < 3; i++) {
        if (T < 0) { crate(g, START[i], FRUITS[i], 0, 1); continue; }
        crate(g, START[i] + o, FRUITS[i], stamped[i], 1 - out);
        crate(g, START[i], FRUITS[i], 0, inn);
      }
      // The figure stands in front of the belt, holding a rubber stamp; crates pass behind it.
      const J = fig(g, pose, FX, 0, { sx: 1, wave: S.wave, wt: S.wt });
      if (J && J.w && J.w.handF) {
        const [hx, hy] = J.w.handF;
        rr(g, hx - 6, hy + 1, 12, 7, 2);
        inkFill(g, C.butterHi, 1.2);
        R.frontArm(g, J);
      }
      for (let k = 0; k < 3; k++) if (T >= 0) sparks(g, STATION + 14, BELT.y - CH - 4, seg(T, stampedAt(k), stampedAt(k) + 0.4), 12, 6, C.greenInk);
      bubble(g, -14, -128, 'list empty: done!', seg(T, 6.9, 7.1) * (1 - seg(T, 7.9, 8.1)), { tail: 30 });
    },
  };
})();
