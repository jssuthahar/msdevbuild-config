// Consumption-based model: a water meter. In June the tap runs a lot and the
// meter climbs; July is a holiday and the tap is off, so the bill is tiny.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, bubble, pill } = R;
  const { bump, faded } = window.STICK_KIT;

  const FX = 70, TAP = [24, -112];
  const RUN = [[0.8, 3.0], [4.7, 4.9]]; // tap open in June, a short splash in July
  const litres = (T, upTo) => Math.round(RUN.reduce((s, [a, b]) => s + Math.max(0, Math.min(T, b, upTo ?? 99) - a), 0) * 55);

  SC['az-consumption'] = {
    dur: 7.4,
    width: 400,
    label: 'A water meter counts every litre. In June the tap runs a lot and the bill is high; in July, a holiday month, the tap stays off and the bill is tiny.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let month = 'June', l = 0, flow = 0, b1 = 0, b2 = 0, out = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 3, -116];
      } else {
        out = seg(T, 6.8, 7.3);
        month = T < 3.6 ? 'June' : 'July (holiday)';
        const k = bump(T, 0.4, 0.8, 3.0, 3.4) + bump(T, 4.4, 4.7, 4.9, 5.2);
        pose = mix(pose, P({ hF: [40, -108], hB: [-4, -52], head: [10, -112], chest: [4, -89] }), Math.min(1, k));
        flow = RUN.some(([a, b]) => T > a && T < b) ? 1 : 0;
        l = T < 3.6 ? litres(T) : litres(T) - litres(3.6);
        b1 = seg(T, 3.1, 3.3) * (1 - seg(T, 3.5, 3.6));
        b2 = seg(T, 5.3, 5.5) * (1 - out);
      }
      pose = legs(pose, 0, 0, { arms: false });

      pill(g, -130, -176, month, month === 'June' ? C.paper : C.butterSoft, C.ink, 10);
      // meter
      ln(g, -130, 0, -130, -108, 3);
      rr(g, -164, -156, 68, 50, 5); inkFill(g, C.paper, 1.5);
      text(g, 'litres', -130, -142, 8.5, C.muted);
      rr(g, -156, -136, 52, 20, 3); inkFill(g, '#1f2937', 1);
      text(g, String(Math.round(l * (1 - out))).padStart(3, '0'), -130, -121.5, 11, '#bfdbfe');
      // pipe from meter to tap, sink below
      ln(g, -96, -130, TAP[0] - 14, -130, 4, '#9ca3af');
      ln(g, TAP[0] - 14, -130, TAP[0] - 14, -116, 4, '#9ca3af');
      rr(g, TAP[0] - 22, -120, 30, 8, 3); inkFill(g, C.steel, 1.3);
      rr(g, -20, -62, 70, 24, 5); inkFill(g, C.paper, 1.5);
      ln(g, -10, -38, -12, 0, 2); ln(g, 40, -38, 42, 0, 2);
      if (flow) {
        for (let i = 0; i < 6; i++) {
          const y = -110 + ((S.t * 160 + i * 9) % 48);
          circle(g, TAP[0] - 6, y, 2); g.fillStyle = '#60a5fa'; g.fill();
        }
      }
      fig(g, pose, FX, 0, { sx: -1, wave: S.wave, wt: S.wt });
      faded(g, b1, () => pill(g, -40, -150, 'June bill: $12', C.red, C.redInk, 9));
      bubble(g, -40, -150, 'July bill: $1', b2, { tail: 60 });
    },
  };
})();
