// AI-901, part B: Microsoft Foundry hands-on lessons.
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
  const env = (g, x, y, k = 1) => { faded(g, k, () => { rr(g, x - 18, y - 12, 36, 24, 2); inkFill(g, C.paper, 1.2); ln(g, x - 18, y - 12, x, y, 1, C.muted); ln(g, x + 18, y - 12, x, y, 1, C.muted); }); };
  const wave = (g, S, x, y, on, col) => { if (!on) return; g.beginPath(); for (let i = 0; i < 24; i++) { const xx = x + i * 3, yy = y + Math.sin(i * 0.8 + S.t * 12) * 5; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(); };

  /* ---------------------------------------- what is Foundry: the school */
  SC['ai901-foundry-school'] = {
    dur: 7.4, width: 400,
    label: 'Microsoft Foundry is like a school building: the building (the Foundry resource) has the electricity, security guard and fee office; each classroom (a project) is where a team builds with models and agents.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = T < 0 ? 3 : rows(T, 0.6, 1.0, 3);
      rr(g, -170, -150, 340, 150, 4); inkFill(g, '#f4f4f2', 1.6); poly(g, [[-180, -150], [0, -180], [180, -150]], true); inkFill(g, C.redInk, 1.4);
      text(g, 'Foundry resource: power, security, billing', 0, -136, 9, C.umber);
      [['project: support bot', -110], ['project: search', 0], ['project: vision', 110]].forEach(([t, x], i) => { rr(g, x - 50, -120, 100, 110, 3); inkFill(g, i < n ? ['#dbeafe', '#fde68a', '#dcfce7'][i] : C.paper, 1.3); label(g, t, x, -104, 94, 8.5, C.ink); bot(g, S, x, 1, 0, i < n ? 0 : 0, false, ['orange', 'teal', 'violet'][i], [30, -84], 0.6); });
    },
  };

  /* --------------------------------------- deploy + chat: name the robot */
  SC['ai901-deploy-buddy'] = {
    dur: 8, width: 400,
    label: 'Deploying a model: from a big menu of robots you point at one and say "that one, and I\'ll call it Buddy". Now Buddy sits at your desk and you can chat with it in the playground.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let pick = 0, chat = 0;
      if (T >= 0) { pick = E.sm(seg(T, 1.0, 2.2)); chat = rows(T, 3.0, 1.2, 3); }
      board(g, -196, -176, 150, 120, 'model catalog');
      ['gpt-4.1', 'gpt-4.1-mini', 'phi-4', 'llama'].forEach((m, i) => text(g, m, -186, -148 + i * 20, 9, i === 1 && T >= 0 && T > 0.6 ? C.greenInk : C.ink, 'left'));
      const p = arcPt([-120, -120], [60, -40], 40, pick);
      bot(g, S, p[0], -1, 0, 0, chat > 0, 'teal', [30, -84], 0.5 + 0.3 * pick);
      if (pick > 0.9) { rr(g, 36, -24, 48, 14, 3); inkFill(g, C.butterSoft, 1); text(g, 'Buddy', 60, -14, 8, C.umber); }
      board(g, 100, -176, 96, 110, 'playground');
      ['you: Hi!', 'Buddy: Hello!', 'you: Help me…'].slice(0, chat).forEach((t, i) => text(g, t, 108, -148 + i * 18, 8, i % 2 ? '#2a5866' : C.ink, 'left'));
    },
  };

  /* -------------------------------------- prompts: the sweet-shop helper */
  SC['ai901-sweetshop-prompt'] = {
    dur: 8, width: 400,
    label: 'Prompts are like a new helper at a sweet shop. The owner\'s rules on day one ("sell sweets only, be polite, always say the price") are the system prompt. The customer\'s question is the user prompt.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const rules = T < 0 ? 3 : rows(T, 0.4, 0.7, 3);
      board(g, -196, -176, 170, 90, 'system prompt (owner)');
      ['sell sweets only', 'be polite', 'always say the price'].slice(0, rules).forEach((t, i) => text(g, `• ${t}`, -186, -150 + i * 18, 9, C.ink, 'left'));
      const ask = T < 0 ? 0 : seg(T, 2.6, 3.0), ans = T < 0 ? 0 : seg(T, 4.0, 4.4), off = T < 0 ? 0 : seg(T, 5.6, 6.0);
      faded(g, ask * (1 - off), () => q(g, 110, -150, 'user: Two lollipops please'));
      faded(g, ans * (1 - off), () => q(g, 70, -110, 'Here you go! That is $2.', '#dafbe1'));
      faded(g, off, () => q(g, 110, -150, 'user: Fix my laptop?'));
      faded(g, off, () => q(g, 70, -110, 'Sorry, I only sell sweets.', '#fef3c7'));
      rr(g, -40, -46, 110, 46, 3); inkFill(g, '#fbcfe8', 1.4);
      bot(g, S, 20, 1, 0, 0, ans > 0.5, 'orange', [30, -84], 0.8);
      person(g, S, 160, -1, 1, '#3d7a8c');
    },
  };

  /* ------------------------------------------ chat app SDK: phone call */
  SC['ai901-sdk-call'] = {
    dur: 7.6, width: 400,
    label: 'Calling a model from code is like phoning a friend: you need their number (the endpoint), you prove who you are (a credential such as DefaultAzureCredential), and then you can talk (send messages).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.2, 3);
      board(g, -196, -192, 180, 64, 'app.py');
      ['endpoint = "https://…/project"', 'cred = DefaultAzureCredential()', 'client.chat("Hi")'].forEach((t, i) => text(g, t, -186, -166 + i * 13, 8, i < n ? C.ink : C.faint, 'left'));
      rr(g, -60, -70, 30, 50, 4); inkFill(g, '#1f2937', 1.2); text(g, '☎', -45, -40, 12, '#fff');
      if (n >= 3 && T < 6.8) for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-30, -50, 10 + i * 8, -0.6, 0.6); g.strokeStyle = C.amber; g.lineWidth = 1.5; g.stroke(); }
      bot(g, S, 120, -1, 0, n >= 3 ? 1 : 0, n >= 3, 'teal', [30, -84], 0.9);
      if (n >= 3) q(g, 120, -150, 'Hello! How can I help?', '#dafbe1');
      person(g, S, -120, 1);
    },
  };

  /* --------------------------------------- build an agent: robot + backpack */
  SC['ai901-agent-backpack'] = {
    dur: 7.6, width: 400,
    label: 'An agent in the Foundry portal: the brain is the model, the note on its arm ("be polite, only talk about our products") is the instructions, and the backpack holds tools like file search. Then you test it in the playground.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.2, 4);
      const parts = [['model: gpt-4.1-mini', '#dbeafe'], ['instructions: be polite', '#fef3c7'], ['tool: file search', '#dcfce7'], ['test in playground', '#ede9fe']];
      parts.forEach(([t, col], i) => { const y = -170 + i * 30; rr(g, -196, y, 170, 24, 4); inkFill(g, i < n ? col : C.paper, 1.2); text(g, t, -111, y + 16, 8.5, i < n ? C.ink : C.muted); });
      bot(g, S, 60, -1, 0, n >= 4 ? 1 : 0, n >= 4, 'orange', [30, -84], 1);
      if (n >= 2) { rr(g, 44, -84, 26, 12, 2); inkFill(g, C.butterSoft, 1); }
      if (n >= 3) { rr(g, 66, -94, 18, 30, 4); inkFill(g, '#a16207', 1.2); }
      if (n >= 4) q(g, 140, -150, 'Q: return policy?', C.paper);
    },
  };

  /* ---------------------------------------- client app: the window */
  SC['ai901-agent-window'] = {
    dur: 7.6, width: 400,
    label: 'A client app for an agent: the agent is like a librarian in a back room, and your app is the little window in the wall. You pass a note through the window, the librarian works on it, and passes the answer back.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const go = T < 0 ? 0 : seg(T, 0.6, 1.8), back = T < 0 ? 0 : seg(T, 3.6, 4.8);
      rr(g, -20, -170, 216, 170, 3); inkFill(g, '#f4f4f2', 1.6); text(g, 'back room (agent)', 88, -156, 9, C.umber);
      rr(g, -26, -110, 14, 40, 2); inkFill(g, '#dbeafe', 1.4); text(g, 'app', -19, -116, 8, '#1d4ed8');
      person(g, S, -130, 1);
      if (go > 0 && go < 1) { const p = arcPt([-100, -90], [60, -90], 20, go); env(g, p[0], p[1]); }
      if (back > 0 && back < 1) { const p = arcPt([60, -90], [-100, -90], 20, back); rr(g, p[0] - 18, p[1] - 12, 36, 24, 2); inkFill(g, '#dafbe1', 1.2); }
      bot(g, S, 120, -1, 0, go >= 1 && back <= 0 ? 1 : 0, back >= 1, 'violet', [30, -84], 0.9);
      if (back >= 1) q(g, -110, -150, 'answer received', '#dafbe1');
    },
  };

  /* -------------------------------------------- image generation: drawer */
  SC['ai901-draw-rocket'] = {
    dur: 7.6, width: 400,
    label: 'An image model is like a friend who draws brilliantly but has never seen your room. Describe it, "a blue rocket on a green rug next to a sleeping cat", and they draw exactly that.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 1.6, 4.4);
      q(g, -100, -170, 'blue rocket, green rug, sleeping cat');
      rr(g, 20, -150, 170, 130, 3); inkFill(g, C.paper, 1.5);
      if (k > 0.2) { rr(g, 40, -50, 130, 20, 6); inkFill(g, '#86efac', 1.2); }
      if (k > 0.5) { poly(g, [[80, -50], [90, -110], [100, -50]], true); inkFill(g, '#3b82f6', 1.3); poly(g, [[86, -110], [90, -126], [94, -110]], true); inkFill(g, '#ef4444', 1.1); }
      if (k > 0.8) { g.beginPath(); g.ellipse(140, -58, 18, 9, 0, 0, Math.PI * 2); inkFill(g, '#fdba74', 1.1); text(g, 'z', 156, -74, 9, C.muted); }
      bot(g, S, -60, 1, T < 0 ? 0 : Math.abs(Math.sin(T * 6)) * 0.6 * bump(T, 1.4, 1.8, 4.0, 4.6), k > 0 && k < 1 ? 1 : 0, k >= 1, 'violet', [36, -80], 0.9);
    },
  };

  /* --------------------------------------------- visual prompt: envelope */
  SC['ai901-photo-envelope'] = {
    dur: 7.4, width: 400,
    label: 'Normally you can only send the model a letter. A multimodal model lets you put a photo in the envelope too, and write "What animal is this?"',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const put = T < 0 ? 0 : seg(T, 0.6, 1.4), send = T < 0 ? 0 : seg(T, 1.8, 3.2), ans = T < 0 ? 0 : seg(T, 3.6, 4.0) * (1 - seg(T, 6.8, 7.2));
      const ex = -110 + 200 * send;
      env(g, ex, -80);
      const pp = arcPt([-170, -130], [ex, -84], 20, put);
      if (send < 1) { rr(g, pp[0] - 10, pp[1] - 8, 20, 16, 1); inkFill(g, '#fde68a', 1); circle(g, pp[0], pp[1], 4); fillC(g, '#a16207'); }
      if (send < 0.1) text(g, 'What animal is this?', -110, -50, 8, C.ink);
      bot(g, S, 140, -1, 0, send >= 1 && ans < 0.5 ? 1 : 0, ans > 0.5, 'blue', [30, -84], 0.9);
      faded(g, ans, () => q(g, 100, -160, 'A red fox.', '#dafbe1'));
      person(g, S, -170, 1);
    },
  };

  /* --------------------------------------------- vision app: pen pal */
  SC['ai901-pen-pal'] = {
    dur: 7.6, width: 400,
    label: 'A vision app posts a letter to a clever pen pal: the photo is packed into the envelope as text (a data URL), along with the question, and the reply comes back by post.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const enc = T < 0 ? 0 : seg(T, 0.6, 1.8), send = T < 0 ? 0 : seg(T, 2.2, 3.6), rep = T < 0 ? 0 : seg(T, 4.2, 5.4);
      rr(g, -186, -140, 50, 40, 2); inkFill(g, '#fde68a', 1.2); text(g, 'photo.jpg', -161, -92, 8, C.ink);
      if (enc > 0) text(g, 'data:image/jpeg;base64,/9j/4AAQ…'.slice(0, Math.round(34 * enc)), -186, -70, 7.5, C.greenInk, 'left');
      const ex = -100 + 220 * send;
      if (send > 0 && send < 1) env(g, ex, -110);
      if (rep > 0 && rep < 1) { const x = 120 - 220 * rep; rr(g, x - 18, -122, 36, 24, 2); inkFill(g, '#dafbe1', 1.2); }
      if (rep >= 1) q(g, -60, -160, 'reply: "It is a koala."', '#dafbe1');
      bot(g, S, 150, -1, 0, send >= 1 && rep <= 0 ? 1 : 0, rep >= 1, 'blue', [30, -84], 0.9);
    },
  };

  /* ---------------------------------- spoken prompts: straight to the model */
  SC['ai901-spoken-direct'] = {
    dur: 8, width: 400,
    label: 'The old way: whisper to a friend, they write it down, pass it to the teacher, and someone reads the answer back. An audio-capable model hears your question directly and answers.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      person(g, S, -170, 1);
      if (ph === 0) {
        const chain = ['speech to text', 'model', 'text to speech'];
        chain.forEach((t, i) => { rr(g, -100 + i * 90, -110, 80, 30, 4); inkFill(g, Math.floor(loc / 1.1) === i ? '#fef3c7' : C.paper, 1.2); text(g, t, -60 + i * 90, -91, 8.5, C.ink); });
        pill(g, 0, -170, 'old way: 3 hops', C.paper, C.ink, 9.5);
      } else {
        wave(g, S, -140, -104, loc < 1.6, '#3b82f6');
        faded(g, seg(loc, 0, 0.3) * (1 - seg(loc, 3.6, 4.0)), () => bot(g, S, 60, -1, 0, loc > 1.0 && loc < 2.2 ? 1 : 0, loc > 2.2, 'violet', [30, -84], 1));
        wave(g, S, -40, -96, loc > 2.2 && loc < 3.6, '#7c3aed');
        pill(g, 0, -170, 'audio model: one hop', '#dafbe1', C.greenInk, 9.5);
      }
    },
  };

  /* --------------------------------------- text analysis app: redaction */
  SC['ai901-text-app'] = {
    dur: 7.6, width: 400,
    label: 'A text analysis app runs the review through Azure Language: it finds the mood, picks out names and places, and blacks out personal data such as a phone number before you store it.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.8, 1.2, 3);
      board(g, -196, -176, 390, 70, 'review');
      text(g, 'Great service from Priya in Penang!', -186, -146, 10, C.ink, 'left');
      text(g, 'Call me on', -186, -126, 10, C.ink, 'left');
      const px = -186 + R.tw(g, 'Call me on ', 10);
      if (n >= 3) { rr(g, px - 2, -137, R.tw(g, '012-345 6789', 10) + 4, 15, 2); fillC(g, '#111827'); } else text(g, '012-345 6789', px, -126, 10, C.ink, 'left');
      if (n >= 1) pill(g, -120, -70, 'sentiment: positive', '#dafbe1', C.greenInk, 9);
      if (n >= 2) pill(g, 30, -70, 'entities: Priya, Penang', '#bfdbfe', C.ink, 9);
      if (n >= 3) pill(g, 150, -70, 'PII redacted', '#e5e7eb', C.ink, 9);
      bot(g, S, -150, 1, 0, n > 0 && n < 3 ? 1 : 0, n >= 3, 'teal', [30, -84], 0.55);
    },
  };

  /* ----------------------------------------- Speech app: two tricks */
  SC['ai901-speech-tricks'] = {
    dur: 8, width: 400,
    label: 'Azure Speech is two tricks in one box: it listens and writes down what you said (recognition), and it reads text aloud in a natural voice (synthesis).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      rr(g, -30, -90, 80, 60, 6); inkFill(g, '#ede9fe', 1.5); text(g, 'Azure Speech', 10, -56, 8.5, '#5b21b6');
      person(g, S, -150, 1);
      if (ph === 0) { wave(g, S, -120, -100, loc < 1.8, '#3b82f6'); const t = 'Turn on the lights'; faded(g, seg(loc, 1.6, 2.0), () => q(g, 130, -110, t)); }
      else { q(g, 130, -110, 'Your order has shipped'); wave(g, S, -100, -96, loc > 0.8 && loc < 3.0, '#7c3aed'); }
      pill(g, 10, -170, ph === 0 ? 'recognize: speech → text' : 'synthesize: text → speech', C.sky, C.ink, 9.5);
    },
  };

  /* --------------------------------- Content Understanding: worksheets */
  SC['ai901-cu-worksheets'] = {
    dur: 8, width: 400,
    label: 'Content Understanding for documents is like a teacher marking 30 worksheets where every child drew the name box in a different place. It still finds the name and score on each one.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const i = T < 0 ? 0 : Math.min(2, Math.floor(T / 2.4));
      const loc = T < 0 ? 0 : T - i * 2.4;
      const layouts = [[[-160, -140], [-110, -60]], [[-110, -150], [-160, -90]], [[-150, -80], [-120, -140]]];
      const data = [['Ana', '18/20'], ['Ben', '15/20'], ['Chen', '19/20']];
      rr(g, -186, -170, 110, 150, 2); inkFill(g, C.paper, 1.4); text(g, `sheet ${i + 1}`, -131, -176, 8, C.muted);
      const [nm, sc] = layouts[i];
      rr(g, nm[0] - 22, nm[1] - 10, 44, 18, 2); inkFill(g, '#fde68a', 1); text(g, data[i][0], nm[0], nm[1] + 3, 8.5, C.ink);
      rr(g, sc[0] - 22, sc[1] - 10, 44, 18, 2); inkFill(g, '#bfdbfe', 1); text(g, data[i][1], sc[0], sc[1] + 3, 8.5, C.ink);
      board(g, 60, -170, 136, 100, 'fields');
      text(g, 'name', 70, -140, 8.5, C.muted, 'left'); text(g, 'score', 70, -110, 8.5, C.muted, 'left');
      if (loc > 1.0) { text(g, data[i][0], 186, -140, 9, C.greenInk, 'right'); text(g, data[i][1], 186, -110, 9, C.greenInk, 'right'); }
      bot(g, S, -20, 1, bump(loc, 0.3, 0.6, 1.0, 1.3), loc > 0.3 && loc < 1.1 ? 1 : 0, loc > 1.1, 'orange', [30, -84], 0.8);
    },
  };

  /* --------------------------------- Content Understanding: picture quiz */
  SC['ai901-cu-image-quiz'] = {
    dur: 7.6, width: 400,
    label: 'Content Understanding for images is a picture quiz: your friend looks at a photo and answers the questions on a card, "What colour is the car? Pick one: red, blue, white", the same way for every photo.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ans = T < 0 ? 0 : seg(T, 1.8, 2.2);
      rr(g, -186, -150, 110, 80, 3); inkFill(g, '#e0ecfb', 1.4); rr(g, -166, -110, 70, 22, 6); inkFill(g, '#3b82f6', 1.2); circle(g, -150, -86, 7); circle(g, -112, -86, 7); inkFill(g, '#374151', 1);
      board(g, 30, -170, 166, 120, 'question card');
      text(g, 'colour of the car?', 40, -140, 9, C.ink, 'left');
      ['red', 'blue', 'white'].forEach((c, i) => { rr(g, 40 + i * 50, -124, 44, 18, 4); inkFill(g, ans > 0.5 && c === 'blue' ? '#dafbe1' : C.paper, 1.1); text(g, c, 62 + i * 50, -111, 8.5, C.ink); });
      text(g, 'damage? yes / no', 40, -86, 9, C.ink, 'left'); if (ans > 0.5) text(g, 'no', 186, -86, 9, C.greenInk, 'right');
      bot(g, S, -30, 1, T < 0 ? 0 : bump(T, 0.6, 0.9, 1.8, 2.1), T > 0.6 && T < 1.9 ? 1 : 0, ans > 0.5, 'teal', [30, -84], 0.8);
    },
  };

  /* --------------------------------- Content Understanding: the school play */
  SC['ai901-cu-school-play'] = {
    dur: 8, width: 400,
    label: 'Content Understanding for audio and video is like a helper watching a recording of the school play and writing a list: 0 to 5 minutes, the welcome by the head teacher; 5 to 12, the song by class 3; and who spoke when.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const play = T < 0 ? 0 : seg(T, 0.4, 6.0);
      rr(g, -196, -150, 150, 90, 3); inkFill(g, '#1f2937', 1.4); rr(g, -190, -144, 138, 70, 2); inkFill(g, '#374151', 0.5);
      for (let i = 0; i < 3; i++) { const x = -160 + i * 40; circle(g, x, -110, 6); fillC(g, ['#fbbf24', '#f472b6', '#60a5fa'][i]); ln(g, x, -104, x, -84, 3, ['#fbbf24', '#f472b6', '#60a5fa'][i]); }
      rr(g, -190, -66, 138, 4, 2); fillC(g, '#4b5563'); rr(g, -190, -66, 138 * play, 4, 2); fillC(g, C.redInk);
      board(g, 0, -176, 196, 150, 'chapters');
      const ch = [['0:00 welcome', 'speaker: head teacher'], ['5:00 song', 'speakers: class 3'], ['12:00 prizes', 'speaker: principal']];
      ch.forEach(([a, b], i) => { if (play > (i + 0.6) / 3.2) { text(g, a, 10, -148 + i * 40, 9.5, C.ink, 'left'); text(g, b, 10, -134 + i * 40, 8, C.muted, 'left'); } });
    },
  };

  /* --------------------------------- CU app: drop the letter, get a token */
  SC['ai901-cu-token'] = {
    dur: 8, width: 400,
    label: 'The extraction app works like the post office: drop off your letter and get a token, because the reply is not ready yet. Come back with the token and ask "is it done?" until it is, then read the fields.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tok = T < 0 ? 0 : seg(T, 1.0, 1.3) * (1 - seg(T, 7.4, 7.8));
      const polls = T < 0 ? 0 : rows(T, 2.2, 0.9, 4);
      rr(g, 40, -120, 150, 120, 3); inkFill(g, '#fef3c7', 1.5); text(g, 'Content Understanding', 115, -104, 8.5, C.umber);
      env(g, 80, -60, T < 0 ? 0 : seg(T, 0.4, 0.8));
      faded(g, tok, () => { rr(g, -100, -110, 70, 24, 3); inkFill(g, C.butterSoft, 1.3); text(g, 'token: op-77', -65, -94, 8.5, C.umber); });
      for (let i = 0; i < polls; i++) text(g, i < 3 ? 'poll: running…' : 'poll: succeeded', -186, -160 + i * 14, 8.5, i < 3 ? C.muted : C.greenInk, 'left');
      if (polls >= 4) { board(g, 50, -176, 136, 50, ''); text(g, 'total: 482.50  ✓', 118, -150, 9.5, C.greenInk); }
      person(g, S, -150, 1);
    },
  };
})();
