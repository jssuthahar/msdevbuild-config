// Public cloud as a public swimming pool: the pool company runs it, many people
// swim in their own lanes. The figure pays at the booth and gets a lane.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, bubble, pill } = R;
  const { bump, faded, walk } = window.STICK_KIT;

  const POOL = { x: -16, w: 156, y: -40 };
  const LANES = ['Company A', 'you', 'Company C'];

  function swimmer(g, x, y, col, t) {
    circle(g, x, y, 6); inkFill(g, col, 0);
    const a = Math.sin(t * 6) * 6;
    ln(g, x + 5, y + 1, x + 14, y - 4 + a * 0.3, 2.4, col);
  }

  SC['az-public-cloud'] = {
    dur: 7,
    width: 400,
    label: 'The public cloud is like a public swimming pool. The pool company runs everything; many customers swim at once, each in their own lane. A person pays at the booth and gets a lane.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let x = -165, inLane = 0, pay = 0, say = 0, out = 0, show = 1;
      const t = S.t;
      if (T < 0) {
        const look = pulse(t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116];
      } else {
        out = seg(T, 6.4, 6.9);
        const ws = walk(T, 0.3, 1.3, -165, -70);
        x = ws.x;
        pose = legs(pose, ws.ph, ws.amp, { arms: false, stride: ws.stride });
        pay = bump(T, 1.4, 1.7, 2.0, 2.3);
        pose = mix(pose, P({ hF: [30, -90], hB: [-4, -52], head: [10, -114], chest: [3, -90] }), pay);
        show = out > 0 ? out : 1 - seg(T, 2.4, 2.7);
        if (out > 0) { x = -165; pose = legs(breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), t), 0, 0, { arms: false }); }
        inLane = seg(T, 2.6, 2.9) * (1 - out);
        say = seg(T, 3.4, 3.6) * (1 - seg(T, 5.6, 5.8));
      }
      if (T < 0) pose = legs(pose, 0, 0, { arms: false });

      // booth
      rr(g, -48, -96, 30, 96, 4); inkFill(g, C.butterSoft, 1.4);
      text(g, 'entry', -33, -80, 8.5, C.umber);
      // pool with lanes
      rr(g, POOL.x, POOL.y, POOL.w, 40, 4); inkFill(g, '#bfdbfe', 1.5);
      for (let i = 1; i < 3; i++) ln(g, POOL.x + 4, POOL.y + i * 13.3, POOL.x + POOL.w - 4, POOL.y + i * 13.3, 1, '#60a5fa');
      LANES.forEach((name, i) => {
        const y = POOL.y + 7 + i * 13.3;
        text(g, name, POOL.x + POOL.w + 4, y + 3, 8, i === 1 ? C.umber : C.muted, 'left');
        if (i === 1) faded(g, inLane, () => swimmer(g, POOL.x + 30 + inLane * 60 + Math.sin(t) * 6, y, C.ink, t));
        else swimmer(g, POOL.x + 30 + ((t * 18 + i * 70) % 110), y, i === 0 ? '#3d7a8c' : '#d97757', t + i);
      });
      // lifeguard chair: the provider
      ln(g, 52, -40, 52, -96, 2); ln(g, 74, -40, 74, -96, 2);
      rr(g, 48, -100, 30, 6, 2); inkFill(g, C.paper, 1.2);
      text(g, "pool company", 63, -108, 8.5, C.muted);

      faded(g, show, () => fig(g, pose, x, 0, { sx: 1, wave: S.wave, wt: S.wt }));
      faded(g, say, () => pill(g, 80, -150, 'shared pool, your own lane', C.sky, C.ink, 9.5));
    },
  };
})();
