// System Design: AI document pipeline (10 lessons).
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
  const paper = (g, x, y, t, col = '#fff', w = 46, h = 58) => { rr(g, x - w / 2, y - h / 2, w, h, 3); inkFill(g, col, 1.3); for (let i = 0; i < 3; i++) ln(g, x - w / 2 + 6, y - h / 2 + 18 + i * 9, x + w / 2 - 6, y - h / 2 + 18 + i * 9, 1, '#cbd5e1'); if (t) text(g, t, x, y - h / 2 + 11, 7, C.ink); };

  /* ------------------------------------------ overall: read, check, ask */
  SC['dp-overview'] = {
    dur: 8.4, width: 400,
    label: 'A document pipeline reads each invoice, checks what it read against your own records, and asks a person whenever it is unsure. Read, check, ask.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 0.4, 1.6);
      paper(g, -150 + k * 80, -110, 'invoice');
      ['1. read', '2. check records', '3. unsure? ask'].forEach((n, i) => { const on = T > 1.6 + i * 1.6 && T < 7.8; box(g, -10 + i * 0, -150 + i * 44, 100, 32, n, on ? (i === 2 ? YEL : GRN) : '#f8fafc', 8.5); });
      faded(g, T < 0 ? 0 : seg(T, 3.4, 3.8) * (1 - seg(T, 7.6, 8.0)), () => text(g, 'total ✓ matches PO', 60, -88, 7.5, C.greenInk, 'left'));
      faded(g, T < 0 ? 0 : seg(T, 5.0, 5.4) * (1 - seg(T, 7.6, 8.0)), () => { text(g, 'date smudged →', 60, -44, 7.5, C.amber, 'left'); });
      bot(g, S, -100, 1, T < 0 ? 0 : bump(T, 1.4, 1.8, 3.2, 3.6), [50, -100]);
      pointer(g, S, 170, -1, [40, -60], T < 0 ? 0 : bump(T, 5.4, 5.8, 7.0, 7.4));
    },
  };

  /* ------------------------------------------ classify then extract */
  SC['dp-sort'] = {
    dur: 8, width: 400,
    label: 'Sort the post before you read it. First decide what each document is (invoice, ID card, receipt), then send it to the reader that knows that kind of document.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const kinds = [['invoice', '#fef3c7'], ['ID card', '#dbeafe'], ['receipt', '#dcfce7']];
      kinds.forEach(([n, col], i) => { box(g, 120, -150 + i * 50, 80, 34, `${n} reader`, col, 8); });
      box(g, -40, -100, 60, 60, 'sort', '#f1f5f9', 9);
      const seq = [0, 2, 1, 0];
      seq.forEach((c, j) => { const t0 = 0.4 + j * 1.6; if (T < t0 || T > t0 + 1.6) return; const k = seg(T, t0, t0 + 1.4); const p = k < 0.5 ? lineMove(k * 2, [-160, -100], [-40, -100]) : lineMove((k - 0.5) * 2, [-40, -100], [76, -150 + c * 50]); paper(g, p[0], p[1], kinds[c][0], kinds[c][1], 40, 48); });
      person(g, S, -185, 1);
    },
  };

  /* ------------------------------------------ confidence: unsure goes to a person */
  SC['dp-confidence'] = {
    dur: 8, width: 400,
    label: 'The reader gives each field a confidence score. Sure fields like the total (98%) go straight through. A smudged date at 55% is sent to a person instead of being guessed.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const F = [['supplier', 0.97], ['total', 0.98], ['date', 0.55]];
      F.forEach(([n, c], i) => {
        const y = -150 + i * 40, k = T < 0 ? 0 : seg(T, 0.4 + i * 0.8, 1.2 + i * 0.8);
        text(g, n, -170, y + 4, 8.5, C.ink, 'left');
        rr(g, -110, y - 7, 120, 14, 4); inkFill(g, '#f3f4f6', 1); rr(g, -110, y - 7, 120 * c * k + 0.01, 14, 4); if (k > 0) inkFill(g, c > 0.8 ? '#4ade80' : '#fbbf24', 1);
        if (k >= 1) text(g, `${Math.round(c * 100)}%`, 24, y + 4, 8.5, c > 0.8 ? C.greenInk : C.amber, 'left');
        if (k >= 1 && c > 0.8) tickBadge(g, 64, y, 1, 6);
      });
      const send = T < 0 ? 0 : seg(T, 3.6, 4.6) * (1 - seg(T, 7.2, 7.6));
      if (send > 0) tile(g, 60 + send * 60, -70, 'date: 0?/11/26', YEL, 90, 7.5);
      faded(g, T < 0 ? 0 : seg(T, 4.6, 5.0) * (1 - seg(T, 7.2, 7.6)), () => pill(g, 110, -30, 'a person checks it', OK, C.greenInk, 8.5));
      person(g, S, 175, -1);
    },
  };

  /* ------------------------------------------ validation: clear but wrong */
  SC['dp-validate'] = {
    dur: 8, width: 400,
    label: 'A document can be perfectly readable and still be wrong. Compare it to your records: the invoice says pay bank account 999, but ACME\'s account on file is 123. Stop and check.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -170, -160, 110, 90, 4); inkFill(g, '#fff', 1.4); text(g, 'invoice', -115, -146, 8.5, C.umber);
      text(g, 'ACME Ltd', -160, -126, 8.5, C.ink, 'left'); text(g, 'bank: 999-1', -160, -108, 8.5, C.ink, 'left'); text(g, 'RM 8,400', -160, -90, 8.5, C.ink, 'left');
      rr(g, 20, -160, 110, 90, 4); inkFill(g, '#fef3c7', 1.4); text(g, 'our records', 75, -146, 8.5, C.umber);
      text(g, 'ACME Ltd', 30, -126, 8.5, C.ink, 'left'); text(g, 'bank: 123-4', 30, -108, 8.5, C.ink, 'left');
      const cmp = T < 0 ? 0 : seg(T, 0.8, 2.0);
      [[-126, true], [-108, false]].forEach(([y, ok], i) => { const k = seg(cmp, i * 0.4, i * 0.4 + 0.6); arrow(g, [[-56, y - 4], [16, y - 4]], { k, col: ok ? '#16a34a' : C.redInk, lw: 1.4 }); if (k >= 1) (ok ? tickBadge(g, 140, y - 4, 1, 6) : xMark(g, 140, y - 4, 1)); });
      faded(g, T < 0 ? 0 : seg(T, 2.4, 2.8) * (1 - seg(T, 7.2, 7.6)), () => pill(g, -20, -40, 'bank changed: hold payment, call ACME', RED, C.redInk, 8.5));
      pointer(g, S, 170, -1, [40, -100], T < 0 ? 0 : bump(T, 2.2, 2.6, 4.4, 4.8));
    },
  };

  /* ------------------------------------------ scale and queues */
  SC['dp-queue'] = {
    dur: 8.4, width: 400,
    label: 'At month end thousands of documents arrive at once. A queue holds the rush so nothing is dropped. Workers take one at a time; if one fails, it goes back in the queue and is tried again.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -120, -60, 150, 40, 4); inkFill(g, '#f1f5f9', 1.3); text(g, 'queue', -45, -10, 8, C.muted);
      const arrived = T < 0 ? 3 : 3 + Math.floor(seg(T, 0.2, 2.0) * 6);
      const taken = T < 0 ? 0 : Math.floor(seg(T, 2.0, 7.4) * 8);
      const left = Math.max(0, arrived - taken + (T > 4.6 && T < 6.0 ? 1 : 0));
      for (let i = 0; i < left; i++) paper(g, 20 - i * 16, -40, '', '#fff', 14, 30);
      ['worker 1', 'worker 2'].forEach((n, i) => box(g, 120, -140 + i * 60, 70, 34, n, BLU, 8));
      const fail = T < 0 ? 0 : bump(T, 4.0, 4.3, 4.6, 5.0);
      faded(g, fail, () => { xMark(g, 160, -80, 1); pill(g, 110, -176, 'failed: back in the queue', YEL, C.amber, 8.5); });
      faded(g, T < 0 ? 0 : seg(T, 6.4, 6.8) * (1 - seg(T, 7.8, 8.2)), () => pill(g, -45, -100, 'retried: none lost', OK, C.greenInk, 8.5));
      person(g, S, -175, 1);
    },
  };

  /* ------------------------------------------ feedback loop */
  SC['dp-feedback'] = {
    dur: 8, width: 400,
    label: 'Every time a person fixes a mistake ("S0" should be "50"), that fix is saved as a lesson. Collected lessons train the next version of the reader, so it makes that mistake less often.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const fix = T < 0 ? 0 : seg(T, 0.6, 1.2);
      rr(g, -170, -150, 100, 40, 4); inkFill(g, '#fff', 1.3); text(g, 'qty:', -160, -126, 9, C.ink, 'left');
      text(g, fix > 0.5 ? '50' : 'S0', -120, -126, 11, fix > 0.5 ? C.greenInk : C.redInk, 'left');
      const drop = T < 0 ? 0 : seg(T, 1.6, 2.8);
      if (drop > 0 && drop < 1) { const p = lineMove(E.io(drop), [-120, -110], [20, -60]); tile(g, p[0], p[1], 'S0 → 50', YEL, 60, 8); }
      rr(g, -20, -70, 90, 50, 5); inkFill(g, PUR, 1.4); text(g, 'lessons', 25, -50, 8.5, '#6d28d9');
      const n = T < 0 ? 12 : 12 + (drop >= 1 ? 1 : 0); text(g, String(n), 25, -32, 10, C.ink);
      const train = T < 0 ? 0 : seg(T, 3.4, 5.0);
      arrow(g, [[70, -45], [110, -100]], { k: train * (1 - seg(T, 7.4, 7.8)), col: '#7c3aed', lw: 1.8 });
      faded(g, T < 0 ? 0 : seg(T, 5.0, 5.4) * (1 - seg(T, 7.4, 7.8)), () => box(g, 130, -120, 70, 34, 'reader v2', OK, 8.5));
      pointer(g, S, -185, 1, [46, -110], T < 0 ? 0 : bump(T, 0.2, 0.5, 1.0, 1.4));
    },
  };

  /* ------------------------------------------ accuracy per field */
  SC['dp-accuracy'] = {
    dur: 8, width: 400,
    label: 'Measure accuracy field by field, not one average. 92% on the bank account matters far more than 99% on the supplier name, because a wrong account sends money to the wrong place.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const F = [['supplier name', 99, false], ['date', 97, false], ['total', 98, true], ['bank account', 92, true]];
      F.forEach(([n, v, crit], i) => {
        const y = -160 + i * 32, k = T < 0 ? 0 : seg(T, 0.4 + i * 0.7, 1.2 + i * 0.7);
        if (crit) { rr(g, -186, y - 12, 4, 24, 1); fillC(g, C.redInk); }
        text(g, n, -176, y + 4, 8.5, C.ink, 'left');
        rr(g, -80, y - 7, 160, 14, 4); inkFill(g, '#f3f4f6', 1); rr(g, -80, y - 7, 160 * (v / 100) * k + 0.01, 14, 4); if (k > 0) inkFill(g, v < 95 ? '#fbbf24' : '#4ade80', 1);
        if (k >= 1) text(g, `${v}%`, 90, y + 4, 8.5, C.ink, 'left');
      });
      text(g, '▌ = critical field', -150, -16, 8, C.redInk);
      faded(g, T < 0 ? 0 : seg(T, 3.6, 4.0) * (1 - seg(T, 7.4, 7.8)), () => pill(g, 40, -16, 'fix bank account first', YEL, C.amber, 8.5));
      pointer(g, S, 170, -1, [44, -70], T < 0 ? 0 : bump(T, 3.4, 3.8, 6.0, 6.4));
    },
  };

  /* ------------------------------------------ cost: the human part */
  SC['dp-cost'] = {
    dur: 8, width: 400,
    label: 'The model costs a few cents per document. A person reviewing one costs far more. So the real cost depends on how many documents need a human, not on the model price.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const a = T < 0 ? 0 : seg(T, 0.6, 1.6), b = T < 0 ? 0 : seg(T, 2.0, 4.0);
      text(g, 'model', -100, -10, 9, C.ink); text(g, 'human review', 40, -10, 9, C.ink);
      const coin = (x, i) => { g.beginPath(); g.ellipse(x, -30 - i * 9, 22, 6, 0, 0, Math.PI * 2); inkFill(g, '#fcd34d', 1.2); };
      for (let i = 0; i < Math.round(a * 1); i++) coin(-100, i);
      for (let i = 0; i < Math.round(b * 12); i++) coin(40, i);
      faded(g, T < 0 ? 0 : seg(T, 0.6, 1.0), () => text(g, 'RM 0.05 / doc', -100, -60, 8.5, C.muted));
      faded(g, T < 0 ? 0 : seg(T, 4.0, 4.4), () => text(g, 'RM 3 / doc reviewed', 40, -150, 8.5, C.muted));
      faded(g, T < 0 ? 0 : seg(T, 4.8, 5.2) * (1 - seg(T, 7.4, 7.8)), () => pill(g, -40, -176, 'cut review rate to cut cost', OK, C.greenInk, 8.5));
      pointer(g, S, 150, -1, [44, -80], T < 0 ? 0 : bump(T, 4.4, 4.8, 6.6, 7.0));
    },
  };

  /* ------------------------------------------ security and PII */
  SC['dp-security'] = {
    dur: 8.4, width: 400,
    label: 'Documents are full of personal data, so lock them up: only the people who need them get a key, everything is stored encrypted, and old documents are shredded when no longer needed.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      rr(g, -60, -150, 110, 110, 6); inkFill(g, '#9ca3af', 1.6); rr(g, -50, -140, 90, 90, 4); inkFill(g, '#d1d5db', 1); lock(g, -5, -95, 1); text(g, 'encrypted', -5, -158, 8.5, C.muted);
      const open = T < 0 ? 0 : bump(T, 0.6, 1.0, 2.0, 2.4);
      faded(g, open, () => { tickBadge(g, -5, -175, 1, 7); text(g, 'reviewer role: allowed', 90, -150, 8, C.greenInk); });
      faded(g, T < 0 ? 0 : bump(T, 2.8, 3.1, 3.8, 4.2), () => { xMark(g, -5, -175, 1); text(g, 'other teams: no key', 90, -150, 8, C.redInk); });
      const sh = T < 0 ? 0 : seg(T, 4.8, 6.6);
      rr(g, 100, -60, 60, 30, 3); inkFill(g, '#374151', 1.3); text(g, 'shredder', 130, -20, 8, C.muted);
      if (sh > 0 && sh < 1) { const y = -110 + sh * 60; paper(g, 130, Math.min(y, -76), 'after 90 days', '#fff', 46, 40 * (1 - Math.max(0, sh - 0.6) / 0.4) + 0.1); }
      if (sh > 0.6 && T < 7.8) for (let i = 0; i < 5; i++) ln(g, 108 + i * 10, -30, 108 + i * 10, -30 + (sh - 0.6) * 40, 1.4, '#9ca3af');
      person(g, S, -150, 1, stand(point(breathe(REST(), S.t), [46, -86], open)));
    },
  };

  /* ------------------------------------------ design interview */
  SC['dp-interview'] = {
    dur: 8.4, width: 400,
    label: 'Designing a document pipeline in an interview: what comes in, how you read it and know when to trust it, how it scales, and how it gets better over time.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      tickBoard(g, T, -130, -176, 210, ['inputs: invoices, IDs, receipts', 'classify, then extract', 'confidence → human review', 'queue + retries at scale', 'feedback improves the model'], 0.4, 1.4, '');
      pointer(g, S, 120, -1, [46, -110], T < 0 ? 0 : bump(T, 0.3, 0.7, 7.4, 8.0));
      person(g, S, -170, 1, null, '#475569');
    },
  };
})();
