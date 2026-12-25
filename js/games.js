/* Thunk! question makers.
   make(level) takes a level from 1 to 7 and returns one question:
   { ask, stage?, corner? (true if the top left of an answer matters, so its letter sits beside it), opts:[svg], answer:[indexes], kind:'pick'|'set'|'order'|'do'|'time', cols?,
     intro?:{ask, art, ms}, flash?:{ms, order}, reveal? (true if the picture appears little by little, so all of it shows after the answer) }
   'pick'  tap the one answer       'set'  tap every answer, any order
   'order' tap the answers in order  'do' see the hands-on games below */
(function () {
  'use strict';
  const A = window.Art;
  const { INK, COLORS, COLOR_NAMES, SHAPE_NAMES, MOTE, SNACK_NAMES, svg, at, text } = A;

  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[ri(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const range = n => Array.from({ length: n }, (_, i) => i);
  const by = (level, list) => list[level - 1];

  /* Shuffle options whose first entry is right. */
  function choice(q, right, wrongs) {
    const all = shuffle([{ o: right, ok: 1 }].concat(wrongs.map(o => ({ o }))));
    q.opts = all.map(x => x.o);
    q.answer = [all.findIndex(x => x.ok)];
    q.kind = 'pick';
    return q;
  }
  const label = (s, size) => svg(160, 90, text(80, 47, size || (String(s).length > 6 ? 30 : String(s).length > 4 ? 40 : 50), s));
  const say = (s, w, h, size) => svg(w || 400, h || 110, text((w || 400) / 2, (h || 110) / 2 + 2, size || 68, s));

  /* Distinct wrong numbers near the right one. */
  function nearby(v, n, step, min) {
    step = step || 1; min = min === undefined ? 0 : min;
    const out = new Set(), offs = shuffle([1, -1, 2, -2, 3, -3, 10, -10]);
    for (const o of offs) { const x = +(v + o * step).toFixed(2); if (out.size < n && x >= min && x !== v) out.add(x); }
    for (let k = 4; out.size < n; k++) out.add(+(v + k * step).toFixed(2));
    return [...out];
  }

  const newMote = fix => Object.assign({
    body: pick(MOTE.body), color: pick(MOTE.color), top: pick(MOTE.top), side: pick(MOTE.side), feet: pick(MOTE.feet), eyes: pick(MOTE.eyes), mouth: pick(MOTE.mouth)
  }, fix);
  // The face is left out, so two motes in a question never differ only by their faces.
  const key = m => [m.body, m.color, m.top, m.side, m.feet].join();
  function motes(n, fix, taken) {
    const seen = new Set((taken || []).map(key)), out = [];
    while (out.length < n) { const m = newMote(fix); if (!seen.has(key(m))) { seen.add(key(m)); out.push(m); } }
    return out;
  }
  function changed(m, parts) {
    const p = pick(parts);
    return Object.assign({}, m, { [p]: pick(MOTE[p].filter(v => v !== m[p])) });
  }

  /* ---------- SPOT ---------- */
  function strayMote(L) {
    const n = by(L, [6, 9, 12, 16, 20, 25, 30]);
    const base = newMote();
    let odd;
    if (L <= 2) odd = Object.assign(changed(base, ['color']), { body: pick(MOTE.body.filter(b => b !== base.body)) });
    else odd = changed(base, by(L, [0, 0, ['color', 'body'], ['body', 'top'], ['top', 'side'], ['side', 'feet'], ['feet', 'side']]));
    return choice({ ask: 'Tap the one that is different' }, A.mote(odd), range(n - 1).map(() => A.mote(base)));
  }
  function twinHunt(L) {
    const n = by(L, [4, 5, 6, 8, 9, 12, 12]);
    const fix = {};
    if (L >= 3) fix.color = pick(MOTE.color);
    if (L >= 5) fix.body = pick(MOTE.body);
    if (L >= 6) { fix.eyes = pick(MOTE.eyes); fix.mouth = pick(MOTE.mouth); } // one face for all, so the outlines have to match
    const list = motes(n - 1, fix);
    const order = shuffle(list.concat([list[0]]));
    return { ask: 'Tap the two that match', kind: 'set', opts: order.map(A.mote), answer: range(n).filter(i => order[i] === list[0]) };
  }
  function biggestCrowd(L) {
    const k = by(L, [2, 3, 3, 4, 4, 4, 4]), top = by(L, [5, 5, 6, 6, 7, 8, 9]), gap = by(L, [3, 2, 2, 1, 1, 1, 1]);
    const few = L >= 5 && Math.random() < 0.5;
    const names = sample(SHAPE_NAMES, k), cols = sample(COLOR_NAMES, k);
    const counts = names.map((_, i) => i === 0 ? (few ? top - gap - 2 : top) : few ? top - 2 + ri(0, 1) : ri(Math.max(1, top - gap - 2), top - gap));
    const things = shuffle([].concat(...names.map((s, i) => range(counts[i]).map(() => A.shapeIn(s, L >= 5 ? pick(COLOR_NAMES) : cols[i])))));
    const across = Math.ceil(Math.sqrt(things.length * 2.4)), down = Math.ceil(things.length / across);
    const spots = shuffle(range(across * down)).slice(0, things.length);
    const art = spots.map((s, i) => at((s % across) * 60 + ri(4, 12), Math.floor(s / across) * 60 + ri(4, 12), 46, things[i], L >= 4 ? ri(-25, 25) : 0)).join('');
    const o = names.map((s, i) => A.shape(s, L >= 5 ? '#fff' : cols[i]));
    return choice({ ask: few ? 'Which shape is there least of?' : 'Which shape is there most of?', stage: svg(across * 60, down * 60, art) }, o[0], o.slice(1));
  }
  const DIRS = [0, 90, 180, 270]; // right, down, left, up
  const arrowOpt = d => A.shape('arrow', '#fff', d + 90);
  function fishLane(L) {
    const n = by(L, [3, 5, 7, 9, 12, 16, 20]), dirs = L <= 2 ? [0, 180] : DIRS;
    const c = sample(COLOR_NAMES, 3), dir = pick(dirs), other = pick(dirs.filter(d => d !== dir));
    const fish = [{ c: c[0], s: true, d: dir }];
    while (fish.length < n) {
      const i = fish.length;
      const decoy = L >= 6 ? pick([{ c: c[0], s: false }, { c: c[1], s: true }, { c: c[2], s: true }]) : { c: L >= 4 ? pick(c) : c[1], s: false };
      fish.push(Object.assign(decoy, { d: L >= 4 ? pick(dirs) : i % 3 ? other : dir }));
    }
    const across = n <= 7 ? n : Math.ceil(Math.sqrt(n * 2.6)), down = Math.ceil(n / across);
    const art = shuffle(fish).map((f, i) => at((i % across) * 80 + 5, Math.floor(i / across) * 80 + 5, 70, A.fishIn(f.c, f.s), f.d)).join('');
    const order = L <= 2 ? [180, 0] : [180, 270, 90, 0];
    return { ask: `Which way does the ${L >= 6 ? 'striped ' + c[0] : 'striped'} fish swim?`, stage: svg(across * 80, down * 80, art), kind: 'pick', cols: order.length, opts: order.map(arrowOpt), answer: [order.indexOf(dir)] };
  }

  /* ---------- REMEMBER ---------- */
  function echoPads(L) {
    const n = by(L, [4, 4, 4, 6, 6, 9, 9]), len = by(L, [2, 3, 4, 4, 5, 5, 6]);
    const s = sample(SHAPE_NAMES, n), seq = [];
    while (seq.length < len) { const x = ri(0, n - 1); if (x !== seq[seq.length - 1]) seq.push(x); }
    return { ask: 'Copy the pattern', watch: 'Watch the pads…', kind: 'order', cols: n === 9 ? 3 : n / 2, opts: s.map((x, i) => A.shape(x, COLOR_NAMES[i % 5])), answer: seq, flash: { ms: by(L, [650, 600, 560, 520, 480, 450, 400]), order: true } };
  }
  function newArrival(L) {
    const n = by(L, [2, 3, 4, 5, 6, 7, 8]);
    const old = motes(n), extra = motes(1, L >= 5 ? { color: old[0].color } : {}, old)[0];
    const across = Math.ceil(n / (n > 4 ? 2 : 1));
    const art = svg(across * 100, Math.ceil(n / across) * 100, old.map((m, i) => at((i % across) * 100, Math.floor(i / across) * 100, 96, A.moteIn(m))).join(''));
    return choice({ ask: 'Who is new?', intro: { ask: 'Remember everyone here', art, ms: 1300 + n * 550 } }, A.mote(extra), sample(old, n - 1).map(A.mote));
  }
  function nightLights(L) {
    const [c, r] = by(L, [[3, 3], [3, 3], [4, 3], [4, 4], [5, 4], [5, 5], [5, 5]]);
    return { ask: 'Tap the windows that were lit', watch: 'Which windows are lit?', kind: 'set', cols: c, skin: 'window', opts: range(c * r).map(() => svg(100, 100, '')), answer: sample(range(c * r), by(L, [2, 3, 4, 5, 6, 7, 8])), flash: { ms: 1100 + L * 150 } };
  }
  function whoWanted(L) {
    const n = by(L, [2, 2, 3, 3, 4, 4, 5]), who = motes(n), snacks = sample(SNACK_NAMES, n), i = ri(0, n - 1);
    const art = svg(n * 150, 200, who.map((m, j) => at(j * 150 + 25, 0, 100, A.moteIn(m)) + at(j * 150 + 40, 115, 72, A.snackIn(snacks[j]))).join(''));
    const need = Math.max(3, Math.min(n + 1, 6)), others = SNACK_NAMES.filter(s => s !== snacks[i]);
    const wrong = snacks.filter(s => s !== snacks[i]).concat(shuffle(others.filter(s => !snacks.includes(s)))).slice(0, need - 1);
    const o = s => svg(100, 100, A.snackIn(s));
    return choice({ ask: 'What did this one want?', stage: A.mote(who[i]), intro: { ask: 'Remember who wants what', art, ms: 1500 + n * 900 } }, o(snacks[i]), wrong.map(o));
  }

  /* ---------- REASON ---------- */
  const row = (cells, q) => svg((cells.length + 1) * 110, 110, cells.map((c, i) => at(i * 110 + 5, 5, 100, c)).join('') + at(cells.length * 110 + 5, 5, 100, `<rect x="6" y="6" width="88" height="88" rx="16" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="11 9"/>${text(50, 53, 56, q || '?')}`));
  function whatsNext(L) {
    if (L === 1 || L === 2 || (L <= 4 && Math.random() < 0.5)) {
      if (L === 4) {
        const s = pick(['bolt', 'moon', 'drop', 'arrow']), c = pick(COLOR_NAMES), step = pick([45, 90, -90, -45]), a = pick(DIRS);
        const g = r => at(0, 0, 100, A.shapeIn(s, c), r), r = a + 4 * step;
        const turns = shuffle([45, 90, 135, 180, 225, 270, 315]).slice(0, 3);
        return choice({ ask: 'What comes next?', stage: row(range(4).map(i => g(a + i * step))) }, svg(100, 100, g(r)), turns.map(t => svg(100, 100, g(r + t))));
      }
      const rule = pick(by(L, [['AB'], ['ABC', 'AAB', 'ABB'], ['AABB', 'ABAC', 'ABCB']]));
      const names = sample(SHAPE_NAMES, 4), cols = sample(COLOR_NAMES, 4), sym = 'ABC', shown = by(L, [4, 5, 7]);
      const o = i => A.shapeIn(names[i], cols[i]), get = i => sym.indexOf(rule[i % rule.length]);
      const right = get(shown), wrong = range(4).filter(i => i !== right).slice(0, L === 1 ? 2 : 3);
      const s = i => svg(100, 100, o(i));
      return choice({ ask: 'What comes next?', stage: row(range(shown).map(i => o(get(i)))) }, s(right), wrong.map(s));
    }
    let a;
    const kind = L <= 4 ? 'add' : L === 5 ? pick(['double', 'grow', 'down']) : L === 6 ? pick(['fib', 'square', 'triple']) : pick(['two', 'twist', 'fib']);
    if (kind === 'add') { const s = ri(2, L === 3 ? 6 : 12), f = ri(1, 20); a = range(5).map(i => f + s * i); }
    if (kind === 'double') { const f = ri(1, 6); a = range(5).map(i => f * 2 ** i); }
    if (kind === 'grow') { a = [ri(1, 9)]; const s = ri(1, 3); for (let i = 0; i < 5; i++) a.push(a[i] + s + i); }
    if (kind === 'down') { const s = ri(4, 12), f = ri(60, 99); a = range(5).map(i => f - s * i); }
    if (kind === 'fib') { a = [ri(1, 5), ri(2, 7)]; for (let i = 0; i < 4; i++) a.push(a[i] + a[i + 1]); }
    if (kind === 'square') { const f = ri(1, 5); a = range(5).map(i => (f + i) ** 2); }
    if (kind === 'triple') { const f = ri(1, 4); a = range(5).map(i => f * 3 ** i); }
    if (kind === 'two') { const f = ri(1, 9), g = ri(20, 40), s = ri(2, 5), t = ri(3, 6); a = range(7).map(i => i % 2 ? g - t * (i - 1) / 2 : f + s * i / 2); }
    if (kind === 'twist') { a = [ri(2, 4)]; const p = ri(1, 3); for (let i = 0; i < 4; i++) a.push(a[i] * 2 + p); }
    const right = a.pop();
    return choice({ ask: 'What comes next?', stage: row(a.map(v => text(50, 53, String(v).length > 2 ? 42 : 56, v))) }, label(right), nearby(right, 3).map(v => label(v)));
  }
  const FACTS = [
    ['color', v => `is ${v}`, v => `is not ${v}`],
    ['side', v => v === 'arms' ? 'has hands' : `has ${v}`, v => v === 'arms' ? 'has no hands' : `has no ${v}`],
    ['top', v => ({ bare: 'has nothing on its head', horns: 'has horns', leaf: 'has a leaf on top', cap: 'wears a hat', antennae: 'has two antennae', ears: 'has long ears', crest: 'has spiky hair' })[v], v => ({ bare: 'has something on its head', horns: 'has no horns', leaf: 'has no leaf', cap: 'has no hat', antennae: 'has no antennae', ears: 'has no long ears', crest: 'has no spiky hair' })[v]],
    ['feet', v => ({ boots: 'wears boots', claw: 'has bird feet', tentacles: 'has tentacles', spring: 'has a spring' })[v], v => ({ boots: 'has no boots', claw: 'has no bird feet', tentacles: 'has no tentacles', spring: 'has no spring' })[v]],
    ['eyes', v => ({ one: 'has only one eye', three: 'has three eyes', glasses: 'wears glasses' })[v], v => ({ one: 'has more than one eye', three: 'does not have three eyes', glasses: 'has no glasses' })[v]]
  ];
  function clueClub(L) {
    const n = by(L, [3, 4, 5, 6, 8, 9, 10]), want = by(L, [1, 2, 2, 2, 3, 3, 4]), nots = by(L, [0, 0, 1, 1, 1, 2, 3]);
    for (;;) {
      const all = motes(n), t = all[0], f = sample(FACTS.filter(x => x[1](t[x[0]])), want);
      const clues = f.map((x, i) => {
        if (i < nots) { const v = pick(MOTE[x[0]].filter(z => z !== t[x[0]] && x[1](z))); return { test: m => m[x[0]] !== v, say: x[2](v) }; }
        return { test: m => m[x[0]] === t[x[0]], say: x[1](t[x[0]]) };
      });
      const left = c => all.filter(m => c.every(k => k.test(m))).length;
      if (left(clues) !== 1 || clues.some(c => left(clues.filter(k => k !== c)) === 1)) continue;
      const lines = shuffle(clues).map((c, i) => text(260, 32 + i * 50, 36, 'It ' + c.say)).join('');
      return choice({ ask: 'Who fits every clue?', stage: svg(520, want * 50 + 14, lines) }, A.mote(t), all.slice(1).map(A.mote));
    }
  }
  function magicMachine(L) {
    const box = (x, y, inner) => at(x, y, 90, inner);
    const arrow = (x, y) => `<path d="M${x} ${y}h52m-16-14 16 14-16 14" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
    const pairs = list => svg(list.length * 330 - 50, 100, list.map((p, i) => box(i * 330, 5, p[0]) + arrow(i * 330 + 108, 50) + box(i * 330 + 178, 5, p[1])).join(''));
    const ask = 'The machine follows one rule. What comes out?', Q = text(50, 53, 64, '?');
    if (L <= 2) {
      const s = sample(SHAPE_NAMES, 3), c = sample(COLOR_NAMES, 4), type = L === 1 ? 'paint' : pick(['paint', 'shrink', 'pair']);
      const small = (n, col) => at(28, 28, 44, A.shapeIn(n, col)), two = (n, col) => at(0, 26, 48, A.shapeIn(n, col)) + at(52, 26, 48, A.shapeIn(n, col));
      const f = { paint: n => A.shapeIn(n, c[3]), shrink: small, pair: two }[type];
      const o = x => svg(100, 100, x), S = s[2], C = c[2];
      const right = f(S, C), pool = [A.shapeIn(S, C), small(S, C), two(S, C), A.shapeIn(S, c[3]), f(s[0], c[0])];
      const wrong = shuffle([...new Set(pool)].filter(x => x !== right)).slice(0, 3);
      return choice({ ask, stage: pairs([[A.shapeIn(s[0], c[0]), f(s[0], c[0])], [A.shapeIn(s[1], c[1]), f(s[1], c[1])], [A.shapeIn(S, C), Q]]) }, o(right), wrong.map(o));
    }
    const m = L === 3 ? 1 : L === 4 ? pick([2, 3, 5]) : ri(2, L === 5 ? 3 : 6), b = L === 3 ? pick([ri(2, 9), -ri(1, 3)]) : L === 4 ? 0 : L === 5 ? ri(1, 5) : pick([ri(1, 9), -ri(1, 4)]);
    const fn = x => m * x + b, xs = sample(range(9).map(i => i + 4), 3), num = v => text(50, 53, String(v).length > 2 ? 46 : 60, v);
    const right = fn(xs[2]);
    return choice({ ask, stage: pairs([[num(xs[0]), num(fn(xs[0]))], [num(xs[1]), num(fn(xs[1]))], [num(xs[2]), Q]]) }, label(right), nearby(right, 3).map(v => label(v)));
  }
  function finishLine(L) {
    const n = by(L, [3, 3, 4, 4, 5, 5, 6]), cols = sample(COLOR_NAMES, Math.min(n, 5));
    const who = range(n).map(i => newMote({ color: cols[i % 5], body: MOTE.body[i % 4], top: MOTE.top[(i + (i > 4 ? 1 : 0)) % 4] })); // who[0] won
    const flips = L >= 4;
    let clues = shuffle(range(n - 1));
    const across = n > 4 ? 2 : 1, down = Math.ceil((n - 1) / across);
    const art = clues.map((c, i) => {
      const flip = flips && Math.random() < 0.5, x = (i % across) * 430, y = Math.floor(i / across) * 92;
      return at(x, y, 86, A.moteIn(who[flip ? c + 1 : c])) + text(x + 200, y + 48, 30, flip ? 'came after' : 'came before') + at(x + 314, y, 86, A.moteIn(who[flip ? c : c + 1]));
    }).join('');
    const place = L <= 2 ? 0 : L <= 4 ? pick([0, n - 1]) : ri(0, n - 1);
    const word = place === n - 1 ? 'last' : ['first', 'second', 'third', 'fourth', 'fifth'][place];
    return choice({ ask: `Who came ${word} in the race?`, share: 0.55, stage: svg(across * 430 - 30, down * 92, art) }, A.mote(who[place]), who.filter((_, i) => i !== place).map(A.mote));
  }

  /* ---------- COUNT ---------- */
  function gapMath(L) {
    let s, v, min = 0, step = 1;
    const a = ri(2, 9), b = ri(2, 9);
    if (L === 1) { if (Math.random() < 0.5) { v = a + b; s = `${a} + ${b} = ?`; } else { v = a; s = `${a + b} − ${b} = ?`; } }
    if (L === 2) { const x = ri(11, 60), y = ri(5, 35); if (Math.random() < 0.5) { v = x + y; s = `${x} + ${y} = ?`; } else { v = y; s = `${x} + ? = ${x + y}`; } }
    if (L === 3) { if (Math.random() < 0.6) { v = a * b; s = `${a} × ${b} = ?`; } else { v = b; s = `${a} × ? = ${a * b}`; } }
    if (L === 4) { const x = ri(11, 25); if (Math.random() < 0.5) { v = x * a; s = `${x} × ${a} = ?`; } else { v = x; s = `${x * a} ÷ ${a} = ?`; } }
    if (L === 5) { const c = ri(2, 12); if (Math.random() < 0.5) { v = c + a * b; s = `${c} + ${a} × ${b} = ?`; } else { v = (a + c) * b; s = `(${a} + ${c}) × ${b} = ?`; } }
    if (L === 6) { min = -999; if (Math.random() < 0.5) { const x = ri(3, 15), y = x + ri(2, 12); v = x - y; s = `${x} − ${y} = ?`; } else { v = -a * b; s = `−${a} × ${b} = ?`; } }
    if (L === 7) { min = -999; const x = ri(2, 12), c = ri(1, 15); if (Math.random() < 0.5) { v = x; s = `${a}x + ${c} = ${a * x + c}`; } else { v = x; s = `${a}x − ${c} = ${a * x - c}`; } }
    const show = x => String(x).replace('-', '−');
    return choice({ ask: L === 7 ? 'What is x?' : 'Which number is missing?', stage: say(s, 480) }, label(show(v)), nearby(v, 3, step, min).map(x => label(show(x))));
  }
  function bigBite(L) {
    const n = by(L, [2, 3, 3, 4, 4, 4, 4]);
    const frac = () => { const d = pick([2, 3, 4, 5, 6, 8, 10]), t = ri(1, d - 1); return [`${t}/${d}`, t / d]; };
    const make = {
      1: () => { const a = ri(1, 9), b = ri(1, 9); return pick([[`${a} + ${b}`, a + b], [`${a + b}`, a + b]]); },
      2: () => { const a = ri(5, 30), b = ri(5, 30); return pick([[`${a} + ${b}`, a + b], [`${a + b}`, a + b]]); },
      3: () => { const a = ri(2, 9), b = ri(2, 9), c = ri(10, 40), d = ri(5, 30); return pick([[`${a} × ${b}`, a * b], [`${c} + ${d}`, c + d]]); },
      4: () => { const a = ri(3, 12), b = ri(3, 9), c = ri(50, 99), d = ri(5, 45); return pick([[`${a} × ${b}`, a * b], [`${c} − ${d}`, c - d]]); },
      5: () => { const w = ri(1, 3), d = pick([ri(1, 9) / 10, ri(1, 99) / 100]); return [`${+(w + d).toFixed(2)}`, w + d]; },
      6: frac,
      7: () => { const p = ri(2, 19) * 5; return pick([frac(), [`${p}%`, p / 100], [`${(p / 100).toFixed(2)}`, p / 100]]); }
    }[L];
    const list = [];
    for (let guard = 0; list.length < n; guard++) {
      const x = make();
      if (list.every(y => Math.abs(y[1] - x[1]) > 0.015 && (L > 4 || Math.abs(y[1] - x[1]) <= 12 || guard > 200))) list.push(x);
    }
    const least = L >= 3 && Math.random() < 0.4;
    list.sort((a, b) => least ? a[1] - b[1] : b[1] - a[1]);
    const o = x => label(x[0]);
    return choice({ ask: least ? 'Tap the smallest' : 'Tap the biggest' }, o(list[0]), list.slice(1).map(o));
  }
  function snackStall(L) {
    const money = v => '$' + (v % 1 ? v.toFixed(2) : v), names = sample(SNACK_NAMES, 3);
    const n = by(L, [2, 2, 3, 2, 2, 3, 1]), max = by(L, [9, 20, 15, 9, 9, 6, 20]);
    const price = range(n).map(() => L === 6 ? ri(2, max * 4) / 4 : L === 7 ? ri(2, max) * 10 : ri(2, max));
    const qty = range(n).map(() => L === 4 || L === 5 ? ri(1, 4) : 1);
    let total = price.reduce((s, p, i) => s + p * qty[i], 0), ask = 'How much altogether?', step = L === 6 ? 0.25 : 1;
    if (L === 5) { const pay = total <= 50 ? pick([50, 100].filter(x => x > total)) : 100; ask = `You pay $${pay}. How much change?`; total = pay - total; }
    if (L === 7) { const off = pick([10, 20, 25, 30, 40, 50, 75]); ask = `${off}% off! What is the new price?`; total = +(total * (100 - off) / 100).toFixed(2); step = total % 1 ? 0.5 : 1; }
    const art = range(n).map(i => at(i * 190 + 45, 0, 100, A.snackIn(names[i])) + `<rect x="${i * 190 + 12}" y="112" width="166" height="54" rx="12" fill="#FFF4D9" stroke="${INK}" stroke-width="4"/>` + text(i * 190 + 95, 141, 36, (qty[i] > 1 ? qty[i] + ' × ' : '') + money(price[i]))).join('');
    return choice({ ask, stage: svg(n * 190, 170, art) }, label(money(total)), nearby(total, 3, step, step).map(v => label(money(v))));
  }
  function sliceIt(L) {
    const fr = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [1, 8], [3, 8], [5, 8], [7, 8], [3, 10], [7, 10], [9, 10]];
    const val = f => f[0] / f[1];
    let pool = fr.filter(f => f[1] <= by(L, [4, 6, 8, 8, 10, 10, 8])), t = pick(pool), tag = `${t[0]}/${t[1]}`, draw = t;
    if (L === 4) { const k = pick([2, 3]); t = pick(pool.filter(f => f[1] <= 4)); draw = t; tag = `${t[0] * k}/${t[1] * k}`; }
    if (L === 5 || L === 6) { t = pick(pool.filter(f => (val(f) * 100) % 1 === 0)); draw = t; tag = L === 5 ? `${Math.round(val(t) * 100)}%` : String(val(t)); }
    if (L === 7) { const s = pick([['1/2 + 1/4', [3, 4]], ['1/2 + 1/8', [5, 8]], ['1/4 + 1/8', [3, 8]], ['1 − 3/8', [5, 8]], ['1/2 + 3/8', [7, 8]], ['1/3 + 1/2', [5, 6]], ['1/2 − 1/3', [1, 6]], ['3/4 − 1/8', [5, 8]], ['1 − 1/8', [7, 8]]]); tag = s[0]; draw = t = s[1]; }
    const seen = [val(t)], wrong = [];
    for (const f of shuffle(pool).sort((a, b) => L >= 3 ? Math.abs(val(a) - val(t)) - Math.abs(val(b) - val(t)) : 0)) if (wrong.length < (L === 1 ? 2 : 3) && !seen.some(v => Math.abs(v - val(f)) < 1e-6)) { wrong.push(f); seen.push(val(f)); }
    const c = COLORS[pick(COLOR_NAMES)], o = f => svg(100, 100, A.pieIn(f[0], f[1], c));
    return choice({ ask: 'Which picture shows this much?', stage: say(tag) }, o(draw), wrong.map(o));
  }

  /* ---------- PICTURE ---------- */
  const norm = cells => { const r = Math.min(...cells.map(c => c[0])), k = Math.min(...cells.map(c => c[1])); return cells.map(c => [c[0] - r, c[1] - k]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
  const turn = cells => norm(cells.map(([r, c]) => [c, -r]));
  const flip = cells => norm(cells.map(([r, c]) => [r, -c]));
  const canon = cells => { let best = null; for (let i = 0, p = norm(cells); i < 4; i++, p = turn(p)) { const s = JSON.stringify(p); if (!best || s < best) best = s; } return best; };
  function poly(n) {
    const cells = [[0, 0]];
    while (cells.length < n) {
      const [r, c] = pick(cells), [dr, dc] = pick([[0, 1], [1, 0], [0, -1], [-1, 0]]), x = [r + dr, c + dc];
      if (!cells.some(k => k[0] === x[0] && k[1] === x[1])) cells.push(x);
      if (cells.length === n) { const p = norm(cells); if (p.some(k => k[0] > 3 || k[1] > 3)) cells.length = 1; }
    }
    return norm(cells);
  }
  function polyArt(cells, color, rot) {
    const h = Math.max(...cells.map(c => c[0])) + 1, w = Math.max(...cells.map(c => c[1])) + 1, u = rot % 90 ? 16 : 22;
    const body = cells.map(([r, c]) => `<rect x="${50 + (c - w / 2) * u}" y="${50 + (r - h / 2) * u}" width="${u}" height="${u}" fill="${COLORS[color]}" stroke="${INK}" stroke-width="3"/>`).join('');
    return svg(100, 100, `<g transform="rotate(${rot || 0} 50 50)">${body}</g>`);
  }
  function sameButTurned(L) {
    const n = by(L, [4, 4, 5, 5, 6, 6, 7]), k = by(L, [3, 4, 4, 4, 4, 4, 5]), color = pick(COLOR_NAMES);
    let t; do t = poly(n); while (canon(t) === canon(flip(t)));
    const seen = [canon(t)], wrong = [];
    if (L >= 4) { wrong.push(flip(t)); seen.push(canon(flip(t))); }
    while (wrong.length < k - 1) { const p = poly(n); if (!seen.includes(canon(p))) { seen.push(canon(p)); wrong.push(p); } }
    const spin = c => polyArt(c, color, pick(L >= 5 ? [45, 135, 225, 315] : [90, 180, 270]));
    return choice({ ask: 'Which one is this shape, just turned?', stage: polyArt(t, color, 0) }, spin(t), wrong.map(spin));
  }
  /* ---------- Fold and Poke ----------
     The sheet is 4 by 4 units with (0, 0) in the middle. A fold [a, b, k] turns over everything where a*x + b*y < k.
     A way of folding is a list of steps, and the folds of one step happen together. Each one is also turned and flipped at random. */
  const HALF = [1, 0, 0], ACROSS = [0, 1, 0], DIAGONAL = [1, 1, 0], STRIP = [1, 0, -1], STRIPS = [STRIP, [-1, 0, -1]];
  const CORNER = [1, 1, -2], TOP_CORNERS = [CORNER, [-1, 1, -2]], FAR_CORNERS = [CORNER, [-1, -1, -2]], ALL_CORNERS = [...TOP_CORNERS, [1, -1, -2], [-1, -1, -2]];
  const once = [[[HALF]], [[STRIP]], [[CORNER]], [[DIAGONAL]]];
  const together = [[STRIPS], [TOP_CORNERS], [FAR_CORNERS], [ALL_CORNERS]];
  const twice = [[[HALF], [ACROSS]], [[HALF], [[1, 0, 1]]], [[HALF], [[-1, 0, -1]]], [[HALF], [[0, 1, -1]]], [[STRIP], [[0, 1, -1]]], [[DIAGONAL], [[1, -1, 0]]]];
  const tricky = [[[HALF], [DIAGONAL]], [[HALF], [[-1, 1, -2]]], [[HALF], [[1, 1, -1]]], [[DIAGONAL], [[-1, -1, -2]]], [STRIPS, [ACROSS]], [TOP_CORNERS, [HALF]], [FAR_CORNERS, [DIAGONAL]]];
  const thrice = [[[HALF], [ACROSS], [[1, 0, 1]]], [[HALF], [ACROSS], [[1, -1, 0]]], [[HALF], [ACROSS], [[1, 1, 2]]], [[DIAGONAL], [[1, -1, 0]], [ACROSS]], [ALL_CORNERS, [HALF], [ACROSS]], [STRIPS, [ACROSS], [HALF]], [[HALF], [[0, 1, -1]], [[-1, 0, -1]]]];
  const FOLDS = [[once[0]], once.slice(0, 3), once.concat(together.slice(0, 2)), together.concat([once[3], twice[3], twice[4]]), twice, tricky.concat([twice[0], twice[5]]), thrice];

  const turned = (n, r, from) => range(n).map(i => { const a = (from || 0) + 2 * Math.PI * i / n, q = typeof r === 'function' ? r(i) : r; return [q * Math.sin(a), -q * Math.cos(a)]; });
  const SHEETS = { square: [[-2, -2], [2, -2], [2, 2], [-2, 2]], circle: turned(48, 2.1), octagon: turned(8, 2.16, Math.PI / 8) };
  const SHEET_COLORS = [['#FFE08A', '#FFC21A'], ['#CFE3FF', '#8DBBFF'], ['#FFD3DE', '#F7A3BA'], ['#CDEFD6', '#8FD6A4'], ['#E6D8FA', '#C3A2EE']]; // the front and the back
  /* Even holes look the same in a mirror. The others turn over with the paper, which shows on harder levels. */
  const EVEN = {
    dot: turned(20, 0.32), square: [[-0.28, -0.28], [0.28, -0.28], [0.28, 0.28], [-0.28, 0.28]], diamond: turned(4, 0.4),
    plus: [[-0.12, -0.36], [0.12, -0.36], [0.12, -0.12], [0.36, -0.12], [0.36, 0.12], [0.12, 0.12], [0.12, 0.36], [-0.12, 0.36], [-0.12, 0.12], [-0.36, 0.12], [-0.36, -0.12], [-0.12, -0.12]],
    star: turned(32, i => 0.3 + 0.09 * Math.cos(i * Math.PI / 4))
  };
  const UNEVEN = {
    triangle: [[0, -0.4], [0.38, 0.32], [-0.38, 0.32]], arrow: [[0, -0.4], [0.38, 0], [0.15, 0], [0.15, 0.4], [-0.15, 0.4], [-0.15, 0], [-0.38, 0]],
    heart: [[0, 0.4], [-0.36, 0.02], [-0.4, -0.18], [-0.3, -0.34], [-0.13, -0.34], [0, -0.18], [0.13, -0.34], [0.3, -0.34], [0.4, -0.18], [0.36, 0.02]],
    moon: [[0.1, -0.4], [-0.16, -0.33], [-0.33, -0.13], [-0.33, 0.13], [-0.16, 0.33], [0.1, 0.4], [0.3, 0.33], [0.08, 0.2], [-0.02, 0], [0.08, -0.2], [0.3, -0.33]],
    flag: [[-0.32, -0.4], [0.36, -0.18], [-0.12, 0.06], [-0.12, 0.4], [-0.32, 0.4]]
  };
  const EDGE = 1e-6, ROOM = 0.42,  mapped = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2], m[3] * p[0] + m[4] * p[1] + m[5]];
  const after = (m, n) => [m[0] * n[0] + m[1] * n[3], m[0] * n[1] + m[1] * n[4], m[0] * n[2] + m[1] * n[5] + m[2], m[3] * n[0] + m[4] * n[3], m[3] * n[1] + m[4] * n[4], m[3] * n[2] + m[4] * n[5] + m[5]];
  const mirrorOf = ([a, b, k]) => { const d = a * a + b * b; return [1 - 2 * a * a / d, -2 * a * b / d, 2 * a * k / d, -2 * a * b / d, 1 - 2 * b * b / d, 2 * b * k / d]; };
  const middle = pts => [0, 1].map(i => pts.reduce((n, p) => n + p[i], 0) / pts.length);
  const area = pts => Math.abs(pts.reduce((n, p, i) => { const q = pts[(i + 1) % pts.length]; return n + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  /* The part of a shape where a*x + b*y >= k. */
  function cut(pts, [a, b, k]) {
    const out = [], v = p => a * p[0] + b * p[1] - k;
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], s = v(p), t = v(q); if (s >= -EDGE) out.push(p); if (s < -EDGE && t > EDGE || s > EDGE && t < -EDGE) out.push([0, 1].map(j => p[j] + (q[j] - p[j]) * s / (s - t))); });
    return out.length > 2 ? out : [];
  }
  /* The sides of a layer as cuts that keep the inside, with length 1 so that they also give distances. */
  function sidesOf(pts) {
    const c = middle(pts), out = [];
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]); if (len < EDGE) return; let a = (p[1] - q[1]) / len, b = (q[0] - p[0]) / len; if (a * (c[0] - p[0]) + b * (c[1] - p[1]) < 0) { a = -a; b = -b; } out.push([a, b, a * p[0] + b * p[1]]); });
    return out;
  }
  /* Layers lie from the bottom to the top. home leads from where a layer is now to its place on the open sheet. */
  function foldOver(layers, f) {
    const m = mirrorOf(f), stay = [], move = [];
    layers.forEach(l => {
      const a = cut(l.pts, f), b = cut(l.pts, f.map(x => -x));
      if (a.length) stay.push({ pts: a, home: l.home, back: l.back }); if (b.length) move.unshift({ pts: b.map(p => mapped(m, p)), home: after(l.home, m), back: !l.back });
    });
    return stay.concat(move);
  }
  /* Where a poke goes through the pile: as seen on the folded paper, and on the open sheet. */
  const through = (layers, hole) => layers.map(l => ({ l, pts: sidesOf(l.pts).reduce((p, s) => p.length ? cut(p, s) : p, hole) })).filter(x => x.pts.length);
  const opened = (layers, holes) => [].concat(...holes.map(h => through(layers, h).map(x => x.pts.map(p => mapped(x.l.home, p)))));
  const moved = (pts, [x, y]) => pts.map(p => [p[0] + x, p[1] + y]);
  /* Which points of a fine grid are holes, to tell whether two sheets really look different. */
  function dots(holes) {
    const out = new Set();
    holes.forEach(h => {
      const xs = h.map(p => p[0]), ys = h.map(p => p[1]);
      for (let i = Math.ceil(Math.min(...xs) * 10); i <= Math.max(...xs) * 10; i++) for (let j = Math.ceil(Math.min(...ys) * 10); j <= Math.max(...ys) * 10; j++) {
        const x = i / 10 + 0.003, y = j / 10 + 0.002; let inside = false;
        h.forEach((p, n) => { const q = h[(n + 1) % h.length]; if (p[1] > y !== q[1] > y && x < (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]) + p[0]) inside = !inside; });
        if (inside) out.add(i * 100 + j);
      }
    });
    return out;
  }
  const unlike = (a, b) => { let n = 0; a.forEach(x => { if (!b.has(x)) n++; }); b.forEach(x => { if (!a.has(x)) n++; }); return n; };

  const path = pts => 'M' + pts.map(p => p.map(v => +(50 + v * 23).toFixed(1)).join(' ')).join('L') + 'Z';
  const punched = holes => `<path d="${holes.map(path).join('')}" fill="${INK}" stroke="${INK}" stroke-width=".8"/>`;
  const sheetArt = (pts, fill) => `<path d="${path(pts)}" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  /* The crease as a dashed line, and an arrow from the part that turns over to where it lands. */
  function foldMark(layers, f) {
    const m = mirrorOf(f), over = layers.map(l => cut(l.pts, f.map(x => -x))).filter(p => p.length), d = Math.hypot(f[0], f[1]), along = p => p[1] * f[0] - p[0] * f[1];
    const ends = [].concat(...over).filter(p => Math.abs(f[0] * p[0] + f[1] * p[1] - f[2]) < 1e-4).sort((p, q) => along(p) - along(q));
    let a = middle(over.reduce((x, y) => area(y) > area(x) ? y : x)); const far = (f[2] - f[0] * a[0] - f[1] * a[1]) / d, short = Math.max(0, 0.45 - far); // a short arrow would be hard to see
    a = [a[0] - short * f[0] / d, a[1] - short * f[1] / d];
    const b = mapped(m, a), px = p => p.map(v => 50 + v * 23), [A1, B1] = [px(a), px(b)], len = Math.hypot(B1[0] - A1[0], B1[1] - A1[1]), u = [(B1[0] - A1[0]) / len, (B1[1] - A1[1]) / len], side = [u[1], -u[0]], bend = len * 0.3;
    const mid = [0, 1].map(i => (A1[i] + B1[i]) / 2 + side[i] * bend * 1.6), t = [B1[0] - mid[0], B1[1] - mid[1]], tl = Math.hypot(...t), v = t.map(x => x / tl), tip = s => [0, 1].map(i => B1[i] - v[i] * 9 + s * [-v[1], v[0]][i] * 7).map(x => x.toFixed(1)).join(' ');
    const [p, q] = [px(ends[0]), px(ends[ends.length - 1])], n = pt => pt.map(x => x.toFixed(1)).join(' '), arrow = `M${n(A1)}Q${n(mid)} ${n(B1)}M${tip(1)}L${n(B1)}L${tip(-1)}`;
    return `<path d="M${n(p)}L${n(q)}" stroke="${INK}" stroke-width="3" stroke-dasharray="6 5"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${arrow}" stroke="#fff" stroke-width="8"/><path d="${arrow}" stroke="#D93A3A" stroke-width="4"/></g>`;
  }

  function foldedPaper(L) {
    const flip = pick([1, -1]), spin = ri(0, 3), turn = ([a, b, k]) => { a *= flip; for (let i = 0; i < spin; i++) [a, b] = [-b, a]; return [a, b, k]; };
    const steps = pick(FOLDS[L - 1]).map(s => s.map(turn)), sheet = SHEETS[L === 1 || Math.random() < 0.6 ? 'square' : pick(['circle', 'octagon'])];
    const piles = [[{ pts: sheet, home: [1, 0, 0, 0, 1, 0], back: false }]]; steps.forEach(s => piles.push(s.reduce(foldOver, piles[piles.length - 1])));
    /* where it can be poked: well inside every layer, or right on a crease, which opens into a whole hole */
    const pile = piles[steps.length], rim = sidesOf(sheet), gap = (sides, p) => Math.min(...sides.map(s => s[0] * p[0] + s[1] * p[1] - s[2])), piled = pile.map(l => [l, sidesOf(l.pts)]), inside = [], onCrease = [];
    for (let x = -2; x <= 2; x += 0.5) for (let y = -2; y <= 2; y += 0.5) {
      const near = piled.map(([l, s]) => [gap(s, [x, y]), s, l]).filter(n => n[0] > -ROOM); if (!near.length) continue;
      if (x % 1 && y % 1 && near.every(n => n[0] >= ROOM)) inside.push({ p: [x, y], deep: near.length });
      else if (near.every(n => Math.abs(n[0]) < EDGE && n[1].filter(s => s[0] * x + s[1] * y - s[2] < ROOM).length === 1 && gap(rim, mapped(n[2].home, [x, y])) >= ROOM)) onCrease.push({ p: [x, y], deep: near.length, crease: true });
    }
    return { steps, sheet, piles, pile, inside, onCrease };
  }
  function foldAndPoke(L) {
    let q; do q = foldedPaper(L); while (!q.inside.some(s => s.deep > 1)); // a small corner can be too narrow for a hole
    const { steps, sheet, piles, pile, inside, onCrease } = q, [front, back] = pick(SHEET_COLORS);
    /* the holes: which kinds, and whether the first one sits on a crease (always an even one, so that it opens into a whole shape) */
    const even = L <= 2 || Math.random() < (L <= 4 ? 0.55 : 0.35), kinds = even ? EVEN : UNEVEN, names = Object.keys(kinds), one = pick(names), mix = L >= 4 && Math.random() < 0.4;
    const num = by(L, [1, ri(1, 2), 2, 2, ri(1, 2), 2, ri(1, 2)]), most = 10, crease = L >= 4 && onCrease.length > 0 && Math.random() < 0.4;
    const wear = range(num).map(i => i === 0 && crease ? EVEN[pick(Object.keys(EVEN))] : kinds[mix ? pick(names) : one]), hole = (s, i) => moved(wear[i], s.p);
    const apart = list => list.every((a, i) => list.every((b, j) => j <= i || Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1]) > 0.9));
    const choose = () => {
      for (let i = 0; i < 40; i++) {
        const spots = sample(inside, num); if (crease) spots[0] = pick(onCrease);
        if (spots.some(s => s.deep > 1) && apart(spots) && opened(pile, spots.map(hole)).length <= most) return spots;
      }
      return [pick(crease ? onCrease : inside.filter(x => x.deep > 1))];
    };
    const spots = choose(), holes = spots.map(hole), right = opened(pile, holes), seen = [dots(right)], wrong = [];
    const add = o => { if (wrong.length > 2 || !o.length) return; const d = dots(o); if (seen.every(s => unlike(s, d) >= 14)) { seen.push(d); wrong.push(o); } };
    /* wrong answers: holes that did not turn over, a fold that was forgotten, one hole too few, and a poke in another place */
    const parts = [].concat(...holes.map((h, i) => through(pile, h).map(x => ({ c: mapped(x.l.home, spots[i].p), h, p: spots[i].p, pts: x.pts.map(p => mapped(x.l.home, p)) }))));
    const slid = () => parts.map(({ c, h, p }) => moved(h, [c[0] - p[0], c[1] - p[1]]));
    const fewer = () => { const { c } = pick(parts); return parts.filter(x => Math.hypot(x.c[0] - c[0], x.c[1] - c[1]) > 0.1).map(x => x.pts); };
    const other = () => { const i = ri(0, spots.length - 1), to = spots.map((s, j) => j === i ? pick(s.crease ? onCrease : inside) : s); return apart(to) ? opened(pile, to.map(hole)) : []; };
    if (L <= 2) add(opened(piles[0], holes));
    else shuffle([() => opened(piles[steps.length - 1], holes), fewer].concat(even ? [] : slid)).slice(0, 2).forEach(f => add(f()));
    for (let i = 0; wrong.length < 3 && i < 60; i++) add(i % 2 ? opened(pile, choose().map(hole)) : other());
    /* very few places to poke: put the same holes anywhere */
    while (wrong.length < 3) { const to = shuffle(range(16)).map(i => [i % 4 - 1.5, (i >> 2) - 1.5]).filter(p => sheet.length === 4 || Math.hypot(...p) < 2); add(right.length > to.length ? [] : right.map((_, i) => moved(wear[i % holes.length], to[i]))); }

    /* the picture: every step with its creases, then the folded paper with its holes */
    const gone = `<path d="${path(sheet)}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 6" opacity=".55"/>`, pileArt = p => p.map(l => sheetArt(l.pts, l.back ? back : front)).join('');
    const arrow = `<path d="M108 50h24m-10-9 10 9-10 9" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    const stage = svg(piles.length * 140 - 32, 108, piles.map((p, i) => `<g transform="translate(${i * 140 + 4} 4)">${i ? gone : ''}${pileArt(p)}${i < steps.length ? steps[i].map(f => foldMark(p, f)).join('') + arrow : punched([].concat(...holes.map(h => through(pile, h).map(x => x.pts))))}</g>`).join(''));
    const o = x => svg(100, 100, sheetArt(sheet, front) + punched(x));
    return Object.assign(choice({ ask: 'Fold it, poke it, open it. How does it look?', corner: true, stage }, o(right), wrong.map(o)), { folded: { steps, holes, sheet } });
  }
  const PALE = ['#E5483D', '#FFC21A', '#2FA866', '#3B86F0', '#9259DB'];
  function birdsEye(L) {
    const n = by(L, [2, 2, 3, 3, 3, 3, 3]), tall = by(L, [1, 2, 2, 2, 3, 3, 4]), k = by(L, [3, 4, 3, 4, 4, 5, 5]);
    const hs = range(n).map(() => []), cs = range(n).map(() => range(n).map(() => ri(0, k - 1)));
    for (let r = n - 1; r >= 0; r--) for (let c = n - 1; c >= 0; c--) {
      const lo = Math.max(1, r < n - 1 ? hs[r + 1][c] : 1, c < n - 1 ? hs[r][c + 1] : 1, r < n - 1 && c < n - 1 ? hs[r + 1][c + 1] : 1);
      hs[r][c] = Math.min(tall, lo + (Math.random() < 0.55 ? ri(0, 2) : 0));
    }
    const X = (r, c) => (c - r) * 30, Y = (r, c, z) => (r + c) * 16 - z * 28;
    const pt = (r, c, z) => `${X(r, c)} ${Y(r, c, z)}`;
    let art = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (let z = 0; z < hs[r][c]; z++) {
      const last = z === hs[r][c] - 1, S = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;
      art += `<path d="M${pt(r + 1, c, z)}L${pt(r + 1, c + 1, z)}L${pt(r + 1, c + 1, z + 1)}L${pt(r + 1, c, z + 1)}Z" fill="#D8DEE9" ${S}/><path d="M${pt(r, c + 1, z)}L${pt(r + 1, c + 1, z)}L${pt(r + 1, c + 1, z + 1)}L${pt(r, c + 1, z + 1)}Z" fill="#AEB8CA" ${S}/>`;
      if (last) art += `<path d="M${pt(r, c, z + 1)}L${pt(r + 1, c, z + 1)}L${pt(r + 1, c + 1, z + 1)}L${pt(r, c + 1, z + 1)}Z" fill="${PALE[cs[r][c]]}" ${S}/>`;
    }
    const W = n * 60 + 8, H = n * 32 + tall * 28 + 8;
    const stage = svg(W, H, `<g transform="translate(${W / 2} ${tall * 28 + 4})">${art}</g>`);
    const flat = g => { const u = 66 / n; return svg(100, 100, `<g transform="translate(50 3.5) rotate(45)" stroke="${INK}" stroke-width="2.5">${g.map((row2, r) => row2.map((v, c) => `<rect x="${c * u}" y="${r * u}" width="${u}" height="${u}" fill="${PALE[v]}"/>`).join('')).join('')}</g>`); };
    const seen = new Set([JSON.stringify(cs)]), wrong = [];
    for (let guard = 0; wrong.length < 3; guard++) {
      const g = cs.map(x => x.slice());
      const a = [ri(0, n - 1), ri(0, n - 1)], b = [ri(0, n - 1), ri(0, n - 1)];
      if (guard < 60) { const t = g[a[0]][a[1]]; g[a[0]][a[1]] = g[b[0]][b[1]]; g[b[0]][b[1]] = t; } else g[a[0]][a[1]] = ri(0, k - 1);
      const s = JSON.stringify(g); if (!seen.has(s)) { seen.add(s); wrong.push(g); }
    }
    return choice({ ask: 'What does a bird see from above?', share: 0.5, stage }, flat(cs), wrong.map(flat));
  }
  /* The route is a row of arrows, or in the English option a sentence to read. */
  function robotRoute(L, english) {
    const n = by(L, [3, 3, 4, 4, 4, 5, 5]), len = by(L, [2, 3, 4, 5, 4, 5, 7]), rel = L >= 5;
    const D = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    for (;;) {
      const start = [ri(0, n - 1), ri(0, n - 1)], face = rel ? ri(0, 3) : 0, steps = [];
      let p = start.slice(), f = face, ok = true, moved = 0;
      for (let i = 0; i < len && ok; i++) {
        if (rel && (i === 1 || (Math.random() < 0.4 && steps[i - 1] === 'F'))) { const t = pick(['L', 'R']); steps.push(t); f = (f + (t === 'L' ? 3 : 1)) % 4; continue; }
        const d = rel ? f : ri(0, 3); p = [p[0] + D[d][0], p[1] + D[d][1]]; moved++;
        ok = p.every(v => v >= 0 && v < n); steps.push(rel ? 'F' : d);
      }
      if (!ok || moved < 2 || (p[0] === start[0] && p[1] === start[1]) || (rel && steps[len - 1] !== 'F')) continue;
      const card = s => {
        const bend = (m) => `<g transform="${m ? 'translate(100 0) scale(-1 1)' : ''}" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M30 82V48Q30 34 44 34H76M58 16 76 34 58 52"/></g>`;
        return `<rect x="2" y="2" width="96" height="96" rx="18" fill="#FFF4D9" stroke="${INK}" stroke-width="4"/>` + (s === 'L' ? bend(true) : s === 'R' ? bend(false) : at(14, 14, 72, A.shapeIn('arrow', '#19B394'), s === 'F' ? 0 : s * 90));
      };
      const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'], runs = [];
      steps.forEach(x => { const r = runs[runs.length - 1]; if (r && r[0] === x && x !== 'L' && x !== 'R') r[1]++; else runs.push([x, 1]); });
      const told = rel ? runs.map(([x, k]) => x === 'F' ? `Go forward ${NUM[k]}.` : `Turn ${x === 'L' ? 'left' : 'right'}.`).join(' ')
        : runs.map(([x, k], i) => `${i ? 'then' : 'Go'} ${['up', 'right', 'down', 'left'][x]} ${NUM[k]}`).join(', ') + '.';
      const lines = window.English && english ? window.English.wrap(told, 15.5) : [];
      return {
        ask: english ? 'Read the way. Where does the robot stop?' : rel ? 'Bent arrows turn the robot on the spot. Where does it stop?' : 'Follow the arrows. Where does the robot stop?', share: 0.24, kind: 'pick', cols: n, skin: 'floor',
        stage: english ? svg(620, lines.length * 48 + 8, lines.map((x, i) => text(310, 28 + i * 48, 38, x)).join('')) : svg(steps.length * 108, 100, steps.map((s, i) => at(i * 108 + 4, 0, 100, card(s))).join('')),
        opts: range(n * n).map(i => svg(100, 100, i === start[0] * n + start[1] ? A.robotIn(face * 90) : '')), answer: [p[0] * n + p[1]]
      };
    }
  }

  /* ---------- SECOND SET: two more games for each skill ---------- */
  function throughTheFence(L) {
    const n = by(L, [3, 4, 4, 5, 6, 6, 8]), t = newMote(), look = m => [m.color, m.body, m.top].join();
    // Everyone differs in color, body or top, because those always show between the boards.
    const seen = new Set([look(t)]), others = [];
    while (others.length < n - 1) {
      const m = newMote({ feet: t.feet, side: t.side, eyes: t.eyes, mouth: t.mouth });
      if (L >= 4) m.color = t.color;
      if (L <= 2 && (m.color === t.color || m.body === t.body)) continue;
      if (!seen.has(look(m))) { seen.add(look(m)); others.push(m); }
    }
    const step = 21, gap = by(L, [13, 12, 11, 10, 9.5, 9, 8]), off = ri(0, 8);
    const boards = range(7).map(i => `<path d="M${off + i * step - 14} 104V8l${(step - gap) / 2}-7 ${(step - gap) / 2} 7V104Z" fill="#D9A566" stroke="${INK}" stroke-width="1.5"/>`).join('');
    const stage = svg(110, 106, `<clipPath id="f"><rect width="110" height="106" rx="8"/></clipPath><rect width="110" height="106" rx="8" fill="#DDF1FF"/>${at(5, 4, 100, A.moteIn(t))}<g clip-path="url(#f)">${boards}</g>`.replace(/url\(#f\)|id="f"/g, s => s.replace('f', 'f' + off)));
    return choice({ ask: 'Who is behind the fence?', stage }, A.mote(t), others.map(A.mote));
  }
  function lostAndFound(L) {
    const n = by(L, [4, 5, 6, 7, 8, 9, 10]), cols = sample(COLOR_NAMES, L >= 5 ? 2 : L >= 3 ? 3 : 5), seen = new Set(), all = [];
    while (all.length < n) { const s = pick(SHAPE_NAMES), c = pick(cols), k = s + c; if (!seen.has(k)) { seen.add(k); all.push([s, c]); } }
    const draw = x => A.shapeIn(x[0], x[1]), low = shuffle(all.slice(1)), top = shuffle(all), W = n * 64 + 12;
    const shelf = y => `<rect x="0" y="${y}" width="${W}" height="8" rx="4" fill="#A9713B"/>`;
    const art = top.map((x, i) => at(i * 64 + 10, 4, 56, draw(x))).join('') + shelf(64) + low.map((x, i) => at(i * 64 + 42, 84, 56, draw(x))).join('') + shelf(144);
    return choice({ ask: 'What is missing from the bottom shelf?', stage: svg(W, 154, art) }, svg(100, 100, draw(all[0])), sample(low, 3).map(x => svg(100, 100, draw(x))));
  }
  function secretPath(L) {
    const [c, r] = by(L, [[3, 3], [3, 3], [4, 3], [4, 4], [4, 4], [5, 4], [5, 5]]), len = by(L, [3, 4, 4, 5, 6, 7, 8]);
    for (;;) {
      const path = [ri(0, c * r - 1)];
      while (path.length < len) {
        const p = path[path.length - 1], x = p % c, y = Math.floor(p / c);
        const next = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => a >= 0 && a < c && b >= 0 && b < r).map(([a, b]) => b * c + a).filter(i => !path.includes(i));
        if (!next.length) break;
        path.push(pick(next));
      }
      if (path.length === len) return { ask: 'Cross on the same stones, in order', watch: 'Watch the safe stones…', kind: 'order', cols: c, skin: 'stone', opts: range(c * r).map(() => svg(100, 100, '')), answer: path, flash: { ms: by(L, [650, 600, 560, 520, 480, 440, 400]), order: true } };
    }
  }
  function seatSwap(L) {
    const n = by(L, [3, 4, 4, 5, 6, 6, 8]), cols = n > 4 ? Math.ceil(n / 2) : n, who = motes(n, L >= 6 ? { color: pick(MOTE.color) } : {});
    const [a, b] = sample(range(n), 2), after = who.slice(); after[a] = who[b]; after[b] = who[a];
    const art = svg(cols * 110, Math.ceil(n / cols) * 110, who.map((m, i) => at((i % cols) * 110 + 5, Math.floor(i / cols) * 110 + 5, 100, A.moteIn(m))).join(''));
    return { ask: 'Tap the two who swapped seats', kind: 'set', cols, opts: after.map(A.mote), answer: [a, b], intro: { ask: 'Remember where everyone sits', art, ms: 1500 + n * 650 } };
  }
  const LATIN = {};
  function latin(n) {
    if (LATIN[n]) return LATIN[n];
    const out = [], g = [];
    (function fill(i) {
      if (i === n * n) { out.push(g.slice()); return; }
      const r = Math.floor(i / n), c = i % n;
      for (let v = 0; v < n; v++) {
        let ok = true;
        for (let k = 0; k < c && ok; k++) ok = g[r * n + k] !== v;
        for (let k = 0; k < r && ok; k++) ok = g[k * n + c] !== v;
        if (ok) { g[i] = v; fill(i + 1); }
      }
      g.length = i;
    })(0);
    return LATIN[n] = out;
  }
  function squareGarden(L) {
    const n = L <= 2 ? 3 : 4, all = latin(n), g = pick(all), t = ri(0, n * n - 1), hide = new Set([t]);
    for (const i of shuffle(range(n * n))) { // clear plots while the "?" still has only one answer
      if (hide.size > by(L, [2, 4, 4, 6, 8, 10, 12])) break;
      if (hide.has(i)) continue;
      hide.add(i);
      if (all.some(x => x[t] !== g[t] && x.every((v, k) => hide.has(k) || v === g[k]))) hide.delete(i);
    }
    const s = sample(SHAPE_NAMES, n), c = sample(COLOR_NAMES, n), o = v => A.shapeIn(s[v], c[v]);
    const art = g.map((v, i) => { const x = (i % n) * 64, y = Math.floor(i / n) * 64; return `<rect x="${x + 3}" y="${y + 3}" width="58" height="58" rx="8" fill="${i === t ? '#FFF4D9' : '#E3F3DC'}" stroke="${INK}" stroke-width="${i === t ? 4 : 2}"/>` + (i === t ? text(x + 32, y + 34, 40, '?') : hide.has(i) ? '' : at(x + 9, y + 9, 46, o(v))); }).join('');
    return choice({ ask: 'Every row and column has one of each. What grows at “?”', share: 0.56, stage: svg(n * 64, n * 64, art) }, svg(100, 100, o(g[t])), range(n).filter(v => v !== g[t]).map(v => svg(100, 100, o(v))));
  }
  const crate = c => `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><rect x="12" y="40" width="76" height="48" rx="6" fill="${COLORS[c]}"/><path d="M8 40 20 18H80L92 40Z" fill="${COLORS[c]}"/><path d="M12 62H88" stroke-width="3"/><rect x="42" y="52" width="16" height="20" rx="4" fill="#fff"/></g>`;
  function treasureTags(L) {
    const n = by(L, [3, 3, 3, 4, 4, 5, 5]), k = by(L, [n, n, 1, 1, 1, 2, 2]);
    for (;;) {
      const cols = sample(COLOR_NAMES, n), t = ri(0, n - 1);
      const tags = range(n).map(() => ({ not: k === n ? L === 2 || Math.random() < 0.6 : Math.random() < 0.55, at: ri(0, n - 1) }));
      const fits = range(n).filter(x => tags.filter(g => (g.at === x) !== g.not).length === k);
      if (fits.length !== 1 || fits[0] !== t || new Set(tags.map(g => g.at + '' + g.not)).size < Math.min(n, L <= 2 ? 2 : 3)) continue;
      const art = tags.map((g, i) => at(0, i * 62, 60, crate(cols[i])) + text(76, i * 62 + 33, 31, `“It is ${g.not ? 'not ' : ''}in the ${cols[g.at]} box”`, INK, 'start')).join('');
      return choice({ ask: k === n ? 'Every box tells the truth. Where is the star?' : `Only ${k} of these ${k === 1 ? 'is' : 'are'} true. Where is the star?`, share: 0.55, stage: svg(570, n * 62, art) }, svg(100, 100, crate(cols[t])), cols.filter((_, i) => i !== t).map(c => svg(100, 100, crate(c))));
    }
  }
  function frogHops(L) {
    const n = by(L, [2, 2, 3, 3, 4, 3, 4]), big = by(L, [5, 9, 9, 25, 30, 12, 9]), unit = L === 7 ? 0.5 : 1;
    const minus = v => String(v).replace('-', '−');
    let at0, hops, end;
    do {
      at0 = (L === 6 ? ri(-9, 6) : ri(1, by(L, [9, 20, 30, 60, 90, 1, 20]))) * unit;
      hops = range(n).map(i => ri(1, big) * unit * (L === 1 ? 1 : i === 1 || Math.random() < 0.35 ? -1 : 1));
      end = hops.reduce((s, h) => s + h, at0);
    } while (L < 6 && hops.some((_, i) => hops.slice(0, i + 1).reduce((s, h) => s + h, at0) < 0) || end === at0);
    const pad = (x, s) => `<ellipse cx="${x}" cy="92" rx="38" ry="20" fill="#2FA866" stroke="${INK}" stroke-width="4"/>` + text(x, 94, 28, s, '#fff');
    const art = pad(44, minus(at0)) + hops.map((h, i) => `<path d="M${44 + i * 120} 66Q${104 + i * 120} 8 ${158 + i * 120} 62m-16-4 16 6 4-17" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + text(104 + i * 120, 16, 30, (h > 0 ? '+' : '−') + Math.abs(h)) + pad(164 + i * 120, i === n - 1 ? '?' : '')).join('');
    return choice({ ask: 'Where does the frog land?', stage: svg(n * 120 + 88, 116, art) }, label(minus(end)), nearby(end, 3, unit, L >= 6 ? -999 : 0).map(v => label(minus(v))));
  }
  const prime = v => { for (let i = 2; i * i <= v; i++) if (v % i === 0) return false; return v > 1; };
  function numberDetective(L) {
    const n = by(L, [4, 4, 5, 6, 6, 8, 8]), want = by(L, [1, 2, 2, 2, 3, 3, 3]), top = by(L, [20, 50, 60, 99, 99, 99, 99]);
    const digits = v => String(v).split('').reduce((s, d) => s + +d, 0);
    const clue = {
      odd: t => t % 2 ? ['is odd', v => v % 2 === 1] : ['is even', v => v % 2 === 0],
      more: t => { const x = Math.max(1, t - ri(1, 9)); return [`is more than ${x}`, v => v > x]; },
      less: t => { const x = t + ri(1, 9); return [`is less than ${x}`, v => v < x]; },
      ends: t => [`ends in ${t % 10}`, v => v % 10 === t % 10],
      times: t => { const m = shuffle([3, 4, 5, 6, 7, 8, 9]).find(x => t % x === 0); return m && [`is in the ${m} times table`, v => v % m === 0]; },
      sum: t => [`has digits that add up to ${digits(t)}`, v => digits(v) === digits(t)],
      prime: t => prime(t) ? ['is a prime number', prime] : ['is not a prime number', v => !prime(v)],
      square: t => Number.isInteger(Math.sqrt(t)) && ['is a square number', v => Number.isInteger(Math.sqrt(v))],
      factor: t => { const m = t * ri(2, 4); return t < 40 && [`divides exactly into ${m}`, v => m % v === 0]; }
    };
    const kinds = by(L, [['more', 'less'], ['odd', 'more', 'less'], ['odd', 'more', 'less', 'ends'], ['odd', 'more', 'less', 'times'], ['odd', 'more', 'less', 'times', 'sum'], ['odd', 'less', 'times', 'sum', 'prime'], ['more', 'less', 'times', 'sum', 'prime', 'square', 'factor']]);
    for (;;) {
      const all = sample(range(top).map(i => i + 1), n), t = all[0], cl = sample(kinds, want).map(k => clue[k](t));
      if (cl.some(c => !c)) continue;
      const left = c => all.filter(v => c.every(k => k[1](v))).length;
      if (left(cl) !== 1 || want > 1 && cl.some(c => left(cl.filter(k => k !== c)) === 1)) continue;
      return choice({ ask: 'Which number fits every clue?', stage: svg(560, want * 50 + 14, cl.map((c, i) => text(280, 32 + i * 50, 36, 'It ' + c[0])).join('')) }, label(t), all.slice(1).map(v => label(v)));
    }
  }
  function mirrorLake(L) {
    const n = by(L, [3, 3, 4, 4, 5, 5, 5]), k = L <= 2 ? 1 : L <= 5 ? 2 : 3, cols = sample(COLOR_NAMES, k).map(c => COLORS[c]);
    const flipV = g => g.slice().reverse(), flipH = g => g.map(r => r.slice().reverse()), id = g => JSON.stringify(g);
    let g; do g = range(n).map(() => range(n).map(() => Math.random() < 0.5 ? ri(1, k) : 0)); while (new Set([g, flipV(g), flipH(g), flipV(flipH(g))].map(id)).size < 4);
    const right = flipV(g), seen = new Set([id(right)]), wrong = [];
    const add = x => { if (wrong.length < 3 && !seen.has(id(x))) { seen.add(id(x)); wrong.push(x); } };
    const nudge = () => { const x = right.map(r => r.slice()), r = ri(0, n - 1), c = ri(0, n - 1); x[r][c] = pick(range(k + 1).filter(v => v !== x[r][c])); return x; };
    if (L <= 4) { add(g); add(flipH(right)); } else add(pick([g, flipH(right)]));
    while (wrong.length < 3) add(nudge());
    const u = 90 / n, tiles = x => x.map((r, i) => r.map((v, j) => `<rect x="${5 + j * u}" y="${5 + i * u}" width="${u}" height="${u}" fill="${v ? cols[v - 1] : '#fff'}" stroke="${INK}" stroke-width="2"/>`).join('')).join('');
    const stage = svg(230, 146, `<g transform="translate(65 0)">${tiles(g)}</g><rect x="0" y="100" width="230" height="46" rx="8" fill="#8CC8F2"/><path d="M12 116q10-8 20 0t20 0M176 116q10-8 20 0t20 0M30 134q10-8 20 0M180 134q10-8 20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + text(115, 124, 34, '?'));
    return choice({ ask: 'What does it look like in the lake?', corner: true, stage }, svg(100, 100, tiles(right)), wrong.map(x => svg(100, 100, tiles(x))));
  }
  function skyline(L) {
    const n = by(L, [2, 3, 3, 3, 4, 4, 4]), top = by(L, [3, 3, 4, 4, 4, 5, 5]), side = L >= 4 ? pick(['front', 'left', 'right']) : 'front';
    let g, v;
    do {
      g = range(n).map(() => range(n).map(() => ri(L >= 3 ? 0 : 1, top)));
      const rows = g.map(r => Math.max(...r)), cols = range(n).map(c => Math.max(...g.map(r => r[c])));
      v = side === 'front' ? cols : side === 'left' ? rows : rows.slice().reverse(); // what is on the viewer's left comes first
    } while (new Set(v).size < 2);
    const seen = new Set([v.join()]), wrong = [], add = x => { if (wrong.length < 3 && !seen.has(x.join())) { seen.add(x.join()); wrong.push(x); } };
    add(v.slice().reverse());
    while (wrong.length < 3) { const x = v.slice(), i = ri(0, n - 1); x[i] = Math.max(1, Math.min(top, x[i] + pick([-1, 1]))); add(Math.random() < 0.3 ? shuffle(x) : x); }
    const u = 40, S = n * u, shade = ['#fff', '#DCE8F8', '#B9D2F3', '#92B8EC', '#6A9BE2', '#4A80D0'];
    const map = g.map((r, i) => r.map((h, j) => `<rect x="${60 + j * u}" y="${6 + i * u}" width="${u}" height="${u}" fill="${shade[h]}" stroke="${INK}" stroke-width="2.5"/>` + text(60 + j * u + u / 2, 7 + i * u + u / 2, 24, h)).join('')).join('');
    const eye = { front: [60 + S / 2, S + 36, 0], left: [28, 6 + S / 2, 90], right: [S + 92, 6 + S / 2, -90] }[side];
    const looker = `<g transform="translate(${eye[0]} ${eye[1]}) rotate(${eye[2]})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M0-26 14-8H-14Z" fill="#FF7A4D"/><path d="M-20 8Q0-10 20 8 0 26-20 8Z" fill="#fff"/><circle cy="8" r="6" fill="${INK}"/></g>`;
    const city = x => { const w = 88 / n, h = 86 / top; return svg(100, 100, x.map((a, i) => range(a).map(z => `<rect x="${6 + i * w}" y="${93 - (z + 1) * h}" width="${w}" height="${h}" fill="#6A9BE2" stroke="${INK}" stroke-width="2.5"/>`).join('')).join('') + `<path d="M2 93H98" stroke="${INK}" stroke-width="4"/>`); };
    return choice({ ask: 'The map shows how tall each tower is. What does the eye see?', corner: true, share: 0.5, stage: svg(S + 120, S + 66, map + looker) }, city(v), wrong.map(city));
  }

  /* ---------- HANDS-ON GAMES: tapping changes the board until it is solved ----------
     kind 'do' adds: state, face(i, state) -> svg, press(i, state) -> false to ignore or 'miss',
     done(state), scene(state) -> stage svg (optional), max taps, misses allowed.
     answer is one list of taps that solves it. */
  const hands = q => { q.kind = 'do'; q.opts = range(q.size).map(i => q.face(i, q.state)); if (q.scene) q.stage = q.scene(q.state); return q; };

  function tidyUp(L) {
    const n = by(L, [6, 8, 9, 12, 12, 16, 20]);
    for (;;) {
      const cols = sample(COLOR_NAMES, 3), shapes = sample(SHAPE_NAMES, 3), c = cols[0], s = shapes[0], one = { cross: 'plus', hex: 'hexagon', bolt: 'lightning bolt' }[s] || s;
      const all = range(n).map(() => [pick(shapes), Math.random() < 0.4 ? c : pick(cols)]), isC = x => x[1] === c, isS = x => x[0] === s;
      const [ask, rule] = by(L, [
        [`Clear away everything ${c}`, isC], [`Clear away every ${one}`, isS], [`Clear away everything that is not ${c}`, x => !isC(x)],
        [`Clear away everything ${c}, but keep each ${one}`, x => isC(x) && !isS(x)], [`Keep only what is ${c} or a ${one}`, x => !isC(x) && !isS(x)],
        [`Keep only each ${c} ${one}`, x => !(isC(x) && isS(x))], [`Clear what is ${c} or a ${one}, but not both`, x => isC(x) !== isS(x)]
      ]);
      const answer = range(n).filter(i => rule(all[i]));
      if (answer.length < 2 || answer.length > Math.min(n - 1, 9)) continue;
      return hands({ ask, size: n, answer, state: range(n).map(() => 1), max: 99, misses: 0,
        face: (i, st) => svg(100, 100, st[i] ? A.shapeIn(all[i][0], all[i][1]) : ''),
        press: (i, st) => { if (!st[i]) return false; if (!answer.includes(i)) return 'miss'; st[i] = 0; },
        done: st => answer.every(i => !st[i]) });
    }
  }
  function pairUp(L) {
    const p = by(L, [2, 3, 4, 5, 6, 6, 8]), n = p * 2, cols = by(L, [2, 3, 4, 5, 4, 4, 4]);
    const kinds = L >= 6 ? motes(p, { color: pick(MOTE.color) }).map(A.moteIn) : sample(SHAPE_NAMES, p).map((s, i) => A.shapeIn(s, COLOR_NAMES[i % 5]));
    const deck = shuffle(range(n).map(i => i >> 1)), back = `<rect x="6" y="6" width="88" height="88" rx="14" fill="#19B394" stroke="${INK}" stroke-width="4"/><path d="M50 26 74 50 50 74 26 50Z" fill="#FFC21A" stroke="${INK}" stroke-width="4"/>`;
    const art = svg(cols * 110, n / cols * 110, deck.map((k, i) => at((i % cols) * 110 + 5, Math.floor(i / cols) * 110 + 5, 100, kinds[k])).join(''));
    return hands({ ask: 'Flip the cards and find every pair', cols, size: n, answer: [].concat(...range(p).map(k => range(n).filter(i => deck[i] === k))),
      intro: { ask: 'Remember where the pairs are', art, ms: 1500 + n * 450 }, state: { up: [], found: [] }, max: 99, misses: by(L, [2, 2, 3, 3, 4, 4, 5]),
      face: (i, st) => svg(100, 100, st.up.includes(i) || st.found.includes(i) ? kinds[deck[i]] : back),
      press: (i, st) => {
        if (st.up.length === 2) st.up = [];
        if (st.up.includes(i) || st.found.includes(i)) return false;
        st.up.push(i);
        if (st.up.length < 2) return undefined;
        if (deck[st.up[0]] !== deck[st.up[1]]) return 'miss';
        st.found.push(...st.up); st.up = [];
      },
      done: st => st.found.length === n });
  }
  function lampLighter(L) {
    const [c, r, k] = by(L, [[4, 1, 1], [5, 1, 2], [3, 3, 1], [3, 3, 2], [3, 3, 3], [4, 3, 3], [4, 4, 4]]), n = c * r;
    const near = i => [i].concat(i % c ? [i - 1] : [], i % c < c - 1 ? [i + 1] : [], i >= c ? [i - c] : [], i < n - c ? [i + c] : []);
    const flip = (i, st) => near(i).forEach(j => { st[j] = !st[j]; }), state = range(n).map(() => true), answer = sample(range(n), k);
    answer.forEach(i => flip(i, state));
    if (state.every(Boolean)) return lampLighter(L);
    const lamp = on => `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M50 10A28 28 0 0 1 64 62V70H36V62A28 28 0 0 1 50 10Z" fill="${on ? '#FFC21A' : '#8B95A7'}"/><path d="M38 78H62M42 87H58" stroke-linecap="round"/></g>`;
    return hands({ ask: 'Each tap switches a lamp and its neighbors. Light them all', cols: c, size: n, answer, state, max: 14 + k * 4,
      face: (i, st) => svg(100, 100, lamp(st[i])), press: flip, done: st => st.every(Boolean) });
  }
  function fairShare(L) {
    const n = by(L, [3, 4, 4, 5, 6, 6, 7]), top = by(L, [6, 9, 15, 20, 25, 40, 60]);
    for (;;) {
      const v = range(n).map(() => ri(1, top)), blue = sample(range(n), Math.max(1, Math.floor(n / 2))), red = range(n).filter(i => !blue.includes(i));
      const sum = list => list.reduce((s, i) => s + v[i], 0);
      v[red[0]] = sum(blue) - sum(red.slice(1));
      if (v[red[0]] < 1 || v[red[0]] > top * 1.5) continue;
      const names = range(n).map(() => pick(SNACK_NAMES)), left = st => range(n).filter(i => !st[i]), right = st => range(n).filter(i => st[i]);
      const plate = (x, fill, t) => `<ellipse cx="${x}" cy="58" rx="98" ry="42" fill="${fill}" stroke="${INK}" stroke-width="5"/>` + text(x, 60, 52, t);
      return hands({ ask: 'Move snacks until both plates have the same total', corner: true, size: n, answer: blue, state: range(n).map(() => 0), max: 12 + n * 3,
        scene: st => svg(500, 116, plate(110, '#FF9B78', sum(left(st))) + text(250, 60, 48, sum(left(st)) === sum(right(st)) ? '=' : '≠') + plate(390, '#8DBBFF', sum(right(st)))),
        face: (i, st) => svg(100, 100, `<rect width="100" height="100" rx="12" fill="${st[i] ? '#8DBBFF' : '#FF9B78'}"/>` + at(27, 4, 48, A.snackIn(names[i])) + text(50, 77, 36, v[i])),
        press: (i, st) => { st[i] = st[i] ? 0 : 1; }, done: st => sum(left(st)) === sum(right(st)) });
    }
  }
  function quiltTurn(L) {
    const [c, r, k] = by(L, [[2, 2, 1], [2, 2, 3], [3, 2, 3], [3, 3, 3], [3, 3, 5], [4, 3, 5], [4, 4, 6]]), n = c * r;
    const [a, b] = sample(COLOR_NAMES, 2).map(x => COLORS[x]), want = range(n).map(() => ri(0, 3)), state = want.slice();
    const answer = [].concat(...sample(range(n), k).map(i => { const t = ri(1, L <= 2 ? 2 : 3); state[i] = (want[i] + 4 - t) % 4; return range(t).map(() => i); }));
    const patch = t => `<g transform="rotate(${t * 90} 50 50)" stroke="${INK}" stroke-width="3"><rect width="100" height="100" fill="${b}"/><path d="M0 0H100L0 100Z" fill="${a}"/><circle cx="26" cy="26" r="11" fill="#fff"/></g>`;
    return hands({ ask: 'Tap patches to turn them until they match the quilt', corner: true, cols: c, size: n, answer, state, max: 30 + k * 4, share: 0.4,
      scene: () => svg(c * 100, r * 100, want.map((t, i) => at((i % c) * 100, Math.floor(i / c) * 100, 100, patch(t))).join('')),
      face: (i, st) => svg(100, 100, patch(st[i])), press: (i, st) => { st[i] = (st[i] + 1) % 4; }, done: st => st.every((t, i) => t === want[i]) });
  }

  /* ---------- FIVE MORE: reactions, numbers, weights, time and layers ---------- */
  /* kind 'time': a light runs along `path`; tap the answer while the light is on it. */
  function cometCatch(L) {
    const [n, cols] = by(L, [[5, 0], [6, 0], [8, 4], [8, 4], [9, 3], [12, 4], [12, 4]]), t = ri(0, n - 1), color = pick(COLOR_NAMES);
    let path = range(n);
    if (L === 3 || L === 4) path = [0, 1, 2, 3, 7, 6, 5, 4]; // round the edge
    if (L >= 5) path = shuffle(path); // hops about, so nobody can count it in
    const planet = c => svg(100, 100, `<circle cx="50" cy="50" r="28" fill="${c}" stroke="${INK}" stroke-width="5"/><ellipse cx="50" cy="50" rx="44" ry="11" fill="none" stroke="${INK}" stroke-width="5" transform="rotate(-18 50 50)"/>`);
    return { ask: `Tap the ${color} planet when the comet lands on it`, kind: 'time', skin: 'orbit', cols, opts: range(n).map(i => planet(i === t ? COLORS[color] : '#DAD9E3')), answer: [t], path, ms: by(L, [800, 700, 600, 520, 620, 540, 460]), laps: 3 };
  }
  function lockerCodes(L) {
    const n = by(L, [1, 2, 2, 3, 3, 4, 4]), d = by(L, [3, 2, 3, 3, 4, 4, 5]), cols = sample(COLOR_NAMES, n), codes = [];
    while (codes.length < n) { const c = range(d).map(() => ri(0, 9)).join(''); if (!codes.includes(c) && new Set(c).size > 1) codes.push(c); }
    const door = (c, s) => `<g stroke="${INK}" stroke-width="4"><rect x="4" y="4" width="132" height="142" rx="10" fill="${COLORS[c]}"/><path d="M30 24H110M30 38H110" stroke-linecap="round"/><rect x="14" y="58" width="112" height="46" rx="8" fill="#fff"/><circle cx="118" cy="124" r="7" fill="#fff"/></g>` + text(70, 82, 34, s);
    const i = ri(0, n - 1), right = codes[i], wrong = new Set(shuffle(codes.filter(c => c !== right)).slice(0, 2));
    while (wrong.size < 3) { // near misses: two digits swapped, or one digit off
      const x = right.split(''), a = ri(0, d - 1), b = ri(0, d - 1);
      if (Math.random() < 0.5) [x[a], x[b]] = [x[b], x[a]]; else x[a] = String((+x[a] + ri(1, 9)) % 10);
      if (x.join('') !== right) wrong.add(x.join(''));
    }
    const art = svg(n * 150 - 10, 150, codes.map((c, j) => `<g transform="translate(${j * 150} 0)">${door(cols[j], c)}</g>`).join(''));
    return choice({ ask: 'Which code opens this locker?', stage: svg(140, 150, door(cols[i], '?')), intro: { ask: n > 1 ? 'Remember every locker’s code' : 'Remember the code', art, ms: 1200 + n * d * 420 } }, label(right), [...wrong].map(w => label(w)));
  }
  function raftCrossing(L) {
    const k = by(L, [2, 2, 2, 3, 3, 3, 4]), n = by(L, [3, 3, 4, 4, 4, 5, 5]), top = by(L, [9, 15, 20, 20, 30, 40, 50]), sum = a => a.reduce((x, y) => x + y, 0);
    for (;;) {
      const crews = range(n).map(() => range(k).map(() => ri(1, top))).sort((a, b) => sum(b) - sum(a)), over = ri(1, n - 2), best = crews[over], limit = sum(best) + ri(0, 2);
      if (new Set(crews.map(sum)).size < n || sum(crews[over - 1]) <= limit || sum(crews[0]) - sum(crews[n - 1]) > top) continue;
      const who = motes(k), o = c => svg(k * 74, 104, c.map((w, i) => at(i * 74 + 6, 0, 62, A.moteIn(who[i])) + text(i * 74 + 37, 84, 34, w)).join(''));
      const raft = svg(360, 104, `<path d="M0 74q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V104H0Z" fill="#8CC8F2"/><rect x="60" y="48" width="240" height="24" rx="12" fill="#C98A4B" stroke="${INK}" stroke-width="4"/>` + text(180, 24, 34, `Holds ${limit}`));
      return choice({ ask: 'Which is the heaviest crew that will not sink the raft?', corner: true, stage: raft }, o(best), crews.filter(c => c !== best).map(o));
    }
  }
  function busStop(L) {
    const step = by(L, [60, 30, 15, 5, 5, 5, 1]), n = by(L, [3, 3, 4, 4, 3, 4, 4]), cols = sample(COLOR_NAMES, n), show = t => `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, '0')}`;
    const now = ri(2 * 60 / step, 8 * 60 / step) * step, reach = by(L, [3, 5, 6, 12, 10, 24, 110]), times = new Set();
    while (times.size < n) { const t = now + ri(L === 1 ? 1 : -Math.min(reach, Math.floor(60 / step)), reach) * step; if (t !== now && (times.size || t > now)) times.add(t); }
    const list = [...times], later = list.filter(t => t > now), next = Math.min(...later);
    const hand = (a, len, w) => `<path d="M100 100L${(100 + len * Math.sin(a)).toFixed(1)} ${(100 - len * Math.cos(a)).toFixed(1)}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
    const face = `<circle cx="100" cy="100" r="94" fill="#fff" stroke="${INK}" stroke-width="7"/>` + range(60).map(i => `<path d="M100 10v${i % 5 ? 4 : 8}" stroke="${INK}" stroke-width="${i % 5 ? 1.5 : 3}" transform="rotate(${i * 6} 100 100)"/>`).join('') + range(12).map(i => text(+(100 + 70 * Math.sin((i + 1) * Math.PI / 6)).toFixed(1), +(101 - 70 * Math.cos((i + 1) * Math.PI / 6)).toFixed(1), 22, i + 1)).join('') + hand(now / 720 * 2 * Math.PI, 40, 10) + hand(now % 60 / 60 * 2 * Math.PI, 60, 6);
    const bus = (t, i, s) => `<g stroke="${INK}" stroke-width="4"><rect x="6" y="10" width="148" height="62" rx="12" fill="${COLORS[cols[i]]}"/><circle cx="40" cy="74" r="11" fill="#fff"/><circle cx="120" cy="74" r="11" fill="#fff"/><rect x="26" y="20" width="108" height="36" rx="7" fill="#fff"/></g>` + text(80, 39, 30, s);
    if (L <= 4) {
      const o = t => svg(160, 90, bus(t, list.indexOf(t), show(t)));
      return choice({ ask: 'Look at the clock. Which bus leaves next?', corner: true, stage: svg(200, 200, face) }, o(next), list.filter(t => t !== next).map(o));
    }
    const goal = L === 5 ? next : pick(later), wait = goal - now;
    const stage = svg(560, 200, face + list.map((t, i) => `<g transform="translate(${220 + (i % 2) * 170} ${i < 2 ? 4 : 104})">${bus(t, i, show(t))}</g>`).join(''));
    return choice({ ask: `How many minutes until the ${cols[list.indexOf(goal)]} bus leaves?`, stage }, label(wait), nearby(wait, 3, step === 1 ? 1 : 5, 1).map(v => label(v)));
  }
  function stackedSheets(L) {
    const n = by(L, [3, 3, 3, 4, 4, 4, 5]), layers = L >= 6 ? 3 : 2, c = COLORS[pick(COLOR_NAMES)], fill = by(L, [0.25, 0.33, 0.4, 0.3, 0.38, 0.25, 0.25]);
    let sheets, right;
    do { sheets = range(layers).map(() => range(n * n).map(() => Math.random() < fill ? 1 : 0)); right = range(n * n).map(i => sheets.some(s => s[i]) ? 1 : 0); }
    while (sheets.some(s => s.join() === right.join() || !s.includes(1)) || !right.includes(0));
    const u = 90 / n, draw = g => g.map((v, i) => `<rect x="${5 + (i % n) * u}" y="${5 + Math.floor(i / n) * u}" width="${u}" height="${u}" fill="${v ? c : '#fff'}" stroke="${INK}" stroke-width="2"/>`).join('');
    const seen = new Set([right.join()]), wrong = [];
    while (wrong.length < 3) { const x = right.slice(); range(L <= 2 ? 2 : 1).forEach(() => { const i = ri(0, n * n - 1); x[i] = x[i] ? 0 : 1; }); if (!seen.has(x.join())) { seen.add(x.join()); wrong.push(x); } }
    const stage = svg(layers * 140 - 40, 100, sheets.map((s, i) => at(i * 140, 0, 100, draw(s)) + (i ? text(i * 140 - 20, 52, 40, '+') : '')).join(''));
    return choice({ ask: 'Put the clear sheets on top of each other. What do you see?', corner: true, stage }, svg(100, 100, draw(right)), wrong.map(x => svg(100, 100, draw(x))));
  }

  const SKILLS = [
    { id: 'spot', name: 'Spot', line: 'Sharp eyes, quick taps', color: '#FF7A4D', type: 'Hawk Eye', about: 'You notice what other people miss.' },
    { id: 'remember', name: 'Remember', line: 'Hold it in your head', color: '#B08CF5', type: 'Treasure Chest', about: 'What goes into your memory stays there.' },
    { id: 'reason', name: 'Reason', line: 'Follow the clues', color: '#2CC5A5', type: 'Clue Solver', about: 'You find the rule behind the puzzle.' },
    { id: 'count', name: 'Count', line: 'Numbers at speed', color: '#FFC21A', type: 'Number Engine', about: 'Numbers line up when you call them.' },
    { id: 'picture', name: 'Picture', line: 'Turn it in your mind', color: '#6AA8FF', type: 'Master Builder', about: 'You can turn whole shapes in your mind.' }
  ];
  /* pace = about how many seconds one answer takes, used to keep scores fair between games. */
  const GAMES = [
    { id: 'stray', skill: 'spot', name: 'Stray Mote', pace: 2.5, how: 'Every mote is the same except one. Tap it.', make: strayMote },
    { id: 'twins', skill: 'spot', name: 'Twin Hunt', pace: 4, how: 'Two motes look exactly alike. Tap both.', make: twinHunt },
    { id: 'crowd', skill: 'spot', name: 'Biggest Crowd', pace: 3.5, how: 'Tap the shape that appears most. Read carefully, because later on it asks for the least.', make: biggestCrowd },
    { id: 'fish', skill: 'spot', name: 'Fish Lane', pace: 2.5, how: 'Find the striped fish and tap the way it swims.', make: fishLane },
    { id: 'fence', skill: 'spot', name: 'Through the Fence', pace: 3.5, how: 'Someone is hiding behind the fence. Tap who it is.', make: throughTheFence },
    { id: 'lost', skill: 'spot', name: 'Lost and Found', pace: 5, how: 'Compare the two shelves. Tap what the bottom one is missing.', make: lostAndFound },
    { id: 'tidy', skill: 'spot', name: 'Tidy Up', pace: 5, how: 'Read the job, then tap things to clear them off the board.', make: tidyUp },
    { id: 'comet', skill: 'spot', name: 'Comet Catch', pace: 5, how: 'A comet hops from planet to planet. Tap the colored planet at the moment it lands there.', make: cometCatch },
    { id: 'echo', skill: 'remember', name: 'Echo Pads', pace: 6, how: 'Watch the pads light up, then tap them in the same order.', make: echoPads },
    { id: 'arrival', skill: 'remember', name: 'New Arrival', pace: 5.5, how: 'Remember the group. Then tap the mote who was not there.', make: newArrival },
    { id: 'lights', skill: 'remember', name: 'Night Lights', pace: 5, how: 'Some windows light up. When they go dark, tap the same ones.', make: nightLights },
    { id: 'wanted', skill: 'remember', name: 'Snack Orders', pace: 6, how: 'Remember which snack each mote wants.', make: whoWanted },
    { id: 'path', skill: 'remember', name: 'Secret Path', pace: 6, how: 'Watch the stones light up, then cross on them in the same order.', make: secretPath },
    { id: 'swap', skill: 'remember', name: 'Seat Swap', pace: 6.5, how: 'Remember the seats. Then tap the two motes who changed places.', make: seatSwap },
    { id: 'pairs', skill: 'remember', name: 'Pair Up', pace: 10, how: 'Look at the cards before they turn over. Then flip them two at a time to find the pairs.', make: pairUp },
    { id: 'locker', skill: 'remember', name: 'Locker Codes', pace: 6.5, how: 'Remember the code on each locker. Then pick the right one.', make: lockerCodes },
    { id: 'next', skill: 'reason', name: 'What’s Next?', pace: 4, how: 'Work out the pattern and tap what comes next.', make: whatsNext },
    { id: 'clues', skill: 'reason', name: 'Clue Club', pace: 5, how: 'Only one mote fits every clue. Tap it.', make: clueClub },
    { id: 'machine', skill: 'reason', name: 'Magic Machine', pace: 5.5, how: 'The machine always does the same thing. Tap what comes out last.', make: magicMachine },
    { id: 'finish', skill: 'reason', name: 'Finish Line', pace: 6, how: 'Use the clues to work out the race order.', make: finishLine },
    { id: 'garden', skill: 'reason', name: 'Square Garden', pace: 5.5, how: 'Every row and every column has one of each shape. Work out the marked plot.', make: squareGarden },
    { id: 'tags', skill: 'reason', name: 'Treasure Tags', pace: 7, how: 'Read what the boxes say, and check how many of them are true. Then find the star.', make: treasureTags },
    { id: 'lamps', skill: 'reason', name: 'Lamp Lighter', pace: 7, how: 'Tapping a lamp switches it and the lamps touching it. Get them all lit.', make: lampLighter },
    { id: 'raft', skill: 'reason', name: 'Raft Crossing', pace: 7, how: 'Add up each crew. Tap the heaviest one that the raft can still hold.', make: raftCrossing },
    { id: 'gap', skill: 'count', name: 'Gap Math', pace: 4, how: 'Tap the number that makes the sum true.', make: gapMath },
    { id: 'bite', skill: 'count', name: 'Big Bite', pace: 4, how: 'Tap the biggest value. Read carefully, because later on it asks for the smallest.', make: bigBite },
    { id: 'stall', skill: 'count', name: 'Snack Stall', pace: 5.5, how: 'Add up the price tags and tap the answer.', make: snackStall },
    { id: 'slice', skill: 'count', name: 'Slice It', pace: 4, how: 'Tap the pie that shows the same amount.', make: sliceIt },
    { id: 'hops', skill: 'count', name: 'Frog Hops', pace: 5, how: 'Follow the frog’s hops and tap the number where it lands.', make: frogHops },
    { id: 'detective', skill: 'count', name: 'Number Detective', pace: 5.5, how: 'Only one number fits every clue. Tap it.', make: numberDetective },
    { id: 'share', skill: 'count', name: 'Fair Share', pace: 8, how: 'Tap a snack to move it to the other plate. Make both totals equal.', make: fairShare },
    { id: 'bus', skill: 'count', name: 'Bus Stop', pace: 6, how: 'Read the clock and the bus times. Work out which bus is next, or how long to wait.', make: busStop },
    { id: 'turned', skill: 'picture', name: 'Same But Turned', pace: 5, how: 'Find the same shape after a turn. Look out for mirror images.', make: sameButTurned },
    { id: 'fold', skill: 'picture', name: 'Fold and Poke', pace: 7, how: 'Follow the red arrows to fold the paper. It gets poked. Picture it opened out again.', make: foldAndPoke },
    { id: 'bird', skill: 'picture', name: 'Bird’s-Eye View', pace: 5.5, how: 'Picture the blocks from straight above and tap the matching view.', make: birdsEye },
    { id: 'robot', skill: 'picture', name: 'Robot Route', pace: 5.5, how: 'Follow the arrows in your head. Tap the square where the robot stops.', make: robotRoute },
    { id: 'lake', skill: 'picture', name: 'Mirror Lake', pace: 5, how: 'Picture the pattern upside down in the water. Tap its reflection.', make: mirrorLake },
    { id: 'skyline', skill: 'picture', name: 'Skyline', pace: 6, how: 'Read the tower heights on the map. Tap what you would see from the eye.', make: skyline },
    { id: 'quilt', skill: 'picture', name: 'Quilt Turn', pace: 8, how: 'Each tap turns a patch. Make your quilt match the picture.', make: quiltTurn },
    { id: 'sheets', skill: 'picture', name: 'Stacked Sheets', pace: 6, how: 'Picture the clear sheets stacked together. Tap what you would see.', make: stackedSheets }
  ];
  /* The difficulty ranks: one bird for each level. */
  const RANKS = ['Egg', 'Hatchling', 'Fledgling', 'Flyer', 'Swift', 'Hawk', 'Phoenix'];
  // Shared with more.js.
  const kit = { ri, pick, shuffle, sample, range, by, choice, label, nearby, motes, newMote, changed, norm, turn, flip, poly, canon, polyArt, hands, birdsEye };
  window.Games = { SKILLS, GAMES, RANKS, pick, shuffle, sample, range, kit };
})();
