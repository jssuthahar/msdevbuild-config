// GH-300, part B: data + architecture, developer productivity, privacy +
// safeguards, prompt engineering, responsible AI.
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
  const COP = ['#6e40c9', '#4c2a99', '#c4b5fd'];
  const copilot = (g, S, x, sx, k = 0, glow = 0, happy = false, sc = 0.85, aim = [30, -84]) => { const pose = stand(point(breathe(REST(), S.t + x * 0.01), aim, k)); g.save(); g.translate(x, 0); g.scale(sc, sc); fig(g, pose, 0, 0, { sx, ink: COP[0], far: COP[2], bot: { col: COP[0], dark: COP[1], glow, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } }); g.restore(); };
  const person = (g, S, x, sx = 1, o = 0, col, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const q = (g, x, y, t, col = C.butterSoft) => { const w = R.tw(g, t, 8.5) + 14; rr(g, x - w / 2, y - 11, w, 20, 8); inkFill(g, col, 1.1); text(g, t, x, y + 3, 8.5, C.ink); };
  const editor = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 4); inkFill(g, '#1f2937', 1.3); rr(g, x, y, w, 14, 4); fillC(g, '#374151'); text(g, title || 'app.py', x + 8, y + 10, 7.5, '#d1d5db', 'left'); };
  const code = (g, x, y, t, col = '#e5e7eb') => text(g, t, x, y, 8, col, 'left');

  /* ---------------------------------------- data flow: the homework call */
  SC['gh300-data-flow'] = {
    dur: 8, width: 400,
    label: 'How Copilot handles your data: like calling a friend for homework help, you read out only the bit you need (the prompt). It goes through GitHub\'s proxy to the model, the suggestion comes back, and the prompt is not kept for training.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 0.6, 3.6), back = T < 0 ? 0 : seg(T, 4.0, 5.6);
      const st = [['your editor', -160], ['Copilot proxy', -40], ['model', 80], ['', 180]];
      st.slice(0, 3).forEach(([n, x]) => { rr(g, x - 44, -110, 88, 50, 4); inkFill(g, C.paper, 1.4); text(g, n, x, -82, 9, C.ink); });
      if (k > 0 && k < 1) { const x = -160 + 240 * k; rr(g, x - 20, -134, 40, 16, 3); inkFill(g, C.butterSoft, 1.1); text(g, 'prompt', x, -123, 7.5, C.umber); }
      if (back > 0 && back < 1) { const x = 80 - 240 * back; rr(g, x - 24, -134, 48, 16, 3); inkFill(g, '#dafbe1', 1.1); text(g, 'suggestion', x, -123, 7.5, C.greenInk); }
      faded(g, T < 0 ? 0 : seg(T, 5.8, 6.2), () => pill(g, 0, -40, 'prompt not stored for training (Business / Enterprise)', C.sky, C.ink, 9));
    },
  };

  /* ---------------------------------- prompt from context: the backpack */
  SC['gh300-context-backpack'] = {
    dur: 8, width: 400,
    label: 'Copilot\'s context window is like a backpack that only holds five books. For your question it packs the most useful ones: the file you are in, the code near your cursor, and your other open tabs.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const books = [['current file', true], ['near cursor', true], ['open tab: models.py', true], ['old notes.txt', false], ['open tab: utils.py', true], ['random.log', false]];
      const n = rows(T, 0.6, 0.8, 6);
      let packed = 0;
      books.forEach(([t, ok], i) => { const inBag = i < n && ok; const x = inBag ? 60 + (packed % 2) * 60 : -156 + (i % 2) * 86, y = inBag ? -110 + Math.floor(packed / 2) * 28 : -150 + Math.floor(i / 2) * 40; if (inBag) packed++; rr(g, x - 40, y - 10, 80, 20, 3); inkFill(g, inBag ? '#dbeafe' : i < n && !ok ? '#f3f4f6' : C.paper, 1.1); label(g, t, x, y + 4, 74, 7.5, i < n && !ok ? C.muted : C.ink); });
      rr(g, 10, -140, 160, 110, 10); g.lineWidth = 2; g.strokeStyle = '#a16207'; g.stroke(); text(g, 'context window (limited)', 90, -146, 8.5, C.umber);
      copilot(g, S, -40, 1, 0, n > 0 && n < 6 ? 1 : 0, n >= 6, 0.6);
    },
  };

  /* ------------------------------------- proxy filtering: the teacher reads */
  SC['gh300-proxy-filter'] = {
    dur: 8, width: 400,
    label: 'The Copilot proxy is like a teacher who reads your note before your clever friend does and after they reply: secrets, rude words and tricks (prompt injection) are taken out on the way in and the way out.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 0.6, 3.0), cut = T < 0 ? 0 : seg(T, 1.6, 1.9), back = T < 0 ? 0 : seg(T, 4.0, 6.0);
      rr(g, -20, -140, 40, 140, 4); inkFill(g, '#dbeafe', 1.4, '#2563eb'); text(g, 'proxy', 0, -146, 9, '#1d4ed8');
      const x = -170 + 250 * k;
      if (k > 0 && k < 1) { rr(g, x - 30, -90, 60, 34, 3); inkFill(g, C.paper, 1.2); text(g, 'help me fix', x, -76, 7.5, C.ink); if (x < 0 || cut < 0.5) text(g, 'key=sk-123', x, -64, 7.5, C.redInk); }
      if (cut > 0.5 && T < 3.6) xMark(g, 20, -110, 1);
      if (back > 0 && back < 1) { const bx = 80 - 250 * back; rr(g, bx - 30, -46, 60, 22, 3); inkFill(g, '#dafbe1', 1.2); text(g, 'clean code', bx, -32, 7.5, C.greenInk); }
      person(g, S, -175, 1);
      copilot(g, S, 150, -1, 0, k >= 1 && back <= 0 ? 1 : 0, back >= 1, 0.8);
    },
  };

  /* ------------------------------------------ suggestion lifecycle */
  SC['gh300-suggestion-life'] = {
    dur: 8, width: 400,
    label: 'A suggestion\'s life: you start a sentence and stop; your friend leans over and finishes it in grey (ghost text); you take it with Tab, or ignore it and keep typing. And sometimes the friend is wrong, so you check.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const steps = ['you type', 'context sent', 'ghost text shown', 'you accept or ignore'];
      const n = rows(T, 0.4, 1.4, 4);
      steps.forEach((t, i) => { const x = -150 + i * 100; rr(g, x - 44, -60, 88, 34, 4); inkFill(g, i < n ? '#ede9fe' : C.paper, 1.3); text(g, t, x, -40, 8.5, C.ink); if (i < 3) R.arrow(g, [[x + 46, -43], [x + 54, -43]], { lw: 1.4, col: C.muted, head: 4 }); });
      editor(g, -120, -176, 240, 90, 'cart.py');
      code(g, -110, -146, 'def total_price(cart):');
      if (n >= 3) code(g, -100, -128, 'return sum(i.price for i in cart)', n >= 4 ? '#e5e7eb' : '#6b7280');
      if (n >= 4) tickBadge(g, 110, -140, 1);
    },
  };

  /* ---------------------------------- refactor + document: tidy the LEGO */
  SC['gh300-refactor-tidy'] = {
    dur: 8, width: 400,
    label: 'Refactoring with Copilot is like tidying a LEGO house that works but has walls made of random bricks: same house, neater pieces, and a label on the box (/doc comments) explaining what it is.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : E.sm(seg(T, 1.0, 3.4)), doc = T < 0 ? 0 : seg(T, 4.0, 4.4);
      const cols = ['#fca5a5', '#fde68a', '#93c5fd', '#86efac', '#c4b5fd'];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const messy = (r * 7 + c * 3) % 5; const col = k > 0.5 ? cols[r] : cols[messy]; const jx = (1 - k) * ((r * 13 + c * 7) % 9 - 4); rr(g, -120 + c * 26 + jx, -24 - r * 18, 24, 16, 2); inkFill(g, col, 1.1); }
      text(g, k > 0.5 ? 'same behaviour, cleaner' : 'works, but messy', -68, 16, 8.5, C.muted);
      faded(g, doc, () => { board(g, 50, -150, 146, 70, ''); code(g, 58, -130, '"""Return the cart total', C.greenInk); code(g, 58, -116, 'including tax."""', C.greenInk); text(g, '/doc', 123, -90, 8, COP[1]); });
      copilot(g, S, 20, 1, 0, k > 0 && k < 1 ? 1 : 0, doc > 0.5, 0.7);
    },
  };

  /* --------------------------------- legacy code: grandma's recipe */
  SC['gh300-legacy-recipe'] = {
    dur: 8, width: 400,
    label: 'Modernising legacy code is like rewriting grandma\'s smudged cake recipe on a clean card. First you bake the old one and taste it (characterisation tests); the new card must make a cake that tastes exactly the same.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const taste1 = T < 0 ? 0 : seg(T, 0.8, 1.2), rew = T < 0 ? 0 : seg(T, 2.0, 4.0), taste2 = T < 0 ? 0 : seg(T, 4.6, 5.0);
      g.save(); g.translate(-140, -110); g.rotate(-0.06); rr(g, -46, -30, 92, 60, 3); inkFill(g, '#fef3c7', 1.3); for (let i = 0; i < 4; i++) ln(g, -38, -16 + i * 12, 30 - (i % 2) * 14, -16 + i * 12, 2, '#d6b98a'); circle(g, 20, 10, 9); fillC(g, 'rgba(180,130,60,0.25)'); g.restore();
      text(g, 'old (COBOL)', -140, -64, 8.5, C.muted);
      if (rew > 0) { rr(g, 40, -140, 92, 60, 3); inkFill(g, C.paper, 1.3); for (let i = 0; i < Math.round(rew * 4); i++) ln(g, 48, -126 + i * 12, 120 - (i % 2) * 14, -126 + i * 12, 1.4, C.ink); text(g, 'new (Python)', 86, -64, 8.5, C.ink); }
      [[-140, taste1, 'tests: 12 pass'], [86, taste2, 'same 12 pass']].forEach(([x, k, t]) => faded(g, k, () => { pill(g, x, -30, t, '#dafbe1', C.greenInk, 8.5); }));
      copilot(g, S, -30, 1, 0, rew > 0 && rew < 1 ? 1 : 0, taste2 > 0.5, 0.7);
    },
  };

  /* --------------------------------- security fix: the lock expert */
  SC['gh300-sql-fix'] = {
    dur: 8, width: 400,
    label: 'Copilot as a friend who has read lots of books about locks: it spots a weak lock, building SQL by gluing in the user\'s text (SQL injection), and swaps it for a strong one, a parameterised query.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const spot = T < 0 ? 0 : seg(T, 1.0, 1.4), fix = T < 0 ? 0 : seg(T, 3.0, 3.6);
      editor(g, -196, -176, 260, 100, 'users.py');
      if (fix < 0.5) { code(g, -188, -146, 'sql = "SELECT * FROM users WHERE', '#e5e7eb'); code(g, -188, -130, '  name = \'" + name + "\'"', spot > 0.5 ? '#fca5a5' : '#e5e7eb'); }
      else { code(g, -188, -146, 'sql = "SELECT * FROM users', '#e5e7eb'); code(g, -188, -130, '  WHERE name = ?"', '#86efac'); code(g, -188, -114, 'cur.execute(sql, (name,))', '#86efac'); }
      lock(g, 130, -120, 2, fix < 0.5);
      faded(g, spot * (1 - fix), () => pill(g, 130, -160, 'SQL injection risk', C.red, C.redInk, 9));
      faded(g, fix, () => pill(g, 130, -160, 'parameterised: safe', '#dafbe1', C.greenInk, 9));
      copilot(g, S, 130, -1, 0, spot > 0.5 && fix < 0.5 ? 1 : 0, fix > 0.5, 0.6);
    },
  };

  /* --------------------------------------- tests: the vending machine */
  SC['gh300-edge-tests'] = {
    dur: 8, width: 400,
    label: 'Tests are a friend who tries your cardboard vending machine every way: a normal coin, no coin, two coins at once, a button pressed twice. Ask Copilot for the edge cases, not only the happy path.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cases = [['normal coin', true], ['no coin', true], ['two coins', false], ['button twice', true]];
      const n = rows(T, 0.6, 1.2, 4);
      rr(g, -150, -150, 90, 150, 5); inkFill(g, '#fecaca', 1.5); rr(g, -140, -140, 70, 60, 3); inkFill(g, '#f8fafc', 1); for (let i = 0; i < 3; i++) { rr(g, -134 + i * 22, -130, 16, 40, 2); inkFill(g, ['#fde68a', '#bbf7d0', '#bfdbfe'][i], 1); }
      rr(g, -84, -66, 14, 20, 2); inkFill(g, C.paper, 1);
      board(g, 0, -170, 196, 120, 'test_vending.py');
      cases.forEach(([t, ok], i) => { if (i >= n) return; text(g, `test_${t.replace(/ /g, '_')}`, 10, -140 + i * 22, 8.5, C.ink, 'left'); if (ok) R.tick(g, 180, -144 + i * 22, 1, 0.6, C.greenInk); else xMark(g, 182, -144 + i * 22, 1); });
      if (n >= 4) pill(g, 98, -30, 'edge case found a bug: two coins', C.red, C.redInk, 9);
    },
  };

  /* ---------------------------------------- content exclusions: the diary */
  SC['gh300-exclusion-diary'] = {
    dur: 7.6, width: 400,
    label: 'Content exclusions: Copilot is a helper reading over your shoulder to guess what comes next, except for the files you mark as off-limits, like a secret diary. Excluded files are never sent as context.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const files = [['src/app.py', true], ['src/models.py', true], ['secrets/.env', false], ['keys/prod.pem', false]];
      const k = T < 0 ? 0 : seg(T, 0.6, 3.6);
      files.forEach(([n, ok], i) => { const y = -150 + i * 30; rr(g, -190, y, 120, 24, 3); inkFill(g, ok ? C.paper : '#f3f4f6', 1.2); text(g, n, -130, y + 16, 8.5, ok ? C.ink : C.muted); if (!ok) lock(g, -78, y + 14, 0.9, false); if (ok && k > i * 0.3) { const p = arcPt([-70, y + 12], [80, -100], 20, Math.min(1, (k - i * 0.3) * 2)); if (p[0] < 70) { rr(g, p[0] - 8, p[1] - 6, 16, 12, 2); inkFill(g, '#dbeafe', 1); } } });
      board(g, 40, -150, 150, 90, 'context sent');
      ['app.py ✓', 'models.py ✓', '.env ✗ excluded', 'prod.pem ✗ excluded'].forEach((t, i) => { if (k > 0.25 + i * 0.2) text(g, t, 50, -122 + i * 16, 8.5, i < 2 ? C.greenInk : C.redInk, 'left'); });
      copilot(g, S, 115, -1, 0, k > 0 && k < 1 ? 1 : 0, k >= 1, 0.5);
    },
  };

  /* -------------------------------------- ownership: the cousin's idea */
  SC['gh300-own-it'] = {
    dur: 7.6, width: 400,
    label: 'You ask your older cousin for help with a school project and they suggest a great idea. It is still your project: you check it, test it and hand it in under your name. Copilot suggestions work the same way.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 1.0, 1.2, 3);
      copilot(g, S, -150, 1, T < 0 ? 0 : bump(T, 0.4, 0.7, 1.0, 1.3), 0, false, 0.85);
      q(g, -80, -170, 'try this function…');
      board(g, 20, -170, 176, 110, 'your responsibility');
      ['review it', 'test it', 'check licence/references'].forEach((t, i) => { if (i < n) { text(g, t, 30, -142 + i * 22, 9, C.ink, 'left'); R.tick(g, 180, -146 + i * 22, 1, 0.6, C.greenInk); } });
      person(g, S, -30, -1, 1);
      if (n >= 3) pill(g, -30, -40, 'your name on it', C.butterSoft, C.umber, 9);
    },
  };

  /* ---------------------------------- public code filter: essay rules */
  SC['gh300-public-filter'] = {
    dur: 8, width: 400,
    label: 'Matching public code is like two essay rules a teacher could pick: block anything copied word-for-word, or allow it but show where it came from and its licence, so you can decide.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      pill(g, 0, -176, ph === 0 ? 'setting: Block' : 'setting: Allow + show references', C.sky, C.ink, 9.5);
      editor(g, -190, -150, 220, 100, 'sort.js');
      code(g, -180, -120, 'function quickSort(arr) {');
      const sug = seg(loc, 0.8, 1.2);
      if (ph === 0) { if (sug > 0.5) { code(g, -170, -104, '// matches public repo', '#6b7280'); xMark(g, 20, -112, 1); text(g, 'suggestion hidden', -80, -36, 8.5, C.redInk); } }
      else if (sug > 0.5) { code(g, -170, -104, 'if (arr.length < 2) return arr;', '#e5e7eb'); board(g, 50, -150, 146, 70, 'reference'); text(g, 'github.com/…/algos', 58, -122, 8, C.ink, 'left'); text(g, 'licence: MIT', 58, -106, 8, C.greenInk, 'left'); }
      copilot(g, S, 150, -1, 0, sug > 0 && sug < 1 ? 1 : 0, false, 0.6);
    },
  };

  /* --------------------------------------- troubleshooting: the torch */
  SC['gh300-torch-check'] = {
    dur: 8, width: 400,
    label: 'No suggestions? Like a torch that will not switch on, you check in order: is it switched on (status icon), is there a battery (a Copilot seat), is this file excluded, and what do the logs say?',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const checks = [['status icon on?', true], ['seat assigned?', true], ['file excluded?', false], ['read the logs', true]];
      const n = rows(T, 0.6, 1.3, 4);
      const lit = n >= 4;
      rr(g, -170, -70, 80, 26, 6); inkFill(g, '#374151', 1.3); poly(g, [[-90, -72], [-74, -82], [-74, -32], [-90, -42]], true); inkFill(g, '#9ca3af', 1.2);
      if (lit) { g.beginPath(); g.moveTo(-74, -80); g.lineTo(0, -120); g.lineTo(0, 0); g.lineTo(-74, -34); fillC(g, 'rgba(253,224,71,0.4)'); }
      board(g, 20, -170, 176, 120, 'check in order');
      checks.forEach(([t, ok], i) => { if (i >= n) return; text(g, `${i + 1}. ${t}`, 30, -142 + i * 22, 9, C.ink, 'left'); if (i === 2) text(g, 'yes! un-exclude it', 186, -142 + i * 22, 8, C.redInk, 'right'); else R.tick(g, 180, -146 + i * 22, 1, 0.6, C.greenInk); });
    },
  };

  /* --------------------------------- chat history + 4 S's: the notebook */
  SC['gh300-chat-notebook'] = {
    dur: 8, width: 400,
    label: 'Chat history is a notebook you keep passing to a friend: every new question is read together with the earlier ones, so a short follow-up still makes sense. Keep each request single, specific, short, and surrounded by context.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.1, 4);
      board(g, -196, -176, 230, 150, 'chat history');
      [['you: write a function to parse dates', C.ink], ['Copilot: def parse_date(s): …', COP[1]], ['you: now make it handle time zones', C.ink], ['Copilot: (uses the same function) …', COP[1]]].forEach(([t, col], i) => { if (i < n) text(g, t, -186, -148 + i * 22, 8.5, col, 'left'); });
      board(g, 50, -176, 146, 100, "the 4 S's");
      ['single task', 'specific', 'short', 'surround with context'].forEach((t, i) => text(g, `• ${t}`, 60, -150 + i * 18, 8.5, C.ink, 'left'));
      copilot(g, S, 120, -1, 0, n > 0 && n < 4 ? 1 : 0, n >= 4, 0.6);
    },
  };

  /* -------------------------------------- prompt structure: the drawing */
  SC['gh300-prompt-drawing'] = {
    dur: 8, width: 400,
    label: 'You ask your brother "draw something" and get a cat. Ask "draw a red racing car with white stripes, side view, for my poster" and you get what you wanted: a goal, context and constraints.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      const k = seg(loc, 1.0, 2.2);
      q(g, -100, -170, ph === 0 ? '"draw something"' : '"red racing car, white stripes, side view"');
      rr(g, 40, -150, 150, 110, 3); inkFill(g, C.paper, 1.4);
      if (k > 0.5) { if (ph === 0) { circle(g, 115, -95, 20); inkFill(g, '#fdba74', 1.2); poly(g, [[100, -110], [104, -124], [110, -112]], true); inkFill(g, '#fdba74', 1); poly(g, [[120, -112], [126, -124], [130, -110]], true); inkFill(g, '#fdba74', 1); xMark(g, 180, -140, 1); } else { rr(g, 66, -100, 100, 24, 8); inkFill(g, '#ef4444', 1.3); ln(g, 72, -90, 160, -90, 2, '#fff'); circle(g, 86, -74, 9); circle(g, 146, -74, 9); inkFill(g, '#374151', 1); tickBadge(g, 182, -142, 1); } }
      person(g, S, -150, 1);
      copilot(g, S, -40, 1, 0, k > 0 && k < 1 ? 1 : 0, ph === 1 && k >= 1, 0.7);
    },
  };

  /* --------------------------------------- zero vs few-shot: the monster */
  SC['gh300-few-shot'] = {
    dur: 8, width: 400,
    label: 'Zero-shot: "draw a monster", and you get any monster. Few-shot: show two monster drawings first, then ask, and the new one follows the same style. Examples in the prompt make answers consistent.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      const out = seg(loc, 1.4, 2.0);
      const monster = (x, y, col, style) => { if (style) { rr(g, x - 14, y - 26, 28, 26, 6); inkFill(g, col, 1.2); circle(g, x - 5, y - 18, 3); circle(g, x + 5, y - 18, 3); fillC(g, C.ink); ln(g, x - 8, y - 26, x - 12, y - 34, 2, col); ln(g, x + 8, y - 26, x + 12, y - 34, 2, col); } else { circle(g, x, y - 14, 15); inkFill(g, col, 1.2); circle(g, x, y - 18, 5); fillC(g, C.ink); } };
      pill(g, 0, -176, ph === 0 ? 'zero-shot: no examples' : 'few-shot: 2 examples first', C.sky, C.ink, 9.5);
      if (ph === 1) { monster(-160, -100, '#86efac', true); monster(-120, -100, '#93c5fd', true); text(g, 'examples', -140, -70, 8, C.muted); }
      q(g, -40, -140, '"draw a monster"');
      if (out > 0.5) { monster(120, -90, ph === 0 ? '#f472b6' : '#fde68a', ph === 1); text(g, ph === 0 ? 'any style' : 'same style', 120, -60, 8.5, ph === 0 ? C.muted : C.greenInk); }
      copilot(g, S, 40, 1, 0, out > 0 && out < 1 ? 1 : 0, out >= 1, 0.7);
    },
  };

  /* --------------------------------------- risks: the recipe reader */
  SC['gh300-hallucination'] = {
    dur: 8, width: 400,
    label: 'Generative AI is like a friend who has read a million recipes but never cooked. Ask for one and you get something that sounds right, but it may include an ingredient that does not exist: a hallucination. Always check.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 0.9, 4);
      const caught = T < 0 ? 0 : seg(T, 4.6, 5.0) * (1 - seg(T, 7.2, 7.7));
      board(g, -60, -176, 220, 130, 'suggested code');
      [['import requests', true], ['r = requests.get(url)', true], ['r.raise_for_status()', true], ['data = r.json_magic()', false]].forEach(([t, ok], i) => { if (i < n) { text(g, t, -50, -148 + i * 22, 9, ok ? C.ink : caught > 0.5 ? C.redInk : C.ink, 'left'); if (!ok && caught > 0.5) xMark(g, 150, -152 + i * 22, 1); } });
      faded(g, caught, () => pill(g, 50, -30, 'json_magic() does not exist', C.red, C.redInk, 9));
      copilot(g, S, -130, 1, 0, n > 0 && n < 4 ? 1 : 0, false, 0.8);
      person(g, S, 180, -1, 1, null, stand(point(breathe(REST(), S.t + 1), [30, -100], caught)));
    },
  };

  /* --------------------------------------- responsible AI: the homework robot */
  SC['gh300-rai-principles'] = {
    dur: 8, width: 400,
    label: 'A homework robot is fast, but sometimes wrong or unfair, and it might leak what you tell it. Responsible AI means designing for fairness, reliability, privacy, inclusiveness, transparency and accountability, and checking its work.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pr = ['fair', 'reliable', 'private', 'inclusive', 'transparent', 'accountable'];
      const n = rows(T, 0.5, 1.0, 6);
      pr.forEach((t, i) => { const x = -40 + (i % 3) * 80, y = -150 + Math.floor(i / 3) * 50; rr(g, x - 36, y, 72, 36, 5); inkFill(g, i < n ? '#ede9fe' : C.paper, 1.3); text(g, t, x, y + 22, 9, i < n ? COP[1] : C.muted); });
      copilot(g, S, -150, 1, 0, 0, n >= 6, 0.9);
    },
  };

  /* --------------------------------------- validate output: check answers */
  SC['gh300-validate'] = {
    dur: 8, width: 400,
    label: 'Your friend does your maths homework really fast. Before you hand it in, you check some answers yourself. With Copilot: read the code, run the tests, run code scanning, then merge.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = ['read it', 'test it', 'scan it', 'merge'];
      const k = T < 0 ? 0 : seg(T, 0.4, 6.4);
      const at = Math.min(3, Math.floor(k * 4));
      st.forEach((t, i) => { const x = -150 + i * 100; rr(g, x - 40, -80, 80, 40, 5); inkFill(g, T >= 0 && i <= at ? '#dafbe1' : C.paper, 1.3); text(g, t, x, -56, 9.5, C.ink); if (T >= 0 && i < at) R.tick(g, x + 30, -76, 1, 0.6, C.greenInk); if (i < 3) R.arrow(g, [[x + 42, -60], [x + 58, -60]], { lw: 1.4, col: C.muted, head: 4 }); });
      if (T >= 0) { const x = -150 + 300 * k; rr(g, x - 20, -120, 40, 18, 3); inkFill(g, '#ede9fe', 1.2); text(g, 'PR', x, -108, 8, COP[1]); }
      if (k >= 1) pill(g, 150, -150, 'merged', '#dafbe1', C.greenInk, 9.5);
    },
  };
})();
