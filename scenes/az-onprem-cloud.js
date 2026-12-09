// On-premises vs cloud: the company's own server room needs a hardware refresh
// (money out). The figure moves the app up into the cloud instead; the server
// room is switched off and the cloud just bills monthly.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, pill, arcPt, sparks } = R;
  const { bump, faded, server, cloud } = window.STICK_KIT;

  const ROOM = -120, CLOUD = [110, -132];
  const FX = -24;

  SC['az-onprem-cloud'] = {
    dur: 7.6,
    width: 400,
    label: 'On-premises, a company buys and refreshes its own servers. The person moves the app to the cloud instead; the server room is switched off and the cloud charges monthly for what is used.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let old = 0, move = 0, off = 0, bill = 0, warn = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 - look * 6, -116];
      } else {
        warn = seg(T, 0.5, 0.7) * (1 - seg(T, 2.4, 2.6));
        old = seg(T, 0.5, 1.2);
        const point = bump(T, 2.2, 2.5, 3.6, 3.9);
        pose = mix(pose, P({ hF: [36, -112], hB: [-4, -52], head: [10, -118], chest: [3, -90] }), point);
        move = E.sm(seg(T, 2.5, 3.6)) * (1 - seg(T, 7.0, 7.4));
        off = seg(T, 3.8, 4.4) * (1 - seg(T, 7.0, 7.4));
        bill = seg(T, 4.6, 4.8) * (1 - seg(T, 6.6, 6.8));
        old *= 1 - seg(T, 7.0, 7.4);
      }
      pose = legs(pose, 0, 0, { arms: false });

      // the company's server room
      faded(g, 1 - off * 0.55, () => {
        rr(g, ROOM - 60, -112, 120, 112, 5);
        inkFill(g, '#f4f4f2', 1.6);
        text(g, 'our server room', ROOM, -98, 9, C.umber);
        server(g, ROOM - 26, 0, 40, 76, 'rack 1', null, old > 0.5);
        server(g, ROOM + 26, 0, 40, 76, 'rack 2', null, old > 0.5);
      });
      faded(g, warn, () => pill(g, ROOM, -132, 'refresh: buy new servers $$$', C.red, C.redInk, 9));
      faded(g, off, () => pill(g, ROOM, -132, 'switched off', C.paper, C.muted, 9));
      // the cloud
      cloud(g, CLOUD[0], CLOUD[1], 1, false);
      cloud(g, CLOUD[0] + 34, CLOUD[1] + 6, 1, false);
      text(g, 'cloud', CLOUD[0] + 16, CLOUD[1] + 2, 9, C.muted);
      // the app box
      const at = arcPt([ROOM, -122 + 10], [CLOUD[0] + 16, CLOUD[1] - 14], 50, move);
      rr(g, at[0] - 20, at[1] - 12, 40, 18, 3);
      inkFill(g, C.butterSoft, 1.3);
      text(g, 'app', at[0], at[1] + 1, 9, C.umber);
      if (T >= 0) sparks(g, CLOUD[0] + 16, CLOUD[1] - 20, seg(T, 3.6, 4.2), 14, 7, C.greenInk);
      faded(g, bill, () => pill(g, CLOUD[0] + 16, CLOUD[1] + 36, 'pay monthly for use', '#dafbe1', C.greenInk, 9));

      fig(g, pose, FX, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };
})();
