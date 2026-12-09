// Python PY-101, part C: collections and strings in depth.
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
  const PY = ['#3776ab', '#24527a', '#ffd43b'];
  const snake = (g, S, x, sx = 1, k = 0, aim = [30, -84], sc = 0.8, happy = false) => { const pose = stand(point(breathe(REST(), S.t + x * 0.01), aim, k)); g.save(); g.translate(x, 0); g.scale(sc, sc); fig(g, pose, 0, 0, { sx, ink: PY[0], far: '#93c5fd', bot: { col: PY[0], dark: PY[1], glow: 0, blink: R.pulse(S.t, 4.3, 1.2, 0.15) > 0.5, happy } }); g.restore(); };
  const person = (g, S, x, sx = 1, o = 0, col, pose) => fig(g, pose || stand(breathe(REST(), S.t + o)), x, 0, col ? { sx, ink: col, far: '#d1d5db' } : { sx, wave: S.wave, wt: S.wt });
  const code = (g, x, y, t, col = C.ink, size = 9) => text(g, t, x, y, size, col, 'left');
  const tile = (g, x, y, t, col, w) => { const ww = w || Math.max(30, R.tw(g, t, 9) + 12); rr(g, x - ww / 2, y - 12, ww, 22, 4); inkFill(g, col, 1.2); text(g, t, x, y + 3, 9, C.ink); };

  /* -------------------------------------------- lists: numbered shelf */
  SC['py-list-shelf'] = {
    dur: 8, width: 400,
    label: 'A list is a shelf of numbered boxes, and box 0 is first. append() adds a box at the end, fruits[1] reads box 1, and pop() takes the last box off.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = T < 0 ? 0 : T < 1.6 ? 0 : T < 3.6 ? 1 : T < 5.6 ? 2 : 3;
      const items = ['"apple"', '"mango"', '"fig"'];
      if (st >= 1 && st < 3) items.push('"kiwi"');
      ln(g, -170, -40, 150, -40, 3, C.umber);
      items.forEach((t, i) => { const x = -140 + i * 76; const fresh = i === 3 && st === 1; const k = fresh ? seg(T, 1.6, 2.4) : 1; faded(g, k, () => { rr(g, x - 32, -76, 64, 34, 3); inkFill(g, st === 2 && i === 1 ? '#fef3c7' : C.wood, 1.3); text(g, t, x, -54, 9, C.ink); text(g, String(i), x, -26, 9, C.muted); }); });
      const cmd = ['fruits = ["apple", "mango", "fig"]', 'fruits.append("kiwi")', 'fruits[1] → "mango"', 'fruits.pop() → "kiwi"'][st];
      rr(g, -170, -170, 260, 28, 4); inkFill(g, '#1e293b', 1.3); code(g, -162, -151, cmd, '#e2e8f0', 9);
      snake(g, S, 170, -1, T < 0 ? 0 : 0.8 * bump(T, 3.5, 3.9, 5.3, 5.7), [34, -80], 0.7);
    },
  };

  /* ------------------------------------------- tuples: sealed lunchbox */
  SC['py-tuple-sealed'] = {
    dur: 7.6, width: 400,
    label: 'A tuple is a sealed lunchbox: you can see what is inside and read each item, but you cannot swap any of them. point[0] works; point[0] = 5 raises a TypeError.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const read = T < 0 ? 0 : seg(T, 0.8, 1.2) * (1 - seg(T, 2.6, 3.0)), swap = T < 0 ? 0 : seg(T, 3.4, 3.8) * (1 - seg(T, 6.8, 7.2));
      rr(g, -80, -110, 160, 70, 8); g.fillStyle = 'rgba(191,219,254,0.5)'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#3b82f6'; g.stroke();
      ['3', '7', '9'].forEach((t, i) => tile(g, -46 + i * 46, -72, t, i === 0 && read > 0.5 ? '#fef3c7' : '#e0ecfb', 34));
      lock(g, 80, -110, 1.4, false);
      text(g, 'point = (3, 7, 9)', 0, -128, 10, PY[1]);
      faded(g, read, () => pill(g, -120, -160, 'point[0] → 3', '#dafbe1', C.greenInk, 9));
      faded(g, swap, () => { pill(g, 110, -160, 'point[0] = 5 → TypeError', C.red, C.redInk, 9); xMark(g, -46, -96, 1); });
    },
  };

  /* --------------------------------------------- sets: sticker album */
  SC['py-set-album'] = {
    dur: 8, width: 400,
    label: 'A set is a sticker album where each sticker can only be in it once. Add "red" twice and the second copy does not go in; the set stays unique.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const adds = [['red', '#fca5a5'], ['blue', '#93c5fd'], ['green', '#86efac'], ['red', '#fca5a5']];
      const n = T < 0 ? 0 : rows(T, 0.6, 1.4, 4);
      rr(g, -40, -140, 220, 110, 6); inkFill(g, '#fef9c3', 1.6); text(g, 'colours = set()', 70, -124, 9, C.umber);
      const inSet = [];
      adds.slice(0, n).forEach(([c, col], i) => { const dup = inSet.includes(c); if (!dup) { inSet.push(c); const j = inSet.length - 1; circle(g, -10 + j * 60, -76, 20); fillC(g, col); text(g, c, -10 + j * 60, -72, 9, C.ink); } else { const k = seg(T, 0.6 + i * 1.4, 1.4 + i * 1.4); const x = -150 + 100 * Math.min(1, k * 2) - (k > 0.5 ? (k - 0.5) * 200 : 0); circle(g, x, -76, 18); fillC(g, col); xMark(g, -40, -110, k > 0.4 && k < 0.9 ? 1 : 0); } });
      text(g, `len = ${inSet.length}`, 70, -16, 10, C.ink);
      if (n < 4) { const [c, col] = adds[Math.min(3, n)]; circle(g, -150, -76, 18); fillC(g, col); text(g, `add("${c}")`, -150, -40, 8.5, C.ink); }
    },
  };

  /* --------------------------------------- dictionaries: labelled drawers */
  SC['py-dict-drawers'] = {
    dur: 8, width: 400,
    label: 'A dictionary is a set of labelled drawers. To find something you read the label, not count the drawers: ages["Ravi"] opens the Ravi drawer and gives 11.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const open = T < 0 ? 0 : seg(T, 1.6, 2.2) * (1 - seg(T, 6.4, 7.0));
      const keys = [['"Ana"', 10], ['"Ravi"', 11], ['"Chen"', 12]];
      rr(g, -60, -150, 120, 150, 4); inkFill(g, C.wood, 1.6); text(g, 'ages', 0, -156, 10, C.umber);
      keys.forEach(([k, v], i) => { const y = -140 + i * 46, ox = i === 1 ? open * 50 : 0; rr(g, -50 + ox, y, 100, 38, 3); inkFill(g, '#fbf7ef', 1.3); rr(g, -20 + ox, y + 6, 40, 14, 2); inkFill(g, C.paper, 1); text(g, k, ox, y + 16, 8, C.ink); if (i === 1 && open > 0.5) tile(g, 30 + ox, y + 28, String(v), '#bfdbfe', 30); });
      rr(g, -196, -60, 120, 26, 4); inkFill(g, '#1e293b', 1.3); code(g, -188, -42, 'ages["Ravi"]', '#e2e8f0', 9);
      faded(g, open, () => pill(g, 140, -100, '→ 11', '#dafbe1', C.greenInk, 10));
    },
  };

  /* --------------------------------------- comprehensions: red apples only */
  SC['py-comprehension-apples'] = {
    dur: 8, width: 400,
    label: 'A list comprehension is telling a helper: "for every apple in this basket, give me a sliced apple, but only the red ones". [slice(a) for a in basket if a.red] builds the new list in one line.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const apples = ['#ef4444', '#22c55e', '#ef4444', '#eab308', '#ef4444'];
      const at = T < 0 ? -1 : Math.min(4, Math.floor((T - 0.6) / 1.2));
      poly(g, [[-190, -10], [-90, -10], [-80, -60], [-200, -60]], true); inkFill(g, C.wood, 1.4); text(g, 'basket', -140, 14, 8.5, C.ink);
      apples.forEach((c, i) => { if (i <= at) return; circle(g, -180 + i * 22, -66, 9); fillC(g, c); });
      let made = 0;
      apples.forEach((c, i) => { if (i > at) return; if (c === '#ef4444') { const x = 80 + made * 34; g.beginPath(); g.arc(x, -40, 11, Math.PI, 0); fillC(g, '#fca5a5'); ln(g, x - 11, -40, x + 11, -40, 1.4, C.redInk); made++; } });
      if (at >= 0 && at < 5) { const c = apples[at]; const k = ((T - 0.6) % 1.2) / 1.2; circle(g, -40 + 80 * k, -90, 9); fillC(g, c); if (c !== '#ef4444' && k > 0.5) xMark(g, 20, -110, 1); }
      rr(g, -60, -176, 250, 26, 4); inkFill(g, '#1e293b', 1.3); code(g, -52, -158, '[slice(a) for a in basket if a.red]', '#e2e8f0', 8.5);
      snake(g, S, 20, 1, 0, [30, -84], 0.6);
      text(g, 'new list', 110, 14, 8.5, C.ink);
    },
  };

  /* ----------------------------------------------- unpacking: the parcel */
  SC['py-unpack-parcel'] = {
    dur: 7.6, width: 400,
    label: 'Unpacking is opening a parcel and putting each thing straight into its own place: x, y, z = (3, 5, 7) sends 3 to x, 5 to y and 7 to z in one go.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const open = T < 0 ? 0 : seg(T, 0.6, 1.2), k = T < 0 ? 0 : seg(T, 1.6, 3.4);
      rr(g, -150, -70, 80, 50, 3); inkFill(g, C.wood, 1.5); if (open < 0.5) { ln(g, -150, -70, -70, -20, 1, C.umber); ln(g, -70, -70, -150, -20, 1, C.umber); }
      text(g, '(3, 5, 7)', -110, -84, 10, C.ink);
      [['x', '3', 20], ['y', '5', 90], ['z', '7', 160]].forEach(([n, v, x], i) => { rr(g, x - 24, -60, 48, 40, 3); inkFill(g, '#f8fafc', 1.4); text(g, n, x, -66, 10, PY[1]); const kk = Math.max(0, Math.min(1, k * 1.5 - i * 0.25)); if (open > 0.5) { const p = arcPt([-110, -50], [x, -40], 40, kk); tile(g, p[0], p[1], v, '#bfdbfe', 30); } });
      rr(g, -40, -176, 170, 26, 4); inkFill(g, '#1e293b', 1.3); code(g, -32, -158, 'x, y, z = (3, 5, 7)', '#e2e8f0', 9);
    },
  };

  /* --------------------------------- sorting + searching: line up the class */
  SC['py-sort-line'] = {
    dur: 8, width: 400,
    label: 'Sorting is lining your class up by height. Searching is asking "is Ravi in the line, and where is he standing?": "Ravi" in names is True, and names.index("Ravi") tells you the position.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const kids = [['Ana', 1.0, '#3d7a8c'], ['Ravi', 0.8, '#d97757'], ['Ben', 1.15, '#6366f1'], ['Dev', 0.9, '#16a34a']];
      const sorted = [...kids].sort((a, b) => a[1] - b[1]);
      const k = T < 0 ? 0 : E.sm(seg(T, 0.6, 2.6));
      kids.forEach(([n, h, col], i) => { const j = sorted.findIndex((s) => s[0] === n); const x = -150 + (i + (j - i) * k) * 60; g.save(); g.translate(x, 0); g.scale(h * 0.85, h * 0.85); fig(g, stand(breathe(REST(), S.t + i)), 0, 0, { sx: 1, ink: col, far: '#d1d5db' }); g.restore(); text(g, n, x, 14, 8.5, C.ink); });
      const find = T < 0 ? 0 : seg(T, 3.6, 4.0);
      faded(g, find, () => { const j = sorted.findIndex((s) => s[0] === 'Ravi'); tickBadge(g, -150 + j * 60, -120, 1); pill(g, 80, -130, `"Ravi" in names → True, index ${j}`, '#dafbe1', C.greenInk, 9); });
      rr(g, -40, -176, 140, 22, 4); inkFill(g, '#1e293b', 1.3); code(g, -32, -160, 'sorted(kids, key=height)', '#e2e8f0', 8);
    },
  };

  /* ---------------------------------------- string methods: the toolbox */
  SC['py-string-toolbox'] = {
    dur: 8.4, width: 400,
    label: 'String methods are a toolbox for words: an eraser (strip) rubs off the extra spaces, a magnifying glass (find) looks for a word, scissors (split) cut at the commas, and glue (join) sticks pieces back together.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const st = T < 0 ? 0 : Math.min(3, Math.floor(T / 2.1));
      const tools = ['strip()', 'find("b")', 'split(",")', '" + ".join(…)'];
      const res = ['"  a,b,c  "', '"a,b,c"', 'find("b") → 2', '["a", "b", "c"]', '"a + b + c"'];
      tools.forEach((t, i) => { rr(g, -190 + i * 96, -176, 88, 24, 4); inkFill(g, i === st && T >= 0 ? '#fef3c7' : C.paper, 1.3); text(g, t, -146 + i * 96, -160, 8.5, C.ink); });
      const before = T < 0 ? res[0] : st === 0 ? res[0] : st === 1 ? res[1] : st === 2 ? res[1] : res[3];
      const after = T < 0 ? '' : [res[1], res[2], res[3], res[4]][st];
      const k = T < 0 ? 0 : seg(T - st * 2.1, 0.6, 1.2);
      tile(g, -80, -90, before, '#f3f4f6', 130);
      R.arrow(g, [[-6, -90], [30, -90]], { lw: 1.6, col: C.muted, head: 5 });
      faded(g, k, () => tile(g, 110, -90, after, '#dafbe1', 130));
      snake(g, S, 0, 1, 0, [30, -84], 0.55);
    },
  };

  /* ---------------------------------------- formatting: the number's outfit */
  SC['py-format-outfit'] = {
    dur: 8, width: 400,
    label: 'Formatting is choosing an outfit for a number: the number stays the same, it just dresses up. f"{price:,.2f}" shows 1234.5 as 1,234.50, and a date can be shown as 3 Mar 2026.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const k = T < 0 ? 0 : seg(T - ph * 4, 0.8, 2.0);
      const [raw, spec, nice] = ph === 0 ? ['1234.5', 'f"{price:,.2f}"', '1,234.50'] : ['2026-03-03', 'f"{d:%d %b %Y}"', '03 Mar 2026'];
      tile(g, -130, -90, raw, '#f3f4f6', 100);
      rr(g, -40, -120, 120, 60, 6); inkFill(g, '#ede9fe', 1.5); text(g, 'dress up', 20, -100, 9, '#5b21b6'); code(g, -32, -76, spec, '#5b21b6', 8);
      if (k > 0) { const x = -130 + 270 * k; tile(g, x, -90 + Math.sin(k * Math.PI) * -20, k > 0.5 ? nice : raw, k > 0.5 ? '#dafbe1' : '#f3f4f6', 100); }
      text(g, 'same value, new look', 20, -20, 8.5, C.muted);
    },
  };

  /* ----------------------------------------------- slicing: the cake */
  SC['py-slice-cake'] = {
    dur: 8, width: 400,
    label: 'Slicing is cutting a piece of cake: say where to start and where to stop. word[1:4] takes letters 1, 2 and 3 of "python", giving "yth"; the stop number itself is not included.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cut = T < 0 ? 0 : seg(T, 1.0, 1.8), lift = T < 0 ? 0 : seg(T, 2.2, 3.2);
      const letters = 'python'.split('');
      letters.forEach((c, i) => { const x = -150 + i * 44; const pick = i >= 1 && i < 4; const dy = pick ? -lift * 50 : 0, dx = pick ? lift * 140 : 0; rr(g, x - 20 + dx, -70 + dy, 40, 44, 3); inkFill(g, pick && cut > 0.5 ? '#fde68a' : '#fbcfe8', 1.3); text(g, c, x + dx, -42 + dy, 14, C.ink); text(g, String(i), x, -10, 9, C.muted); });
      if (cut > 0.3) { [1, 4].forEach((i) => ln(g, -150 + i * 44 - 22, -80, -150 + i * 44 - 22, -16, 2.4, C.redInk)); }
      rr(g, -60, -176, 160, 26, 4); inkFill(g, '#1e293b', 1.3); code(g, -52, -158, 'word[1:4] → "yth"', '#e2e8f0', 9);
      text(g, 'stop (4) not included', 26, 16, 8, C.redInk);
    },
  };

  /* ------------------------------------------ regex: the wanted poster */
  SC['py-regex-poster'] = {
    dur: 8, width: 400,
    label: 'A regular expression is a wanted poster for text: "three digits, a dash, then four digits". Python checks every piece of text against the poster and points out the ones that match.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const cands = [['555-1234', true], ['call me', false], ['12-34', false], ['800-9000', true]];
      const n = T < 0 ? 0 : rows(T, 0.8, 1.4, 4);
      rr(g, -196, -176, 120, 120, 4); inkFill(g, '#fef3c7', 1.6); text(g, 'WANTED', -136, -156, 11, C.redInk); code(g, -184, -130, 'r"\\d{3}-\\d{4}"', C.ink, 9); text(g, '3 digits - 4 digits', -136, -100, 8, C.umber);
      cands.forEach(([t, ok], i) => { const y = -150 + i * 34; rr(g, -20, y, 110, 26, 4); inkFill(g, i < n ? (ok ? '#dafbe1' : '#f3f4f6') : C.paper, 1.2); text(g, t, 35, y + 17, 9.5, C.ink); if (i < n) { if (ok) R.tick(g, 104, y + 12, 1, 0.7, C.greenInk); else xMark(g, 106, y + 12, 1); } });
      snake(g, S, 160, -1, T < 0 ? 0 : 0.6 * bump(T, 0.6, 1.0, 4.8, 5.2), [34, -90], 0.7);
    },
  };
})();
