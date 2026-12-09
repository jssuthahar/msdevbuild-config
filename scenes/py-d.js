// Python PY-101, part D: files and errors, modules, object-oriented Python.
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
  const code = (g, x, y, t, col = '#e2e8f0', size = 8.5) => text(g, t, x, y, size, col, 'left');
  const term = (g, x, y, w, h, lines) => { rr(g, x, y, w, h, 4); inkFill(g, '#1e293b', 1.3); lines.forEach((t, i) => code(g, x + 8, y + 16 + i * 15, t[0], t[1] || '#e2e8f0', t[2] || 8.5)); };
  const tile = (g, x, y, t, col, w) => { const ww = w || Math.max(30, R.tw(g, t, 9) + 12); rr(g, x - ww / 2, y - 12, ww, 22, 4); inkFill(g, col, 1.2); text(g, t, x, y + 3, 9, C.ink); };
  const board = (g, x, y, w, h, title) => { rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5); if (title) text(g, title, x + w / 2, y + 15, 9, C.umber); };

  /* --------------------------------------------- files: the notebook */
  SC['py-file-notebook'] = {
    dur: 8.4, width: 400,
    label: 'A file is a notebook kept in a drawer. Mode "w" tears out the old pages and starts fresh, "a" adds to the end, and "r" just reads what is there.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.8));
      const loc = T < 0 ? 0 : T - ph * 2.8;
      const modes = [['open("notes.txt", "w")', ['buy milk']], ['open("notes.txt", "a")', ['buy milk', 'call gran']], ['open("notes.txt", "r")', ['buy milk', 'call gran']]];
      rr(g, -40, -130, 110, 130, 4); inkFill(g, '#fbf7ef', 1.5); for (let i = 0; i < 6; i++) ln(g, -30, -110 + i * 16, 60, -110 + i * 16, 1, C.faint);
      text(g, 'notes.txt', 15, -138, 9, C.umber);
      const lines = ph < 0 ? ['old list'] : modes[ph][1];
      const shown = ph < 0 ? 1 : ph === 0 ? (loc > 1.0 ? 1 : 0) : ph === 1 ? (loc > 1.0 ? 2 : 1) : 2;
      lines.slice(0, shown).forEach((t, i) => text(g, t, -26, -114 + i * 16, 9, C.ink, 'left'));
      if (ph === 0 && loc < 1.0 && loc > 0.3) { const k = seg(loc, 0.3, 0.9); faded(g, 1 - k, () => text(g, 'old list', -26 + k * 60, -114 - k * 30, 9, C.muted, 'left')); }
      if (ph >= 0) term(g, -196, -176, 150, 24, [[modes[ph][0], '#fde68a', 8]]);
      if (ph === 2 && loc > 1.0) term(g, -196, -140, 100, 44, [['buy milk', '#86efac'], ['call gran', '#86efac']]);
      person(g, S, 140, -1, 0, null, stand(point(breathe(REST(), S.t), [30, -80], ph >= 0 ? bump(loc, 0.3, 0.6, 1.2, 1.5) : 0)));
    },
  };

  /* ------------------------------------------- with: auto return the book */
  SC['py-with-library'] = {
    dur: 8, width: 400,
    label: 'with is like a library that checks your book back in the moment you leave the reading room, even if you run out because something went wrong (an error). The file is always closed for you.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      rr(g, -80, -130, 160, 130, 4); inkFill(g, '#f4f4f2', 1.5); text(g, 'with open(…) as f:', 0, -138, 9, PY[1]);
      rr(g, 120, -80, 70, 50, 3); inkFill(g, C.wood, 1.4); text(g, 'returned', 155, -54, 8.5, C.umber);
      const ws = { ...(loc < 2.2 ? walk(loc, 0.2, 1.2, -170, -20) : walk(loc, 2.2, 3.4, -20, 100)) };
      const home = ph === 1 && loc > 3.5;
      const al = T < 0 ? 1 : home ? seg(loc, 3.6, 3.95) : Math.min(ph === 1 ? seg(loc, 0, 0.3) : 1, 1 - seg(loc, ph === 1 ? 3.2 : 3.6, ph === 1 ? 3.5 : 4));
      if (home) { ws.x = -170; ws.amp = 0; }
      faded(g, al, () => person(g, S, ws.x, 1, 0, null, legs(breathe(REST(), S.t), ws.ph, ws.amp, { arms: false, stride: ws.stride })));
      if (ph === 1 && loc > 1.4 && loc < 2.4) pill(g, 0, -158, 'ValueError!', C.red, C.redInk, 9);
      const bk = loc > 3.2 ? 1 : 0;
      if (bk) { rr(g, 136, -100, 20, 26, 2); inkFill(g, '#bfdbfe', 1); tickBadge(g, 186, -82, 1); } else { rr(g, ws.x + 12, -86, 14, 18, 2); inkFill(g, '#bfdbfe', 1); }
      text(g, ph === 0 ? 'normal exit: closed' : 'error exit: still closed', 0, 16, 8.5, ph === 0 ? C.greenInk : C.amber);
    },
  };

  /* ---------------------------------------------- CSV vs JSON */
  SC['py-csv-json'] = {
    dur: 8, width: 400,
    label: 'CSV is a table written with commas: one row per line. JSON is a set of labelled boxes inside boxes, good for nested data. Python can read and write both.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.4, 0.6, 3), m = T < 0 ? 0 : seg(T, 2.6, 4.2);
      board(g, -196, -176, 180, 110, 'people.csv');
      ['name,age,city', 'Ana,11,Paris', 'Ravi,12,Delhi'].slice(0, Math.max(1, n)).forEach((t, i) => code(g, -186, -150 + i * 18, t, C.ink, 9));
      board(g, 20, -176, 176, 150, 'people.json');
      rr(g, 30, -150, 156, 110, 4); inkFill(g, '#fef3c7', 1.2); text(g, '"name": "Ana"', 108, -132, 8.5, C.ink);
      faded(g, m, () => { rr(g, 40, -120, 136, 70, 4); inkFill(g, '#dbeafe', 1.2); text(g, '"address":', 108, -104, 8.5, C.ink); rr(g, 50, -96, 116, 36, 4); inkFill(g, '#dcfce7', 1.2); text(g, '"city": "Paris"', 108, -74, 8.5, C.ink); });
      text(g, 'flat table', -106, -40, 9, C.muted); text(g, 'boxes inside boxes', 108, -10, 9, C.muted);
    },
  };

  /* ------------------------------------------- try / except: the safety net */
  SC['py-try-net'] = {
    dur: 8, width: 400,
    label: 'try is "have a go". except is the safety net that catches you if you slip (an error), so the program carries on. finally is tidying up, whether you slipped or not.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const jump = T < 0 ? 0 : seg(T, 0.8, 2.4), fall = T < 0 ? 0 : seg(T, 1.6, 2.6), tidy = T < 0 ? 0 : seg(T, 4.2, 4.6) * (1 - seg(T, 7.4, 7.8));
      ln(g, -150, -100, -150, 0, 3); ln(g, 150, -100, 150, 0, 3);
      rr(g, -170, -100, 40, 8, 2); inkFill(g, C.wood, 1.2); rr(g, 130, -100, 40, 8, 2); inkFill(g, C.wood, 1.2);
      g.beginPath(); for (let i = 0; i <= 20; i++) { const x = -120 + i * 12; g.lineTo(x, -30 + Math.sin(i * 0.5) * 3 + (fall > 0 ? Math.sin(Math.PI * fall) * 10 * Math.exp(-((i - 10) ** 2) / 20) : 0)); } g.strokeStyle = '#3b82f6'; g.lineWidth = 2; g.stroke();
      text(g, 'except: safety net', 0, -12, 8.5, '#1d4ed8');
      const x = -150 + 150 * jump, y = fall > 0 ? -100 + 70 * E.out3(fall) : -100 - Math.sin(Math.PI * jump) * 20;
      const air = T < 0 ? 0 : bump(T, 0.8, 1.1, 2.5, 3.0);
      const pose = mix(REST(), P({ hF: [26, -112], hB: [-22, -110], head: [4, -116] }), air);
      const back = T < 0 ? 0 : seg(T, 6.4, 6.9), home = T > 6.9;
      const al = T < 0 ? 1 : home ? seg(T, 7.1, 7.6) : 1 - back;
      faded(g, al, () => { g.save(); g.translate(0, home ? -100 : y); fig(g, home ? stand(pose) : legs(pose, T * 5, 0.7 * air, { arms: false }), home ? -150 : x, 0, { sx: 0.6 }); g.restore(); });
      faded(g, fall * (1 - seg(T < 0 ? 0 : T, 3.6, 4.0)), () => pill(g, 0, -176, 'int("abc") slipped: ValueError caught', '#fef3c7', C.amber, 9));
      faded(g, tidy, () => pill(g, 0, -176, 'finally: tidy up, program carries on', '#dafbe1', C.greenInk, 9));
    },
  };

  /* ---------------------------------------- raise: the emergency cord */
  SC['py-raise-cord'] = {
    dur: 7.6, width: 400,
    label: 'raise is pulling the emergency cord on a train: everything stops and everyone hears why. raise ValueError("age cannot be negative") stops the code with a clear message.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pull = T < 0 ? 0 : bump(T, 1.4, 1.7, 2.4, 2.7), stop = T < 0 ? 0 : seg(T, 1.7, 2.0) * (1 - seg(T, 6.8, 7.2));
      const x = T < 0 ? 0 : (T < 1.7 ? Math.sin(T * 3) * 2 : 0);
      rr(g, -170 + x, -110, 340, 80, 8); inkFill(g, '#fca5a5', 1.6); for (let i = 0; i < 5; i++) { rr(g, -150 + i * 66 + x, -96, 48, 30, 3); inkFill(g, '#dbeafe', 1); }
      circle(g, -120 + x, -26, 10); circle(g, 120 + x, -26, 10); inkFill(g, '#374151', 1);
      ln(g, -170, -120, 170, -120, 2, C.redInk); text(g, 'emergency cord', 120, -128, 8, C.redInk);
      person(g, S, -60, 1, 0, null, stand(mix(breathe(REST(), S.t), P({ hF: [16, -124], hB: [-4, -52], head: [8, -116] }), pull)));
      faded(g, stop, () => pill(g, 30, -160, 'ValueError: age cannot be negative', C.red, C.redInk, 9));
    },
  };

  /* ----------------------------------------- import: toolbox or hammer */
  SC['py-import-toolbox'] = {
    dur: 8, width: 400,
    label: 'import math is borrowing the whole toolbox from the shed: you write math.sqrt(). from math import sqrt is borrowing just the hammer: you write sqrt().',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const k = T < 0 ? 0 : seg(T - ph * 4, 0.6, 2.0);
      rr(g, -196, -130, 90, 130, 3); inkFill(g, C.wood, 1.5); poly(g, [[-200, -130], [-151, -160], [-102, -130]], true); inkFill(g, C.redInk, 1.3); text(g, 'shed: math', -151, -110, 9, C.umber);
      const p = arcPt([-151, -70], [40, -70], 30, k);
      if (ph === 0) { rr(g, p[0] - 30, p[1] - 16, 60, 32, 4); inkFill(g, '#ef4444', 1.3); text(g, 'math', p[0], p[1] + 3, 9, '#fff'); }
      else { ln(g, p[0] - 16, p[1] + 10, p[0] + 10, p[1] - 10, 4, '#a16207'); rr(g, p[0] + 2, p[1] - 22, 22, 12, 2); inkFill(g, '#6b7280', 1); }
      term(g, 60, -176, 136, 46, ph === 0 ? [['import math', '#fde68a'], ['math.sqrt(16)']] : [['from math import sqrt', '#fde68a', 7.5], ['sqrt(16)']]);
      person(g, S, 100, -1, 0);
    },
  };

  /* --------------------------------- standard library: the free toolbox */
  SC['py-stdlib-tour'] = {
    dur: 8.4, width: 400,
    label: 'Python comes with a huge free toolbox already in the house: random rolls dice, datetime reads the calendar, pathlib finds folders, collections counts things. Check it before you build or install a tool.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const tools = [['random', '🎲 4'], ['datetime', 'Tue 9 Dec'], ['pathlib', 'docs/a.txt'], ['collections', 'Counter: a=3']];
      const hi = T < 0 ? -1 : Math.min(3, Math.floor(T / 2.0));
      rr(g, -196, -100, 392, 100, 6); inkFill(g, '#fef3c7', 1.6); text(g, 'standard library (already installed)', 0, -108, 9, C.umber);
      tools.forEach(([n, r], i) => { const x = -146 + i * 98; rr(g, x - 42, -86, 84, 70, 4); inkFill(g, i === hi ? '#dafbe1' : C.paper, 1.3); text(g, n, x, -66, 9, PY[1]); if (i <= hi) text(g, r, x, -40, 9, C.ink); });
      snake(g, S, hi < 0 ? -146 : -146 + hi * 98, 1, 0, [30, -84], 0.5);
    },
  };

  /* ---------------------------------------- venv: a pencil case per subject */
  SC['py-venv-cases'] = {
    dur: 8, width: 400,
    label: 'A virtual environment is a separate pencil case for each subject, so the maths pencils never get mixed with the art crayons: each project gets its own packages and versions.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.8, 1.6, 3);
      [['project A/.venv', -110, [['requests 2.31', '#bfdbfe'], ['flask 3.0', '#bbf7d0']]], ['project B/.venv', 110, [['requests 2.25', '#fde68a'], ['django 5.0', '#fbcfe8']]]].forEach(([n0, x, pk], j) => {
        rr(g, x - 80, -100, 160, 70, 20); inkFill(g, j ? '#fce7f3' : '#e0ecfb', 1.6); text(g, n0, x, -108, 9, C.ink);
        pk.forEach(([t, col], i) => { if (i + j <= n) { rr(g, x - 70 + i * 74, -78, 66, 24, 10); inkFill(g, col, 1.2); text(g, t, x - 37 + i * 74, -62, 7.5, C.ink); } });
      });
      term(g, -120, -176, 240, 46, [['python -m venv .venv'], ['pip install requests', '#86efac']]);
      text(g, 'different versions, no clash', 0, 0 + 16, 8.5, C.greenInk);
    },
  };

  /* --------------------------------------- __main__ guard: the front door */
  SC['py-main-guard'] = {
    dur: 8, width: 400,
    label: 'if __name__ == "__main__" is a note on the door: "only do the welcome show if you came in through the front door". Running the file shows it; importing the file (carrying it in another way) does not.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const ph = T < 0 ? 0 : T < 4 ? 0 : 1;
      const loc = T < 0 ? 0 : T - ph * 4;
      rr(g, -40, -140, 140, 140, 3); inkFill(g, '#fef9c3', 1.5); text(g, 'app.py', 30, -126, 9, C.umber);
      rr(g, -44, -70, 12, 70, 2); inkFill(g, C.wood, 1.3);
      rr(g, -150, -120, 100, 24, 3); inkFill(g, C.paper, 1.2); text(g, 'welcome only via front door', -100, -104, 7, C.ink);
      term(g, 110, -176, 86, 36, [[ph === 0 ? 'python app.py' : 'import app', '#fde68a', 8]]);
      const show = ph === 0 ? seg(loc, 1.6, 2.0) : 0;
      faded(g, show, () => { sparks(g, 30, -80, seg(loc, 1.6, 2.4), 24, 10, C.amber); pill(g, 30, -40, 'main() runs: welcome show!', '#dafbe1', C.greenInk, 8.5); });
      if (ph === 1 && loc > 1.4) pill(g, 30, -40, 'imported: no show', C.paper, C.muted, 8.5);
      const home = ph === 1 && loc > 3.5;
      const al = T < 0 ? 1 : home ? seg(loc, 3.6, 3.95) : Math.min(ph === 1 ? seg(loc, 0, 0.3) : 1, 1 - seg(loc, ph === 1 ? 3.2 : 3.6, ph === 1 ? 3.5 : 4));
      faded(g, al, () => person(g, S, ph === 0 || home ? -100 : 150, ph === 0 || home ? 1 : -1, 0));
    },
  };

  /* ----------------------------------------- classes: the cookie cutter */
  SC['py-class-cutter'] = {
    dur: 8, width: 400,
    label: 'A class is a cookie cutter and objects are the cookies: one cutter, many cookies, and you can decorate each cookie differently.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 0.6, 1.4, 3);
      const star = (x, y, r, col) => { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; pts.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2]); } poly(g, pts, true); inkFill(g, col, 1.4); };
      rr(g, -196, -60, 150, 50, 4); inkFill(g, '#fde68a', 1.2); text(g, 'dough', -121, -30, 8.5, C.umber);
      const press = T < 0 ? 0 : (T - 0.2) % 1.4 < 0.4 && T < 4.4 ? 1 : 0;
      g.save(); g.translate(-121, -90 + press * 20); star(0, 0, 22, 'rgba(0,0,0,0)'); g.restore(); text(g, 'class Cookie', -121, -130, 9, PY[1]);
      const deco = [['choc', '#92400e'], ['jam', '#ef4444'], ['plain', '#fde68a']];
      for (let i = 0; i < n; i++) { const x = 20 + i * 60; star(x, -40, 20, '#fcd34d'); if (i < 2) circle(g, x, -40, 6), fillC(g, deco[i][1]); text(g, `cookie ${i + 1}: ${deco[i][0]}`, x, 16, 8, C.ink); }
    },
  };

  /* ---------------------------------------- __init__: the name label */
  SC['py-init-label'] = {
    dur: 8, width: 400,
    label: '__init__ runs the moment an object is made. self is the object saying "me": self.name = name means "write this name on MY label". Pet("Rex") gets its own label, Pet("Bella") another.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pets = [['Rex', '#d97706', -60], ['Bella', '#6b7280', 80]];
      term(g, -196, -176, 170, 62, [['class Pet:'], ['  def __init__(self, name):'], ['    self.name = name', '#fde68a']]);
      pets.forEach(([n, col, x], i) => { const born = T < 0 ? 1 : seg(T, 1.0 + i * 2.0, 1.4 + i * 2.0); const lab = T < 0 ? 1 : seg(T, 1.6 + i * 2.0, 2.0 + i * 2.0); faded(g, born, () => { g.beginPath(); g.ellipse(x, -30, 26, 14, 0, 0, Math.PI * 2); inkFill(g, col, 1.2); circle(g, x + 26, -44, 10); inkFill(g, col, 1.2); ln(g, x - 26, -34, x - 36, -46, 3, col); ln(g, x - 14, -18, x - 14, 0, 3, col); ln(g, x + 14, -18, x + 14, 0, 3, col); }); faded(g, lab, () => { rr(g, x - 20, -84, 40, 18, 3); inkFill(g, C.paper, 1.2); text(g, n, x, -71, 9, C.ink); ln(g, x, -66, x + 10, -50, 1, C.muted); }); text(g, `Pet("${n}")`, x, 16, 8.5, PY[1]); });
    },
  };

  /* ------------------------------------------------ methods: machine buttons */
  SC['py-method-buttons'] = {
    dur: 8, width: 400,
    label: 'Methods are the buttons on a machine. Pressing "deposit" on Ana\'s piggy-bank machine changes what is inside that one machine, not every machine of the same kind.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const dep = T < 0 ? 0 : seg(T, 1.4, 2.2);
      [['ana_account', 100 + Math.round(50 * dep), -110, true], ['ben_account', 100, 50, false]].forEach(([n, bal, x, me]) => { rr(g, x - 50, -120, 100, 110, 6); inkFill(g, me ? '#dbeafe' : '#f3f4f6', 1.5); text(g, n, x, -104, 8.5, C.ink); rr(g, x - 34, -90, 68, 26, 3); inkFill(g, '#0f172a', 1); text(g, `$${bal}`, x, -72, 11, me && dep > 0 ? '#86efac' : '#e2e8f0'); rr(g, x - 34, -52, 68, 18, 4); inkFill(g, me && T > 1.0 && T < 1.6 ? '#fde68a' : C.paper, 1.2); text(g, 'deposit(50)', x, -39, 7.5, C.ink); });
      term(g, 100, -176, 96, 26, [['ana.deposit(50)', '#fde68a', 8]]);
      person(g, S, -175, 1, 0, null, stand(point(breathe(REST(), S.t), [34, -60], T < 0 ? 0 : bump(T, 0.8, 1.1, 1.6, 1.9))));
      text(g, 'unchanged', 50, 16, 8.5, C.muted);
    },
  };

  /* --------------------------------------------- inheritance: new phone */
  SC['py-inherit-phone'] = {
    dur: 8, width: 400,
    label: 'Inheritance: a new phone model keeps everything the old model did, calling and texting, adds a better camera, and can change how some old features work.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const k = T < 0 ? 1 : seg(T, 1.0, 2.0), cam = T < 0 ? 1 : seg(T, 2.6, 3.2);
      const phone = (x, title, feats, col) => { rr(g, x - 40, -150, 80, 140, 10); inkFill(g, '#1f2937', 1.5); rr(g, x - 34, -140, 68, 110, 4); inkFill(g, col, 1); text(g, title, x, -160, 9, PY[1]); feats.forEach(([f, c], i) => text(g, f, x, -120 + i * 18, 8, c || C.ink)); };
      phone(-100, 'class Phone', [['call()'], ['text()']], '#e0ecfb');
      faded(g, k, () => phone(100, 'class SmartPhone(Phone)', [['call()  (inherited)', C.muted], ['text()  (inherited)', C.muted]].concat(cam > 0.5 ? [['camera()  new!', C.greenInk]] : []), '#dcfce7'));
      if (k > 0 && k < 1) R.arrow(g, [[-50, -80], [50, -80]], { lw: 1.6, col: C.muted, head: 5 });
      if (cam > 0.5) { circle(g, 122, -138, 4); fillC(g, '#111827'); }
    },
  };

  /* -------------------------------------------- polymorphism: speak! */
  SC['py-poly-speak'] = {
    dur: 8, width: 400,
    label: 'Polymorphism: you say "speak!" to a dog, a cat and a parrot, and each answers in its own voice. One method call, pet.speak(), does the right thing for each type.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pets = [['Dog', 'Woof!', '#a16207'], ['Cat', 'Meow!', '#6b7280'], ['Parrot', 'Hello!', '#16a34a']];
      const n = rows(T, 0.8, 1.4, 3);
      pets.forEach(([n0, say, col], i) => { const x = -60 + i * 90; g.beginPath(); g.ellipse(x, -26, 22, 13, 0, 0, Math.PI * 2); inkFill(g, col, 1.2); circle(g, x + 20, -42, 10); inkFill(g, col, 1.2); ln(g, x - 10, -14, x - 10, 0, 3, col); ln(g, x + 10, -14, x + 10, 0, 3, col); text(g, n0, x, 16, 8.5, C.ink); if (i < n) R.bubble(g, x + 20, -60, say, 1, { tail: 0 }); });
      term(g, -196, -176, 130, 46, [['for pet in pets:'], ['  pet.speak()', '#fde68a']]);
      person(g, S, -160, 1, 0, null, stand(point(breathe(REST(), S.t), [34, -100], T < 0 ? 0 : bump(T, 0.4, 0.7, 4.8, 5.2))));
    },
  };

  /* --------------------------------------- encapsulation: the piggy bank */
  SC['py-encap-piggy'] = {
    dur: 8, width: 400,
    label: 'Encapsulation is a piggy bank with a slot: anyone can put coins in through the slot (a method), but you cannot reach in and grab the money directly (the private _balance).',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const coin = T < 0 ? 0 : seg(T, 0.8, 1.8), grab = T < 0 ? 0 : bump(T, 3.6, 4.0, 4.8, 5.2), no = T < 0 ? 0 : seg(T, 4.0, 4.3) * (1 - seg(T, 5.4, 5.7));
      g.beginPath(); g.ellipse(0, -50, 60, 40, 0, 0, Math.PI * 2); inkFill(g, '#fbcfe8', 1.6); rr(g, -14, -92, 28, 6, 2); fillC(g, '#9d174d');
      ln(g, -30, -12, -30, 0, 4, '#f9a8d4'); ln(g, 30, -12, 30, 0, 4, '#f9a8d4');
      text(g, `_balance: ${coin >= 1 ? 6 : 5}`, 0, -46, 9, '#9d174d');
      if (coin > 0 && coin < 1) { const p = arcPt([-120, -100], [0, -96], 30, coin); circle(g, p[0], p[1], 7); inkFill(g, C.butterHi, 1.1, C.umber); }
      text(g, 'bank.deposit(1)', -120, -130, 9, C.greenInk);
      person(g, S, 140, -1, 1, '#6b7280', stand(mix(breathe(REST(), S.t + 1), P({ hF: [40, -60], hB: [-4, -52], head: [12, -110], chest: [5, -88] }), grab)));
      xMark(g, 70, -80, no); faded(g, no, () => text(g, 'bank._balance = 999  ✗', 120, -130, 9, C.redInk));
    },
  };

  /* -------------------------------------- dunder methods: handshakes */
  SC['py-dunder-handshake'] = {
    dur: 8.4, width: 400,
    label: 'Dunder methods are secret handshakes. When Python sees print(x), x == y or x + y, it looks for the matching handshake on your class: __str__, __eq__ and __add__.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const pairs = [['print(m)', '__str__', '"£5.00"'], ['m == n', '__eq__', 'True'], ['m + n', '__add__', 'Money(10)']];
      const i = T < 0 ? -1 : Math.min(2, Math.floor(T / 2.6));
      const loc = T < 0 ? 0 : T - i * 2.6;
      pairs.forEach(([a, d, r], j) => { const y = -150 + j * 44; rr(g, -196, y, 110, 30, 4); inkFill(g, j === i ? '#fef3c7' : C.paper, 1.3); text(g, a, -141, y + 19, 9, C.ink); rr(g, 40, y, 100, 30, 4); inkFill(g, j === i && loc > 0.8 ? '#ede9fe' : C.paper, 1.3); text(g, d, 90, y + 19, 9, '#5b21b6'); if (j === i && loc > 1.4) text(g, `→ ${r}`, 150, y + 19, 9, C.greenInk, 'left'); });
      if (i >= 0) { const k = seg(loc, 0.3, 0.9); const y = -135 + i * 44; R.arrow(g, [[-84, y], [-84 + 120 * k, y]], { lw: 1.6, col: C.muted, head: 5 }); }
      snake(g, S, -20, 1, 0, [30, -84], 0.55);
    },
  };

  /* ------------------------------------------- dataclasses: the ready form */
  SC['py-dataclass-form'] = {
    dur: 8, width: 400,
    label: 'A dataclass is a ready-made form: you just write the field names, and Python builds the boxes, labels and checks for you: __init__, a readable __repr__ and == come for free.',
    draw(g, S) {
      const T = Tof(S, this.dur);
      const n = rows(T, 1.0, 1.0, 3);
      term(g, -196, -176, 160, 76, [['@dataclass', '#fde68a'], ['class Book:'], ['  title: str'], ['  pages: int']]);
      rr(g, -20, -130, 30, 30, 6); inkFill(g, '#ede9fe', 1.4); text(g, '→', -5, -110, 14, '#5b21b6');
      board(g, 30, -176, 166, 130, 'generated for you');
      ['__init__(title, pages)', '__repr__: Book(title=…)', '__eq__: compare fields'].forEach((t, i) => { if (i < n) { text(g, t, 40, -146 + i * 24, 9, C.ink, 'left'); R.tick(g, 182, -150 + i * 24, 1, 0.6, C.greenInk); } });
      if (n >= 3) pill(g, 113, -24, 'Book("Dune", 412)', '#dafbe1', C.greenInk, 9);
    },
  };
})();
