// AI: AIC-101 AI cost optimization, Module 4 (agents without runaway bills, 4 lessons). Same kit and style as sd-aic.js.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, P, mix, legs, fig, inkFill, rr, circle, text, seg, breathe, pill } = R;
  const { bump, faded } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const person = (g, S, x, sx = 1, pose, col) => fig(g, pose || stand(breathe(REST(), S.t + x * 0.01)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const pointer = (g, S, x, sx, aim, k) => person(g, S, x, sx, stand(point(breathe(REST(), S.t + x * 0.01), aim, k)));
  const tile = (g, x, y, t, col, w, size = 8.5) => { const ww = w || Math.max(30, R.tw(g, t, size) + 12); rr(g, x - ww / 2, y - 11, ww, 21, 4); inkFill(g, col || '#fff', 1.2); text(g, t, x, y + 3, size, C.ink); };
  const box = (g, x, y, w, h, t, col = '#fff', size = 8.5, tc = C.ink) => { rr(g, x - w / 2, y - h / 2, w, h, 5); inkFill(g, col, 1.4); if (t) text(g, t, x, y + 3, size, tc); };
  const dot = (g, x, y, r, col) => { circle(g, x, y, r); fillC(g, col); };
  const lineMove = (k, a, b) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const YEL = '#fde68a', GRN = '#bbf7d0', BLU = '#dbeafe', RED = '#fecaca', PUR = '#ede9fe', OK = '#dafbe1';
  const n = (v) => Math.round(v).toLocaleString('en-US');

  /* ------------------------------------------ why agents cost more: every step carries a bigger bag */
  SC['aic-agent-growth'] = {
    dur: 8, width: 400,
    label: 'An agent sends the model a bigger bundle at every step. The bundle holds the prompt plus everything gathered so far, so the five bundles grow from 1,500 to 6,300 tokens, and ten steps add up to 69,000 tokens sent.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 110, -120, 70, 46, 'model', PUR, 9);
      let sent = 0;
      for (let i = 0; i < 5; i++) {
        const t0 = 0.4 + i * 1.2;
        const k = T < 0 ? 0 : seg(T, t0, t0 + 1.0);
        const tok = 1500 + 1200 * i, w = 36 + i * 13;
        if (T >= t0 + 1.0) sent += tok;
        if (k > 0 && k < 1) { const p = lineMove(k, [-120, -120], [58, -120]); tile(g, p[0], p[1], `step ${i + 1}: ${n(tok)}`, i < 2 ? BLU : i < 4 ? YEL : RED, w + 30, 8); }
      }
      // meter
      rr(g, 40, -196, 130, 52, 6); inkFill(g, '#111827', 1.4);
      text(g, 'TOKENS SENT', 105, -182, 8, '#fbbf24');
      text(g, n(sent), 105, -160, 14, '#e5e7eb');
      // notes stack
      const have = T < 0 ? 0 : Math.min(5, Math.floor((T - 0.4) / 1.2) + 1);
      for (let i = 0; i < have; i++) { rr(g, -190 + i * 3, -86 - i * 6, 46, 8, 2); inkFill(g, i === 0 ? '#bfdbfe' : '#fff', 1); }
      text(g, 'notes so far', -167, -42, 8, C.muted);
      faded(g, T < 0 ? 0 : bump(T, 6.4, 6.8, 7.6, 8.0), () => pill(g, 60, -60, '10 steps = 69,000 sent', RED, C.redInk, 8.5));
      pointer(g, S, -120, 1, [40, -90], T < 0 ? 0 : bump(T, 0.3, 0.6, 5.5, 6.0));
    },
  };

  /* ------------------------------------------ runaway loops: a gate stops the loop */
  SC['aic-agent-guard'] = {
    dur: 8, width: 400,
    label: 'An agent walks around a loop of search, read, search again while its cost meter climbs. At step ten a stop gate comes down and the run ends at twenty-six cents instead of over five dollars.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cx = -70, cy = -110, r = 44;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.setLineDash([5, 4]); g.stroke(); g.setLineDash([]);
      ['search', 'read', 'search again'].forEach((t, i) => { const a = -Math.PI / 2 + i * (Math.PI * 2 / 3); tile(g, cx + Math.cos(a) * (r + 2), cy + Math.sin(a) * (r + 2), t, '#fff', 54, 7.5); });
      const stopT = 4.4;
      const run = T < 0 ? 0 : Math.min(T, stopT);
      const a = -Math.PI / 2 + run * 1.7;
      dot(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5, '#e5484d');
      const step = T < 0 ? 0 : Math.min(10, Math.floor(run / stopT * 10) + 1);
      text(g, `step ${step}`, cx, cy + 3, 11, C.ink);
      // cost meter
      const cost = T < 0 ? 0 : (T < stopT ? 0.26 * Math.pow(run / stopT, 2) : 0.26);
      rr(g, 60, -196, 120, 76, 6); inkFill(g, '#111827', 1.4);
      text(g, 'THIS RUN', 120, -182, 8, '#fbbf24');
      text(g, `$${cost.toFixed(2)}`, 120, -154, 20, T >= stopT ? '#6ee7b7' : '#fca5a5');
      text(g, T >= stopT ? 'budget: step 10' : 'no limit yet', 120, -130, 8, '#cbd5e1');
      const g1 = T < 0 ? 0 : seg(T, stopT, stopT + 0.5);
      if (g1 > 0) { rr(g, -14, -150 - 22 + 22 * g1, 14, 72 * g1, 3); inkFill(g, '#10b981', 1.4); }
      faded(g, T < 0 ? 0 : bump(T, stopT + 0.3, stopT + 0.7, 7.4, 7.9), () => pill(g, -10, -30, 'stopped at $0.26, not $5.15', OK, C.greenInk, 8.5));
      pointer(g, S, 170, -1, [-40, -90], T < 0 ? 0 : bump(T, 4.6, 5.0, 7.0, 7.5));
    },
  };

  /* ------------------------------------------ planning and parallel tools */
  SC['aic-agent-plan'] = {
    dur: 8, width: 400,
    label: 'One slow worker carries tool requests one at a time back and forth. A planner writes the plan once, and four tool requests go out together, so the answer arrives in nine seconds instead of twenty-seven.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      box(g, 120, -130, 70, 56, 'tools', GRN, 9);
      box(g, -120, -130, 70, 40, 'plan', YEL, 9);
      const k1 = T < 0 ? 0 : seg(T, 0.4, 1.2);
      if (k1 > 0 && k1 < 1) { const p = lineMove(k1, [-80, -130], [50, -130]); tile(g, p[0], p[1], 'plan once', '#fff', 56, 8); }
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0 : seg(T, 1.6, 3.2), y = -170 + i * 26;
        if (k > 0 && k < 1) { const p = lineMove(k, [-60, -130], [76, y]); tile(g, p[0], p[1], `call ${i + 1}`, BLU, 40, 7.5); }
        const b = T < 0 ? 0 : seg(T, 3.2, 4.6);
        if (b > 0 && b < 1) { const p = lineMove(b, [76, y], [-60, -130]); tile(g, p[0], p[1], 'result', GRN, 40, 7.5); }
      }
      const clock = T < 0 ? 0 : Math.min(9, 1 + Math.floor(seg(T, 0.4, 4.8) * 8));
      rr(g, -40, -60, 80, 30, 6); inkFill(g, '#111827', 1.4);
      text(g, `${T < 0 ? 0 : clock} s`, 0, -40, 14, '#fbbf24');
      faded(g, T < 0 ? 0 : bump(T, 5.0, 5.4, 7.6, 8.0), () => pill(g, 0, -20, '2 calls, 9 s, not 7 calls, 27 s', OK, C.greenInk, 8.5));
      pointer(g, S, -170, 1, [40, -90], T < 0 ? 0 : bump(T, 0.2, 0.5, 2.5, 3.0));
    },
  };

  /* ------------------------------------------ capstone: the ladder of fixes */
  SC['aic-agent-rescue'] = {
    dur: 8, width: 400,
    label: 'A rescue ladder of five bars. The runaway agent day costs one thousand nine hundred ninety-nine dollars. Each fix, a step cap, prompt caching, trimmed tool results and a model router, makes the bar shorter, ending at one hundred twenty dollars.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const vals = [['runaway', 1999, RED], ['guard', 532, YEL], ['cache', 397, YEL], ['trim', 278, GRN], ['router', 120, GRN]];
      const base = -24, scale = 0.06;
      vals.forEach(([nm, v, col], i) => {
        const t0 = 0.3 + i * 1.2, k = T < 0 ? 0 : seg(T, t0, t0 + 0.9);
        const h = Math.max(4, v * scale) * k, x = -150 + i * 62;
        if (h > 0.5) { rr(g, x - 18, base - h, 36, h, 2); inkFill(g, col, 1.2); text(g, `$${n(v)}`, x, base - h - 6, 8, C.ink); }
        text(g, nm, x, base + 12, 8, C.muted);
      });
      faded(g, T < 0 ? 0 : bump(T, 6.2, 6.6, 7.6, 8.0), () => pill(g, 20, -190, '−94% a day, same research', OK, C.greenInk, 8.5));
      person(g, S, 175, -1);
    },
  };
})();
