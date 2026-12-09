// AI-103, part B: generative AI and agents.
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
  const bot = (g, S, x, sx, k = 0, glow = 0, happy = false, col = 'orange', aim = [30, -84], scale) => { const [c, d, f] = BOTS[col]; const pose = stand(point(breathe(REST(), S.t + x * 0.01), aim, k)); if (scale) { g.save(); g.translate(x, 0); g.scale(scale, scale); fig(g, pose, 0, 0, { sx, ink: c, far: f, bot: { col: c, dark: d, glow, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } }); g.restore(); return; } fig(g, pose, x, 0, { sx, ink: c, far: f, bot: { col: c, dark: d, glow, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } }); };
  const person = (g, S, x, sx = 1, o = 0) => fig(g, stand(breathe(REST(), S.t + o)), x, 0, { sx, wave: S.wave, wt: S.wt });
  const q = (g, x, y, t, col = C.butterSoft) => { const w = R.tw(g, t, 8.5) + 14; rr(g, x - w / 2, y - 11, w, 20, 8); inkFill(g, col, 1.1); text(g, t, x, y + 3, 8.5, C.ink); };

  /* ----------------------------------- agent gadgets: phone, shelf, notebook */
  SC['ai103-agent-gadgets'] = {
    dur: 8.4, width: 400,
    label: 'An agent has three gadgets: a phone to call the parcel office (a function), a bookshelf with the rules (file search), and a notebook to remember you (memory). It picks the right one for each question.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      // [name, box x, box y, question, facing, aim]
      const gad = [['phone: track_parcel()', -130, -60, 'Where is my parcel?', -1, [34, -80]], ['bookshelf: file search', 130, -60, 'Can I return shoes?', 1, [34, -80]], ['notebook: memory', 0, -150, 'What size am I?', -1, [6, -146]]];
      const i = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.6));
      const loc = T < 0 ? 0 : T - i * 2.6;
      gad.forEach(([n, x, y], j) => { rr(g, x - 50, y, 100, 40, 4); inkFill(g, j === i && loc > 1.0 ? '#dafbe1' : C.paper, 1.4); label(g, n, x, y + 24, 92, 8.5, C.ink); });
      if (i >= 0) q(g, 0, 14, gad[i][3]);
      const sx = i >= 0 ? gad[i][4] : -1;
      bot(g, S, 0, sx, i >= 0 ? bump(loc, 0.6, 0.9, 1.8, 2.1) : 0, i >= 0 && loc > 0.4 && loc < 1.2 ? 1 : 0, i >= 0 && loc > 1.2, 'orange', i >= 0 ? gad[i][5] : [30, -84], 0.85);
    },
  };

  /* --------------------------------------- approvals: the manager's key */
  SC['ai103-approval-till'] = {
    dur: 7.8, width: 400,
    label: 'An autonomous agent at the till can read the price list as much as it likes, but before it hands out money (a refund) it must ask a person to approve.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let read = 0, ask = 0, ok = 0, pay = 0;
      if (T >= 0) { read = seg(T, 0.4, 0.8) * (1 - seg(T, 2.0, 2.4)); ask = seg(T, 2.8, 3.1) * (1 - seg(T, 5.0, 5.4)); ok = seg(T, 4.0, 4.3) * (1 - seg(T, 7.2, 7.6)); pay = seg(T, 5.0, 5.6) * (1 - seg(T, 7.2, 7.6)); }
      rr(g, -60, -46, 160, 46, 3); inkFill(g, C.wood, 1.4); text(g, 'till', 20, -20, 9, C.umber);
      faded(g, read, () => pill(g, -60, -150, 'read prices: no approval needed', '#dafbe1', C.greenInk, 8.5));
      faded(g, ask, () => q(g, 40, -150, 'Refund $500? Please approve', '#fef3c7'));
      bot(g, S, -20, 1, 0, ask > 0.5 ? 1 : 0, pay > 0.5);
      person(g, S, 150, -1, 1);
      tickBadge(g, 150, -140, ok);
      if (pay > 0.01) { const p = arcPt([40, -60], [-140, -60], 30, pay); circle(g, p[0], p[1], 6); inkFill(g, C.butterHi, 1.1, C.umber); }
      text(g, 'human approves', 150, 16, 8.5, C.muted);
    },
  };

  /* ------------------------------------- big robot, tiny robot: pick a model */
  SC['ai103-big-small-model'] = {
    dur: 7.6, width: 400,
    label: 'Deploying models: a big robot is great at hard homework but slow and costly; a tiny robot (a small language model) is fast and cheap for easy jobs like sorting. Your app calls the one that fits.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const jobs = [['sort these emails', 1, 0.6], ['plan a 3-day trip', 0, 2.8]];
      jobs.forEach(([t, who, s]) => { if (T < 0) return; const k = seg(T, s, s + 1.0); if (k > 0 && k < 1) { const p = arcPt([-150, -110], [who ? 110 : 10, -110], 40, k); q(g, p[0], p[1], t); } if (T > s + 1.0 && T < s + 2.2) q(g, who ? 110 : 10, -160, who ? 'done in 0.3 s' : 'done in 4 s', '#dafbe1'); });
      bot(g, S, 10, 1, 0, T >= 0 && T > 3.8 && T < 5.0 ? 1 : 0, false, 'violet', [30, -84], 1.25);
      text(g, 'large model', 10, 16, 8.5, C.ink);
      bot(g, S, 110, -1, 0, T >= 0 && T > 1.6 && T < 2.0 ? 1 : 0, false, 'teal', [30, -84], 0.7);
      text(g, 'small model (SLM)', 110, 16, 8.5, C.ink);
      rr(g, -186, -100, 70, 50, 4); inkFill(g, '#1f2937', 1.2); text(g, 'your app', -151, -72, 8.5, '#e5e7eb');
    },
  };

  /* --------------------------------------------- agent design: job card */
  SC['ai103-agent-jobcard'] = {
    dur: 7.4, width: 400,
    label: 'An agent is a helper robot with a job card: its role ("parcel helper"), its goal ("tell people where their parcel is"), its instructions and the tools it may use.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.0, 4);
      board(g, -196, -170, 190, 120, 'job card');
      [['role', 'parcel helper'], ['goal', 'find the parcel'], ['rules', 'be polite, no refunds'], ['tools', 'track_parcel()']].forEach(([k, v], i) => { text(g, `${k}:`, -186, -142 + i * 22, 9, C.umber, 'left'); if (i < n) text(g, v, -140, -142 + i * 22, 9, C.ink, 'left'); });
      if (n >= 4) R.arrow(g, [[-6, -110], [60, -100]], { lw: 1.6, col: C.amber, head: 5 });
      bot(g, S, 100, -1, 0, n >= 4 ? 1 : 0, n >= 4);
      if (n >= 4) { rr(g, 74, -100, 30, 20, 3); inkFill(g, C.butterSoft, 1); text(g, 'card', 89, -86, 7.5, C.umber); }
    },
  };

  /* ------------------------------------- evaluation: checking the report */
  SC['ai103-eval-report'] = {
    dur: 7.6, width: 400,
    label: 'Evaluating answers is like checking a friend\'s book report: is each sentence really in the book (groundedness)? Did it answer the question (relevance)? Is it safe?',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.8, 1.1, 3);
      board(g, -196, -170, 190, 110, 'answer');
      [['Refunds take 5 days.', true], ['Shoes: 30-day returns.', true], ['Free cake on Fridays!', false]].forEach(([t, ok], i) => { const y = -140 + i * 24; text(g, t, -186, y, 9, C.ink, 'left'); if (i < n) { if (ok) R.tick(g, -24, y - 4, 1, 0.7, C.greenInk); else xMark(g, -20, y - 4, 1); } });
      board(g, 30, -170, 166, 110, 'scores');
      [['groundedness', n >= 3 ? '2/3' : '…'], ['relevance', n >= 2 ? '5/5' : '…'], ['safety', n >= 1 ? 'pass' : '…']].forEach(([k, v], i) => { text(g, k, 40, -140 + i * 24, 9, C.ink, 'left'); text(g, v, 186, -140 + i * 24, 9, v === '2/3' ? C.redInk : C.greenInk, 'right'); });
      if (n >= 3) pill(g, 0, -30, 'not in the sources: fabricated', '#fecaca', C.redInk, 9);
    },
  };

  /* ------------------------------------------- SDK: one front door */
  SC['ai103-sdk-door'] = {
    dur: 7.4, width: 400,
    label: 'The Foundry SDK is the one front door to your project clubhouse: give it the address (the project endpoint) and show who you are, and you reach models, agents and data inside.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let x = -170, pp = stand(breathe(REST(), S.t)), open = 0;
      if (T >= 0) { const ws = walk(T, 0.3, 1.6, -170, -50); x = ws.x; pp = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride }); open = seg(T, 1.8, 2.2) * (1 - seg(T, 6.8, 7.2)); if (T > 6.9) { x = -170; pp = stand(breathe(REST(), S.t)); } }
      rr(g, -20, -150, 216, 150, 4); inkFill(g, '#f4f4f2', 1.6); text(g, 'Foundry project', 88, -136, 9, C.umber);
      rr(g, -26, -90, 14, 90, 2); inkFill(g, open > 0.5 ? '#bbf7d0' : C.wood, 1.3);
      text(g, 'SDK', -19, -96, 8, C.umber);
      [['models', 30], ['agents', 90], ['data', 150]].forEach(([n, rx], i) => { rr(g, rx - 24, -110, 48, 60, 3); inkFill(g, open > 0.5 ? ['#e0ecfb', '#fde68a', '#dcfce7'][i] : C.paper, 1.2); text(g, n, rx, -76, 8.5, C.ink); });
      pill(g, -110, -176, 'endpoint + credential', C.sky, C.ink, 9);
      const a = T > 6.6 && T < 7.2 ? Math.abs(1 - 2 * seg(T, 6.6, 7.2)) : 1;
      faded(g, a, () => fig(g, pp, x, 0, { sx: 1, wave: S.wave, wt: S.wt }));
    },
  };

  /* ------------------------------------ monitoring agents: the lost shoe */
  SC['ai103-agent-shoe'] = {
    dur: 8, width: 400,
    label: 'Evaluating an agent: you ask it to find your lost shoe. Did it understand you meant a shoe, not a sock (intent)? Did it look in the right room (tool call)? Did it bring it back (task done)?',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 1.2, 1.4, 3);
      q(g, -100, -170, 'Find my lost shoe!');
      board(g, 40, -170, 156, 90, 'agent scores');
      [['intent: shoe ✓', C.greenInk], ['tool: searched wardrobe ✓', C.greenInk], ['task: found it ✓', C.greenInk]].forEach(([t, col], i) => { if (i < n) text(g, t, 50, -142 + i * 22, 9, col, 'left'); });
      const k = T < 0 ? 0 : seg(T, 2.6, 4.6);
      rr(g, -60, -76, 60, 76, 3); inkFill(g, C.wood, 1.3); text(g, 'wardrobe', -30, -82, 8, C.umber);
      const sh = arcPt([-30, -30], [-120, -50], 30, k);
      if (T >= 0 && T > 2.6) { rr(g, sh[0] - 12, sh[1] - 6, 24, 10, 4); inkFill(g, '#f87171', 1.2); }
      bot(g, S, -140, 1, T < 0 ? 0 : bump(T, 2.2, 2.5, 3.4, 3.7), T > 1.2 && T < 2.6 ? 1 : 0, n >= 3);
    },
  };

  /* --------------------------------------- multi-agent: group project */
  SC['ai103-multi-agent'] = {
    dur: 8.4, width: 400,
    label: 'Multi-agent orchestration is a group project. Sequential: pass the work down the line, draft, then check, then finish. Concurrent: everyone works on their part at the same time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const conc = T >= 0 && T > 4.4;
      const xs = [-120, 0, 120], cols = ['orange', 'teal', 'violet'], roles = ['draft', 'check', 'finish'];
      pill(g, 0, -176, conc ? 'concurrent: all at once' : 'sequential: one after another', C.sky, C.ink, 9.5);
      xs.forEach((x, i) => { const active = T < 0 ? false : conc ? T < 6.4 : Math.floor((T - 0.4) / 1.3) === i; bot(g, S, x, 1, 0, active ? 1 : 0, false, cols[i], [30, -84], 0.8); text(g, roles[i], x, 16, 8.5, C.ink); });
      if (T >= 0 && !conc) { const k = seg(T, 0.4, 4.3); const p = k < 0.5 ? arcPt([-100, -110], [20, -110], 20, k * 2) : arcPt([20, -110], [140, -110], 20, (k - 0.5) * 2); rr(g, p[0] - 12, p[1] - 8, 24, 16, 2); inkFill(g, C.paper, 1.2); }
      if (conc) xs.forEach((x) => { rr(g, x + 10, -120, 24, 16, 2); inkFill(g, C.paper, 1.2); });
    },
  };

  /* ------------------------------------ model router: three helpers */
  SC['ai103-model-router'] = {
    dur: 8, width: 400,
    label: 'Orchestrating models: a rules list on the wall answers "When does the library open?", a quick small model summarises a note, and a slow thinking model plans a trip. A router sends each question to the right helper.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const qs = [['Library hours?', 0, 0.5], ['Summarise this', 1, 2.8], ['Plan my trip', 2, 5.1]];
      const X = [-20, 70, 160];
      rr(g, X[0] - 30, -110, 60, 60, 3); inkFill(g, C.paper, 1.3); text(g, 'rules', X[0], -94, 8.5, C.umber); text(g, 'open: 9-5', X[0], -74, 7.5, C.ink);
      bot(g, S, X[1], -1, 0, 0, false, 'teal', [30, -84], 0.7); text(g, 'small model', X[1], 16, 8, C.ink);
      bot(g, S, X[2], -1, 0, 0, false, 'violet', [30, -84], 1.0); text(g, 'reasoning', X[2], 16, 8, C.ink);
      rr(g, -150, -100, 56, 40, 4); inkFill(g, C.butterSoft, 1.3); text(g, 'router', -122, -76, 9, C.umber);
      qs.forEach(([t, i, s]) => { if (T < 0) return; if (T > s && T < s + 0.6) q(g, -122, -140, t); const k = seg(T, s + 0.6, s + 1.4); if (k > 0 && k < 1) plane(g, [-94, -80], [X[i], -120], k, 20, 1); if (T > s + 1.4 && T < s + 2.2) tickBadge(g, X[i] + 20, -130, 1); });
    },
  };

  /* --------------------------------------------- temperature: the dial */
  SC['ai103-temperature-dial'] = {
    dur: 7.6, width: 400,
    label: 'Temperature is a creativity dial. Low: the model tells the story exactly like the book, the same every time. High: it makes up new twists, different each time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const v = T < 0 ? 0.1 : 0.1 + 0.8 * E.sm(seg(T, 2.6, 3.6)) * (1 - E.sm(seg(T, 6.6, 7.4)));
      circle(g, -120, -90, 40); inkFill(g, C.paper, 1.6);
      const a = Math.PI * (0.8 + 1.4 * v);
      ln(g, -120, -90, -120 + Math.cos(a) * 32, -90 + Math.sin(a) * 32, 3, C.redInk);
      text(g, `temperature ${v.toFixed(1)}`, -120, -36, 9, C.ink); text(g, 'low', -160, -60, 8, C.muted); text(g, 'high', -80, -60, 8, C.muted);
      board(g, 0, -170, 196, 110, 'the story');
      if (v < 0.5) { ['Once upon a time, a', 'dragon lived in a cave.', '(same every time)'].forEach((t, i) => text(g, t, 10, -140 + i * 18, 9, i === 2 ? C.muted : C.ink, 'left')); }
      else { ['Once, a dragon opened', 'a bakery on the moon…', '(new twist each time)'].forEach((t, i) => text(g, t, 10, -140 + i * 18, 9, i === 2 ? C.muted : '#7c3aed', 'left')); }
    },
  };

  /* -------------------------------------------- RAG: open-book quiz */
  SC['ai103-rag-openbook'] = {
    dur: 8, width: 400,
    label: 'RAG is an open-book quiz: first flip to the right page of the class notebook (retrieval), then read it and write your answer, saying which page it came from.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let flip = 0, ans = 0;
      if (T >= 0) { flip = seg(T, 1.2, 3.0); ans = seg(T, 3.6, 4.0) * (1 - seg(T, 7.4, 7.8)); }
      q(g, -110, -170, 'How long do refunds take?');
      rr(g, -170, -110, 120, 80, 4); inkFill(g, '#fbf7ef', 1.5); ln(g, -110, -110, -110, -30, 1.5, C.umber);
      const page = Math.floor(flip * 11) + 1;
      text(g, `p.${Math.min(12, page)}`, -140, -96, 8.5, C.muted);
      if (flip >= 1) { rr(g, -104, -96, 50, 26, 2); fillC(g, '#fef3c7'); text(g, 'refunds:', -100, -86, 7.5, C.ink, 'left'); text(g, '5 days', -100, -76, 7.5, C.ink, 'left'); }
      bot(g, S, 20, -1, 0, flip > 0 && flip < 1 ? 1 : 0, ans > 0.5);
      faded(g, ans, () => { board(g, 60, -150, 136, 70, 'answer'); text(g, 'Refunds take 5 days.', 70, -118, 9, C.ink, 'left'); text(g, 'source: policy, p.12', 70, -100, 8.5, C.greenInk, 'left'); });
    },
  };

  /* -------------------------------------- tracing: the diary and stopwatch */
  SC['ai103-trace-diary'] = {
    dur: 8, width: 400,
    label: 'Tracing is the agent keeping a diary with a stopwatch: started the job; asked the model, 0.6 seconds; phoned the parcel office, 1.2 seconds. Now you can see which step was slow.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const spans = [['agent run', 0, 3.2, '#e5e7eb'], ['model call', 0.2, 0.8, '#dbeafe'], ['tool: track_parcel', 1.0, 2.2, '#fecaca'], ['model call', 2.3, 0.7, '#dbeafe']];
      const t = T < 0 ? 0 : Math.min(3.4, T * 0.6);
      board(g, -196, -176, 392, 140, 'trace (seconds)');
      spans.forEach(([n, s, d, col], i) => { const y = -150 + i * 24; text(g, n, -186, y + 12, 8.5, C.ink, 'left'); const w = Math.max(0, Math.min(d, t - s)) * 80; if (w > 0) { rr(g, -80 + s * 80, y, w, 16, 3); inkFill(g, col, 1); } if (t > s + d) text(g, `${d.toFixed(1)} s`, -80 + (s + d) * 80 + 6, y + 12, 8, i === 2 ? C.redInk : C.muted, 'left'); });
      if (t >= 3.4) pill(g, 100, -20, 'slowest: the tool call', '#fecaca', C.redInk, 9);
    },
  };

  /* -------------------------------------------- workflows: relay race */
  SC['ai103-relay-workflow'] = {
    dur: 8, width: 400,
    label: 'A workflow is a relay race instead of one runner doing the whole track: one step sorts the email, the next pulls out the important parts, the next calls a tool, and the last writes the reply.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const steps = ['classify', 'extract', 'call tool', 'reply'];
      const X = [-150, -50, 50, 150];
      const k = T < 0 ? 0 : seg(T, 0.4, 6.4);
      const at = Math.min(3, Math.floor(k * 4));
      ln(g, -190, 0, 190, 0, 2, C.faint);
      steps.forEach((n, i) => { bot(g, S, X[i], 1, 0, i === at && T >= 0 && k < 1 ? 1 : 0, k >= 1, ['orange', 'teal', 'violet', 'orange'][i], [30, -84], 0.65); text(g, n, X[i], 16, 8.5, C.ink); });
      if (T >= 0 && k < 1) { const f = (k * 4) % 1; const x = X[at] + (at < 3 ? (X[at + 1] - X[at]) * f : 0); rr(g, x - 10, -90, 20, 14, 2); inkFill(g, C.butterSoft, 1.2); }
      if (k >= 1) pill(g, 150, -120, 'reply sent', '#dafbe1', C.greenInk, 9);
    },
  };
})();
