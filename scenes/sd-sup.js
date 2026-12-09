// System Design: AI support agent (10 lessons).
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pulse, pill, sparks, poly, tickBadge, arrow } = R;
  const { bump, faded, walk, xMark, lock } = window.STICK_KIT;
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const point = (pose, hF, k) => mix(pose, P({ hF, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k);
  const stand = (pose) => legs(pose, 0, 0, { arms: false });
  const fillC = (g, col) => { g.fillStyle = col; g.fill(); };
  const Tof = (S, d) => (S.on ? S.u * d : -1);
  const person = (g, S, x, sx = 1, pose, col) => fig(g, pose || stand(breathe(REST(), S.t + x * 0.01)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const pointer = (g, S, x, sx, aim, k) => person(g, S, x, sx, stand(point(breathe(REST(), S.t + x * 0.01), aim, k)));
  const bot = (g, S, x, sx = 1, k = 0, aim = [30, -84], sc = 0.8, col = '#7c3aed', dark = '#4c1d95') => { g.save(); g.translate(x, 0); g.scale(sc, sc); fig(g, stand(point(breathe(REST(), S.t + x * 0.01), aim, k)), 0, 0, { sx, ink: col, far: '#ddd6fe', bot: { col, dark, glow: 0, blink: pulse(S.t, 4.3, 1.2, 0.15) > 0.5 } }); g.restore(); };
  const code = (g, x, y, t, col = '#e2e8f0', size = 8.5) => text(g, t, x, y, size, col, 'left');
  const term = (g, x, y, w, h, lines) => { rr(g, x, y, w, h, 4); inkFill(g, '#1e293b', 1.3); lines.forEach((t, i) => code(g, x + 8, y + 16 + i * 15, t[0], t[1] || '#e2e8f0', t[2] || 8.5)); };
  const tile = (g, x, y, t, col, w, size = 8.5) => { const ww = w || Math.max(30, R.tw(g, t, size) + 12); rr(g, x - ww / 2, y - 11, ww, 21, 4); inkFill(g, col || '#fff', 1.2); text(g, t, x, y + 3, size, C.ink); };
  const box = (g, x, y, w, h, t, col = '#fff', size = 8.5, tc = C.ink) => { rr(g, x - w / 2, y - h / 2, w, h, 5); inkFill(g, col, 1.4); if (t) text(g, t, x, y + 3, size, tc); };
  const phone = (g, x, y, t, col = '#e0f2fe', w = 44, h = 76) => { rr(g, x - w / 2, y - h, w, h, 7); inkFill(g, '#111827', 1.3); rr(g, x - w / 2 + 4, y - h + 8, w - 8, h - 16, 3); inkFill(g, col, 0.8); if (t) text(g, t, x, y - h / 2 + 3, 7.5, C.ink); };
  const dot = (g, x, y, r, col) => { circle(g, x, y, r); fillC(g, col); };
  const YEL = '#fde68a', GRN = '#bbf7d0', BLU = '#dbeafe', RED = '#fecaca', PUR = '#ede9fe', OK = '#dafbe1';
  const lineMove = (k, a, b) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const tickBoard = (g, T, x, y, w, items, t0, dt, title) => { rr(g, x, y, w, 30 + items.length * 22, 5); inkFill(g, '#fff', 1.5); if (title) text(g, title, x + w / 2, y + 16, 9, C.umber); items.forEach((s, i) => { const k = T < 0 ? 0 : seg(T, t0 + i * dt, t0 + i * dt + 0.4); text(g, s, x + 12, y + 38 + i * 22, 8.5, k > 0 ? C.ink : C.muted, 'left'); if (k > 0) tickBadge(g, x + w - 14, y + 34 + i * 22, k, 6); }); };
  const desk = (g, x, w = 80) => { rr(g, x - w / 2, -50, w, 50, 3); inkFill(g, C.wood, 1.4); };

  /* ------------------------------------------ overall: easy vs risky */
  SC['su-triage'] = {
    dur: 8.4, width: 400,
    label: 'The support agent is the front desk. Easy questions like "where is my order?" it answers on the spot. Anything with money or risk, like a big refund, it passes to a person.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      const q = ['where is my order?', 'refund RM 900'];
      if (ph >= 0 && !(ph === 1 && loc > 1.6)) { const k = seg(loc, 0.2, 1.2); tile(g, -170 + k * 110, -150, q[ph], ph === 0 ? '#e0f2fe' : '#fef3c7'); }
      faded(g, ph === 0 ? seg(loc, 1.6, 2.0) * (1 - seg(loc, 3.8, 4.2)) : 0, () => pill(g, -20, -110, 'arrives Thursday', OK, C.greenInk, 9));
      faded(g, ph === 1 ? seg(loc, 1.6, 2.6) * (1 - seg(loc, 3.8, 4.2)) : 0, () => { const k = seg(loc, 1.6, 2.6); tile(g, -60 + k * 180, -150, 'refund RM 900', '#fef3c7'); });
      faded(g, ph === 1 ? seg(loc, 2.6, 3.0) * (1 - seg(loc, 3.8, 4.2)) : 0, () => pill(g, 130, -176, 'a person reviews money', OK, C.greenInk, 8.5));
      desk(g, 130, 70);
      person(g, S, 130, -1);
      bot(g, S, -60, 1, ph >= 0 ? bump(loc, 1.4, 1.8, 2.8, 3.2) : 0, [50, -100]);
      person(g, S, -185, 1, null, '#475569');
    },
  };

  /* ------------------------------------------ actions and limits: the slider */
  SC['su-limits'] = {
    dur: 8.4, width: 400,
    label: 'Give the agent a spending limit. A RM 20 refund it can do by itself. A RM 500 refund is over the line, so it asks a person to approve first.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      ln(g, -160, -120, 120, -120, 4, '#e5e7eb');
      rr(g, -160, -124, 120, 8, 4); inkFill(g, '#86efac', 0.6); rr(g, -40, -124, 160, 8, 4); inkFill(g, '#fca5a5', 0.6);
      ln(g, -40, -140, -40, -100, 2, C.redInk); text(g, 'limit RM 50', -40, -148, 8.5, C.redInk);
      text(g, 'auto', -100, -96, 8, C.greenInk); text(g, 'needs a person', 40, -96, 8, C.redInk);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      const target = ph === 0 ? -140 : 80;
      const k = ph >= 0 ? E.io(seg(loc, 0.3, 1.4)) : 0;
      const x = -160 + (target + 160) * k * (ph >= 0 ? 1 - seg(loc, 3.6, 4.1) : 0);
      circle(g, x, -120, 9); inkFill(g, '#fff', 1.5);
      if (ph >= 0) text(g, ph === 0 ? 'RM 20' : 'RM 500', x, -160 + 0, 9, C.ink);
      faded(g, ph === 0 ? seg(loc, 1.6, 2.0) * (1 - seg(loc, 3.6, 4.0)) : 0, () => pill(g, -100, -60, 'refunded automatically', OK, C.greenInk, 8.5));
      faded(g, ph === 1 ? seg(loc, 1.6, 2.0) * (1 - seg(loc, 3.6, 4.0)) : 0, () => pill(g, 60, -60, 'sent for approval', YEL, C.amber, 8.5));
      bot(g, S, -180, 1, 0);
      pointer(g, S, 170, -1, [36, -76], ph === 1 ? bump(loc, 2.0, 2.4, 3.2, 3.6) : 0);
    },
  };

  /* ------------------------------------------ handoff: pass the notes */
  SC['su-handoff'] = {
    dur: 8, width: 400,
    label: 'When the agent hands over to a person, it passes a note: who the customer is, the order, the problem and what was tried. The customer never has to tell the story twice.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 0.8, 2.2), back = T < 0 ? 0 : seg(T, 7.2, 7.8);
      const x = -60 + k * 90 * (1 - back);
      if (T >= 0 && T < 7.6) faded(g, 1 - back, () => { rr(g, x - 50, -160, 100, 62, 4); inkFill(g, '#fef9c3', 1.3); ['Asha · order 88', 'parcel damaged', 'tried: photo, resend', 'wants refund'].forEach((l, i) => text(g, l, x - 44, -146 + i * 13, 7.5, C.ink, 'left')); });
      faded(g, T < 0 ? 0 : bump(T, 3.0, 3.3, 6.4, 6.8), () => pill(g, 40, -184, 'Hi Asha, refunding the damaged parcel now.', OK, C.greenInk, 8));
      faded(g, T < 0 ? 0 : bump(T, 4.6, 4.9, 6.4, 6.8), () => { pill(g, -120, -150, '"let me explain again…"', '#f3f4f6', C.muted, 8); ln(g, -172, -150, -68, -150, 2, C.redInk); });
      desk(g, 120, 70);
      person(g, S, 120, -1);
      bot(g, S, -60, 1, T < 0 ? 0 : bump(T, 0.6, 0.9, 2.0, 2.4), [44, -100]);
      person(g, S, -175, 1, null, '#475569');
    },
  };

  /* ------------------------------------------ sentiment: the mood meter */
  SC['su-mood'] = {
    dur: 8, width: 400,
    label: 'The agent watches a mood meter on every chat. When the customer gets really upset, it stops explaining policy and brings in a person straight away.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const msgs = ['my parcel is late', 'still nothing?!', 'THIS IS THE 3RD TIME'];
      const mood = T < 0 ? 0 : Math.min(1, seg(T, 0.4, 4.4)) * (1 - seg(T, 6.6, 7.6));
      msgs.forEach((m, i) => { const t0 = 0.4 + i * 1.4; faded(g, T < 0 ? 0 : seg(T, t0, t0 + 0.3) * (1 - seg(T, 6.6, 7.2)), () => pill(g, -100, -170 + i * 26, m, i === 2 ? RED : '#f3f4f6', i === 2 ? C.redInk : C.ink, 8.5)); });
      // meter
      g.beginPath(); g.arc(80, -100, 40, Math.PI, 0); g.strokeStyle = '#e5e7eb'; g.lineWidth = 10; g.stroke();
      g.beginPath(); g.arc(80, -100, 40, Math.PI, Math.PI + Math.PI * mood); g.strokeStyle = mood > 0.75 ? '#ef4444' : mood > 0.4 ? '#f59e0b' : '#22c55e'; g.lineWidth = 10; g.stroke();
      text(g, 'mood', 80, -86, 8.5, C.muted);
      faded(g, T < 0 ? 0 : seg(T, 4.6, 5.0) * (1 - seg(T, 6.8, 7.4)), () => pill(g, 80, -40, 'bringing in a person now', YEL, C.amber, 8.5));
      bot(g, S, -180, 1, 0);
      pointer(g, S, 170, -1, [40, -100], T < 0 ? 0 : bump(T, 4.4, 4.8, 6.4, 6.8));
    },
  };

  /* ------------------------------------------ identity: prove it first */
  SC['su-verify'] = {
    dur: 8.4, width: 400,
    label: 'Before changing anything on an account, check it really is the owner. The agent sends a code to the phone on file. Right code, change allowed. Wrong code, nothing changes.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : T < 4.2 ? 0 : 1, loc = T < 0 ? 0 : T - ph * 4.2;
      if (ph >= 0) pill(g, -100, -176, 'change my address', '#e0f2fe', '#1d4ed8', 8.5);
      phone(g, 60, -50, ph >= 0 && loc > 0.8 ? 'code 4821' : '', '#e0f2fe', 44, 76);
      faded(g, ph >= 0 ? bump(loc, 0.6, 0.9, 1.6, 2.0) : 0, () => text(g, 'sent to phone on file', 60, -140, 8, C.muted));
      if (ph >= 0 && loc > 1.8) tile(g, -100, -140, ph === 0 ? 'typed: 4821' : 'typed: 1234', ph === 0 ? OK : RED);
      faded(g, ph === 0 ? seg(loc, 2.4, 2.7) * (1 - seg(loc, 3.8, 4.2)) : 0, () => { tickBadge(g, -30, -140, 1, 7); pill(g, -100, -100, 'verified: address updated', OK, C.greenInk, 8.5); });
      faded(g, ph === 1 ? seg(loc, 2.4, 2.7) * (1 - seg(loc, 3.8, 4.2)) : 0, () => { xMark(g, -30, -140, 1); pill(g, -100, -100, 'no match: nothing changed', RED, C.redInk, 8.5); });
      bot(g, S, -10, 1, ph >= 0 ? bump(loc, 0.4, 0.7, 1.2, 1.6) : 0, [44, -84]);
      person(g, S, 170, -1, null, ph === 1 ? '#7f1d1d' : undefined);
      person(g, S, -180, 1, null, '#475569');
    },
  };

  /* ------------------------------------------ knowledge and channels: one book */
  SC['su-channels'] = {
    dur: 8, width: 400,
    label: 'Web chat, WhatsApp and email all read from the same knowledge book. Fix an answer once and every channel gives the new answer, with a link to the source page.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -40, -130, 80, 60, 4); inkFill(g, '#fde68a', 1.5); ln(g, 0, -130, 0, -70, 1.2); text(g, 'knowledge', 0, -138, 8.5, C.umber);
      const ch = [['web chat', -150, -150], ['WhatsApp', -150, -60], ['email', 150, -105]];
      ch.forEach(([n, x, y], i) => { box(g, x, y, 76, 30, n, '#f8fafc', 8.5); const t0 = 0.6 + i * 1.2; const k = T < 0 ? 0 : seg(T, t0, t0 + 0.8) * (1 - seg(T, 7.2, 7.6)); arrow(g, [[x < 0 ? -40 : 40, -100], [x < 0 ? x + 40 : x - 40, y]], { k, col: '#16a34a', lw: 1.6 }); faded(g, k, () => text(g, '30-day returns · link', x, y + 26, 7.5, C.greenInk)); });
      faded(g, T < 0 ? 0 : bump(T, 4.6, 4.9, 6.8, 7.2), () => pill(g, 0, -176, 'fixed once, right everywhere', OK, C.greenInk, 8.5));
      person(g, S, 60, 1);
    },
  };

  /* ------------------------------------------ evaluation: really solved? */
  SC['su-resolve'] = {
    dur: 8, width: 400,
    label: 'Closing a ticket is not the same as solving it. If the customer comes back two days later with the same problem, it was not really solved. Count real resolutions.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const closed = T < 0 ? 0 : Math.min(10, Math.floor(seg(T, 0.4, 3.0) * 10 + (T > 0.4 ? 1 : 0)));
      const back = T < 0 ? 0 : Math.min(3, Math.floor(seg(T, 3.4, 5.4) * 3 + (T > 3.4 ? 1 : 0)));
      const reset = T < 0 ? 1 : 1 - seg(T, 7.4, 7.8);
      [['tickets closed', closed, '#e5e7eb', -100], ['really solved', closed - back, '#4ade80', 60]].forEach(([n, v, col, x]) => { rr(g, x - 60, -160, 120, 80, 6); inkFill(g, '#fff', 1.4); text(g, n, x, -144, 9, C.umber); text(g, String(Math.round(v * reset)), x, -102, 22, x > 0 ? C.greenInk : C.ink); });
      for (let i = 0; i < back; i++) { const t0 = 3.4 + i * 0.7, k = seg(T, t0, t0 + 0.6); faded(g, reset, () => tile(g, -160 + k * 60, -56 + i * 22, 'same problem again', RED, 110, 7.5)); }
      faded(g, T < 0 ? 0 : seg(T, 5.6, 6.0) * reset, () => pill(g, 60, -50, '7 of 10 really solved', YEL, C.amber, 8.5));
      pointer(g, S, 170, -1, [40, -100], T < 0 ? 0 : bump(T, 5.4, 5.8, 7.0, 7.4));
    },
  };

  /* ------------------------------------------ cost and staffing */
  SC['su-staff'] = {
    dur: 8, width: 400,
    label: 'Most chats are simple, so the AI takes them. The tricky ones go to people. Plan your staff for the tricky part, not for every chat.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tt = T < 0 ? 0 : T;
      for (let i = 0; i < 10; i++) {
        const k = T < 0 ? 0 : (tt * 0.5 + i * 0.1) % 1; const hard = i % 4 === 3;
        const p = k < 0.5 ? lineMove(k * 2, [-180, -110], [-60, -110]) : lineMove((k - 0.5) * 2, [-60, -110], hard ? [55, -60] : [55, -160]);
        if (T >= 0) dot(g, p[0], p[1], 4.5, hard ? '#f97316' : '#60a5fa');
      }
      box(g, 90, -160, 70, 30, 'AI: 75%', PUR, 8.5); box(g, 90, -60, 70, 30, 'people: 25%', '#fed7aa', 8.5);
      rr(g, -80, -140, 40, 60, 5); inkFill(g, '#f1f5f9', 1.3); text(g, 'sort', -60, -106, 8.5, C.muted);
      person(g, S, 185, -1); person(g, S, 152, -1, null, '#475569');
      faded(g, T < 0 ? 0 : seg(T, 2.0, 2.4) * (1 - seg(T, 7.4, 7.8)), () => text(g, 'staff for the orange ones', 0, 14, 8.5, '#c2410c'));
    },
  };

  /* ------------------------------------------ outages: one announcement */
  SC['su-outage'] = {
    dur: 8, width: 400,
    label: 'During an outage hundreds of people ask the same thing at once. One clear banner ("we know, it is being fixed, back by 3pm") calms the flood far better than 500 separate chats.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const flood = T < 0 ? 0 : seg(T, 0.4, 2.0) * (1 - seg(T, 3.6, 5.0));
      for (let i = 0; i < 24; i++) { const x = -170 + (i % 8) * 22 + Math.sin(i * 7) * 4, y = -160 + Math.floor(i / 8) * 26; faded(g, flood * (i / 24 < flood ? 1 : 0), () => pill(g, x + 10, y, 'down?', '#f3f4f6', C.muted, 7)); }
      const ban = T < 0 ? 0 : seg(T, 3.0, 3.6) * (1 - seg(T, 7.4, 7.8));
      faded(g, ban, () => { rr(g, -180, -176, 260, 34, 5); inkFill(g, YEL, 1.5); text(g, 'We know payments are down. Back by 3pm.', -50, -155, 8.5, C.ink); });
      text(g, `${Math.round(500 * flood)} open chats`, -50, -40, 10, flood > 0.5 ? C.redInk : C.greenInk);
      pointer(g, S, 150, -1, [40, -110], T < 0 ? 0 : bump(T, 2.6, 3.0, 4.2, 4.6));
    },
  };

  /* ------------------------------------------ design interview */
  SC['su-interview'] = {
    dur: 8.4, width: 400,
    label: 'Designing a support agent in an interview: scope what it handles, its limits, how it hands off, how it stays safe, and how you measure real resolution.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      tickBoard(g, T, -130, -176, 210, ['scope: easy questions first', 'limits: refunds under RM 50', 'handoff with a summary', 'verify before account changes', 'measure real resolution'], 0.4, 1.4, '');
      pointer(g, S, 120, -1, [46, -110], T < 0 ? 0 : bump(T, 0.3, 0.7, 7.4, 8.0));
      person(g, S, -170, 1, null, '#475569');
    },
  };
})();
