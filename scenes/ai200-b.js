// AI-200, part B: data for AI (Cosmos DB, embeddings, PostgreSQL + pgvector,
// Redis) and secure + monitor (App Configuration, Key Vault, KQL, tracing).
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
  const person = (g, S, x, sx = 1, o = 0, col, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const q = (g, x, y, t, col = C.butterSoft) => { const w = R.tw(g, t, 8.5) + 14; rr(g, x - w / 2, y - 11, w, 20, 8); inkFill(g, col, 1.1); text(g, t, x, y + 3, 8.5, C.ink); };
  const dot = (g, x, y, col, r = 4) => { circle(g, x, y, r); fillC(g, col); };

  /* --------------------------------------- change feed: the new-stuff book */
  SC['ai200-change-feed'] = {
    dur: 8, width: 400,
    label: 'The change feed is like the class "new stuff" notebook: whenever something new arrives, a line is written in order. A helper (the change feed processor) reads each new line and acts on it, such as emailing the customer.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.2, 4);
      const done = T < 0 ? 0 : rows(T, 1.2, 1.2, 4);
      rr(g, -196, -120, 90, 120, 3); inkFill(g, '#e0ecfb', 1.5); text(g, 'container', -151, -104, 8.5, '#1e3a8a');
      board(g, -80, -176, 150, 110, 'change feed');
      ['order #7 created', 'order #7 paid', 'order #8 created', 'order #7 shipped'].forEach((t, i) => { if (i < n) { text(g, `${i + 1}. ${t}`, -70, -150 + i * 20, 8.5, C.ink, 'left'); if (i < done) R.tick(g, 60, -154 + i * 20, 1, 0.55, C.greenInk); } });
      person(g, S, 140, -1, 0, '#d97757', stand(point(breathe(REST(), S.t), [30, -100], T < 0 ? 0 : 0.6 * seg(T, 0.3, 0.8) * (1 - seg(T, 7.2, 7.7)))));
      text(g, 'processor', 140, 16, 8.5, C.ink);
    },
  };

  /* ------------------------------------------------- RUs: arcade tokens */
  SC['ai200-ru-tokens'] = {
    dur: 8, width: 400,
    label: 'Request Units are like arcade tokens. An easy game, reading one item by its id and partition key, costs about 1 token. A big game, a query that searches every partition, costs many tokens.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      const cost = ph === 0 ? 1 : 24;
      const used = Math.round(cost * seg(loc, 0.6, 2.2));
      pill(g, 0, -176, ph === 0 ? 'point read: id + partition key' : 'cross-partition query', C.sky, C.ink, 9.5);
      rr(g, -60, -140, 120, 120, 8); inkFill(g, ph === 0 ? '#dafbe1' : '#fecaca', 1.6); rr(g, -46, -126, 92, 50, 4); inkFill(g, '#1f2937', 1);
      text(g, `${used} RU`, 0, -96, 14, '#fde68a');
      for (let i = 0; i < Math.min(12, used); i++) dot(g, 100 + (i % 4) * 14, -30 - Math.floor(i / 4) * 14, '#fbbf24', 5);
      if (used > 12) text(g, `+${used - 12} more`, 120, -86, 8.5, C.redInk);
      text(g, 'tokens spent', 120, 16, 8.5, C.muted);
    },
  };

  /* ----------------------------------- partition key: a box per class */
  SC['ai200-partition-boxes'] = {
    dur: 8, width: 400,
    label: 'The partition key decides which box an item goes in, like keeping homework in one box per class. Asking for class 5B\'s homework opens one box; asking without the class means searching every box.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      const k = seg(loc, 0.6, 2.4);
      ['5A', '5B', '5C', '5D'].forEach((c, i) => { const x = -120 + i * 80; const open = ph === 0 ? i === 1 && k > 0.3 : k > i * 0.25; rr(g, x - 30, -70, 60, 50, 4); inkFill(g, open ? '#fef3c7' : C.wood, 1.4); text(g, `/class = ${c}`, x, -40, 8.5, C.umber); });
      q(g, 0, -150, ph === 0 ? 'WHERE class = "5B"  → 1 box' : 'WHERE name = "Ana"  → every box');
    },
  };

  /* --------------------------------------- vector search in Cosmos DB */
  SC['ai200-cosmos-vector'] = {
    dur: 8, width: 400,
    label: 'Vector search in Cosmos DB: every toy gets a secret code made of numbers, and toys that are alike get codes that are close together. Ask with a code and VectorDistance finds the nearest toys.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 1.0, 2.6);
      rr(g, -60, -170, 250, 160, 4); inkFill(g, '#f8fafc', 1.4);
      const toys = [['teddy', 0, -110, '#fbbf24'], ['plush cat', 30, -96, '#fbbf24'], ['bunny', 14, -130, '#fbbf24'], ['race car', 140, -60, '#60a5fa'], ['truck', 120, -40, '#60a5fa'], ['robot', -30, -40, '#a78bfa']];
      toys.forEach(([n, x, y, col]) => { dot(g, x, y, col, 5); text(g, n, x, y - 9, 7.5, C.ink); });
      dot(g, 20, -112, C.redInk, 6); text(g, 'query: "soft toy"', 20, -150, 8.5, C.redInk);
      if (k > 0) [[0, -110], [30, -96], [14, -130]].forEach(([x, y]) => { g.beginPath(); g.moveTo(20, -112); g.lineTo(20 + (x - 20) * k, -112 + (y + 112) * k); g.strokeStyle = C.redInk; g.lineWidth = 1.2; g.stroke(); });
      board(g, -196, -150, 120, 70, 'nearest 3');
      if (k >= 1) ['teddy', 'plush cat', 'bunny'].forEach((t, i) => text(g, `${i + 1}. ${t}`, -186, -124 + i * 14, 8.5, C.greenInk, 'left'));
    },
  };

  /* -------------------------------------------- embeddings: the map */
  SC['ai200-embedding-map'] = {
    dur: 8, width: 400,
    label: 'Embeddings are like a giant map where every sentence gets a pin. Sentences about pets land in one corner, sentences about money in another. Sentences that mean the same thing land close together.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.4, 0.8, 6);
      rr(g, -60, -170, 250, 160, 4); inkFill(g, '#ecfdf5', 1.4);
      text(g, 'pets', 10, -150, 9, C.greenInk); text(g, 'money', 140, -150, 9, '#b45309');
      const pins = [['my cat sleeps', 0, -110], ['dogs love walks', 30, -90], ['my kitten naps', 12, -122], ['pay rent', 140, -100], ['bank fees', 160, -80], ['send money', 130, -70]];
      pins.forEach(([t, x, y], i) => { if (i >= n) return; poly(g, [[x, y], [x - 4, y - 10], [x + 4, y - 10]], true); inkFill(g, i < 3 ? '#16a34a' : '#d97706', 1); text(g, t, x, y + 10, 7, C.ink); });
      board(g, -196, -150, 124, 60, 'embedding');
      text(g, '"my cat sleeps"', -186, -126, 8, C.ink, 'left'); text(g, '[0.12, -0.4, 0.88, …]', -186, -110, 7.5, C.greenInk, 'left');
      if (n >= 3) { g.beginPath(); g.ellipse(14, -108, 40, 26, 0, 0, Math.PI * 2); g.setLineDash([3, 3]); g.strokeStyle = C.greenInk; g.stroke(); g.setLineDash([]); }
    },
  };

  /* -------------------------------------- pgvector RAG: filter then nearest */
  SC['ai200-pgvector-rag'] = {
    dur: 8, width: 400,
    label: 'RAG with pgvector: first keep only the paragraphs with the right sticker (a metadata filter such as department = HR), then order them by distance to the question (<=>), and hand the closest few to the model.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = T < 0 ? 0 : T < 2 ? 1 : T < 4 ? 2 : 3;
      const docs = [['HR', 0.2], ['IT', 0.1], ['HR', 0.6], ['Sales', 0.3], ['HR', 0.15], ['IT', 0.5]];
      q(g, -90, -176, 'How many leave days?');
      board(g, 40, -176, 156, 60, 'SQL');
      text(g, "WHERE dept = 'HR'", 50, -150, 8, st >= 1 ? C.ink : C.faint, 'left'); text(g, 'ORDER BY emb <=> q LIMIT 2', 50, -136, 8, st >= 2 ? C.ink : C.faint, 'left');
      const vis = docs.map((d, i) => ({ d, i })).filter(({ d }) => st < 1 || d[0] === 'HR');
      const sorted = st >= 2 ? [...vis].sort((a, b) => a.d[1] - b.d[1]) : vis;
      sorted.forEach(({ d, i }, j) => { const x = -170 + j * 54, top = st >= 3 && j < 2; rr(g, x - 22, -80, 44, 50, 3); inkFill(g, top ? '#dafbe1' : C.paper, 1.3); text(g, d[0], x, -60, 8.5, C.umber); text(g, `d=${d[1]}`, x, -44, 7.5, C.muted); void i; });
      if (st >= 3) pill(g, 120, -60, 'top 2 → model', '#dafbe1', C.greenInk, 9);
    },
  };

  /* ----------------------------------- PostgreSQL connect: badge + TLS */
  SC['ai200-pg-connect'] = {
    dur: 7.6, width: 400,
    label: 'Your app wants to talk to a big filing cabinet (PostgreSQL). It shows its badge (a Microsoft Entra token, no password), talks over a private, encrypted line (TLS), then asks its SQL questions.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.4, 3);
      rr(g, 100, -140, 90, 140, 3); inkFill(g, '#9ca3af', 1.6); for (let i = 0; i < 4; i++) { rr(g, 108, -132 + i * 33, 74, 28, 2); inkFill(g, '#d1d5db', 1); circle(g, 145, -118 + i * 33, 2); fillC(g, C.ink); }
      text(g, 'PostgreSQL', 145, -146, 8.5, C.umber);
      rr(g, -186, -100, 70, 50, 4); inkFill(g, '#1f2937', 1.3); text(g, 'app', -151, -72, 9, '#e5e7eb');
      if (n >= 1) { rr(g, -100, -130, 70, 22, 3); inkFill(g, '#dbeafe', 1.2); text(g, 'Entra token', -65, -115, 8, '#1d4ed8'); }
      if (n >= 2) { ln(g, -116, -76, 96, -76, 4, '#86efac'); lock(g, -10, -80, 1, false); text(g, 'TLS', -10, -56, 8, C.greenInk); }
      if (n >= 3) { rr(g, -100, -40, 150, 20, 3); inkFill(g, C.paper, 1.1); text(g, 'SELECT * FROM documents …', -25, -26, 8, C.ink); tickBadge(g, 186, -140, 1); }
    },
  };

  /* ----------------------------------- PostgreSQL vectors: the librarian */
  SC['ai200-pg-hnsw'] = {
    dur: 8, width: 400,
    label: 'The database is a librarian and the vector index is a map of where every book sits. Without the map she walks every shelf (a full scan); with an HNSW index and enough memory she jumps almost straight to the right shelf.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      for (let i = 0; i < 8; i++) { rr(g, -170 + i * 44, -110, 36, 90, 2); inkFill(g, '#fbf7ef', 1.2); }
      let ws = ph === 0 ? walk(loc, 0.2, 3.4, -152, 148) : walk(loc, 0.2, 1.2, -152, 68);
      let a = T < 0 ? 1 : ph === 0 ? 1 - seg(loc, 3.5, 3.8) : loc < 3.4 ? seg(loc, 0, 0.15) : 1 - seg(loc, 3.4, 3.65);
      if (T >= 0 && ph === 1 && loc > 3.7) { ws = { x: -152, ph: 0, amp: 0, stride: 0 }; a = seg(loc, 3.7, 3.95); }
      const lp = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride });
      faded(g, a, () => fig(g, lp, ws.x, 0, { sx: 1, ink: '#7c3aed', far: '#c4b5fd' }));
      pill(g, 0, -176, ph === 0 ? 'no index: full scan, 800 ms' : 'HNSW index: 15 ms', ph === 0 ? C.red : '#dafbe1', ph === 0 ? C.redInk : C.greenInk, 9.5);
      if (ph === 1) { ln(g, -152, -130, 68, -130, 1.4, C.greenInk); text(g, 'jump', -40, -136, 8, C.greenInk); }
    },
  };

  /* ------------------------------------------ schema: the class register */
  SC['ai200-pg-schema'] = {
    dur: 7.6, width: 400,
    label: 'A table is like a class register: each column has one job, such as name, roll number and birthday. For AI you add a vector column (vector(1536)), which needs the pgvector extension switched on first.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ext = T < 0 ? 1 : seg(T, 0.6, 1.0), col = T < 0 ? 1 : seg(T, 2.0, 2.6);
      faded(g, ext, () => pill(g, -120, -176, 'CREATE EXTENSION vector', '#dafbe1', C.greenInk, 9));
      rr(g, -170, -146, 340, 120, 3); inkFill(g, C.paper, 1.5);
      const cols = [['id', 'bigint', 60], ['content', 'text', 120], ['embedding', 'vector(1536)', 140]];
      let x = -170;
      cols.forEach(([n, t, w], i) => { const a = i === 2 ? col : 1; faded(g, a, () => { rr(g, x, -146, w, 30, 0); inkFill(g, i === 2 ? '#ede9fe' : '#f3f4f6', 1); text(g, n, x + w / 2, -134, 9, C.ink); text(g, t, x + w / 2, -121, 7.5, C.muted); for (let r = 0; r < 3; r++) text(g, ['1', 'Leave policy…', '[0.1, …]'][i] + (r ? '' : ''), x + w / 2, -96 + r * 22, 8, C.ink); }); x += w; });
    },
  };

  /* ---------------------------------------- Redis cache: the sticky note */
  SC['ai200-redis-sticky'] = {
    dur: 8, width: 400,
    label: 'Cache-aside with Redis: keep the most-asked answers on a sticky note on your desk. When asked, look at the note first (a hit). If it is not there, look it up in the database, write it on the note, and let it expire after a while (TTL).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ttl = T < 0 ? 60 : Math.max(0, Math.round(60 - seg(T, 4.4, 7.4) * 60));
      const st = T < 0 ? 0 : T < 1.6 ? 1 : T < 3.6 ? 2 : 3;
      rr(g, 80, -140, 100, 140, 3); inkFill(g, '#9ca3af', 1.6); text(g, 'database', 130, -146, 8.5, C.umber); text(g, 'slow: 80 ms', 130, -60, 8, '#f3f4f6');
      rr(g, -60, -40, 110, 8, 2); inkFill(g, C.wood, 1.3);
      const have = st >= 2 && ttl > 0;
      if (have) { g.save(); g.translate(-10, -76); g.rotate(-0.08); rr(g, -34, -24, 68, 44, 2); inkFill(g, '#fde68a', 1.2); text(g, 'price:42 = 9.99', 0, -6, 7.5, C.ink); text(g, `TTL ${ttl}s`, 0, 8, 7.5, C.redInk); g.restore(); }
      const msg = st === 1 ? 'miss → read the DB, save to cache' : st === 2 ? 'hit! 1 ms' : ttl === 0 ? 'expired → next ask reloads' : 'hit! 1 ms';
      q(g, -80, -170, msg, st === 1 || ttl === 0 ? '#fef3c7' : '#dafbe1');
      if (st === 1) { const k = seg(T, 0.3, 1.4); plane(g, [-40, -110], [80, -100], k, 20, 1); }
      person(g, S, -150, 1);
    },
  };

  /* --------------------------------------- Redis vector: semantic cache */
  SC['ai200-semantic-cache'] = {
    dur: 8, width: 400,
    label: 'A semantic cache in Redis: every question becomes a dot on a map. A new question that lands right next to an old one ("Can I return shoes?" and "How do I send shoes back?") reuses the saved answer instead of asking the model again.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 1.2, 2.2), reuse = T < 0 ? 0 : seg(T, 2.8, 3.2);
      rr(g, -60, -170, 250, 150, 4); inkFill(g, '#f8fafc', 1.4);
      dot(g, 40, -100, '#2563eb', 6); text(g, '"Can I return shoes?"', 40, -114, 8, C.ink);
      dot(g, 150, -50, '#9ca3af', 5); text(g, '"Opening hours?"', 150, -64, 8, C.muted);
      if (k > 0) { dot(g, 52, -88, C.redInk, 6); text(g, '"How do I send shoes back?"', 60, -72, 8, C.redInk); }
      if (k >= 1) { g.beginPath(); g.arc(46, -94, 22, 0, Math.PI * 2); g.setLineDash([3, 3]); g.strokeStyle = C.greenInk; g.stroke(); g.setLineDash([]); }
      board(g, -196, -150, 124, 70, 'answer');
      faded(g, reuse, () => { text(g, 'Yes, within 30 days.', -186, -124, 8.5, C.ink, 'left'); text(g, 'from cache: 2 ms', -186, -108, 8, C.greenInk, 'left'); });
    },
  };

  /* ---------------------------------------- App Configuration: notice board */
  SC['ai200-app-config'] = {
    dur: 8, width: 400,
    label: 'App Configuration is the notice board in the school corridor: change "Sports day: Friday" once and everyone sees it. A feature flag is a switch on the board that turns a new feature on for everyone, without rebuilding anything.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const on = T < 0 ? 0 : seg(T, 2.4, 2.8) * (1 - seg(T, 7.2, 7.6));
      rr(g, -70, -176, 140, 100, 4); inkFill(g, C.wood, 1.6); rr(g, -62, -168, 124, 84, 2); inkFill(g, '#fbf7ef', 1);
      text(g, 'theme = blue', -54, -150, 8.5, C.ink, 'left'); text(g, 'NewCheckout', -54, -126, 8.5, C.ink, 'left');
      rr(g, 20, -136, 34, 16, 8); inkFill(g, on > 0.5 ? '#86efac' : '#d1d5db', 1.2); circle(g, on > 0.5 ? 46 : 28, -128, 6); inkFill(g, C.paper, 1.1);
      [['web app', -150], ['api', 0], ['worker', 150]].forEach(([n, x], i) => { rr(g, x - 36, -50, 72, 40, 4); inkFill(g, on > 0.5 ? '#dafbe1' : C.paper, 1.3); text(g, n, x, -32, 8.5, C.ink); text(g, on > 0.5 ? 'new checkout ✓' : 'old checkout', x, -18, 7.5, on > 0.5 ? C.greenInk : C.muted); ln(g, 0, -76, x, -50, 1, C.faint); void i; });
      faded(g, on, () => pill(g, 150, -150, 'no redeploy', '#dafbe1', C.greenInk, 9));
    },
  };

  /* --------------------------------------------- Key Vault: the office key */
  SC['ai200-keyvault-office'] = {
    dur: 8, width: 400,
    label: 'Key Vault: the school keeps the sports-room key in the office, not under the doormat. Your class shows its badge (a managed identity) and the office hands over the key: the app gets the secret without storing it anywhere.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      let x = -170, pp = stand(breathe(REST(), S.t)), dir = 1;
      if (T >= 0) { const ws = T < 3.6 ? walk(T, 0.4, 1.6, -170, -10) : walk(T, 4.4, 5.8, -10, -170); x = ws.x; dir = T >= 4.4 && T < 5.85 ? -1 : 1; pp = legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride }); }
      const badge = T < 0 ? 0 : bump(T, 1.8, 2.0, 2.4, 2.6), key = T < 0 ? 0 : seg(T, 2.6, 3.0) * (1 - seg(T, 7.0, 7.4));
      rr(g, 40, -130, 120, 130, 3); inkFill(g, '#f4f4f2', 1.6); text(g, 'Key Vault (office)', 100, -116, 8.5, C.umber);
      rr(g, 80, -80, 50, 40, 3); inkFill(g, '#9ca3af', 1.3); lock(g, 105, -60, 1, key > 0.5);
      rr(g, -196, -14, 40, 6, 2); inkFill(g, '#a16207', 1); text(g, 'no key here', -176, 10, 7.5, C.muted);
      fig(g, mix(pp, P({ hF: [26, -86], hB: [-4, -52], head: [10, -114] }), badge), x, 0, { sx: dir, wave: S.wave, wt: S.wt });
      if (badge > 0.3) { rr(g, x + 18, -96, 22, 14, 2); inkFill(g, '#dbeafe', 1); text(g, 'ID', x + 29, -86, 7, '#1d4ed8'); }
      if (key > 0.5) { circle(g, x + 16, -62, 4); inkFill(g, C.butterHi, 1.1); ln(g, x + 20, -62, x + 30, -62, 2, '#a16207'); }
    },
  };

  /* ---------------------------------------------- KQL: the receipt box */
  SC['ai200-kql-receipts'] = {
    dur: 8, width: 400,
    label: 'KQL is like a huge box of receipts from a shop. Instead of reading them one by one you say "only Tuesday\'s, add up per item, show the top three", and the table answers in one go.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = T < 0 ? 0 : Math.min(3, Math.floor(T / 1.8));
      const lines = ['Sales', '| where day == "Tue"', '| summarize total = sum(price) by item', '| top 3 by total'];
      board(g, -196, -176, 220, 90, 'query');
      lines.forEach((t, i) => text(g, t, -186, -150 + i * 16, 8, i <= st ? C.ink : C.faint, 'left'));
      const n = [24, 9, 5, 3][st];
      for (let i = 0; i < n; i++) { const x = 50 + (i % 8) * 18, y = -40 - Math.floor(i / 8) * 22; rr(g, x - 7, y - 18, 14, 18, 1); inkFill(g, st === 0 ? C.paper : '#fef3c7', 1); }
      if (st === 3) ['coffee: $86', 'bagel: $54', 'tea: $31'].forEach((t, i) => text(g, t, 120, -150 + i * 16, 9, C.greenInk, 'left'));
    },
  };

  /* ----------------------------------------- OpenTelemetry: parcel tracking */
  SC['ai200-otel-parcel'] = {
    dur: 8, width: 400,
    label: 'Distributed tracing is like sending a parcel: at every stop someone scans the same tracking number and writes down the time. OpenTelemetry does that for a request as it passes through the API, the queue, the worker and the database.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const stops = [['web API', -150], ['queue', -50], ['worker', 50], ['database', 150]];
      const k = T < 0 ? 0 : seg(T, 0.4, 6.0);
      ln(g, -190, -60, 190, -60, 2, C.faint);
      stops.forEach(([n, x], i) => { rr(g, x - 34, -90, 68, 34, 4); inkFill(g, k * 4 > i + 0.5 ? '#dafbe1' : C.paper, 1.3); text(g, n, x, -70, 8.5, C.ink); if (k * 4 > i + 0.5) text(g, `trace 4bf9 · ${[12, 3, 140, 25][i]} ms`, x, -40, 7, C.greenInk); });
      const x = -150 + 300 * Math.min(1, k * 1.1);
      rr(g, x - 14, -124, 28, 20, 2); inkFill(g, C.wood, 1.3); text(g, '4bf9', x, -110, 7, C.umber);
      if (k >= 1) pill(g, 0, -170, 'slowest stop: worker 140 ms', '#fef3c7', C.amber, 9);
    },
  };
})();
