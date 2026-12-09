// What is Microsoft Azure: a shop that lends you computers, storage, networks
// and AI. The figure borrows a VM and storage, uses them, then hands them back.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, pill, arcPt } = R;
  const { bump, faded, label } = window.STICK_KIT;

  const ITEMS = [
    { name: 'VMs', x: -150, y: -104, col: '#e0ecfb' },
    { name: 'Storage', x: -92, y: -104, col: '#e7f6ea' },
    { name: 'Network', x: -150, y: -50, col: '#fdf0d5' },
    { name: 'AI', x: -92, y: -50, col: '#f3e8fd' },
  ];
  const DESK = [[88, -52], [140, -52]];
  const FX = 30;

  function item(g, x, y, it) {
    rr(g, x - 24, y - 26, 48, 26, 4);
    inkFill(g, it.col, 1.3);
    label(g, it.name, x, y - 9, 42, 9, C.ink);
  }

  SC['az-azure-shop'] = {
    dur: 7.4,
    width: 400,
    label: 'Azure is like a shop that lends you VMs, storage, networks and AI. A person borrows a VM and storage for their app, uses them, then gives them back.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let k0 = 0, k1 = 0, using = 0, say = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116 + look];
      } else {
        const p0 = bump(T, 0.3, 0.6, 1.0, 1.3), p1 = bump(T, 1.3, 1.6, 2.0, 2.3);
        pose = mix(pose, P({ hF: [32, -104], hB: [-4, -52], head: [10, -116], chest: [3, -90] }), Math.max(p0, p1));
        k0 = E.sm(seg(T, 0.6, 1.3)) * (1 - E.sm(seg(T, 5.0, 5.7)));
        k1 = E.sm(seg(T, 1.6, 2.3)) * (1 - E.sm(seg(T, 5.3, 6.0)));
        using = seg(T, 2.4, 2.6) * (1 - seg(T, 4.6, 4.8));
        say = seg(T, 4.8, 5.0) * (1 - seg(T, 6.3, 6.5));
        const cheer = bump(T, 2.5, 2.9, 3.6, 4.0);
        pose = mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), cheer);
      }
      pose = legs(pose, 0, 0, { arms: false });

      // the shop shelves
      pill(g, -121, -150, 'Azure', C.sky, C.ink, 10);
      rr(g, -184, -136, 126, 136, 4);
      inkFill(g, C.wood, 1.5);
      rr(g, -178, -130, 114, 124, 3);
      inkFill(g, '#fbf7ef', 1);
      ln(g, -178, -78, -64, -78, 2.4, C.umber);
      ITEMS.forEach((it, i) => {
        const k = i === 0 ? k0 : i === 1 ? k1 : 0;
        if (k < 0.99) faded(g, 1, () => item(g, it.x, it.y, it));
        if (k > 0.01) {
          const [x, y] = arcPt([it.x, it.y], DESK[i], 50, k);
          item(g, x, y, it);
        }
      });
      // your app's desk
      rr(g, 60, -52, 110, 6, 3);
      inkFill(g, C.wood, 1.3);
      ln(g, 68, -46, 66, 0, 2); ln(g, 162, -46, 164, 0, 2);
      text(g, 'your app', 115, -30, 9, C.muted);
      faded(g, using, () => pill(g, 115, -110, 'running: pay per hour', '#dafbe1', C.greenInk, 9));

      fig(g, pose, FX, 0, { sx: -1, wave: S.wave, wt: S.wt });
      bubble(g, 40, -150, 'done: give it back', say, { tail: -10 });
    },
  };
})();
