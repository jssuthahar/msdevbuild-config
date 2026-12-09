// AI-901, part A: AI concepts.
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
  const BOTS = { orange: ['#d97757', '#a8553a', '#e8b7a3'], teal: ['#3d7a8c', '#2a5866', '#a9c9d1'], violet: ['#7c3aed', '#5b21b6', '#c4b5fd'], blue: ['#2563eb', '#1e3a8a', '#93c5fd'] };
  const bot = (g, S, x, sx, k = 0, glow = 0, happy = false, col = 'orange', aim = [30, -84], sc = 1) => { const [c, d, f] = BOTS[col]; const pose = stand(point(breathe(REST(), S.t + x * 0.01), aim, k)); g.save(); g.translate(x, 0); g.scale(sc, sc); fig(g, pose, 0, 0, { sx, ink: c, far: f, bot: { col: c, dark: d, glow, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } }); g.restore(); };
  const person = (g, S, x, sx = 1, o = 0, col, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const q = (g, x, y, t, col = C.butterSoft) => { const w = R.tw(g, t, 8.5) + 14; rr(g, x - w / 2, y - 11, w, 20, 8); inkFill(g, col, 1.1); text(g, t, x, y + 3, 8.5, C.ink); };
  const mango = (g, x, y, s = 1, col = '#fbbf24') => { g.beginPath(); g.ellipse(x, y, 10 * s, 13 * s, 0.4, 0, Math.PI * 2); inkFill(g, col, 1.1); ln(g, x + 4 * s, y - 12 * s, x + 7 * s, y - 16 * s, 1.4, '#15803d'); };

  /* ------------------------------------------------- what is AI: mangoes */
  SC['ai901-learn-mangoes'] = {
    dur: 8, width: 400,
    label: 'Machine learning is like teaching your little brother to spot mangoes: you do not give him a rulebook, you show him lots of examples, mango and not mango. Then he can spot a new mango by himself.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ex = [['mango', true, '#fbbf24'], ['apple', false, '#ef4444'], ['mango', true, '#f59e0b'], ['lemon', false, '#fde047']];
      const n = rows(T, 0.4, 0.8, 4);
      ex.forEach(([t, ok, col], i) => { if (i >= n) return; const x = -170 + i * 44; if (t === 'apple') { circle(g, x, -120, 11); inkFill(g, col, 1.1); } else if (t === 'lemon') { g.beginPath(); g.ellipse(x, -120, 13, 9, 0, 0, Math.PI * 2); inkFill(g, col, 1.1); } else mango(g, x, -120, 1, col); if (ok) R.tick(g, x, -96, 1, 0.7, C.greenInk); else xMark(g, x, -94, 1); });
      text(g, 'examples', -104, -150, 9, C.umber);
      const guess = T < 0 ? 0 : seg(T, 4.6, 5.0);
      mango(g, 120, -120, 1.2, '#facc15');
      text(g, 'new fruit', 120, -150, 9, C.umber);
      faded(g, guess, () => pill(g, 120, -80, 'mango! (91% sure)', '#dafbe1', C.greenInk, 9));
      person(g, S, 60, 1, 0, '#3d7a8c', stand(point(breathe(REST(), S.t), [30, -110], T < 0 ? 0 : bump(T, 4.4, 4.7, 5.6, 5.9))));
      person(g, S, -40, 1, 1);
    },
  };

  /* ------------------------------------------- AI workloads: the helpers */
  SC['ai901-workload-helpers'] = {
    dur: 8.4, width: 400,
    label: 'AI workloads are like a school of helpers: one writes stories (generative AI), one reads letters and says if the writer is happy or sad (language), one types what you say (speech), one looks at pictures (vision), and one gets jobs done with tools (agents).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const H = [['writes', 'generative', 'orange'], ['reads mood', 'language', 'teal'], ['types speech', 'speech', 'violet'], ['looks at pictures', 'vision', 'blue'], ['does jobs', 'agents', 'orange']];
      const i = T < 0 ? -1 : Math.min(4, Math.floor(T / 1.5));
      H.forEach(([what, n, col], j) => { const x = -160 + j * 80; bot(g, S, x, 1, 0, j === i ? 1 : 0, false, col, [30, -84], 0.65); text(g, n, x, 16, 8.5, j === i ? C.umber : C.ink); if (j === i) q(g, x, -120, what); });
    },
  };

  /* ------------------------------------------- choosing a model: toolbox */
  SC['ai901-toolbox-models'] = {
    dur: 7.6, width: 400,
    label: 'Choosing a model is like a toolbox: a big multi-tool (a large model) can do lots of things but is heavy and slow; a small screwdriver (a small model) is light and quick, perfect for one simple job.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pick = T < 0 ? -1 : T < 3.4 ? 0 : 1;
      rr(g, -150, -60, 120, 60, 4); inkFill(g, pick === 0 ? '#fef3c7' : C.paper, 1.4);
      rr(g, -130, -50, 80, 24, 6); inkFill(g, '#ef4444', 1.3); for (let i = 0; i < 4; i++) { ln(g, -120 + i * 18, -50, -126 + i * 18, -74, 3, '#9ca3af'); }
      text(g, 'large model: does a lot', -90, 16, 8.5, C.ink); text(g, 'heavy, slower, costs more', -90, -86, 8, C.muted);
      rr(g, 40, -60, 120, 60, 4); inkFill(g, pick === 1 ? '#dafbe1' : C.paper, 1.4);
      rr(g, 70, -40, 50, 10, 4); inkFill(g, '#3b82f6', 1.2); ln(g, 120, -35, 140, -35, 3, '#6b7280');
      text(g, 'small model: one job, fast', 100, 16, 8.5, C.ink);
      q(g, 0, -150, pick === 1 ? 'job: sort emails → small model' : 'job: write a report → large model');
    },
  };

  /* ------------------------------------- vision vs generation: two friends */
  SC['ai901-vision-vs-gen'] = {
    dur: 8, width: 400,
    label: 'Computer vision is a friend who looks at your photo and says "a cat on a red sofa". Image generation is the opposite: you describe a picture, and a friend draws it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      const k = seg(loc, 0.6, 2.0);
      pill(g, 0, -176, ph === 0 ? 'vision: picture → words' : 'generation: words → picture', C.sky, C.ink, 9.5);
      const pic = (x, a) => faded(g, a, () => { rr(g, x - 40, -130, 80, 60, 3); inkFill(g, '#e0ecfb', 1.3); rr(g, x - 30, -96, 60, 18, 4); inkFill(g, '#ef4444', 1); circle(g, x, -104, 9); inkFill(g, '#fdba74', 1); });
      if (ph === 0) { pic(-110, 1); faded(g, k, () => q(g, 110, -100, 'a cat on a red sofa', '#dafbe1')); }
      else { q(g, -110, -100, 'a cat on a red sofa'); pic(110, k); }
      bot(g, S, 0, 1, 0, k > 0 && k < 1 ? 1 : 0, k >= 1, ph === 0 ? 'teal' : 'violet', [30, -84], 0.8);
    },
  };

  /* --------------------------------------- fairness: the front-row teacher */
  SC['ai901-fairness-rows'] = {
    dur: 8, width: 400,
    label: 'Bias: a teacher who learned what a good student looks like only from the front row gives better marks to kids who sit in front. Training on the whole class (representative data) makes the marks fair.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const fixed = T >= 0 && T > 4;
      const kids = [['front', -120, '#3d7a8c'], ['front', -60, '#d97757'], ['back', 60, '#6366f1'], ['back', 120, '#16a34a']];
      kids.forEach(([row, x, col]) => { const good = fixed || row === 'front'; person(g, S, x, 1, x, col); pill(g, x, -140, good ? 'A' : 'C', good ? '#dafbe1' : C.red, good ? C.greenInk : C.redInk, 10); });
      text(g, 'front row', -90, 16, 8.5, C.muted); text(g, 'back row', 90, 16, 8.5, C.muted);
      pill(g, 0, -176, fixed ? 'trained on the whole class: fair' : 'trained on the front row only: biased', fixed ? '#dafbe1' : C.red, fixed ? C.greenInk : C.redInk, 9.5);
    },
  };

  /* --------------------------------- generative vs agent: the backpack */
  SC['ai901-storyteller-backpack'] = {
    dur: 8, width: 400,
    label: 'Generative AI is a storyteller: you ask, it makes up words or pictures. An agent is a storyteller with a backpack of tools, a phone and a calendar, so it can actually do things, like book the appointment.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      bot(g, S, -40, 1, ph === 1 ? bump(loc, 1.0, 1.3, 2.4, 2.7) : 0, 0, loc > 2.6, 'orange', [34, -80], 0.95);
      if (ph === 0) { q(g, -40, -170, 'Write a poem about rain'); faded(g, seg(loc, 1.0, 1.4), () => { board(g, 40, -150, 150, 70, 'poem'); text(g, 'Pitter, patter, on the sill…', 50, -120, 8.5, C.ink, 'left'); }); }
      else {
        q(g, -40, -170, 'Book me a haircut on Friday');
        rr(g, -78, -96, 22, 30, 4); inkFill(g, '#a16207', 1.2); text(g, 'tools', -67, -104, 7, C.umber);
        rr(g, 60, -120, 40, 30, 3); inkFill(g, '#1f2937', 1); text(g, '☎', 80, -100, 12, '#fff');
        rr(g, 120, -120, 60, 50, 3); inkFill(g, C.paper, 1.3); text(g, 'Friday', 150, -104, 8.5, C.umber);
        if (loc > 2.6) { rr(g, 126, -96, 48, 14, 2); inkFill(g, '#dafbe1', 1); text(g, '10:00 haircut', 150, -86, 6.5, C.greenInk); }
      }
      pill(g, 60, -40, ph === 0 ? 'generative: creates' : 'agent: plans and acts', C.sky, C.ink, 9);
    },
  };

  /* --------------------------------- how generative AI works: next word */
  SC['ai901-next-word'] = {
    dur: 8, width: 400,
    label: 'A language model is like a friend who has read every storybook. You start a sentence, and they guess the most likely next word, then the next, one token at a time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const words = ['Once', 'upon', 'a', 'time,', 'a', 'little', 'dragon', 'lived…'];
      const n = T < 0 ? 4 : Math.min(8, 4 + Math.floor(seg(T, 0.6, 6.0) * 4.99));
      board(g, -196, -176, 392, 50, '');
      let x = -186; words.slice(0, n).forEach((w, i) => { text(g, w, x, -146, 11, i >= 4 ? '#7c3aed' : C.ink, 'left'); x += R.tw(g, w, 11) + 6; });
      const cands = n < 8 ? [['little', 0.62], ['big', 0.21], ['green', 0.09]] : [['lived', 0.7], ['flew', 0.2], ['sang', 0.05]];
      board(g, 20, -110, 176, 90, 'next token?');
      cands.forEach(([w, p], i) => { text(g, w, 30, -84 + i * 22, 9, C.ink, 'left'); rr(g, 80, -94 + i * 22, 100 * p, 12, 2); fillC(g, i === 0 ? '#7c3aed' : '#d1d5db'); text(g, `${Math.round(p * 100)}%`, 186, -84 + i * 22, 8, C.muted, 'right'); });
      bot(g, S, -100, 1, 0, 1, false, 'violet', [30, -84], 0.85);
    },
  };

  /* ------------------------------------- extraction: treasure hunt */
  SC['ai901-treasure-hunt'] = {
    dur: 7.6, width: 400,
    label: 'Information extraction is a treasure hunt in a messy room: you do not want the whole room, just three things: the name, the date and the total.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.8, 1.2, 3);
      const items = [['name', -140, -40, '#fde68a'], ['date', -40, -90, '#bfdbfe'], ['total', 60, -30, '#bbf7d0']];
      for (let i = 0; i < 12; i++) { const x = -180 + (i * 37) % 260, y = -20 - ((i * 53) % 110); rr(g, x, y, 22, 14, 2); inkFill(g, '#f3f4f6', 1); }
      items.forEach(([t, x, y, col], i) => { rr(g, x - 18, y - 10, 36, 20, 3); inkFill(g, col, 1.2); text(g, t, x, y + 4, 8, C.ink); if (i < n) { circle(g, x, y, 20); g.lineWidth = 2; g.strokeStyle = C.redInk; g.stroke(); } });
      board(g, 110, -170, 86, 80, 'found');
      items.slice(0, n).forEach(([t], i) => text(g, `✓ ${t}`, 120, -140 + i * 18, 9, C.greenInk, 'left'));
    },
  };

  /* ------------------------------------- deployment + parameters: knobs */
  SC['ai901-deploy-knobs'] = {
    dur: 7.6, width: 400,
    label: 'Deploying a model is putting the robot on a desk with a name tag so apps can call it. Parameters are its knobs: temperature for creativity, max tokens for how long it may talk.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tag = T < 0 ? 1 : seg(T, 0.6, 1.0);
      const temp = T < 0 ? 0.3 : 0.3 + 0.6 * E.sm(seg(T, 2.0, 3.0)) * (1 - E.sm(seg(T, 6.4, 7.2)));
      const maxT = T < 0 ? 0.4 : 0.4 + 0.5 * E.sm(seg(T, 3.6, 4.6)) * (1 - E.sm(seg(T, 6.4, 7.2)));
      rr(g, -80, -46, 120, 46, 3); inkFill(g, C.wood, 1.4);
      bot(g, S, -20, 1, 0, 0, false, 'teal', [30, -84], 0.8);
      faded(g, tag, () => { rr(g, -60, -40, 80, 16, 3); inkFill(g, C.paper, 1.1); text(g, 'deployment: buddy', -20, -29, 7.5, C.ink); });
      [['temperature', temp, -140], ['max tokens', maxT, 120]].forEach(([n, v, x]) => { circle(g, x, -110, 26); inkFill(g, C.paper, 1.4); const a = Math.PI * (0.8 + 1.4 * v); ln(g, x, -110, x + Math.cos(a) * 20, -110 + Math.sin(a) * 20, 2.6, C.redInk); text(g, n, x, -72, 8.5, C.ink); text(g, n === 'temperature' ? v.toFixed(1) : String(Math.round(v * 2000)), x, -150, 9, C.umber); });
    },
  };

  /* ------------------------------ reliability, safety, privacy: bus driver */
  SC['ai901-bus-driver'] = {
    dur: 8, width: 400,
    label: 'A good school bus driver is reliable (on time every day), safe (slows down in the rain), keeps your address private, and locks the doors (security). Good AI needs the same four things.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.4, 4);
      const x = -150 + (T < 0 ? 0 : 300 * seg(T, 0.2, 6.6));
      ln(g, -196, -4, 196, -4, 2, C.faint);
      rr(g, x - 40, -50, 80, 40, 6); inkFill(g, '#fbbf24', 1.4); for (let i = 0; i < 3; i++) { rr(g, x - 32 + i * 22, -44, 16, 12, 2); inkFill(g, '#dbeafe', 1); } circle(g, x - 24, -8, 7); circle(g, x + 24, -8, 7); inkFill(g, '#374151', 1);
      if (n >= 2) for (let i = 0; i < 8; i++) { const rx = -180 + ((i * 50 + (T < 0 ? 0 : T) * 30) % 380), ry = -170 + ((i * 37) % 90); ln(g, rx, ry, rx - 3, ry + 8, 1.2, '#93c5fd'); }
      [['reliable', '#dafbe1'], ['safe', '#dbeafe'], ['private', '#fef3c7'], ['secure', '#ede9fe']].forEach(([t, col], i) => { if (i < n) pill(g, -120 + i * 80, -120, t, col, C.ink, 9); });
    },
  };

  /* ----------------------------------- responsible AI: the robot referee */
  SC['ai901-robot-referee'] = {
    dur: 8.4, width: 400,
    label: 'The six principles of responsible AI, as a robot referee: the same call for everyone (fairness), works in every weather (reliability and safety), keeps players\' details private, works for every player (inclusiveness), explains each call (transparency), and a human can overrule it (accountability).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pr = ['fair', 'reliable + safe', 'private + secure', 'inclusive', 'transparent', 'accountable'];
      const n = rows(T, 0.4, 1.1, 6);
      bot(g, S, -150, 1, T < 0 ? 0 : bump(T % 1.1, 0.1, 0.3, 0.6, 0.9) * 0.8 * (1 - seg(T, 7.2, 7.6)), 0, n >= 6, 'blue', [30, -110], 0.9);
      pr.forEach((t, i) => { const x = -40 + (i % 3) * 80, y = -150 + Math.floor(i / 3) * 50; rr(g, x - 36, y, 72, 36, 5); inkFill(g, i < n ? '#dafbe1' : C.paper, 1.3); label(g, t, x, y + 22, 66, 8.5, i < n ? C.greenInk : C.muted); });
      text(g, '6 principles', 40, -10, 9, C.umber);
    },
  };

  /* ------------------------------------ speech: the typist and the reader */
  SC['ai901-typist-reader'] = {
    dur: 8, width: 400,
    label: 'Speech recognition is a super-fast typist who writes down everything you say. Speech synthesis is a reader who reads any text out loud in a natural voice.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      const wave = (x, y, on, col) => { if (!on) return; g.beginPath(); for (let i = 0; i < 26; i++) { const xx = x + i * 3, yy = y + Math.sin(i * 0.8 + S.t * 12) * 5; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(); };
      board(g, 40, -170, 156, 60, ph === 0 ? 'speech to text' : 'text to speech');
      const s = 'See you at five!';
      if (ph === 0) { person(g, S, -160, 1); wave(-130, -104, loc > 0.3 && loc < 2.4, '#3b82f6'); text(g, s.slice(0, Math.round(s.length * seg(loc, 0.5, 2.6))), 50, -140, 10, C.ink, 'left'); bot(g, S, -10, -1, 0, loc < 2.6 ? 1 : 0, false, 'teal', [30, -84], 0.8); }
      else { text(g, s, 50, -140, 10, C.ink, 'left'); person(g, S, -160, 1); bot(g, S, -10, -1, 0, 0, false, 'violet', [30, -84], 0.8); wave(-80, -96, loc > 0.6 && loc < 3.0, '#7c3aed'); }
    },
  };

  /* ------------------------------------ text analysis: the highlighters */
  SC['ai901-highlighters'] = {
    dur: 8, width: 400,
    label: 'Text analysis is a fast reader with coloured highlighters: yellow for the important ideas (key phrases), blue for names and places (entities), and a happy or grumpy face for the mood (sentiment).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.4, 3);
      board(g, -196, -170, 300, 100, 'review');
      const segs = [['The ', null], ['coffee', 'y'], [' in ', null], ['Kuala Lumpur', 'b'], [' was ', null], ['amazing', 'y'], ['!', null]];
      let x = -186; segs.forEach(([t, k]) => { const w = R.tw(g, t, 11); if (k === 'y' && n >= 1) { rr(g, x - 1, -146, w + 2, 18, 3); fillC(g, '#fde68a'); } if (k === 'b' && n >= 2) { rr(g, x - 1, -146, w + 2, 18, 3); fillC(g, '#bfdbfe'); } text(g, t, x, -132, 11, C.ink, 'left'); x += w; });
      if (n >= 3) { circle(g, 150, -120, 22); inkFill(g, '#dafbe1', 1.4); g.beginPath(); g.arc(150, -118, 11, 0.3, Math.PI - 0.3); g.strokeStyle = C.greenInk; g.lineWidth = 2; g.stroke(); circle(g, 143, -126, 2); circle(g, 157, -126, 2); fillC(g, C.greenInk); text(g, 'positive', 150, -86, 9, C.greenInk); }
      pill(g, -120, -40, 'key phrases', '#fde68a', C.ink, 8.5); pill(g, -20, -40, 'entities', '#bfdbfe', C.ink, 8.5); pill(g, 70, -40, 'sentiment', '#dafbe1', C.ink, 8.5);
    },
  };

  /* --------------------------------- transparency: show your working */
  SC['ai901-show-working'] = {
    dur: 8, width: 400,
    label: 'Transparency is "show your working" in maths: anyone can see how the answer was reached. Accountability is your name on the homework: a person is responsible for the result.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.0, 4);
      board(g, -150, -176, 220, 150, 'loan decision');
      ['income: $4,000 ✓', 'existing loans: 1 ✓', 'missed payments: 0 ✓', '→ approved (score 82)'].forEach((t, i) => { if (i < n) text(g, t, -140, -146 + i * 22, 9.5, i === 3 ? C.greenInk : C.ink, 'left'); });
      faded(g, T < 0 ? 0 : seg(T, 4.8, 5.2), () => { rr(g, -40, -56, 100, 22, 3); inkFill(g, '#fef3c7', 1.2); text(g, 'owner: R. Kumar', 10, -41, 8.5, C.umber); });
      pill(g, 128, -120, 'transparent: see why', C.sky, C.ink, 9);
      pill(g, 128, -80, 'accountable: who owns it', '#fef3c7', C.umber, 9);
    },
  };
})();
