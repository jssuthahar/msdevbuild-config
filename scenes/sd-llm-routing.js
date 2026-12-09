// LLM gateway routing: a traffic cop (the gateway) sends each request to the
// first backend in priority order that can take it. PTU fills up, the next
// request spills to PAYG East; East's breaker trips, the next fails over to Sweden.
// Load after stick.js. Use as <stick-scene scene="sd-llm-routing" play="view">.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, lp, sparks, bubble, pill, plane } = R;

  const BACKENDS = [
    { x: 40, name: 'PTU' },
    { x: 100, name: 'PAYG East' },
    { x: 160, name: 'Sweden' },
  ];
  const CAP = 3;
  const SENDS = [0.5, 1.5, 2.5, 3.5, 4.6]; // when each request is thrown
  const TARGET = [0, 0, 0, 1, 2];
  const TRIP = 4.1; // East's breaker trips
  const FX = -70; // the cop, facing right
  const FROM = [FX + 30, -112];
  const PILE = -152; // waiting requests
  const BH = 84;
  const GREEN = '#dafbe1';

  function backend(g, b, lit, full, down, flash) {
    const { x, name } = b;
    rr(g, x - 27, -BH, 54, BH, 5);
    inkFill(g, down > 0.5 ? C.red : flash > 0 ? GREEN : C.paper, 1.5);
    text(g, name, x, -BH + 15, 9, C.umber);
    for (let i = 0; i < CAP; i++) {
      rr(g, x - 19 + i * 13, -52, 11, 11, 2);
      inkFill(g, i < lit ? (full ? C.amber : C.greenInk) : C.chip, 1);
    }
    const label = down > 0.5 ? 'down' : full ? 'full' : 'ok';
    text(g, label, x, -22, 9, down > 0.5 ? C.redInk : full ? C.amber : C.greenInk);
    if (down > 0.01) {
      g.save();
      g.translate(x + 24, -BH + 2);
      g.scale(down, down);
      circle(g, 0, 0, 7);
      inkFill(g, C.red, 1.2, C.redInk);
      ln(g, -3, -3, 3, 3, 1.6, C.redInk);
      ln(g, 3, -3, -3, 3, 1.6, C.redInk);
      g.restore();
    }
  }

  SC['sd-llm-routing'] = {
    dur: 8.4,
    width: 400,
    label: 'An LLM gateway as a traffic cop. It sends requests to the PTU backend first until it is full, then spills the next request to pay-as-you-go East. When East goes down, the next request fails over to Sweden.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const REST = P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
      let pose = breathe(REST, t);
      const lit = [0, 0, 0];
      let down = 0, drain = 0, sayFull = 0, sayFail = 0;
      const flights = [];

      if (T < 0) {
        const look = pulse(t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116 - look * 2];
      } else {
        drain = E.soft(seg(T, 6.6, 7.4));
        SENDS.forEach((s, k) => {
          const b = BACKENDS[TARGET[k]];
          const up = E.soft(seg(T, s - 0.35, s)) * (1 - E.soft(seg(T, s + 0.35, s + 0.75)));
          // point the throwing arm toward the chosen backend: higher for the near one, flatter for the far one
          const aim = [26 + TARGET[k] * 6, -108 + TARGET[k] * 10];
          pose = mix(pose, P({ hF: aim, hB: [-4, -52], head: [10, -116], chest: [3, -90] }), up);
          const fly = seg(T, s, s + 0.6);
          if (fly > 0 && fly < 1) flights.push([b.x, fly]);
          if (T >= s + 0.6) lit[TARGET[k]]++;
        });
        down = E.back(seg(T, TRIP, TRIP + 0.3)) * (1 - E.soft(seg(T, 6.8, 7.3)));
        sayFull = seg(T, 3.0, 3.2) * (1 - seg(T, 3.9, 4.1));
        sayFail = seg(T, 4.3, 4.5) * (1 - seg(T, 5.6, 5.8));
      }
      pose = legs(pose, 0, 0, { arms: false });

      pill(g, 100, -156, 'priority: 1 → 2 → 3', C.butterSoft, C.umber, 9);
      for (let i = 0; i < 3; i++) {
        const n = Math.round(lit[i] * (1 - drain));
        const hit = T >= 0 ? SENDS.some((s, k) => TARGET[k] === i && T > s + 0.6 && T < s + 0.9) : false;
        backend(g, BACKENDS[i], n, i === 0 && n >= CAP, i === 1 ? down : 0, hit ? 1 : 0);
        text(g, String(i + 1), BACKENDS[i].x - 22, -BH - 5, 8.5, C.muted, 'left');
      }

      // Requests waiting at the gateway: one leaves the pile with each throw.
      const sent = T < 0 ? 0 : SENDS.filter((s) => T >= s - 0.1).length;
      const left = T < 0 ? SENDS.length : Math.round(SENDS.length - sent + sent * E.soft(seg(T, 7.4, 8.2)));
      for (let i = 0; i < left; i++) {
        const y = -14 - i * 13, x = PILE + (i % 2 ? 2 : -2);
        rr(g, x - 13, y, 26, 13, 2);
        inkFill(g, C.paper, 1.3);
        ln(g, x - 13, y, x, y + 7, 1, C.muted);
        ln(g, x + 13, y, x, y + 7, 1, C.muted);
      }
      text(g, `requests: ${left}`, PILE, -90, 9, C.muted);
      text(g, 'gateway', FX, 16, 9, C.muted);
      fig(g, pose, FX, 0, { sx: 1, hat: true, wave: S.wave, wt: S.wt });

      for (const [x, k] of flights) plane(g, FROM, [x, -BH - 10], k, 16, 1);
      SENDS.forEach((s, k) => { if (T >= 0) sparks(g, BACKENDS[TARGET[k]].x, -BH - 8, seg(T, s + 0.6, s + 0.95), 10, 6, C.greenInk); });
      bubble(g, FX + 50, -150, 'PTU full: spill', sayFull, { tail: -40 });
      bubble(g, FX + 50, -150, 'East down: failover', sayFail, { tail: -40 });
    },
  };
})();
