// AI-200, part A: containers and messaging + functions.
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
  const box = (g, x, y, t, col = '#bae6fd', w = 34) => { rr(g, x - w / 2, y - 14, w, 14, 3); inkFill(g, col, 1.2); ln(g, x - 6, y - 14, x - 6, y - 18, 1.4); ln(g, x + 6, y - 14, x + 6, y - 18, 1.4); ln(g, x - 6, y - 18, x + 6, y - 18, 1.4); if (t) text(g, t, x, y - 4, 6.5, '#075985'); };
  const kid = (g, x, y, col) => { circle(g, x, y - 26, 5); fillC(g, col); ln(g, x, y - 21, x, y - 8, 2.6, col); ln(g, x, y - 8, x - 4, y, 2, col); ln(g, x, y - 8, x + 4, y, 2, col); };

  /* ------------------------------------- ACR Tasks: the shop's kitchen */
  SC['ai200-acr-tasks'] = {
    dur: 7.6, width: 400,
    label: 'ACR Tasks: instead of baking the cake at home and carrying it to the shop, you send the recipe (your source and Dockerfile) and the shop\'s own kitchen bakes it. The image ends up straight on the registry shelf.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const send = T < 0 ? 0 : seg(T, 0.6, 2.0), bake = T < 0 ? 0 : seg(T, 2.2, 4.6), shelf = T < 0 ? 0 : seg(T, 4.8, 5.6);
      person(g, S, -170, 1);
      if (send > 0 && send < 1) { const p = arcPt([-140, -90], [10, -90], 30, send); rr(g, p[0] - 16, p[1] - 10, 32, 20, 2); inkFill(g, C.paper, 1.2); text(g, 'Dockerfile', p[0], p[1] + 3, 6.5, C.ink); }
      rr(g, -20, -110, 100, 110, 3); inkFill(g, '#fef3c7', 1.5); text(g, 'ACR kitchen', 30, -96, 9, C.umber);
      rr(g, 0, -60, 60, 40, 4); inkFill(g, '#374151', 1.3); if (bake > 0 && bake < 1) { rr(g, 6, -54, 48 * bake, 6, 2); fillC(g, C.amber); }
      rr(g, 110, -120, 86, 120, 3); inkFill(g, '#d1d5db', 1.5); text(g, 'registry', 153, -126, 8.5, C.umber);
      ln(g, 110, -60, 196, -60, 2, C.umber);
      if (shelf > 0) { const p = arcPt([30, -60], [150, -60], 30, shelf); box(g, p[0], p[1], 'api:v2'); }
      text(g, 'no Docker on your laptop', -100, 16, 8.5, C.muted);
    },
  };

  /* ---------------------------------- AKS manifest: three players */
  SC['ai200-aks-desired'] = {
    dur: 8, width: 400,
    label: 'A Kubernetes manifest is a note to the teacher: "our team always has three players on the field". If a player gets tired and leaves, the teacher sends a new one on. The cluster keeps reality matching the note.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const leave = T < 0 ? 0 : seg(T, 1.6, 2.6), sub = T < 0 ? 0 : seg(T, 3.6, 4.8);
      board(g, -196, -176, 120, 60, 'deployment.yaml');
      text(g, 'replicas: 3', -186, -146, 9, C.ink, 'left'); text(g, 'image: api:v2', -186, -130, 9, C.ink, 'left');
      rr(g, -40, -60, 236, 60, 3); fillC(g, '#dcfce7'); text(g, 'cluster', -18, -46, 8.5, C.greenInk);
      [20, 80].forEach((x, i) => person(g, S, x, 1, i, '#3d7a8c'));
      if (leave < 1) faded(g, 1 - leave, () => person(g, S, 140 + 60 * leave, 1, 2, '#3d7a8c'));
      if (sub > 0) faded(g, sub, () => person(g, S, 140, 1, 3, '#16a34a'));
      text(g, `running: ${leave >= 1 && sub < 0.5 ? 2 : 3} / 3`, 78, 16, 9, leave >= 1 && sub < 0.5 ? C.redInk : C.greenInk);
    },
  };

  /* ------------------------ App Service container: lunchbox + note + safe */
  SC['ai200-appsvc-settings'] = {
    dur: 7.6, width: 400,
    label: 'Running a container on App Service: the lunchbox (the image) is packed once, but each day a note is pinned to it (app settings), and secrets are not written on the note: the note just says which locked box (Key Vault) to open.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.2, 3);
      box(g, -120, -70, 'api:v1', '#bae6fd', 80);
      if (n >= 1) { g.save(); g.translate(-90, -110); g.rotate(0.1); rr(g, -40, -20, 80, 34, 2); inkFill(g, '#fde68a', 1.2); text(g, 'PORT=8000', 0, -4, 8, C.ink); text(g, 'MODE=prod', 0, 8, 8, C.ink); g.restore(); }
      if (n >= 2) { rr(g, 40, -110, 70, 60, 4); inkFill(g, '#d1d5db', 1.4); text(g, 'Key Vault', 75, -96, 8, C.umber); lock(g, 75, -70, 1.2, n >= 3); }
      if (n >= 2) { g.save(); g.translate(-90, -60); rr(g, -40, 0, 100, 18, 2); inkFill(g, C.paper, 1); text(g, 'DB_PASS=@KeyVault(db-pass)', 10, 12, 6.5, C.umber); g.restore(); }
      if (n >= 3) { rr(g, 130, -60, 66, 50, 4); inkFill(g, '#dafbe1', 1.3); text(g, 'running', 163, -34, 8.5, C.greenInk); }
    },
  };

  /* -------------------------------- Container Apps revisions: two casts */
  SC['ai200-revisions-cast'] = {
    dur: 8, width: 400,
    label: 'Container Apps revisions are like a school play with two casts: cast A has done the show for weeks, cast B is new. You let cast B do one show in five, and switch fully once they are good.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const share = T < 0 ? 0 : 0.2 + 0.8 * E.sm(seg(T, 4.4, 5.6));
      const shows = T < 0 ? 0 : Math.floor(T / 0.5);
      rr(g, -150, -40, 300, 8, 2); inkFill(g, C.wood, 1.3);
      [-110, -70].forEach((x, i) => person(g, S, x, 1, i, '#3d7a8c')); text(g, 'revision 1 (cast A)', -90, 16, 8.5, C.ink);
      [70, 110].forEach((x, i) => person(g, S, x, -1, i + 2, '#d97757')); text(g, 'revision 2 (cast B)', 90, 16, 8.5, C.ink);
      rr(g, -60, -150, 120, 20, 4); inkFill(g, C.paper, 1.2); rr(g, -60, -150, 120 * (1 - share), 20, 4); fillC(g, '#a9c9d1'); rr(g, -60 + 120 * (1 - share), -150, 120 * share, 20, 4); fillC(g, '#e8b7a3');
      text(g, `traffic: ${Math.round((1 - share) * 100)}% / ${Math.round(share * 100)}%`, 0, -160, 9, C.ink);
      for (let i = 0; i < Math.min(10, shows); i++) { const b = ((i * 7) % 10) / 10 < share; circle(g, -100 + i * 22, -110, 5); fillC(g, b ? '#d97757' : '#3d7a8c'); }
    },
  };

  /* ----------------------------------------- ACR: the lunchbox library */
  SC['ai200-acr-library'] = {
    dur: 7.6, width: 400,
    label: 'Azure Container Registry is a library for lunchboxes: each shelf holds one kind of lunch (a repository), every box has a label (a tag such as v1.4), and you push boxes in and pull them out with your login.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const push = T < 0 ? 1 : seg(T, 0.6, 2.0), pull = T < 0 ? 0 : seg(T, 3.4, 4.8);
      rr(g, -60, -160, 220, 160, 3); inkFill(g, '#f4f4f2', 1.6); text(g, 'myreg.azurecr.io', 50, -146, 9, C.umber);
      [['api', -110], ['web', -66], ['worker', -22]].forEach(([n, y], i) => { ln(g, -54, y, 154, y, 2, C.umber); text(g, n, -50, y - 24, 8.5, C.muted, 'left'); box(g, -10, y, `${n}:1.3`, '#e0ecfb', 44); if (i === 0) { if (push >= 1 && pull <= 0) box(g, 50, y, 'api:1.4', '#bbf7d0', 44); } else box(g, 50, y, `${n}:1.4`, '#e0ecfb', 44); });
      if (push > 0 && push < 1) { const p = arcPt([-160, -60], [50, -110], 30, push); box(g, p[0], p[1], 'api:1.4', '#bbf7d0', 44); }
      if (pull > 0) { const p = arcPt([50, -110], [180, -40], 30, pull); box(g, p[0], p[1], 'api:1.4', '#bbf7d0', 44); }
      text(g, 'docker push', -160, -76, 8, C.muted); if (pull > 0) text(g, 'pull to run', 176, 16, 8, C.muted);
      person(g, S, -170, 1);
    },
  };

  /* -------------------------------------- where to run AI containers */
  SC['ai200-host-choice'] = {
    dur: 8, width: 400,
    label: 'Where to run your AI app\'s container: App Service for a simple web app, Container Apps for serverless containers that scale to zero, AKS when you need full Kubernetes control.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const opts = [['App Service', 'simple web app', '#dbeafe'], ['Container Apps', 'serverless, scale to 0', '#dcfce7'], ['AKS', 'full Kubernetes control', '#ede9fe']];
      const hi = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.6));
      opts.forEach(([n, d, col], i) => { const x = -120 + i * 120; rr(g, x - 54, -120, 108, 90, 5); inkFill(g, i === hi ? col : C.paper, i === hi ? 2 : 1.3); text(g, n, x, -100, 10, C.ink); label(g, d, x, -82, 100, 8, C.muted); for (let b = 0; b < [1, 2, 4][i]; b++) box(g, x - 30 + b * 20, -44, '', '#bae6fd', 16); });
      box(g, -170, -150, 'my-ai-app:1.0', '#bae6fd', 70);
      if (hi >= 0) { const k = seg(T - hi * 2.6, 0.2, 1.0); if (k > 0 && k < 1) { const p = arcPt([-170, -150], [-120 + hi * 120, -120], 30, k); box(g, p[0], p[1], '', '#bae6fd', 26); } }
    },
  };

  /* --------------------------------------------- KEDA: bakery counters */
  SC['ai200-keda-counters'] = {
    dur: 8, width: 400,
    label: 'KEDA scaling: a bakery opens one counter, then another for every five people waiting (the queue\'s message count). When the line disappears, counters close again, down to zero if nobody comes.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const msgs = T < 0 ? 0 : Math.round(14 * E.sm(seg(T, 0.4, 2.8)) - 14 * E.sm(seg(T, 4.6, 6.6)));
      const reps = Math.ceil(msgs / 5);
      board(g, -196, -176, 150, 46, 'scale rule');
      text(g, 'messageCount: 5 per replica', -186, -148, 8.5, C.ink, 'left');
      pill(g, 60, -176, `queue: ${msgs}   replicas: ${reps}`, msgs > 10 ? C.red : C.butterSoft, msgs > 10 ? C.redInk : C.umber, 9.5);
      for (let i = 0; i < 3; i++) { const x = 20 + i * 60; rr(g, x - 26, -56, 52, 56, 3); inkFill(g, i < reps ? '#fef3c7' : '#e5e7eb', 1.3); text(g, i < reps ? 'open' : 'closed', x, -30, 8.5, i < reps ? C.umber : C.muted); }
      for (let i = 0; i < Math.min(14, msgs); i++) kid(g, -40 - (i % 7) * 20, -6 - Math.floor(i / 7) * 30 + 6, '#6b7280');
    },
  };

  /* --------------------------------- troubleshooting: the missing friend */
  SC['ai200-pod-detective'] = {
    dur: 8.4, width: 400,
    label: 'Your friend did not turn up to football. Three questions find out why: did they leave a message (events)? Did they go to the wrong address (ImagePullBackOff: wrong image)? Did they keep falling over (CrashLoopBackOff: read the logs)?',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.6, 3);
      board(g, -196, -176, 220, 140, '$ kubectl describe pod api');
      [['Events: Back-off pulling image', C.ink], ['→ ImagePullBackOff: tag api:v9 not found', C.redInk], ['logs: KeyError MODE → CrashLoopBackOff', C.redInk]].forEach(([t, col], i) => { if (i < n) text(g, t, -186, -146 + i * 24, 8.5, col, 'left'); });
      rr(g, 60, -70, 120, 70, 3); fillC(g, '#dcfce7'); text(g, 'field', 120, -56, 8.5, C.greenInk);
      person(g, S, 100, 1, 0, '#3d7a8c'); faded(g, 0.3, () => person(g, S, 150, 1, 1, '#9ca3af'));
      text(g, '?', 150, -130, 16, C.redInk);
    },
  };

  /* ------------------------------------- function app plans: the cooks */
  SC['ai200-function-plans'] = {
    dur: 8, width: 400,
    label: 'Function app hosting plans are like a school canteen hiring cooks. Flex Consumption calls in cooks only when orders arrive and sends them home after; Premium keeps some always ready; Dedicated pays for a fixed kitchen.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const orders = T < 0 ? 0 : Math.round(6 * E.sm(seg(T, 0.6, 2.4)) - 6 * E.sm(seg(T, 4.8, 6.4)));
      const cooks = Math.ceil(orders / 2);
      pill(g, 0, -176, `Flex Consumption: orders ${orders}, cooks ${cooks}`, C.sky, C.ink, 9.5);
      rr(g, -40, -56, 236, 56, 3); inkFill(g, C.steel, 1.4);
      for (let i = 0; i < 3; i++) faded(g, i < cooks ? 1 : 0.15, () => person(g, S, 10 + i * 60, -1, i, '#d97757', stand(mix(breathe(REST(), S.t + i), P({ hF: [24, -66], hB: [18, -64], head: [10, -112], hang: 0 }), 1))));
      for (let i = 0; i < orders; i++) { rr(g, -170 + (i % 3) * 30, -60 - Math.floor(i / 3) * 24, 24, 18, 2); inkFill(g, C.butterSoft, 1); }
      text(g, 'orders', -140, 16, 8.5, C.muted);
    },
  };

  /* --------------------------------------- Event Grid: the notice board */
  SC['ai200-event-grid'] = {
    dur: 8, width: 400,
    label: 'Event Grid is a school notice board that can text you. You tell it "only text me about football matches" (a filter). When a football notice goes up, it sends it to you, and tries again if your phone was off.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const evs = [['order.created', 0.6, 0], ['order.paid', 2.4, 1], ['order.shipped', 4.2, 2]];
      rr(g, -60, -150, 110, 100, 4); inkFill(g, C.wood, 1.5); text(g, 'Event Grid topic', -5, -136, 8.5, C.umber);
      const subs = [['Function', -130], ['Logic App', 80], ['Webhook', 160]];
      subs.forEach(([n, x]) => { rr(g, x - 34, -40, 68, 40, 4); inkFill(g, C.paper, 1.3); text(g, n, x, -16, 8.5, C.ink); });
      evs.forEach(([n, s, i]) => { if (T < 0) return; if (T > s && T < s + 0.8) { rr(g, -50, -120, 90, 18, 2); inkFill(g, '#fef3c7', 1); text(g, n, -5, -107, 8, C.ink); } const k = seg(T, s + 0.6, s + 1.4); if (k > 0 && k < 1) plane(g, [-5, -60], [subs[i][1], -44], k, 30, 1); if (T > s + 1.4 && T < s + 2.2) tickBadge(g, subs[i][1] + 30, -44, 1); });
      if (T >= 0 && T > 5.8 && T < 7.2) text(g, 'retrying… (endpoint was down)', 100, -80, 8, C.amber);
    },
  };

  /* ---------------------------------------- triggers + bindings: vending */
  SC['ai200-vending-function'] = {
    dur: 7.6, width: 400,
    label: 'A function is like a vending machine. Pressing the button is the trigger (an HTTP request, a new message). The snack dropping out and the receipt printing are bindings: data read and written for you, without extra code.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const press = T < 0 ? 0 : bump(T, 0.6, 0.9, 1.2, 1.5), drop = T < 0 ? 0 : seg(T, 1.8, 2.6), rec = T < 0 ? 0 : seg(T, 2.8, 3.4) * (1 - seg(T, 7.0, 7.4));
      rr(g, -60, -160, 110, 160, 6); inkFill(g, '#bfdbfe', 1.6); rr(g, -50, -150, 70, 100, 3); inkFill(g, C.paper, 1);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rr(g, -46 + c * 22, -144 + r * 32, 18, 24, 2); inkFill(g, ['#fde68a', '#fca5a5', '#86efac'][(r + c) % 3], 1); }
      circle(g, 36, -110, 7); inkFill(g, press > 0.5 ? C.redInk : '#f87171', 1.2); text(g, 'trigger', 36, -126, 7.5, C.redInk);
      rr(g, -50, -40, 70, 20, 2); inkFill(g, '#1f2937', 1);
      if (drop > 0) { const y = -120 + 100 * drop; rr(g, -24, y, 18, 24, 2); inkFill(g, '#fde68a', 1); }
      text(g, 'output binding', -15, 16, 8, C.greenInk);
      faded(g, rec, () => { rr(g, 60, -120, 40, 50, 2); inkFill(g, C.paper, 1.2); text(g, 'receipt', 80, -104, 7, C.ink); text(g, '→ table', 80, -90, 7, C.greenInk); });
      person(g, S, 140, -1, 0, null, stand(point(breathe(REST(), S.t), [30, -100], press)));
    },
  };

  /* --------------------------------- Service Bus queue: homework sheets */
  SC['ai200-queue-sheets'] = {
    dur: 8, width: 400,
    label: 'A Service Bus queue is like a pile of homework sheets on the teacher\'s desk. A pupil takes one (peek-lock), works on it, and hands it back ticked (complete). If they drop it, it goes back on the pile for someone else.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pile = T < 0 ? 5 : 5 - rows(T, 0.6, 1.4, 4) + (T > 3.6 && T < 4.4 ? 1 : 0);
      rr(g, -60, -40, 100, 10, 2); inkFill(g, C.wood, 1.3); ln(g, -52, -30, -52, 0, 2); ln(g, 32, -30, 32, 0, 2);
      for (let i = 0; i < Math.max(0, pile); i++) { rr(g, -40, -46 - i * 4, 60, 6, 1); inkFill(g, C.paper, 1); }
      text(g, 'queue', -10, 16, 8.5, C.muted);
      const workers = [['#3d7a8c', 90], ['#d97757', 150]];
      workers.forEach(([col, x], i) => { person(g, S, x, -1, i, col); });
      const cyc = T < 0 ? -1 : Math.floor((T - 0.6) / 1.4); const loc = T < 0 ? 0 : (T - 0.6) % 1.4;
      if (cyc >= 0 && cyc < 4) { const w = workers[cyc % 2]; const k = seg(loc, 0, 0.6); const p = arcPt([-10, -60], [w[1] - 20, -70], 20, k); rr(g, p[0] - 12, p[1] - 6, 24, 12, 1); inkFill(g, cyc === 2 ? '#fecaca' : C.paper, 1); if (loc > 0.9) { if (cyc === 2) text(g, 'dropped → back on pile', 60, -130, 8.5, C.redInk); else tickBadge(g, w[1], -130, 1); } }
      pill(g, -120, -160, 'peek-lock → complete', C.sky, C.ink, 9);
    },
  };

  /* ---------------------------------- topics + dead letters: photocopies */
  SC['ai200-topic-copies'] = {
    dur: 8, width: 400,
    label: 'A Service Bus topic is like the school office making one announcement and photocopying it for every class that subscribed. A copy that cannot be delivered after many tries goes into the dead-letter box to be looked at later.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 0 : seg(T, 1.0, 2.6);
      rr(g, -190, -120, 80, 70, 4); inkFill(g, C.paper, 1.5); text(g, 'topic: orders', -150, -104, 8.5, C.umber);
      rr(g, -176, -90, 52, 30, 2); inkFill(g, '#fef3c7', 1); text(g, 'order #9', -150, -72, 7.5, C.ink);
      const subs = [['billing', -140], ['shipping', -80], ['emails', -20]];
      subs.forEach(([n, y], i) => { rr(g, 80, y - 14, 90, 30, 4); inkFill(g, C.paper, 1.3); text(g, n, 125, y + 4, 8.5, C.ink); if (k > 0 && k < 1) { const p = arcPt([-110, -80], [76, y], 20, k); rr(g, p[0] - 12, p[1] - 8, 24, 16, 2); inkFill(g, '#fef3c7', 1); } if (k >= 1 && !(i === 2 && T > 3.4)) tickBadge(g, 168, y - 14, 1); });
      const dl = T < 0 ? 0 : seg(T, 3.6, 4.6);
      rr(g, 60, 0 - 2, 0, 0, 0);
      rr(g, -60, -40, 80, 34, 3); inkFill(g, '#e5e7eb', 1.4); text(g, 'dead-letter', -20, -18, 8.5, C.redInk);
      if (dl > 0 && dl < 1) { const p = arcPt([125, -20], [-20, -36], 30, dl); rr(g, p[0] - 12, p[1] - 8, 24, 16, 2); inkFill(g, '#fecaca', 1); }
      if (T >= 0 && T > 3.0 && T < 3.6) text(g, 'emails: failed 10 times', 125, 16, 8, C.redInk);
    },
  };
})();
