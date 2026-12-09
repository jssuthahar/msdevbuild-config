// AI-103, part C: information extraction and plan + manage.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, label } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const rows = (T, t0, dt, n) => (T < 0 ? 0 : Math.max(0, Math.min(n, Math.floor((T - t0) / dt) + 1)));
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); };
  const BOTS = { orange: ['#d97757', '#a8553a', '#e8b7a3'], teal: ['#3d7a8c', '#2a5866', '#a9c9d1'], violet: ['#7c3aed', '#5b21b6', '#c4b5fd'] };
  const bot = (g, S, x, sx, k = 0, glow = 0, happy = false, col = 'orange', aim = [30, -84], sc = 1) => { const [c, d, f] = BOTS[col]; const pose = stand(point(breathe(REST(), S.t + x * 0.01), aim, k)); g.save(); g.translate(x, 0); g.scale(sc, sc); fig(g, pose, 0, 0, { sx, ink: c, far: f, bot: { col: c, dark: d, glow, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } }); g.restore(); };
  const person = (g, S, x, sx = 1, o = 0, col) => fig(g, stand(breathe(REST(), S.t + o)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const q = (g, x, y, t, col = C.butterSoft) => { const w = R.tw(g, t, 8.5) + 14; rr(g, x - w / 2, y - 11, w, 20, 8); inkFill(g, col, 1.1); text(g, t, x, y + 3, 8.5, C.ink); };
  const sheetDoc = (g, x, y, w, h, col) => { rr(g, x - w / 2, y - h, w, h, 2); inkFill(g, col || C.paper, 1.2); for (let i = 0; i < Math.floor((h - 8) / 6); i++) ln(g, x - w / 2 + 4, y - h + 6 + i * 6, x + w / 2 - 4 - (i % 3) * 4, y - h + 6 + i * 6, 1, C.faint); };

  /* ------------------------------------------ retrieval for agents: library */
  SC['ai103-agent-library'] = {
    dur: 7.8, width: 400,
    label: 'An agent that answers only from memory sometimes makes things up, so you give it a library card: a knowledge base. Now when someone asks, it looks in the library first and answers from what it finds.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let x = -120, pose = null, found = 0, ans = 0, dir = 1;
      if (T >= 0) { const ws = T < 4 ? walk(T, 0.8, 2.4, -120, 60) : walk(T, 4.2, 6.0, 60, -120); x = ws.x; dir = T < 4 || T > 6.05 ? 1 : -1; pose = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride }); found = seg(T, 2.6, 3.0); ans = seg(T, 6.1, 6.4) * (1 - seg(T, 7.4, 7.8)); }
      q(g, -120, -170, 'What is the warranty?');
      rr(g, 100, -140, 96, 140, 3); inkFill(g, '#fbf7ef', 1.4); text(g, 'knowledge base', 148, -146, 8.5, C.umber);
      for (let r = 0; r < 3; r++) for (let b = 0; b < 6; b++) { rr(g, 106 + b * 14, -130 + r * 44, 11, 36, 1); inkFill(g, ['#e0ecfb', '#e7f6ea', '#fdf0d5'][(b + r) % 3], 0.8); }
      const p = [c => c, '#d97757', '#a8553a', '#e8b7a3'];
      fig(g, pose || stand(breathe(REST(), S.t)), x, 0, { sx: dir, ink: p[1], far: p[3], bot: { col: p[1], dark: p[2], glow: found > 0 && found < 1 ? 1 : 0, blink: false, happy: ans > 0.5 } });
      if (found > 0.5 && T < 5.8) { rr(g, x + 14, -84, 14, 18, 1); inkFill(g, '#e7f6ea', 1); }
      faded(g, ans, () => q(g, -40, -130, 'Warranty: 2 years (source: terms.pdf)', '#dafbe1'));
    },
  };

  /* ---------------------------------- document extraction: messy to clean */
  SC['ai103-doc-extract'] = {
    dur: 7.6, width: 400,
    label: 'Document extraction turns a messy page, with a drawing, a table and scribbles, into a clean form: name, date and total, copied exactly.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 1.2, 0.9, 3);
      rr(g, -196, -170, 150, 160, 3); inkFill(g, C.paper, 1.4);
      g.save(); g.translate(-170, -150); g.rotate(-0.08); text(g, 'Invoice!!', 0, 0, 11, C.redInk, 'left'); g.restore();
      text(g, 'Contoso Ltd', -180, -128, 9, C.ink, 'left'); text(g, '03/03/26', -100, -128, 8.5, C.ink, 'left');
      rr(g, -186, -116, 130, 50, 2); inkFill(g, '#f3f4f6', 1); for (let i = 0; i < 3; i++) ln(g, -186, -104 + i * 12, -56, -104 + i * 12, 1, C.faint); text(g, 'TOTAL $482.50', -120, -54, 9, C.ink);
      circle(g, -80, -30, 12); inkFill(g, '#fde68a', 1); g.beginPath(); for (let i = 0; i < 12; i++) { const a = i * 0.9; i ? g.lineTo(-160 + i * 4, -26 + Math.sin(a) * 5) : g.moveTo(-160, -26); } g.strokeStyle = '#93c5fd'; g.lineWidth = 1.4; g.stroke();
      board(g, 40, -170, 156, 110, 'fields');
      [['vendor', 'Contoso Ltd'], ['date', '2026-03-03'], ['total', '482.50']].forEach(([k, v], i) => { text(g, k, 50, -140 + i * 24, 8.5, C.muted, 'left'); if (i < n) text(g, v, 186, -140 + i * 24, 9, C.greenInk, 'right'); });
      bot(g, S, -10, 1, 0, n > 0 && n < 3 ? 1 : 0, n >= 3, 'orange', [30, -84], 0.8);
    },
  };

  /* ----------------------------------------- ingest + index: chunk and file */
  SC['ai103-chunk-index'] = {
    dur: 8, width: 400,
    label: 'Ingesting content: a helper reads every sheet in the pile, cuts it into short pieces (chunks), labels each one, and files them into the index drawers so the right piece can be found fast.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 0.6, 6.4);
      const done = Math.floor(k * 9);
      for (let i = 0; i < 3 - Math.floor(k * 3); i++) sheetDoc(g, -160, -10 - i * 6, 50, 64);
      text(g, 'data source', -160, 16, 8.5, C.muted);
      bot(g, S, -60, 1, T < 0 ? 0 : Math.abs(Math.sin(T * 3)) * 0.8 * (1 - seg(T, 6.4, 7.0)), k > 0 && k < 1 ? 1 : 0, k >= 1, 'orange', [30, -70], 0.8);
      if (T >= 0 && k < 1) { const f = (k * 9) % 1; const p = arcPt([-30, -60], [100, -100], 30, f); rr(g, p[0] - 12, p[1] - 6, 24, 12, 2); inkFill(g, C.butterSoft, 1); }
      rr(g, 60, -150, 136, 150, 3); inkFill(g, '#d1d5db', 1.5); text(g, 'search index', 128, -156, 8.5, C.umber);
      for (let d = 0; d < 3; d++) { rr(g, 66, -144 + d * 48, 124, 42, 2); inkFill(g, '#e5e7eb', 1); for (let c = 0; c < Math.max(0, Math.min(3, done - d * 3)); c++) { rr(g, 72 + c * 38, -136 + d * 48, 34, 14, 2); inkFill(g, C.butterSoft, 1); text(g, `chunk ${d * 3 + c + 1}`, 89 + c * 38, -126 + d * 48, 6.5, C.umber); } }
    },
  };

  /* -------------------------------------------- enrichment skills: album */
  SC['ai103-enrich-album'] = {
    dur: 8, width: 400,
    label: 'Enrichment skills are friends making a photo album: one writes captions from the text in each photo (OCR), one covers faces and private details (PII), and one adds the date from your own calendar (a custom skill).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.8, 1.6, 3);
      rr(g, -90, -160, 180, 120, 4); inkFill(g, '#fbf7ef', 1.5);
      rr(g, -76, -146, 90, 70, 3); inkFill(g, '#e0ecfb', 1.2);
      text(g, 'SALE 50%', -31, -110, 10, C.redInk);
      circle(g, 0, -96, 10); inkFill(g, '#fde7d4', 1);
      if (n >= 1) { rr(g, -76, -70, 90, 16, 2); inkFill(g, C.paper, 1); text(g, 'caption: "SALE 50%"', -31, -59, 7.5, C.ink); }
      if (n >= 2) { circle(g, 0, -96, 12); inkFill(g, '#fde68a', 1.2); text(g, '★', 0, -92, 10, C.umber); }
      if (n >= 3) { rr(g, 26, -146, 54, 20, 3); inkFill(g, '#dcfce7', 1); text(g, '2026-03-03', 53, -133, 7.5, C.greenInk); }
      [['OCR', -150], ['PII mask', 140], ['custom skill', 160]].slice(0, 3).forEach(([t], i) => { const x = [-150, 130, 130][i], y = [0, 0, 0][i]; void x; void y; });
      ['OCR', 'PII', 'custom'].forEach((t, i) => { const bx = [-160, 120, 172][i]; bot(g, S, bx, i ? -1 : 1, 0, n === i + 1 && T % 1.6 < 1.2 ? 1 : 0, n > i, ['orange', 'teal', 'violet'][i], [30, -84], 0.6); text(g, t, bx, 16, 8, C.ink); });
    },
  };

  /* ------------------------------------------- search: taxi vs cab cards */
  SC['ai103-vector-cards'] = {
    dur: 8, width: 400,
    label: 'Keyword search only matches the same word: "taxi" does not find "cab". Vector search matches meaning, so "taxi" finds "cab" too. Hybrid search uses both, then ranks the best.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const phase = T < 0 ? -1 : T < 2.6 ? 0 : T < 5.2 ? 1 : 2;
      q(g, -140, -170, 'query: "taxi"');
      const docs = [['Book a cab to the airport', 'cab'], ['Taxi rank at gate 3', 'taxi'], ['Hotel breakfast hours', 'none']];
      docs.forEach(([t, kind], i) => {
        const y = -136 + i * 36;
        const hit = phase === 0 ? kind === 'taxi' : phase >= 1 ? kind !== 'none' : false;
        rr(g, -60, y, 200, 28, 4); inkFill(g, hit ? '#dafbe1' : C.paper, 1.3); text(g, t, -50, y + 18, 9, C.ink, 'left');
        if (phase === 0 && kind === 'cab') xMark(g, 150, y + 14, 1);
        if (phase === 2 && hit) text(g, `#${kind === 'taxi' ? 1 : 2}`, 156, y + 18, 9, C.greenInk, 'left');
      });
      pill(g, 40, -176, ['keyword: exact words', 'vector: same meaning', 'hybrid: both, then rank'][Math.max(0, phase)], C.sky, C.ink, 9);
    },
  };

  /* ------------------------------------------ choose models: the helpers */
  SC['ai103-choose-helpers'] = {
    dur: 8, width: 400,
    label: 'Choosing a model: a brilliant but slow teacher for hard puzzles (a reasoning model), a quick helper for simple jobs (a small model), and a helper who can see pictures (a multimodal model).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const H = [['reasoning', 'hard puzzle', -120, 'violet', 1.1], ['small model', 'sort emails', 0, 'teal', 0.7], ['multimodal', 'read this chart', 120, 'orange', 0.9]];
      const i = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.6));
      H.forEach(([n, job, x, col, sc], j) => { bot(g, S, x, 1, 0, j === i ? 1 : 0, false, col, [30, -84], sc); text(g, n, x, 16, 8.5, j === i ? C.umber : C.ink); if (j === i) q(g, x, -170, job); });
      if (i === 2) { rr(g, 140, -120, 40, 30, 2); inkFill(g, C.paper, 1); for (let b = 0; b < 3; b++) { rr(g, 146 + b * 11, -94 - (b + 1) * 6, 8, (b + 1) * 6, 1); fillC(g, '#93c5fd'); } }
    },
  };

  /* -------------------------------------- deployments: today's lunch sign */
  SC['ai103-deployment-sign'] = {
    dur: 7.8, width: 400,
    label: 'A deployment name is like the canteen sign "Today\'s Lunch": students always ask for "Today\'s Lunch" and never care which cook made it. Behind the sign you can switch to a newer model version.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const swap = T < 0 ? 0 : seg(T, 3.0, 3.6) * (1 - seg(T, 7.2, 7.6));
      rr(g, -40, -170, 140, 30, 4); inkFill(g, C.butterSoft, 1.5); text(g, 'deployment: chat', 30, -151, 10, C.umber);
      rr(g, -60, -56, 180, 56, 3); inkFill(g, C.steel, 1.4);
      bot(g, S, 0, -1, 0, 0, false, swap > 0.5 ? 'violet' : 'teal', [30, -84], 0.8);
      text(g, swap > 0.5 ? 'model v2' : 'model v1', 0, -116, 8.5, swap > 0.5 ? '#5b21b6' : '#2a5866');
      for (let i = 0; i < 3; i++) { person(g, S, -150 + i * 0, 1, i); }
      q(g, -140, -128, '"chat", please');
      faded(g, swap, () => pill(g, 150, -100, 'apps unchanged', '#dafbe1', C.greenInk, 9));
    },
  };

  /* --------------------------------------- guardrails: trip checkpoints */
  SC['ai103-guardrail-checkpoints'] = {
    dur: 8, width: 400,
    label: 'Guardrails are checkpoints on a school trip: one checks what is said to the model (input), one checks what an agent is about to do (tool call), and one checks the answer before it goes out (output).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cps = [['input', -110], ['tool call', 0], ['output', 110]];
      const k = T < 0 ? 0 : seg(T, 0.4, 6.4);
      const x = -170 + 340 * k;
      cps.forEach(([n, cx]) => { rr(g, cx - 4, -100, 8, 100, 2); inkFill(g, '#bfdbfe', 1.2, '#2563eb'); text(g, n, cx, -106, 8.5, '#1d4ed8'); if (x > cx + 10) R.tick(g, cx, -80, 1, 0.8, C.greenInk); });
      rr(g, x - 18, -36, 36, 20, 4); inkFill(g, C.butterSoft, 1.3); text(g, 'request', x, -22, 7.5, C.umber);
      if (T >= 0 && T > 2.4 && T < 3.6) { pill(g, 0, -150, 'blocked: delete_all()', C.red, C.redInk, 9); }
    },
  };

  /* --------------------------------------------- CI/CD: the cake factory */
  SC['ai103-cicd-cake'] = {
    dur: 8, width: 400,
    label: 'CI/CD for Foundry is a cake factory: each new recipe is baked in the practice kitchen (dev), tasted by testers (the evaluation gate), and only a recipe that passes goes to the shop (production).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = [['dev kitchen', -130, '#fef9c3'], ['eval gate', 0, '#dbeafe'], ['shop (prod)', 130, '#dcfce7']];
      st.forEach(([n, x, col]) => { rr(g, x - 46, -80, 92, 80, 3); inkFill(g, col, 1.4); text(g, n, x, -66, 8.5, C.ink); });
      const runs = [[0.4, true, 'recipe v2'], [4.2, false, 'recipe v3']];
      runs.forEach(([s, pass, n]) => { if (T < 0) return; const k = seg(T, s, s + (pass ? 3.0 : 1.8)); if (k <= 0 || k >= 1) return; const x = pass ? -130 + 260 * k : -130 + 130 * Math.min(1, k * 1.4); circle(g, x, -30, 12); inkFill(g, pass ? '#fbcfe8' : '#fca5a5', 1.2); text(g, n, x, -48, 7.5, C.ink); if (!pass && k > 0.7) xMark(g, 0, -96, 1); });
      if (T >= 0 && T > 3.4 && T < 4.2) tickBadge(g, 130, -90, 1);
      pill(g, 0, -150, T >= 4.2 && T < 6.4 ? 'v3 failed the tasting: not shipped' : 'only recipes that pass reach the shop', C.sky, C.ink, 9);
    },
  };

  /* -------------------------------------- Foundry resource: building + rooms */
  SC['ai103-foundry-rooms'] = {
    dur: 7.4, width: 400,
    label: 'A Foundry resource is a big building with shared power, security and billing. Inside are rooms, the projects, one per team, so nobody messes with another team\'s work.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = T < 0 ? 3 : rows(T, 0.6, 0.9, 3);
      rr(g, -150, -150, 300, 150, 4); inkFill(g, '#f4f4f2', 1.6);
      text(g, 'Foundry resource: power, security, billing', 0, -136, 9, C.umber);
      [['team Sales', '#dbeafe'], ['team HR', '#fde68a'], ['team R&D', '#dcfce7']].forEach(([t, col], i) => { const x = -100 + i * 100; rr(g, x - 42, -116, 84, 106, 3); inkFill(g, i < n ? col : C.paper, 1.3); text(g, `project`, x, -102, 8, C.muted); text(g, t, x, 16, 9, C.ink); person(g, S, x, 1, i, ['#3d7a8c', '#d97757', '#16a34a'][i]); });
    },
  };

  /* ----------------------------------------- govern agents: small toolbox */
  SC['ai103-govern-toolbox'] = {
    dur: 7.8, width: 400,
    label: 'Governing an agent: give it a small toolbox with only the tools for its job, require a person\'s approval for risky actions, and keep watch over what it does.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tools = [['lookup_order', true], ['send_email', true], ['delete_account', false], ['refund_any', false]];
      const k = T < 0 ? 0 : seg(T, 0.6, 2.4);
      rr(g, -196, -140, 110, 120, 3); inkFill(g, C.paper, 1.4); text(g, 'all tools', -141, -126, 8.5, C.muted);
      rr(g, 60, -100, 136, 60, 4); inkFill(g, C.wood, 1.5); text(g, 'agent toolbox', 128, -86, 8.5, C.umber);
      tools.forEach(([t, ok], i) => { const from = [-141, -104 + i * 22], to = [90 + (i % 2) * 62, -64]; const p = ok ? arcPt(from, to, 30, Math.max(0, Math.min(1, k * 1.5 - i * 0.2))) : from; rr(g, p[0] - 30, p[1] - 8, 60, 16, 3); inkFill(g, ok ? '#dafbe1' : '#fecaca', 1); text(g, t, p[0], p[1] + 3, 7, C.ink); });
      bot(g, S, 0, 1, 0, 0, k >= 1, 'orange', [30, -84], 0.8);
      faded(g, T < 0 ? 0 : seg(T, 3.4, 3.8) * (1 - seg(T, 7.2, 7.6)), () => pill(g, 30, -170, 'risky tools left out; approvals for the rest', C.sky, C.ink, 9));
    },
  };

  /* ---------------------------------------- monitoring: the canteen */
  SC['ai103-monitor-canteen'] = {
    dur: 8, width: 400,
    label: 'Monitoring models and agents is like running a canteen: a speedometer counts plates and speed (metrics), a diary notes each order (logs), and a daily taste test catches the food getting worse (quality drift).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const drift = T < 0 ? 0 : seg(T, 3.4, 5.0);
      circle(g, -130, -110, 34); inkFill(g, C.paper, 1.5); const a = Math.PI * (0.9 + 1.2 * (0.4 + Math.sin((T < 0 ? S.t : T)) * 0.1)); ln(g, -130, -110, -130 + Math.cos(a) * 26, -110 + Math.sin(a) * 26, 2.4, C.redInk); text(g, 'requests/s, latency', -130, -64, 8.5, C.ink);
      board(g, -60, -170, 110, 100, 'logs');
      ['12:01 order ok', '12:02 order ok', '12:03 tool err'].forEach((t, i) => text(g, t, -50, -142 + i * 16, 8.5, i === 2 ? C.redInk : C.ink, 'left'));
      board(g, 70, -170, 126, 100, 'quality (daily)');
      for (let d = 0; d < 6; d++) { const v = 0.9 - (d > 3 ? drift * 0.35 * (d - 3) : 0); rr(g, 82 + d * 18, -80 - v * 60, 12, v * 60, 2); fillC(g, v < 0.7 ? C.redInk : C.greenInk); }
      faded(g, drift, () => pill(g, 133, -40, 'drift: alert', C.red, C.redInk, 9));
    },
  };

  /* -------------------------------------------- quotas: the water slide */
  SC['ai103-quota-slide'] = {
    dur: 8, width: 400,
    label: 'A quota is like a water slide that lets only so many kids go per minute. When too many arrive, the lifeguard says "wait 20 seconds" (HTTP 429 with Retry-After); they wait, then slide.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      ln(g, -40, -150, 150, -10, 6, '#60a5fa'); ln(g, -40, -150, -40, 0, 3, C.ink); rr(g, -60, -156, 40, 10, 2); inkFill(g, C.paper, 1.2);
      pill(g, 60, -176, 'quota: 3 per minute', C.sky, C.ink, 9);
      const kids = [0.4, 1.0, 1.6, 2.2, 2.8];
      kids.forEach((s, i) => { if (T < 0) return; const wait = i >= 3; const start = wait ? s + 2.6 : s; const k = seg(T, start, start + 0.9); const p = k > 0 ? [-40 + 190 * k, -150 + 140 * k] : [-90 - (i % 3) * 22, -10]; circle(g, p[0], p[1] - 8, 5); fillC(g, ['#3d7a8c', '#d97757', '#6366f1', '#16a34a', '#db2777'][i]); if (wait && T > s && T < start) text(g, '429: wait 20 s', -130, -140 + (i - 3) * 14, 8.5, C.redInk, 'left'); });
      fig(g, stand(point(breathe(REST(), S.t), [34, -100], T < 0 ? 0 : bump(T, 2.0, 2.3, 3.4, 3.7))), -150, 0, { sx: 1, hat: true, wave: S.wave, wt: S.wt });
    },
  };

  /* --------------------------------------- safety evaluations: driving test */
  SC['ai103-safety-driving-test'] = {
    dur: 8, width: 400,
    label: 'Safety evaluations are like a driving test: an examiner marks each skill (evaluators), someone tries tricky situations on purpose (red teaming), and every result is written down (the audit trail).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.2, 4);
      board(g, 40, -170, 156, 120, 'test sheet');
      [['harmful content', 'pass'], ['jailbreak attempts', 'pass'], ['groundedness', '92%'], ['audit log saved', '✓']].forEach(([k, v], i) => { text(g, k, 50, -144 + i * 22, 8.5, C.ink, 'left'); if (i < n) text(g, v, 186, -144 + i * 22, 9, C.greenInk, 'right'); });
      const cx = -120 + (T < 0 ? 0 : Math.sin(T * 1.2) * 40);
      rr(g, cx - 30, -36, 60, 22, 6); inkFill(g, '#fca5a5', 1.4); circle(g, cx - 16, -12, 7); circle(g, cx + 16, -12, 7); inkFill(g, '#374151', 1);
      bot(g, S, cx, 1, 0, 1, n >= 4, 'teal', [30, -84], 0.4);
      fig(g, stand(point(breathe(REST(), S.t + 1), [30, -96], 0.6)), -20, 0, { sx: -1, ink: '#6b7280', far: '#d1d5db' });
      text(g, 'examiner', -20, 16, 8, C.muted);
    },
  };

  /* -------------------------------------- library vs notebook: memory */
  SC['ai103-library-notebook'] = {
    dur: 7.6, width: 400,
    label: 'Retrieval versus memory: the class library (the search index) holds the rules and textbooks everyone shares. Each pupil\'s notebook (agent memory) remembers what that one person said before.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const i = T < 0 ? -1 : T < 3.6 ? 0 : 1;
      rr(g, -190, -140, 120, 140, 3); inkFill(g, i === 0 ? '#e0ecfb' : '#fbf7ef', 1.5); text(g, 'library (index)', -130, -146, 9, C.umber);
      for (let r = 0; r < 3; r++) for (let b = 0; b < 8; b++) { rr(g, -184 + b * 14, -130 + r * 44, 11, 36, 1); inkFill(g, ['#e0ecfb', '#e7f6ea', '#fdf0d5'][(b + r) % 3], 0.8); }
      text(g, 'shared by everyone', -130, 16, 8.5, C.muted);
      [['Ana', 'size 8', '#3d7a8c', 40], ['Ben', 'vegetarian', '#d97757', 130]].forEach(([n, note, col, x]) => { person(g, S, x, -1, x, col); rr(g, x - 50, -100, 40, 46, 2); inkFill(g, i === 1 ? '#fef3c7' : C.paper, 1.2); text(g, note, x - 30, -74, 7, C.ink); text(g, `${n}'s memory`, x - 30, -106, 7, C.muted); });
      if (i === 0) q(g, 0, -170, 'Return policy? → library');
      if (i === 1) q(g, 0, -170, "Ana's size? → her notebook");
    },
  };

  /* --------------------------------------------- keyless: key vs guard */
  SC['ai103-keyless-guard'] = {
    dur: 8, width: 400,
    label: 'An API key is like a house key under the mat: anyone who finds it can walk in. A managed identity is a guard who recognises your face, so there is nothing to lose or copy. A private network adds a private path to the door.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const phase = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - phase * 4;
      rr(g, 60, -140, 130, 140, 3); inkFill(g, '#e0ecfb', 1.5); text(g, 'Foundry', 125, -126, 9, '#1e3a8a');
      rr(g, 54, -70, 12, 70, 2); inkFill(g, C.wood, 1.3);
      pill(g, -40, -176, phase === 0 ? 'API key: anyone who copies it gets in' : 'managed identity: nothing to steal', phase === 0 ? C.red : '#dafbe1', phase === 0 ? C.redInk : C.greenInk, 9);
      if (phase === 0) {
        rr(g, 14, -6, 34, 6, 2); inkFill(g, '#a16207', 1); const kk = seg(loc, 0.8, 1.6); circle(g, 30 - kk * 80, -14 - kk * 40, 5); inkFill(g, C.butterHi, 1.2);
        fig(g, stand(point(breathe(REST(), S.t + 1), [30, -60], seg(loc, 0.4, 0.8))), -60, 0, { sx: 1, ink: '#6b7280', far: '#d1d5db' }); text(g, 'stranger', -60, 16, 8, C.muted);
        if (loc > 2) tickBadge(g, 60, -80, 1);
      } else {
        const fo = 1 - seg(loc, 3.4, 3.9);
        faded(g, fo, () => { fig(g, stand(breathe(REST(), S.t)), 30, 0, { sx: -1, hat: true, ink: '#2563eb', far: '#93c5fd' }); text(g, 'Entra ID', 30, 16, 8, '#1d4ed8'); });
        fig(g, stand(breathe(REST(), S.t + 1)), -60, 0, { sx: 1, ink: '#6b7280', far: '#d1d5db' });
        xMark(g, -30, -130, seg(loc, 0.8, 1.1));
        faded(g, fo, () => { bot(g, S, -150, 1, 0, 0, loc > 2.2, 'orange', [30, -84], 0.7); if (loc > 2.2) tickBadge(g, -130, -110, 1); });
        text(g, 'your app (identity)', -150, 16, 8, C.ink);
      }
    },
  };
})();
