// Azure availability zones: requests go to three zones in one region. A storm
// knocks out Zone 2; the figure keeps sending traffic to Zones 1 and 3, so the
// app stays up. Then Zone 2 comes back.
// Load after stick.js. Use as <stick-scene scene="az-zones" play="view">.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, sparks, bubble, pill, plane, poly } = R;

  const ZONES = [10, 82, 154];
  const BW = 56, BH = 92;
  const FX = -150;
  const FROM = [FX + 30, -112];
  // [time, zone]: two rounds before the storm, then only the healthy zones
  const SENDS = [[0.4, 0], [0.9, 1], [1.4, 2], [4.0, 0], [4.6, 2]];
  const bump = (T, a, b, c, d) => E.soft(seg(T, a, b)) * (1 - E.soft(seg(T, c, d)));

  function building(g, x, lit, down) {
    rr(g, x - BW / 2, -BH, BW, BH, 4);
    inkFill(g, down > 0.5 ? '#e5e7eb' : C.paper, 1.5);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        rr(g, x - 17 + c * 20, -BH + 26 + r * 18, 14, 10, 2);
        inkFill(g, down > 0.5 ? '#9ca3af' : lit > 0 ? C.butterHi : C.butterSoft, 1);
      }
    }
    rr(g, x - 7, -20, 14, 20, 2);
    inkFill(g, C.wood, 1.2);
  }

  function cloud(g, x, y, a) {
    if (a <= 0.01) return;
    g.save();
    g.globalAlpha = a;
    for (const [dx, dy, r] of [[-14, 2, 11], [0, -6, 14], [15, 1, 11], [4, 6, 10]]) {
      circle(g, x + dx, y + dy, r);
      inkFill(g, '#9ca3af', 0);
    }
    g.restore();
  }

  SC['az-zones'] = {
    dur: 8.4,
    width: 400,
    label: 'A region with three availability zones. Requests go to all three. A storm knocks out Zone 2, and requests keep going to Zones 1 and 3, so the app stays up. Then Zone 2 recovers.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] }), S.t);
      let cloudX = 100, cloudY = -195, cloudA = 0, down = 0, flash = 0, sayK = 0;
      if (T < 0) {
        const look = pulse(S.t, 6, 2.5, 1.6);
        pose.head = [8 + look * 4, -116 - look * 2];
      } else {
        for (const [s, z] of SENDS) {
          const k = bump(T, s - 0.3, s, s + 0.25, s + 0.55);
          pose = mix(pose, P({ hF: [26 + z * 4, -110 + z * 4], hB: [-4, -52], head: [10, -116], chest: [3, -90] }), k);
        }
        cloudA = seg(T, 2.2, 2.6) * (1 - seg(T, 6.4, 6.9));
        cloudY = -195 + 47 * E.out3(seg(T, 2.2, 3.0)) - 47 * E.soft(seg(T, 6.2, 6.9));
        flash = T > 3.1 && T < 3.5 && Math.sin(T * 60) > 0 ? 1 : 0;
        down = seg(T, 3.2, 3.4) * (1 - seg(T, 6.7, 7.0));
        sayK = seg(T, 4.9, 5.1) * (1 - seg(T, 6.1, 6.3));
        const cheer = bump(T, 5.0, 5.4, 6.0, 6.4);
        pose = mix(pose, P({ hF: [12, -62], hB: [-6, -132], head: [6, -118] }), cheer);
      }
      pose = legs(pose, 0, 0, { arms: false });

      // the region
      g.save();
      g.setLineDash([5, 4]);
      rr(g, -26, -BH - 34, 216, BH + 40, 10);
      inkFill(g, null, 1.2, C.muted);
      g.restore();
      pill(g, 22, -BH - 34, 'Region: West Europe', C.sky, C.ink, 9);

      ZONES.forEach((x, i) => {
        const isDown = i === 1 ? down : 0;
        const hit = T >= 0 && SENDS.some(([s, z]) => z === i && T > s + 0.6 && T < s + 1.0);
        building(g, x, hit ? 1 : 0, isDown);
        text(g, `Zone ${i + 1}`, x, 14, 9, isDown > 0.5 ? C.redInk : C.ink);
        if (isDown > 0.01) {
          g.save(); g.translate(x + 24, -BH); g.scale(isDown, isDown);
          circle(g, 0, 0, 7); inkFill(g, C.red, 1.2, C.redInk);
          ln(g, -3, -3, 3, 3, 1.6, C.redInk); ln(g, 3, -3, -3, 3, 1.6, C.redInk);
          g.restore();
        }
      });

      cloud(g, cloudX, cloudY, cloudA);
      if (flash) {
        poly(g, [[cloudX - 12, cloudY + 12], [cloudX - 20, cloudY + 30], [cloudX - 11, cloudY + 30], [cloudX - 18, cloudY + 52]], false);
        g.strokeStyle = '#f59e0b'; g.lineWidth = 3; g.stroke();
      }

      text(g, 'requests', FX - 4, 16, 9, C.muted);
      fig(g, pose, FX, 0, { sx: 1, wave: S.wave, wt: S.wt });
      if (T >= 0) {
        for (const [s, z] of SENDS) {
          const k = seg(T, s, s + 0.6);
          if (k > 0 && k < 1) plane(g, FROM, [ZONES[z], -BH - 6], k, 30, 1);
          sparks(g, ZONES[z], -BH - 10, seg(T, s + 0.6, s + 0.9), 9, 6, C.greenInk);
        }
      }
      bubble(g, FX + 62, -150, 'still running!', sayK, { tail: -46 });
    },
  };
})();
