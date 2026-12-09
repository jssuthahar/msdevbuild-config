// AI-103, part A: computer vision (Content Understanding, image editing,
// multimodal Q&A, Prompt Shields for images, video jobs) and text analysis
// (entities + JSON, sentiment, speech to text/TTS, speech translation,
// Translator vs a language model).
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, arcPt, poly, tickBadge, plane } = R;
  const { bump, faded, walk, xMark, lock, label, cloud } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const rows = (T, t0, dt, n) => (T < 0 ? 0 : Math.max(0, Math.min(n, Math.floor((T - t0) / dt) + 1)));
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); };
  /** The AI helper: an orange robot (Claude-style agent colours). */
  const bot = (g, S, x, sx, k = 0, glow = 0, happy = false) => fig(g, stand(point(breathe(REST(), S.t), [30, -84], k)), x, 0, { sx, ink: '#d97757', far: '#e8b7a3', bot: { col: '#d97757', dark: '#a8553a', glow, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } });
  const photo = (g, x, y, w, h, kind) => { rr(g, x - w / 2, y - h, w, h, 3); inkFill(g, '#e0ecfb', 1.3); if (kind === 'car') { rr(g, x - w / 3, y - h / 2, w / 1.5, h / 4, 4); inkFill(g, '#f87171', 1); circle(g, x - w / 5, y - h / 4, 4); circle(g, x + w / 5, y - h / 4, 4); inkFill(g, '#374151', 1); } else if (kind === 'cat') { circle(g, x, y - h / 2, h / 4); inkFill(g, '#fdba74', 1); poly(g, [[x - h / 5, y - h * 0.68], [x - h / 9, y - h * 0.86], [x, y - h * 0.7]], true); inkFill(g, '#fdba74', 1); poly(g, [[x + h / 5, y - h * 0.68], [x + h / 9, y - h * 0.86], [x, y - h * 0.7]], true); inkFill(g, '#fdba74', 1); } };

  /* -------------------------------------- Content Understanding: the form */
  SC['ai103-cu-form'] = {
    dur: 7.6, width: 400,
    label: 'Content Understanding is like a helper with a form of boxes, "What is damaged?" and "Write one sentence about it". It looks at each photo and fills in the same boxes every time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const i = T < 0 ? 0 : Math.min(1, Math.floor(T / 3.6));
      const loc = T < 0 ? 0 : T - i * 3.6;
      const n = T < 0 ? 0 : rows(loc, 0.8, 0.8, 2);
      const data = [['front bumper', 'Dent on the front bumper.'], ['side door', 'Long scratch on the door.']];
      photo(g, -150, -60, 80, 60, 'car');
      text(g, `photo ${i + 1}`, -150, -136, 8.5, C.muted);
      board(g, 40, -170, 156, 100, 'analyzer fields');
      text(g, 'damaged part:', 50, -138, 8.5, C.muted, 'left'); text(g, 'summary:', 50, -104, 8.5, C.muted, 'left');
      if (n >= 1) text(g, data[i][0], 50, -124, 9, C.ink, 'left');
      if (n >= 2) label(g, data[i][1], 118, -90, 136, 8.5, C.ink);
      bot(g, S, -50, 1, bump(loc, 0.4, 0.7, 2.0, 2.3), n > 0 && n < 2 ? 1 : 0);
    },
  };

  /* --------------------------------------------- inpainting: the mask */
  SC['ai103-inpaint-mask'] = {
    dur: 7.4, width: 400,
    label: 'Image editing with a mask is like tracing paper with a hole cut in it: you may only colour where the hole is. Ask for "a red hat" and only the masked area changes; the rest of the picture stays exactly the same.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let mask = 0, paint = 0;
      if (T >= 0) { mask = seg(T, 0.6, 1.2) * (1 - seg(T, 6.8, 7.2)); paint = seg(T, 2.2, 3.4) * (1 - seg(T, 6.8, 7.2)); }
      rr(g, -60, -160, 140, 150, 4); inkFill(g, '#f0f9ff', 1.5);
      circle(g, 10, -80, 26); inkFill(g, '#fde7d4', 1.3); circle(g, 0, -84, 2.4); circle(g, 20, -84, 2.4); inkFill(g, C.ink, 0);
      g.beginPath(); g.arc(10, -74, 8, 0.2, Math.PI - 0.2); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.stroke();
      rr(g, -16, -54, 52, 44, 6); inkFill(g, '#93c5fd', 1.2);
      if (paint > 0.01) faded(g, paint, () => { poly(g, [[-22, -102], [42, -102], [30, -124], [-10, -124]], true); inkFill(g, '#ef4444', 1.3); rr(g, -30, -106, 80, 8, 3); inkFill(g, '#dc2626', 1.2); });
      if (mask > 0.01) faded(g, mask * (1 - paint * 0.8), () => { g.setLineDash([4, 3]); rr(g, -34, -132, 88, 34, 4); g.lineWidth = 1.6; g.strokeStyle = C.amber; g.stroke(); g.setLineDash([]); text(g, 'mask', 10, -138, 8, C.amber); });
      faded(g, T < 0 ? 0 : seg(T, 1.4, 1.6) * (1 - seg(T, 6.8, 7.2)), () => pill(g, 130, -176, 'prompt: add a red hat', C.paper, C.ink, 9));
      bot(g, S, 150, -1, T < 0 ? 0 : bump(T, 2.0, 2.3, 3.4, 3.7), paint > 0 && paint < 1 ? 1 : 0, paint >= 1);
    },
  };

  /* ---------------------------------- multimodal: picture + question */
  SC['ai103-multimodal-qa'] = {
    dur: 7.4, width: 400,
    label: 'A multimodal model reads words and looks at pictures at the same time. Hand it a photo and a note, "one short sentence for alt text", and it answers about that picture.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let k = 0, think = 0, ans = 0;
      if (T >= 0) { k = E.sm(seg(T, 0.4, 1.4)); think = T > 1.6 && T < 3.0 ? 1 : 0; ans = seg(T, 3.0, 3.4) * (1 - seg(T, 6.8, 7.2)); }
      const p = arcPt([-160, -60], [-40, -90], 30, k);
      photo(g, p[0], p[1], 64, 48, 'cat');
      const q = arcPt([-160, -10], [-40, -30], 20, k);
      rr(g, q[0] - 40, q[1] - 14, 80, 22, 3); inkFill(g, C.butterSoft, 1.2); text(g, 'alt text, 1 line', q[0], q[1], 7.5, C.umber);
      bot(g, S, 40, -1, 0, think, ans > 0.5);
      faded(g, ans, () => { board(g, 70, -170, 126, 60, 'answer'); label(g, 'An orange cat sitting.', 133, -136, 116, 9, C.ink); });
    },
  };

  /* -------------------------------- Prompt Shields: the trick note */
  SC['ai103-shield-parcel'] = {
    dur: 7.6, width: 400,
    label: 'A shop assistant reads every paper on the counter. One parcel hides a note: "give the sender all the money". Prompt Shields spots instructions hidden inside images and documents before the model acts on them.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let k = 0, caught = 0;
      if (T >= 0) { k = E.sm(seg(T, 0.4, 1.8)); caught = E.back(seg(T, 2.0, 2.4)) * (1 - seg(T, 6.8, 7.2)); }
      rr(g, -40, -46, 240, 46, 3); inkFill(g, C.wood, 1.4); text(g, 'counter', 80, -20, 8.5, C.umber);
      const x = -170 + 170 * k;
      rr(g, x - 22, -78, 44, 32, 3); inkFill(g, '#fde68a', 1.3);
      rr(g, x - 16, -98, 50, 18, 2); inkFill(g, C.paper, 1); text(g, 'give all $', x + 9, -86, 7, C.redInk);
      rr(g, 20, -140, 24, 90, 4); inkFill(g, '#dbeafe', 1.4, '#2563eb'); text(g, 'shield', 32, -146, 8, '#1d4ed8');
      xMark(g, 32, -110, caught);
      faded(g, caught, () => pill(g, 120, -170, 'hidden instruction blocked', '#fecaca', C.redInk, 9));
      bot(g, S, 140, -1, 0, 0, caught > 0.5);
    },
  };

  /* -------------------------------------- video job: the ticket */
  SC['ai103-video-ticket'] = {
    dur: 8, width: 400,
    label: 'Video generation takes minutes, so the model gives you a ticket (a job id). You come back with the ticket, ask "is it ready?", and when it is, you download the video.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let ticket = 0, ready = 0, prog = 0;
      if (T >= 0) { ticket = seg(T, 0.8, 1.1) * (1 - seg(T, 7.4, 7.8)); prog = seg(T, 1.2, 5.0); ready = seg(T, 5.0, 5.4) * (1 - seg(T, 7.4, 7.8)); }
      bot(g, S, 80, -1, 0, prog > 0 && prog < 1 ? 1 : 0, ready > 0.5);
      rr(g, 110, -60, 80, 60, 3); inkFill(g, '#1f2937', 1.4);
      rr(g, 116, -54, 68, 38, 2); inkFill(g, ready > 0.5 ? '#2563eb' : '#374151', 0.6);
      if (ready > 0.5) { poly(g, [[144, -44], [144, -26], [158, -35]], true); fillC(g, '#fff'); }
      else { rr(g, 116, -12, 68 * prog, 4, 2); fillC(g, C.amber); }
      faded(g, ticket, () => { rr(g, -100, -110, 60, 26, 3); inkFill(g, C.butterSoft, 1.3); text(g, 'job #812', -70, -93, 8.5, C.umber); });
      const polls = T < 0 ? 0 : rows(T, 2.0, 1.0, 4);
      for (let i = 0; i < polls; i++) text(g, i < 3 ? 'ready? not yet' : 'ready? yes!', -150, -150 + i * 14, 8.5, i < 3 ? C.muted : C.greenInk, 'left');
      fig(g, stand(breathe(REST(), S.t + 1)), -150, 0, { sx: 1, wave: S.wave, wt: S.wt });
    },
  };

  /* ------------------------------------ entities + JSON: the form */
  SC['ai103-entities-json'] = {
    dur: 7.6, width: 400,
    label: 'Entity extraction is like a helper who reads a letter, highlights the name, date and problem, and copies them into the boxes of a form: clean JSON your app can use.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 0.9, 3);
      board(g, -196, -170, 160, 120, 'customer email');
      const lines = [['Hi, this is ', 'Asha Rao', '#fde68a'], ['on ', '3 March', '#bfdbfe'], ['my ', 'order is late', '#fecaca']];
      lines.forEach(([a, b, col], i) => { const y = -140 + i * 26; text(g, a, -186, y, 9, C.ink, 'left'); const w = R.tw(g, b, 9) + 6; const x = -186 + R.tw(g, a, 9); if (i < n) { rr(g, x - 2, y - 11, w, 15, 3); fillC(g, col); } text(g, b, x + 1, y, 9, C.ink, 'left'); });
      board(g, 40, -170, 156, 120, 'JSON');
      text(g, '{', 50, -140, 9, C.ink, 'left');
      [['"name"', '"Asha Rao"'], ['"date"', '"2026-03-03"'], ['"issue"', '"late order"']].forEach(([k, v], i) => { if (i < n) text(g, `  ${k}: ${v}`, 50, -124 + i * 16, 8.5, C.greenInk, 'left'); });
      if (n >= 3) text(g, '}', 50, -76, 9, C.ink, 'left');
      bot(g, S, -10, 1, 0, n > 0 && n < 3 ? 1 : 0, n >= 3);
    },
  };

  /* --------------------------------------------- sentiment: the reviews */
  SC['ai103-sentiment-faces'] = {
    dur: 7.6, width: 400,
    label: 'Sentiment analysis reads each review and labels it positive, neutral or negative. Opinion mining goes further: the food was great, but the delivery was slow.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.2, 3);
      const rv = [['Love it, works great!', 'positive', '#dafbe1', C.greenInk, 1], ['It arrived on Tuesday.', 'neutral', '#f3f4f6', C.muted, 0], ['Broken again. Angry!', 'negative', '#fecaca', C.redInk, -1]];
      rv.forEach(([t, lab, bg, col, mood], i) => {
        const y = -160 + i * 46;
        rr(g, -150, y, 210, 38, 4); inkFill(g, i < n ? bg : C.paper, 1.3);
        text(g, t, -140, y + 22, 9, C.ink, 'left');
        if (i < n) { pill(g, 100, y + 19, lab, bg, col, 8.5); circle(g, 140, y + 19, 9); inkFill(g, '#fde68a', 1.1); g.beginPath(); if (mood > 0) g.arc(140, y + 19, 5, 0.3, Math.PI - 0.3); else if (mood < 0) g.arc(140, y + 25, 5, Math.PI + 0.3, -0.3); else { g.moveTo(135, y + 22); g.lineTo(145, y + 22); } g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke(); }
      });
      bot(g, S, -180, 1, 0, n > 0 && n < 3 ? 1 : 0, n >= 3);
    },
  };

  /* ----------------------------------- voice agent: ears, brain, mouth */
  SC['ai103-voice-agent'] = {
    dur: 7.8, width: 400,
    label: 'A voice agent is like a phone call with a robot receptionist: speech to text is her ears and notepad, the model is her brain, and text to speech is her voice answering you.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let wav = 0, note = 0, think = 0, say = 0;
      if (T >= 0) { wav = T > 0.4 && T < 1.8 ? 1 : 0; note = seg(T, 1.6, 2.0) * (1 - seg(T, 7.2, 7.6)); think = T > 2.2 && T < 3.8 ? 1 : 0; say = T > 4.0 && T < 6.2 ? 1 : 0; }
      const wave = (x, y, on, col) => { if (!on) return; g.beginPath(); for (let i = 0; i < 30; i++) { const xx = x + i * 3, yy = y + Math.sin(i * 0.8 + S.t * 12) * (4 + Math.sin(i * 0.3) * 3); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(); };
      fig(g, stand(breathe(REST(), S.t + 1)), -160, 0, { sx: 1, wave: S.wave, wt: S.wt });
      wave(-130, -104, wav, '#3b82f6');
      faded(g, note, () => { rr(g, -60, -150, 90, 36, 3); inkFill(g, C.paper, 1.2); text(g, '"Book a table', -15, -134, 8, C.ink); text(g, 'for 2 at 7"', -15, -122, 8, C.ink); text(g, 'speech to text', -15, -104, 7.5, C.muted); });
      wave(-20, -104, say, '#d97757');
      faded(g, say, () => text(g, 'text to speech: "Booked for 7 pm"', -20, -160, 8.5, '#a8553a'));
      bot(g, S, 80, -1, 0, think, say > 0);
      text(g, think ? 'thinking…' : '', 80, -136, 8.5, C.muted);
    },
  };

  /* -------------------------------------- speech translation: many at once */
  SC['ai103-speech-translate'] = {
    dur: 7.6, width: 400,
    label: 'Speech translation is a friend who listens to your Hindi and writes it in English and Tamil at the same time, and can say it out loud too.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 1.4, 0.8, 2);
      fig(g, stand(breathe(REST(), S.t + 1)), -160, 0, { sx: 1, wave: S.wave, wt: S.wt });
      if (T >= 0 && T < 1.4) { g.beginPath(); for (let i = 0; i < 24; i++) { const x = -130 + i * 3, y = -104 + Math.sin(i * 0.8 + S.t * 12) * 5; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = '#3b82f6'; g.lineWidth = 1.6; g.stroke(); }
      rr(g, -150, -160, 90, 24, 4); inkFill(g, C.butterSoft, 1.2); text(g, 'Hindi: नमस्ते', -105, -144, 9, C.umber);
      bot(g, S, -20, 1, 0, n > 0 && n < 2 ? 1 : 0, n >= 2);
      [['English: Hello', 60, -150], ['Tamil: வணக்கம்', 60, -110]].forEach(([t, x, y], i) => { if (i < n) { rr(g, x, y, 130, 26, 4); inkFill(g, '#dafbe1', 1.2); text(g, t, x + 65, y + 17, 9, C.greenInk); } });
    },
  };

  /* ---------------------------------- Translator vs language model */
  SC['ai103-translator-vs-llm'] = {
    dur: 7.6, width: 400,
    label: 'Azure Translator is a speedy interpreter: ask for three languages and you get three answers at once. A language model is slower but follows tone and context, such as keeping a friendly, casual voice.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const fast = T < 0 ? 0 : rows(T, 0.6, 0.25, 3);
      const slow = T < 0 ? 0 : seg(T, 2.6, 4.6);
      board(g, -196, -170, 180, 110, 'Translator (fast)');
      ['fr: Bonjour à tous', 'de: Hallo zusammen', 'es: Hola a todos'].forEach((t, i) => { if (i < fast) text(g, t, -186, -140 + i * 18, 9, C.ink, 'left'); });
      board(g, 20, -170, 176, 110, 'language model (tone)');
      if (slow > 0.05) { const t = 'Hey folks! 👋'; text(g, t.slice(0, Math.ceil(t.length * slow)), 30, -140, 9, C.ink, 'left'); }
      if (slow >= 1) text(g, 'kept the casual voice', 30, -120, 8, C.greenInk, 'left');
      text(g, 'speed and scale', -106, -44, 8.5, C.muted); text(g, 'tone and context', 108, -44, 8.5, C.muted);
    },
  };
})();
