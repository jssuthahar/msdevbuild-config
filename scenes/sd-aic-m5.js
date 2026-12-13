// AI: AIC-101 AI cost optimization, Module 5 (AI FinOps and interviews). Same kit and style as sd-aic.js.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, P, mix, legs, fig, inkFill, rr, circle, text, seg, breathe, pill, tickBadge } = R;
  const { bump, faded } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const person = (g, S, x, sx = 1, pose, col) => fig(g, pose || stand(breathe(REST(), S.t + x * 0.01)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const pointer = (g, S, x, sx, aim, k) => person(g, S, x, sx, stand(point(breathe(REST(), S.t + x * 0.01), aim, k)));
  const box = (g, x, y, w, h, t, col = '#fff', size = 8.5, tc = C.ink) => { rr(g, x - w / 2, y - h / 2, w, h, 5); inkFill(g, col, 1.4); if (t) text(g, t, x, y + 3, size, tc); };
  const YEL = '#fde68a', GRN = '#bbf7d0', BLU = '#dbeafe', RED = '#fecaca', PUR = '#ede9fe', OK = '#dafbe1';

  /* ------------------------------------------ budgets: a budget bar, a forecast alert that rings early */
  SC['aic-budget-alert'] = {
    dur: 8, width: 400,
    label: 'A team has a four thousand dollar monthly budget bar. The agent starts looping and the bar fills fast. A forecast alert rings when the bar is only half full, so the team caps the agent and the bar stops growing.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      // two teams: Support steady, Research jumps
      const x0 = -100, w = 220;
      const rows = [['Support $10,000', -138, 0.34, BLU], ['Research $4,000', -88, null, GRN]];
      rows.forEach(([n, y, f, col], i) => {
        text(g, n, x0, y - 6, 8.5, C.ink, 'left');
        rr(g, x0, y, w, 20, 5); inkFill(g, '#fff', 1.4);
        let fill = f;
        if (i === 1) fill = T < 0 ? 0.15 : T < 3 ? 0.15 + 0.39 * seg(T, 0.4, 3.0) : 0.54 + 0.06 * seg(T, 5.2, 7.5);
        const fw = Math.max(1, Math.min(1, fill) * w);
        rr(g, x0, y, fw, 20, 5); inkFill(g, i === 1 && T >= 0.4 && T < 5.2 ? RED : col, 1);
        text(g, `${Math.round(fill * 100)}%`, x0 + w + 6, y + 14, 8.5, C.ink, 'left');
      });
      // 50% / 80% / 100% ticks on the research bar
      [[0.5, '50'], [0.8, '80'], [1, '100']].forEach(([f, n]) => { g.beginPath(); g.moveTo(x0 + w * f, -94); g.lineTo(x0 + w * f, -62); g.strokeStyle = f === 1 ? C.ink : '#94a3b8'; g.lineWidth = f === 1 ? 1.8 : 1; g.stroke(); text(g, `${n}%`, x0 + w * f, -54, 7.5, C.muted); });
      faded(g, T < 0 ? 0 : bump(T, 3.0, 3.4, 4.9, 5.2), () => pill(g, 10, -26, '🔔 forecast alert: day 12', OK, C.greenInk, 8.5));
      faded(g, T < 0 ? 0 : bump(T, 5.2, 5.6, 7.4, 7.9), () => pill(g, 10, -26, '🛑 agent capped at 10 steps', GRN, C.greenInk, 8.5));
      pointer(g, S, -175, 1, [60, -110], T < 0 ? 0 : bump(T, 3.2, 3.6, 6.8, 7.2));
    },
  };

  /* ------------------------------------------ interview: five steps on a whiteboard */
  SC['aic-platform-interview'] = {
    dur: 8, width: 400,
    label: 'A candidate at a whiteboard answers a system design question in five steps: requirements, estimate, design, numbers and trade-offs. The daily AI bill drops from 511 dollars to 69 dollars as the design fills in.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -150, -166, 290, 130, 6); inkFill(g, '#fff', 1.6);
      const steps = [['1 requirements', YEL], ['2 estimate', BLU], ['3 design', PUR], ['4 numbers', GRN], ['5 trade-offs', RED]];
      steps.forEach(([n, col], i) => {
        const k = T < 0 ? 0 : seg(T, 0.4 + i * 1.2, 0.9 + i * 1.2);
        if (k <= 0) return;
        faded(g, k, () => box(g, -92 + (i % 2) * 112 + (i === 4 ? 56 : 0), -148 + Math.floor(i / 2) * 31, 98, 24, n, col, 8.5));
      });
      faded(g, T < 0 ? 0 : bump(T, 2.9, 3.3, 5.0, 5.4), () => text(g, '🚪 gateway · ⚡ caches · 🔀 router · 🌙 batch', -5, -46, 8, C.ink));
      faded(g, T < 0 ? 0 : bump(T, 5.4, 5.8, 7.4, 7.9), () => pill(g, -5, -46, '$511 → $69 a day', OK, C.greenInk, 9));
      pointer(g, S, -185, 1, [10, -140], T < 0 ? 0 : bump(T, 0.3, 0.6, 7.0, 7.5));
      person(g, S, 175, -1, null, '#475569');
    },
  };
})();
