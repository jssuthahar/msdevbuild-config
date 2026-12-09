// IaaS: renting an empty flat. The landlord (provider) owns the building,
// walls and pipes and fixes the roof; the tenant moves in their own furniture
// (OS, apps, data).
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, text, seg, breathe, pulse, pill, arcPt, poly } = R;
  const { bump, faded } = window.STICK_KIT;

  const FX = 150;
  const ITEMS = [['OS', '#e0ecfb', -110], ['apps', '#e7f6ea', -60], ['data', '#fdf0d5', -10]];

  SC['az-iaas'] = {
    dur: 7.4,
    width: 400,
    label: 'IaaS is like renting an empty flat. The provider owns the building, walls and pipes and fixes the roof. You move in your own operating system, apps and data.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      const k = [0, 0, 0];
      let leak = 0, fixed = 0, out = 0;
      if (T < 0) { const l = pulse(S.t, 6, 2.5, 1.6); pose.head = [8 + l * 4, -116]; } else {
        out = seg(T, 6.8, 7.3);
        ITEMS.forEach((_, i) => {
          const s = 0.4 + i * 0.9;
          pose = mix(pose, P({ hF: [34, -96], hB: [-4, -52], head: [10, -114], chest: [3, -90] }), bump(T, s, s + 0.3, s + 0.6, s + 0.9));
          k[i] = E.sm(seg(T, s + 0.3, s + 0.9)) * (1 - out);
        });
        leak = seg(T, 3.6, 3.8) * (1 - seg(T, 4.8, 5.0));
        fixed = seg(T, 4.8, 5.0) * (1 - out);
      }
      pose = legs(pose, 0, 0, { arms: false });

      // the building (provider)
      rr(g, -150, -116, 180, 116, 4); inkFill(g, '#f4f4f2', 1.6);
      poly(g, [[-160, -116], [-60, -152], [40, -116]], true); inkFill(g, C.wood, 1.5);
      text(g, 'provider: building, walls, pipes', -60, -100, 8.5, C.umber);
      ln(g, -150, -40, 30, -40, 1, C.faint);
      ITEMS.forEach(([name, col, x], i) => {
        if (k[i] <= 0.01) return;
        const p = arcPt([FX - 20, -70], [x, -40], 40, k[i]);
        rr(g, p[0] - 20, p[1] - 22, 40, 22, 3); inkFill(g, col, 1.3);
        text(g, name, p[0], p[1] - 8, 9, C.ink);
      });
      text(g, 'you: everything inside', -60, -14, 8.5, C.muted);
      if (leak > 0.01) faded(g, leak, () => { for (let i = 0; i < 3; i++) { R.circle(g, -40, -112 + ((S.t * 60 + i * 12) % 34), 2); g.fillStyle = '#60a5fa'; g.fill(); } });
      faded(g, fixed, () => pill(g, -60, -164, 'roof leak: the provider fixes it', '#dafbe1', C.greenInk, 9));
      fig(g, pose, FX, 0, { sx: -1, wave: S.wave, wt: S.wt });
    },
  };
})();
