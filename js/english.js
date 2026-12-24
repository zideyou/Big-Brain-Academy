/* Thunk! the English option. The rules of twenty games stay the same, but students read English to play them.
   English.words(keys, own) gathers the chosen lessons; English.games(words, extra) returns those twenty games,
   in the same shape as Games.GAMES. Word lists are in words.js. */
(function () {
  'use strict';
  const A = window.Art, G = window.Games, W = window.WordLists;
  const { INK, COLORS, COLOR_NAMES, svg, at, text } = A;
  const { ri, pick, shuffle, sample, range, by, choice, label, nearby, motes, hands, ANIMAL_NAMES, animalIn } = G.kit;
  const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const plain = s => s.toLowerCase().replace(/[^a-z]/g, '');

  /* ---------- word lists ----------
     A list is text: a line "# 5 | My Family" starts a lesson, and every other line is "word = clue". */
  function parse(text) {
    const words = [], bad = [];
    text.split('\n').forEach((line, i) => {
      if (!line.trim()) return;
      const m = line.match(/^\s*(.+?)\s*[=\t]\s*(\S.*?)\s*$/);
      if (m) words.push([m[1], m[2]]); else bad.push(i + 1);
    });
    return { words, bad };
  }
  const books = W.books.map(b => {
    const lessons = b.text.trim().split(/^# /m).slice(1).map(part => {
      const cut = part.indexOf('\n'), [no, title] = part.slice(0, cut).split(' | ');
      return { key: b.id + '/' + no.trim(), no: no.trim(), title: (title || '').trim(), words: parse(part.slice(cut)).words };
    });
    return { id: b.id, name: b.name, unit: b.unit, lessons };
  });
  const lessonOf = {}; books.forEach(b => b.lessons.forEach(l => { lessonOf[l.key] = Object.assign(l, { book: b }); }));

  /* Words that mean nearly the same are never offered as right and wrong answers to one question. */
  const alike = {}; W.alike.trim().split('\n').forEach((line, i) => line.split(',').forEach(w => { (alike[plain(w)] = alike[plain(w)] || []).push(i); }));
  /* A sentence with the word left out. The clue is used if it has one, and a teacher's own word may only have its clue. */
  const gaps = {}; W.gaps.trim().split('\n').forEach(line => { const cut = line.indexOf(' = '), [w, sense] = line.slice(0, cut).split(' | '); (gaps[w] = gaps[w] || []).push({ sense, line: line.slice(cut + 3) }); });
  function sentence(w, c) {
    const a = gaps[w] || [], own = a.find(g => g.sense && c.startsWith(g.sense)), any = a.find(g => !g.sense);
    return own ? own.line : c.includes('___') ? c : any ? any.line : '___ = ' + c;
  }
  function entry([w, c]) {
    const n = plain(w);
    return { w, c, n, like: alike[n] || [], says: new Set(c.toLowerCase().split(/[^a-z]+/).filter(x => x.length > 3)), single: /^[A-Za-z]+$/.test(w) };
  }
  const starts = (a, b) => a.length > 2 && b.startsWith(a);
  const clash = (a, b) => a.n === b.n || a.c === b.c || starts(a.n, b.n) || starts(b.n, a.n) || a.like.some(x => b.like.includes(x)) || a.says.has(b.n) || b.says.has(a.n);
  function unique(list) { const seen = new Set(); return list.map(entry).filter(e => { const k = e.w + '|' + e.c; return !seen.has(k) && seen.add(k); }); }
  /* own: the teacher's lists, [{ id, name, words }] */
  const lessonWords = (key, own) => key.startsWith('own/') ? ((own || []).find(o => 'own/' + o.id === key) || { words: [] }).words : lessonOf[key] ? lessonOf[key].words : [];
  const words = (keys, own) => unique([].concat(...keys.map(k => lessonWords(k, own))));
  /* When the chosen lessons are too short for a question, wrong answers can come from the rest of the same books. */
  function extra(keys) {
    const ids = new Set(keys.map(k => k.split('/')[0])), from = books.filter(b => ids.has(b.id));
    return unique([].concat(...(from.length ? from : books.slice(0, 1)).map(b => [].concat(...b.lessons.map(l => l.words)))));
  }

  /* ---------- wrong spellings ---------- */
  const known = new Set(W.real.trim().split(/\s+/)); books.forEach(b => b.lessons.forEach(l => l.words.forEach(w => (w[0] + ' ' + w[1]).toLowerCase().split(/[^a-z]+/).forEach(x => known.add(x)))));
  const VOWELS = 'aeiou';
  function slips(word, sly) {
    const out = new Set(), put = (i, n, s) => out.add(word.slice(0, i) + s + word.slice(i + n)), low = word.toLowerCase();
    for (let i = 1; i < word.length; i++) {
      const c = low[i], d = low[i + 1];
      if (sly) {
        if (VOWELS.includes(c)) for (const v of VOWELS) if (v !== c) put(i, 1, v);
        if (d && c === d) put(i, 2, c); else if (!VOWELS.includes(c) && 'lmnprst'.includes(c) && VOWELS.includes(low[i - 1])) put(i, 1, c + c);
        if (c === 'c' && d === 'k') put(i, 2, 'k');
        if (c === 'e' && !d) put(i, 1, '');
      } else {
        if (d && c !== d) put(i, 2, d + c);
        if (d && word.length > 4) put(i, 1, '');
      }
    }
    return [...out].filter(x => !known.has(x.toLowerCase()));
  }
  const misspell = (word, sly) => { const a = slips(word, sly); return pick(a.length ? a : slips(word, !sly).concat(word + word.slice(-1))); };

  /* ---------- drawing words ---------- */
  /* About how wide a line is, compared with the height of its letters. */
  const wide = str => [...str].reduce((n, c) => n + (/[mwMW_@%]/.test(c) ? 0.92 : /[iljI.,:;!'| ]/.test(c) ? 0.36 : /[A-Z]/.test(c) ? 0.72 : 0.6), 0);
  function wrap(str, max) {
    const lines = [''];
    str.split(' ').forEach(w => { const last = lines[lines.length - 1], both = last ? last + ' ' + w : w; if (last && wide(both) > max) lines.push(w); else lines[lines.length - 1] = both; });
    return lines;
  }
  /* str as large as it goes inside a w by h box centered on x, y */
  function fit(x, y, w, h, size, str, fill) {
    let lines;
    for (; ; size -= 1) { lines = wrap(str, w / size); if (size <= 8 || lines.length * size * 1.15 <= h && Math.max(...lines.map(wide)) * size <= w) break; }
    return lines.map((l, i) => text(x, +(y + 1 + (i - (lines.length - 1) / 2) * size * 1.15).toFixed(1), size, l, fill)).join('');
  }
  const wordCard = w => svg(200, 84, fit(100, 42, 190, 78, 44, w));
  const clueCard = c => svg(300, 130, fit(150, 65, 288, 124, 34, c));
  function clueSign(c) { const n = wrap(c, 15).length, h = n * 50 + 30; return svg(660, h, `<rect x="3" y="3" width="654" height="${h - 6}" rx="22" fill="#FFF4D9" ${S}/>` + fit(330, h / 2, 630, h - 20, 42, c)); }
  const mote = () => A.moteIn(motes(1, { top: 'bare', mark: 'plain' })[0]);

  function games(pool, spare) {
    const used = new Map();
    /* Every word comes up before any word comes back. */
    function targets(ok) { const a = pool.filter(ok); return a.length ? a : spare.filter(ok).length ? spare.filter(ok) : pool; }
    function target(ok) {
      const a = targets(ok || (() => true)), least = Math.min(...a.map(e => used.get(e.n) || 0)), t = pick(a.filter(e => (used.get(e.n) || 0) === least));
      used.set(t.n, least + 1); return t;
    }
    /* n more words to go with t. fits(t, e) says whether e can stand beside it; with strict, the new words must fit each other too. */
    function more(t, n, ok, fits, near, strict) {
      const among = strict ? fits : (a, b) => a.n !== b.n && a.c !== b.c;
      const out = [], add = list => list.forEach(e => { if (out.length < n && ok(e) && fits(t, e) && out.every(x => among(x, e))) out.push(e); });
      const close = e => (e.n[0] === t.n[0] ? 2 : 0) + (e.n.slice(-1) === t.n.slice(-1) ? 1 : 0) - Math.abs(e.n.length - t.n.length) / 3;
      let own = shuffle(pool); if (near) own = own.map(e => [close(e) + Math.random(), e]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
      add(own); if (out.length < n) add(shuffle(spare)); return out;
    }
    const all = () => true, apart = (a, b) => !clash(a, b), differ = (a, b) => a.n !== b.n;
    const single = (a, b) => e => e.single && e.n.length >= a && e.n.length <= b;

    /* ---------- SPOT ---------- */
    function burrowPop(L) {
      const n = by(L, [4, 5, 6, 6, 8, 9, 9]), k = by(L, [1, 2, 2, 3, 3, 3, 4]), up = by(L, [2, 2, 2, 3, 3, 3, 3]);
      const t = target(e => e.w.length < 12), wrong = more(t, by(L, [2, 3, 4, 4, 5, 6, 6]), e => e.w.length < 12, apart, L >= 5), who = motes(n, { top: 'bare', mark: 'plain' });
      const answer = sample(range(n), k); let left = []; const next = () => { if (!left.length) left = shuffle(wrong); return left.pop(); };
      const item = range(n).map(i => answer.includes(i) ? t : next());
      const path = []; for (let lap = 0; lap < 3; lap++) { const o = shuffle(range(n)); while (o.length) path.push(o.splice(0, up)); }
      const hole = i => svg(150, 100, `<ellipse cx="75" cy="86" rx="68" ry="11" fill="#5B4230"/><g class="popper">${at(49, 46, 52, A.moteIn(who[i]))}<rect x="4" y="5" width="142" height="48" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>${fit(75, 29, 134, 42, 32, item[i].w)}</g><path d="M4 86Q75 106 146 86V100H4Z" fill="#8CCB6B" stroke="${INK}" stroke-width="3"/>`);
      return { ask: `Tap ${k === 1 ? 'the mote' : k === 2 ? 'both motes' : 'all ' + k + ' motes'} with the word for this clue`, kind: 'pop', skin: 'burrow', share: 0.27, stage: clueSign(t.c), opts: range(n).map(hole), answer, path, ms: by(L, [3400, 3200, 3000, 3000, 2700, 2400, 2100]) };
    }
    function slowReveal(L) {
      const t = target(e => e.w.length < 13), wrong = more(t, by(L, [2, 2, 3, 3, 4, 5, 5]), all, apart, L >= 4), chars = [...t.w], n = chars.length;
      const secs = Math.min(12, 2 + n * by(L, [0.8, 0.8, 0.9, 1, 1, 1.1, 1.2])), order = L <= 2 ? range(n) : shuffle(range(n)), wide = Math.max(200, n * 48 + 12);
      const tile = (c, i) => c === ' ' ? '' : `<rect x="${i * 48 + 8}" y="6" width="44" height="64" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/>${text(i * 48 + 30, 40, 42, c)}<rect class="peel" style="animation-delay:${((order.indexOf(i) + 0.5) / n * secs).toFixed(2)}s" x="${i * 48 + 8}" y="6" width="44" height="64" rx="8" fill="#4F709F" stroke="${INK}" stroke-width="3"/>`;
      return choice({ ask: 'What does this word mean? Answer as soon as you know', share: 0.24, stage: svg(wide, 76, `<g transform="translate(${(wide - n * 48 - 12) / 2} 0)">${chars.map(tile).join('')}</g>`) }, clueCard(t.c), wrong.map(e => clueCard(e.c)));
    }

    /* ---------- REMEMBER ---------- */
    function pairUp(L) {
      const short = e => e.c.length <= 46 && e.w.length < 14, t = target(short), list = [t].concat(more(t, by(L, [2, 3, 3, 4, 4, 5, 5]) - 1, short, apart, L >= 6, true)), p = list.length, n = p * 2;
      const deck = shuffle(range(n)), tint = L <= 4 ? ['#19B394', '#6AA8FF'] : ['#19B394', '#19B394']; // easier levels show which cards are words
      const face = i => { const e = list[deck[i] >> 1], clue = deck[i] % 2; return `<rect x="3" y="3" width="194" height="124" rx="16" fill="${clue ? '#fff' : '#FFE08A'}" stroke="${INK}" stroke-width="3"/>` + fit(100, 65, 180, 112, clue ? 26 : 36, clue ? e.c : e.w); };
      const back = i => `<rect x="6" y="6" width="188" height="118" rx="16" fill="${tint[deck[i] % 2]}" stroke="${INK}" stroke-width="4"/><path d="M100 36 130 65 100 94 70 65Z" fill="#FFC21A" stroke="${INK}" stroke-width="4"/>`;
      return hands({ ask: 'Match each word with its clue', size: n, answer: [].concat(...range(p).map(k => range(n).filter(i => deck[i] >> 1 === k))),
        intro: { ask: 'Remember where the words and clues are', opts: range(n).map(i => svg(200, 130, face(i))), ms: 2500 + n * 900 }, state: { up: [], found: [] }, max: 99, misses: by(L, [2, 2, 2, 3, 3, 4, 4]),
        face: (i, st) => svg(200, 130, st.up.includes(i) || st.found.includes(i) ? face(i) : back(i)),
        press: (i, st) => {
          if (st.up.length === 2) st.up = [];
          if (st.up.includes(i) || st.found.includes(i)) return false;
          st.up.push(i);
          if (st.up.length < 2) return undefined;
          if (deck[st.up[0]] >> 1 !== deck[st.up[1]] >> 1) return 'miss';
          st.found.push(...st.up); st.up = [];
        },
        done: st => st.found.length === n });
    }
    function quickGlance(L) {
      const long = by(L, [4, 5, 6, 7, 8, 10, 12]), t = target(single(3, long)), word = t.single ? t.w : t.n, letters = [...new Set(word)];
      const decoys = sample([...'abcdefghijklmnoprstuvwy'].filter(c => !letters.includes(c) && !letters.includes(c.toUpperCase())), by(L, [2, 3, 4, 4, 5, 5, 6])), keys = shuffle(letters.concat(decoys)), room = Math.round(Math.max(300, wide(word) * 92 + 30));
      return { ask: 'Spell the word you saw. Tap the letters in order', kind: 'order', keys, share: 0.2, stage: clueSign(t.c), opts: keys.map(c => svg(100, 100, text(50, 53, 72, c))), answer: [...word].map(c => keys.indexOf(c)),
        intro: { ask: 'Quick, look!', art: svg(room, 110, text(room / 2, 57, 88, word)), ms: by(L, [2200, 2000, 1800, 1700, 1600, 1500, 1400]) } };
    }
    function newArrival(L) {
      const t = target(), old = more(t, by(L, [2, 3, 4, 5, 6, 7, 8]), all, differ, L >= 5), n = old.length, across = n > 4 ? 3 : n > 2 ? 2 : 1;
      const art = svg(across * 220, Math.ceil(n / across) * 100, old.map((e, i) => `<g transform="translate(${i % across * 220 + 8} ${Math.floor(i / across) * 100 + 6})"><rect x="2" y="2" width="200" height="84" rx="14" fill="#fff" stroke="${INK}" stroke-width="3"/>${fit(102, 44, 186, 76, 42, e.w)}</g>`).join(''));
      return choice({ ask: 'Which word is new?', intro: { ask: 'Read and remember these words', art, ms: 1500 + n * 800 } }, wordCard(t.w), sample(old, Math.max(1, n - 1)).map(e => wordCard(e.w)));
    }

    /* ---------- REASON ---------- */
    function whichBin(L) {
      const len = by(L, [4, 5, 5, 6, 6, 7, 8]), kinds = by(L, [['spell'], ['fit'], ['spell'], ['spell', 'fit'], ['spell', 'fit'], ['spell', 'fit'], ['spell', 'fit']]), sly = L >= 3, taken = [];
      const items = range(len).map(i => {
        const kind = L <= 4 ? kinds[Math.floor(i / len * kinds.length)] : pick(kinds);
        let t, tries = 0; do t = target(kind === 'spell' ? single(4, 14) : all); while (taken.includes(t) && ++tries < 5); taken.push(t);
        const yes = Math.random() < 0.5; return { kind, yes, w: kind === 'spell' && !yes ? misspell(t.single ? t.w : t.n, sly) : t.w, c: kind === 'fit' && !yes ? more(t, 1, all, apart)[0].c : t.c };
      });
      if (items.every(x => x.yes === items[0].yes)) return whichBin(L);
      return hands({ ask: 'Read, then choose yes or no', size: 2, cols: 2, share: 0.6, answer: items.map(x => x.yes ? 0 : 1), state: { k: 0 }, max: 99, misses: 0,
        scene: st => { const x = items[Math.min(st.k, len - 1)]; return svg(560, 300, fit(250, 24, 480, 44, 32, x.kind === 'spell' ? 'Is the word spelled right?' : 'Does the clue fit the word?', '#5A6780') + text(530, 24, 26, `${Math.min(st.k + 1, len)}/${len}`) + `<rect x="60" y="52" width="440" height="100" rx="18" fill="#FFE08A" ${S}/>` + fit(280, 102, 420, 88, 66, x.w) + fit(280, 228, 540, 134, 36, x.c)); },
        face: i => svg(160, 80, text(80, 42, 46, i ? 'No' : 'Yes', i ? '#C9332A' : '#0E7A54')), press: (i, st) => { if (items[st.k].yes !== !i) return 'miss'; st.k++; }, done: st => st.k >= len });
    }
    const NUMBERS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen'];
    function clueClub(L) {
      const n = by(L, [3, 4, 5, 6, 8, 9, 10]), want = by(L, [1, 2, 2, 2, 3, 3, 3]), nots = by(L, [0, 0, 0, 1, 1, 1, 2]), ok = single(2, 13);
      const t = target(ok), rest = more(t, n - 1, ok, differ), list = [t].concat(rest), w = t.n, letters = [...new Set(w)];
      const facts = () => shuffle([
        { say: `It starts with “${w[0]}”`, test: x => x[0] === w[0] }, { say: `It ends with “${w.slice(-1)}”`, test: x => x.slice(-1) === w.slice(-1) },
        { say: `It has ${NUMBERS[w.length] || w.length} letters`, test: x => x.length === w.length }].concat(
        sample(letters, 2).map(c => ({ say: `It has the letter “${c}”`, test: x => x.includes(c) })),
        /(.)\1/.test(w) ? [{ say: 'It has a double letter', test: x => /(.)\1/.test(x) }] : []));
      const denied = () => sample([...'aeioustrnl'].filter(c => !w.includes(c)), 2).map(c => ({ say: `It does not have the letter “${c}”`, test: x => !x.includes(c) }));
      const left = c => list.filter(e => c.every(k => k.test(e.n))).length;
      let clues;
      for (let i = 0; i < 300; i++) {
        const c = facts().slice(0, want - Math.min(nots, want - 1)).concat(denied().slice(0, Math.min(nots, want - 1)));
        if (left(c) === 1 && (i > 150 || !c.some(x => left(c.filter(k => k !== x)) === 1))) { clues = c; break; }
      }
      // Words can be too much alike for those clues, so the meaning settles it.
      if (!clues) { const c = facts()[0], same = list.filter(e => e !== t && c.test(e.n)); clues = [c, { say: 'It means: ' + t.c, test: x => x === w }]; if (same.some(e => clash(t, e))) return clueClub(L); }
      const lines = shuffle(clues), size = lines.map(c => wrap(c.say, 17.5).length), h = size.reduce((a, b) => a + b, 0) * 46 + 16; let y = 8;
      return choice({ ask: 'Which word fits every clue?', share: 0.36, stage: svg(640, h, lines.map((c, i) => { const m = y + size[i] * 23; y += size[i] * 46; return fit(320, m, 640, size[i] * 46, 36, c.say); }).join('')) }, wordCard(t.w), rest.map(e => wordCard(e.w)));
    }

    /* ---------- COUNT ---------- */
    function inOrder(L) {
      const n = by(L, [4, 4, 5, 5, 6, 6, 7]), ok = single(2, 12), t = target(ok), first = e => e.n[0];
      const list = [t].concat(more(t, n - 1, ok, L <= 2 ? (a, b) => first(a) !== first(b) : differ, L >= 4, true));
      const o = shuffle(list), m = o.length, answer = range(m).sort((a, b) => o[a].n < o[b].n ? -1 : 1), tint = shuffle(range(m).map(i => COLORS[COLOR_NAMES[i % 5]]));
      return hands({ ask: 'Pop the words in ABC order', size: m, answer, state: { k: 0 }, max: 99, misses: 0,
        face: (i, st) => svg(150, 120, answer.indexOf(i) < st.k ? '' : `<g class="bob" style="animation-delay:-${i * 0.7}s"><path d="M75 92Q67 104 77 116" fill="none" ${S}/><ellipse cx="75" cy="48" rx="66" ry="42" fill="${tint[i]}" ${S}/><path d="M68 97 75 88 82 97Z" fill="${tint[i]}" ${S}/><rect x="6" y="27" width="138" height="42" rx="12" fill="#fff"/>${fit(75, 48, 130, 40, 34, o[i].w)}</g>`),
        press: (i, st) => { const k = answer.indexOf(i); if (k < st.k) return false; if (k > st.k) return 'miss'; st.k++; }, done: st => st.k === m });
    }

    /* ---------- the ten games added later ----------
       Rules about letters, for Tidy Up and Face Down. at: the first level that uses the rule. */
    const has = c => x => x.includes(c), VOWEL = /^[aeiou]/;
    function letterRules(w, L) {
      const c = pick([...new Set(w)]), away = pick([...'aeiourstnl'].filter(x => !w.includes(x))), end = w.slice(-1), other = pick([...'bcdfghlmnprst'].filter(x => x !== w[0]));
      return [
        { from: 1, to: 4, say: `that starts with “${w[0]}”`, test: x => x[0] === w[0] }, { from: 2, to: 5, say: `that ends with “${end}”`, test: x => x.slice(-1) === end },
        { from: 3, to: 5, say: `with the letter “${c}”`, test: has(c) }, w.length <= 9 && { from: 3, to: 6, say: `with ${NUMBERS[w.length]} letters`, test: x => x.length === w.length },
        away && { from: 4, to: 6, say: `without the letter “${away}”`, test: x => !x.includes(away) }, VOWEL.test(w) && { from: 5, to: 7, say: 'that starts with a, e, i, o or u', test: x => VOWEL.test(x) },
        /(.)\1/.test(w) && { from: 5, to: 7, say: 'with a double letter, such as “ee” or “ll”', test: x => /(.)\1/.test(x) },
        { from: 6, to: 7, say: `that starts with “${w[0]}” or “${other}”`, test: x => x[0] === w[0] || x[0] === other },
        away && { from: 6, to: 7, say: `with “${c}” but not “${away}”`, test: x => x.includes(c) && !x.includes(away) }
      ].filter(r => r && L >= r.from && L <= r.to);
    }
    /* n words, some of which fit a rule. The chosen lessons go first. */
    function sorted(L, n, most) {
      const ok = single(3, 11), t = target(ok), seen = new Set([t.n]), rest = shuffle(pool).concat(shuffle(spare)).filter(e => ok(e) && !seen.has(e.n) && seen.add(e.n));
      for (const rule of shuffle(letterRules(t.n, L))) {
        const yes = rest.filter(e => rule.test(e.n)), no = rest.filter(e => !rule.test(e.n)), k = Math.min(yes.length + 1, ri(2, most));
        if (k < 2 || no.length < n - k) continue;
        const list = shuffle([t].concat(yes.slice(0, k - 1), no.slice(0, n - k)));
        return { rule, list, answer: range(n).filter(i => rule.test(list[i].n)) };
      }
      return sorted(L, n, most);
    }
    const sign = (lines, size) => { size = size || 38; const rows = lines.map(s => wrap(s, 640 / size).length), h = rows.reduce((a, b) => a + b, 0) * size * 1.25 + 16; let y = 8; return svg(660, h, lines.map((s, i) => { const tall = rows[i] * size * 1.25, m = y + tall / 2; y += tall; return fit(330, m, 650, tall, size, s); }).join('')); };

    function missingPiece(L) {
      const t = target(e => e.w.length < 14), wrong = more(t, by(L, [2, 2, 3, 3, 4, 5, 5]), e => e.w.length < 14, apart, L >= 5);
      return choice({ ask: 'Which word fills the gap?', share: 0.36, stage: clueSign(sentence(t.w, t.c)) }, wordCard(t.w), wrong.map(e => wordCard(e.w)));
    }
    /* Words that look like t: the same pairs of letters, and about as long. */
    const chunks = w => range(w.length + 1).map(i => (' ' + w + ' ').slice(i, i + 2));
    const likeness = (a, b) => { const x = chunks(a), y = chunks(b); return x.filter(p => y.includes(p)).length * 2 / (x.length + y.length); };
    function twinHunt(L) {
      const n = by(L, [4, 6, 8, 9, 12, 12, 15]), ok = e => single(2, 11)(e) && (L < 6 || e.w === e.w.toLowerCase()), t = target(ok), seen = new Set([t.n]), from = (L <= 2 ? shuffle(pool) : []).concat(shuffle(spare), shuffle(pool)).filter(e => ok(e) && !seen.has(e.n) && seen.add(e.n));
      const near = L <= 1 ? from : from.map(e => [likeness(t.n, e.n), e]).sort((a, b) => b[0] - a[0]).map(x => x[1]), list = [t, t].concat(near.slice(0, n - 2));
      const show = list.map((e, i) => L < 6 ? e.w : i === 1 || i > 1 && i % 2 ? e.w.toUpperCase() : e.w.toLowerCase()), order = shuffle(range(list.length)); // harder levels: small letters and capitals
      return { ask: L < 6 ? 'Tap the two words that match' : 'Find the same word twice, in small letters and in capitals', kind: 'set', opts: order.map(i => wordCard(show[i])), answer: range(list.length).filter(i => order[i] < 2) };
    }
    function tidyUp(L) {
      const n = by(L, [6, 8, 8, 10, 12, 12, 15]), { rule, list, answer } = sorted(L, n, by(L, [3, 3, 4, 5, 5, 6, 7]));
      return hands({ ask: `Clear away every word ${rule.say}`, size: n, answer, state: range(n).map(() => 1), max: 99, misses: 0,
        face: (i, st) => st[i] ? wordCard(list[i].w) : svg(200, 84, ''),
        press: (i, st) => { if (!st[i]) return false; if (!answer.includes(i)) return 'miss'; st[i] = 0; }, done: st => answer.every(i => !st[i]) });
    }
    function faceDown(L) {
      const n = by(L, [4, 6, 6, 8, 9, 10, 12]), most = by(L, [2, 2, 3, 3, 3, 4, 4]), byClue = Math.random() < 0.5; let list, answer, ask, stage = '';
      if (byClue) { // the clues are about what the words mean
        const k = Math.min(3, ri(L <= 2 ? 1 : 2, most)), ok = e => e.w.length < 12 && e.c.length <= 60, t = target(ok), good = [t].concat(more(t, k - 1, ok, apart, false, true)), seen = new Set(good.map(e => e.n));
        const rest = shuffle(pool).concat(shuffle(spare)).filter(e => e.w.length < 12 && !seen.has(e.n) && good.every(g => apart(g, e)) && seen.add(e.n)).slice(0, n - good.length);
        list = shuffle(good.concat(rest)); answer = range(list.length).filter(i => good.includes(list[i])); stage = sign(good.map((e, i) => (good.length > 1 ? `${i + 1}. ` : '') + e.c), good.length > 2 ? 32 : 36);
        ask = good.length > 1 ? `Flip the ${NUMBERS[good.length]} words for these clues` : 'Flip the word for this clue';
      } else { const s = sorted(L, n, most); list = s.list; answer = s.answer; ask = `Flip every word ${s.rule.say}`; }
      const face = i => svg(200, 100, `<rect x="4" y="4" width="192" height="92" rx="14" fill="#fff" stroke="${INK}" stroke-width="3"/>` + fit(100, 50, 180, 80, 42, list[i].w)), back = svg(200, 100, `<rect x="5" y="5" width="190" height="90" rx="14" fill="#7C5BD1" ${S}/><circle cx="100" cy="50" r="20" fill="#FFC21A" ${S}/>`), size = list.length;
      return hands({ ask, stage, share: 0.3, size, answer, state: [], max: 99, misses: L >= 5 ? 1 : 0, intro: { ask: 'Remember where the words are', opts: range(size).map(face), ms: 2000 + size * by(L, [900, 900, 850, 800, 800, 750, 700]) },
        face: (i, st) => st.includes(i) ? face(i) : back,
        press: (i, st) => { if (st.includes(i)) return false; st.push(i); return answer.includes(i) ? undefined : 'miss'; }, done: st => answer.every(i => st.includes(i)) });
    }
    function backwardsParade(L) {
      const n = by(L, [3, 4, 5, 6, 6, 8, 9]), len = by(L, [2, 3, 3, 4, 5, 6, 7]), t = by(L, [1700, 1600, 1500, 1400, 1300, 1200, 1100]), short = e => e.w.length < 13, first = target(short), a = [first].concat(more(first, n - 1, short, differ, L >= 6)), seq = shuffle([0].concat(sample(range(a.length).slice(1), len - 1)));
      const art = svg(300, 120, `<rect x="4" y="4" width="292" height="112" rx="14" fill="#DDF1FF" ${S}/>` + seq.map((x, i) => `<g class="cameo" style="animation-duration:${t}ms;animation-delay:${i * t + 300}ms">${fit(150, 60, 270, 90, 60, a[x].w)}</g>`).join(''));
      const order = shuffle(range(a.length));
      return { ask: 'Now tap the words backwards, last one first', kind: 'order', opts: order.map(i => wordCard(a[i].w)), answer: seq.map(x => order.indexOf(x)).reverse(), intro: { ask: 'Read the words as they pass by', art, ms: len * t + 500 } };
    }
    /* Cuts a word into parts: two real words if it is made of them, or else between sounds, as in "win-dow" and "br-ead". */
    const PAIRS = /^(sh|ch|th|ph|wh|ck|qu|ng|ee|ea|oo|ou|ow|oa|ai|ay|oi|oy|au|aw|ie|ei|ue|ew)$/i, HALF = /^(up|grand|police|lazy|back|tooth|straw|volley|basket|kerchief|melon|pistol|ache|craft|print|store)$/i;
    const ONSET = /^((qu|[bcfgp]l|[bcdfgpt]r|s[cklmnptw]|tw|th|sh|ch|wh|ph|str|spr|scr|thr|chr|[^aeiouy])[aeiouy]|[bcdfgkptz]le)/i;
    const vowel = s => /[aeiouy]/i.test(s), real = s => HALF.test(s) || s.length > 2 && known.has(s.toLowerCase());
    function cuts(w, k) {
      const good = i => {
        const a = w.slice(0, i), b = w.slice(i); if (!vowel(b) || w.length > 3 && b.length < 2) return 0;
        if (w.length > 5 && real(a) && real(b) && !/^(ear|ring|red|her|ten|age|ant|less|ness|ties|son|ton|let|tor|den|get|ding|king|hing|tore|ice|rate|son)$/i.test(b)) return 9;
        if (PAIRS.test(w.slice(i - 1, i + 1))) return 0;
        if (vowel(a)) return ONSET.test(b) && (b.length > 3 || !/^[^aeiou]+e$/i.test(b) || /le$/i.test(b)) ? a.length > 1 ? 6 : 3 : 0;
        return vowel(b[0]) ? 4 : 0;
      };
      if (k === 3 && /nine|base|care|rare|time|bone|fore|tire|bake|codile/i.test(w)) return null; // a silent e would stand alone
      const all = range(w.length).slice(1).map(i => [good(i), i]).filter(x => x[0]); if (!all.length) return null;
      const top = Math.max(...all.map(x => x[0]));
      if (k === 2) { const i = pick(all.filter(x => x[0] === top))[1]; return [w.slice(0, i), w.slice(i)]; }
      for (const [, i] of shuffle(all.filter(x => x[0] === top && top > 4))) {
        const a = w.slice(0, i), b = w.slice(i), x = a.length > 3 && cuts(a, 2), y = b.length > 3 && cuts(b, 2), whole = p => p && p.every(s => vowel(s) && s.length > 1);
        if (whole(y)) return [a, ...y]; if (whole(x)) return [...x, b];
      }
      return null;
    }
    function pieceTogether(L) {
      const n = by(L, [4, 4, 5, 6, 6, 7, 8]), plainWord = e => single(3, 13)(e) && !/[A-Z]/.test(e.w.slice(1)), long = pool.filter(e => plainWord(e) && e.w.length > 5 && cuts(e.w, 3)).length;
      const k = L >= 5 && (long > 4 || Math.random() < long / 5) ? 3 : 2, ok = e => plainWord(e) && (k === 3 || e.w.length > by(L, [2, 2, 2, 3, 3, 4, 4])) && cuts(e.w, k);
      const t = target(ok), parts = cuts(t.w, k) || cuts(t.w, 2); if (!parts || new Set(parts).size < parts.length) return pieceTogether(L);
      const list = parts.slice(), others = more(t, 24, e => single(3, 13)(e) && cuts(e.w.toLowerCase(), 2), apart, L >= 3), whole = new Map(); pool.concat(spare).forEach(e => { const w = e.w.toLowerCase(); if (!whole.has(w)) whole.set(w, e); });
      /* No other parts may make this word, or a word that means nearly the same. */
      const made = l => { const out = [], go = (s, left, d) => { if (d === parts.length) out.push(s.toLowerCase()); else left.forEach((p, i) => go(s + p, left.filter((_, j) => j !== i), d + 1)); }; go('', l, 0); return out; };
      const fair = l => { const m = made(l); return m.filter(w => w === t.w.toLowerCase()).length === 1 && !m.some(w => w !== t.w.toLowerCase() && whole.has(w) && clash(t, whole.get(w))); };
      for (const e of others) for (const p of shuffle(cuts(e.w.toLowerCase(), k) || cuts(e.w.toLowerCase(), 2))) if (list.length < n && !list.some(x => x.toLowerCase() === p) && p.length <= 8 && fair(list.concat(p))) { list.push(p); break; }
      const order = shuffle(range(list.length)), tint = shuffle(COLOR_NAMES), tile = (s, i) => svg(170, 90, `<path d="M8 8H146V32A13 13 0 0 1 146 58V82H8V58A13 13 0 0 0 8 32Z" fill="${COLORS[tint[i % 5]]}" ${S}/><rect x="28" y="20" width="106" height="50" rx="10" fill="#fff"/>${fit(81, 45, 100, 46, 40, s)}`);
      return { ask: `Tap the ${NUMBERS[parts.length]} parts of this word in order`, kind: 'order', share: 0.3, stage: clueSign(t.c), opts: order.map((x, i) => tile(list[x], i)), answer: parts.map((_, i) => order.indexOf(i)) };
    }

    /* The last four use everyday English, not the lists. */
    const TH = ['first', 'second', 'third', 'fourth', 'fifth'];
    function finishLine(L) {
      const n = by(L, [3, 3, 4, 4, 5, 5, 6]), who = sample(ANIMAL_NAMES, n), the = i => 'the ' + who[i], The = i => 'The ' + who[i]; // who[0] won
      const lines = range(n - 1).map(i => L >= 3 && Math.random() < 0.5 ? `${The(i + 1)} came in after ${the(i)}.` : `${The(i)} came in before ${the(i + 1)}.`);
      if (L >= 5) { const i = ri(0, n - 3); lines.splice(i, 2, `${The(i + 1)} came in after ${the(i)} but before ${the(i + 2)}.`); }
      if (L >= 6 && Math.random() < 0.5) { lines[0] = `${The(0)} won the race.`; lines.push(`${The(1)} was just behind the winner.`); }
      const place = L <= 2 ? pick([0, n - 1]) : ri(0, n - 1), word = place === n - 1 ? 'last' : TH[place], art = x => svg(100, 100, `<g transform="translate(6 6) scale(.88)">${animalIn(x)}</g>`);
      return choice({ ask: `Which animal came ${word}?`, share: 0.5, stage: sign(shuffle(lines), n > 4 ? 32 : 36) }, art(who[place]), who.filter((_, i) => i !== place).map(art));
    }
    const FOOD = { apple: ['apple', 'apples'], cookie: ['cookie', 'cookies'], pear: ['pear', 'pears'], cheese: ['piece of cheese', 'pieces of cheese'], juice: ['glass of juice', 'glasses of juice'], grapes: ['bunch of grapes', 'bunches of grapes'] };
    const numberWord = v => v <= 15 ? v ? NUMBERS[v] : 'zero' : v < 20 ? { 16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen' }[v] : v === 100 ? 'one hundred' : ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'][Math.floor(v / 10) - 2] + (v % 10 ? '-' + NUMBERS[v % 10] : '');
    function snackStall(L) {
      const kinds = by(L, [2, 2, 3, 2, 3, 2, 3]), shown = Math.max(3, kinds + (L >= 4 ? 1 : 0)), names = sample(Object.keys(FOOD), shown), price = names.map(() => ri(1, by(L, [5, 5, 6, 9, 9, 5, 9])));
      const qty = range(kinds).map(() => ri(1, by(L, [1, 3, 3, 5, 4, 4, 5]))); if (L === 2 && qty.every(q => q === 1)) qty[0] = 2;
      if (L >= 6) qty[0] = pick([6, 12]);
      const some = (q, f) => q === 12 ? 'a dozen ' + FOOD[f][1] : q === 6 ? 'half a dozen ' + FOOD[f][1] : numberWord(q) + ' ' + FOOD[f][q > 1 ? 1 : 0], list = qty.map((q, i) => some(q, names[i]));
      const said = list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1], total = qty.reduce((s, q, i) => s + q * price[i], 0), money = v => '$' + v;
      let ask = 'How much is it altogether?', line = `I would like ${said}, please.`, right = total;
      if (L === 5 || L === 7) { const pay = Math.ceil((total + 1) / 10) * 10; right = pay - total; ask = 'How much change do I get?'; line = `I would like ${said}. Here is ${pay > 100 ? '$' + pay : numberWord(pay) + ' dollars'}.`; }
      const order = shuffle(range(shown)), rows = wrap(line, 18).length, h = rows * 46 + 24, x0 = (660 - shown * 160) / 2;
      const art = order.map((f, i) => at(i * 160 + x0 + 36, h + 6, 88, A.snackIn(names[f])) + `<rect x="${i * 160 + x0 + 30}" y="${h + 100}" width="100" height="48" rx="12" fill="#FFF4D9" stroke="${INK}" stroke-width="4"/>` + text(i * 160 + x0 + 80, h + 126, 34, money(price[f]))).join('');
      return choice({ ask, share: 0.55, stage: svg(660, h + 154, `<rect x="3" y="3" width="654" height="${h - 6}" rx="22" fill="#fff" ${S}/>` + fit(330, h / 2, 630, h - 16, 36, line) + art) }, label(money(right)), nearby(right, 3, 1, 1).map(v => label(money(v))));
    }
    function numberDetective(L) {
      const n = by(L, [4, 4, 5, 6, 6, 8, 8]), want = by(L, [1, 2, 2, 2, 3, 3, 3]), top = by(L, [20, 30, 50, 99, 99, 99, 99]), N = numberWord;
      const clue = {
        more: t => { const x = Math.max(1, t - ri(1, 9)); return t > 1 && [`It is more than ${N(x)}.`, v => v > x]; }, less: t => { const x = Math.min(100, t + ri(1, 9)); return [`It is less than ${N(x)}.`, v => v < x]; },
        between: t => { const a = Math.max(1, t - ri(1, 8)), b = Math.min(100, t + ri(1, 8)); return t > 1 && [`It is between ${N(a)} and ${N(b)}.`, v => v > a && v < b]; },
        odd: t => t % 2 ? ['It is an odd number.', v => v % 2 === 1] : ['It is an even number.', v => v % 2 === 0],
        ends: t => t > 9 && [`Its last digit is ${N(t % 10)}.`, v => v % 10 === t % 10], tens: t => t > 9 && [`Its first digit is ${N(Math.floor(t / 10))}.`, v => +String(v)[0] === Math.floor(t / 10)],
        sum: t => t > 9 && [`Its two digits add up to ${N(t % 10 + Math.floor(t / 10))}.`, v => v > 9 && v % 10 + Math.floor(v / 10) === t % 10 + Math.floor(t / 10)],
        count: t => { const m = shuffle([5, 10, 3, 4]).find(x => t % x === 0); return m && [`You say it when you count by ${{ 3: 'threes', 4: 'fours', 5: 'fives', 10: 'tens' }[m]}.`, v => v % m === 0]; },
        bigger: t => t > 9 && t % 10 !== Math.floor(t / 10) && [`Its first digit is ${t % 10 < Math.floor(t / 10) ? 'bigger' : 'smaller'} than its last digit.`, v => v > 9 && Math.sign(v % 10 - Math.floor(v / 10)) === Math.sign(t % 10 - Math.floor(t / 10))]
      };
      const kinds = by(L, [['more', 'less'], ['more', 'less', 'between'], ['more', 'less', 'between', 'odd'], ['more', 'less', 'odd', 'ends', 'tens'], ['more', 'less', 'odd', 'ends', 'tens', 'between'], ['less', 'more', 'odd', 'count', 'sum', 'bigger'], ['between', 'odd', 'count', 'sum', 'bigger', 'tens']]);
      for (;;) {
        const all = sample(range(top).map(i => i + 1), n), t = all[0], cl = sample(kinds, want).map(k => clue[k](t)); if (cl.some(c => !c)) continue;
        const left = c => all.filter(v => c.every(k => k[1](v))).length; if (left(cl) !== 1 || want > 1 && cl.some(c => left(cl.filter(k => k !== c)) === 1)) continue;
        return choice({ ask: 'Which number is it?', share: 0.4, stage: sign(cl.map(c => c[0])) }, label(t), all.slice(1).map(v => label(v)));
      }
    }
    /* Pictures of shapes, piled up or side by side. Read where each one is. */
    const SHAPES5 = ['circle', 'square', 'triangle', 'star', 'heart'];
    function stackedSheets(L) {
      const paint = L === 2 || L === 6 || L === 7, n = by(L, [2, 2, 2, 3, 3, 3, 4]), type = L <= 2 || L === 4 || L === 7 ? 'pile' : L === 3 ? 'place' : pick(['pile', 'row']), s = sample(SHAPES5, n), c = sample(COLOR_NAMES, n);
      const name = i => (paint ? c[i] + ' ' : '') + s[i], shape = (x, y, z, k, col) => at(x, y, z, A.shapeIn(k, col)), key = l => JSON.stringify(l);
      // a picture is a list of [shape, color], from the bottom to the top, or from left to right
      const right = range(n).map(i => [s[i], c[i]]);
      const pile = l => { const size = [[118], [118, 58], [118, 76, 38], [118, 82, 52, 26]][l.length - 1]; return svg(130, 130, `<rect x="2" y="2" width="126" height="126" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>` + l.map(([k, col], i) => shape(65 - size[i] / 2, 65 - size[i] / 2 + (k === 'triangle' ? -size[i] * 0.02 : 0), size[i], k, col)).join('')); };
      const row = l => svg(230, 90, `<rect x="2" y="2" width="226" height="86" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>` + l.map(([k, col], i) => shape(14 + i * 70, 14, 62, k, col)).join(''));
      const spot = ([dir, a, b]) => svg(140, 140, `<rect x="2" y="2" width="136" height="136" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>` + (dir === 'side' ? shape(12, 42, 56, ...a) + shape(72, 42, 56, ...b) : shape(42, 12, 56, ...a) + shape(42, 72, 56, ...b)));
      const others = (make, ok, k) => { const seen = new Set([key(right)]), out = []; for (let i = 0; i < 400 && out.length < k; i++) { const x = make(); if (!seen.has(key(x)) && ok(x)) { seen.add(key(x)); out.push(x); } } return out; };
      const spare5 = SHAPES5.filter(x => !s.includes(x)), swapOne = l => { const x = l.map(y => y.slice()), i = ri(0, n - 1); if (paint && Math.random() < 0.5) x[i][1] = pick(COLOR_NAMES.filter(q => !x.some(y => y[1] === q))); else x[i][0] = pick(spare5); return x; };
      const mix = () => L === 1 && Math.random() < 0.6 || n < 4 && Math.random() < 0.3 ? swapOne(shuffle(right)) : paint && Math.random() < 0.4 ? (() => { const q = shuffle(range(n)); return right.map((r, i) => [r[0], right[q[i]][1]]); })() : shuffle(right), count = by(L, [3, 3, 3, 3, 3, 4, 5]);
      if (type === 'place') {
        const turn = pick(['side', 'up']), flip = Math.random() < 0.5, pair = turn === 'side' ? ['to the left of', 'to the right of'] : ['above', 'below'], line = `The ${name(flip ? 1 : 0)} is ${pair[flip ? 1 : 0]} the ${name(flip ? 0 : 1)}.`, [a, b] = right;
        const good = [turn, a, b], o = turn === 'side' ? 'up' : 'side';
        return choice({ ask: 'Which picture is right?', share: 0.3, stage: clueSign(line) }, spot(good), [[turn, b, a], [o, a, b], [o, b, a]].map(spot));
      }
      if (type === 'row') {
        const near = `The ${name(1)} is between the ${name(0)} and the ${name(2)}.`, first = Math.random() < 0.5 ? `The ${name(0)} is on the left.` : `The ${name(2)} is on the right.`;
        return choice({ ask: 'Which picture is right?', share: 0.3, stage: sign(shuffle([near, first])) }, row(right), others(mix, () => true, count).map(row));
      }
      const lines = range(n - 1).map(i => L >= 5 && Math.random() < 0.5 ? `The ${name(i)} is under the ${name(i + 1)}.` : `The ${name(i + 1)} is on top of the ${name(i)}.`);
      return choice({ ask: 'Which picture is right?', share: by(L, [0.32, 0.32, 0.32, 0.38, 0.38, 0.4, 0.46]), stage: sign(L >= 5 ? shuffle(lines) : lines.reverse()) }, pile(right), others(mix, () => true, count).map(pile));
    }

    const base = id => G.GAMES.find(g => g.id === id), card = (w, body) => svg(w, 100, body);
    const tag = (x, w, s, fill) => `<rect x="${x + 3}" y="18" width="${w - 6}" height="64" rx="14" fill="${fill || '#fff'}" ${S}/>` + fit(x + w / 2, 50, w - 22, 56, 36, s);
    const game = (id, pace, how, make, icon, name) => Object.assign({}, base(id), { id: id + '-en', pace, how, make, icon, name: name || base(id).name, english: true });
    return [
      game('burrow', 6, 'Read the clue. Motes pop up with words. Tap only the ones with the right word.', burrowPop, () => card(150, `<ellipse cx="75" cy="88" rx="60" ry="10" fill="#5B4230"/>${at(48, 44, 54, mote())}<rect x="20" y="4" width="110" height="44" rx="12" fill="#fff" ${S}/>${text(75, 27, 34, 'word')}`)),
      game('reveal', 7, 'A word appears letter by letter. Tap what it means as soon as you know.', slowReveal, () => card(230, ['w', '', 'r', ''].map((c, i) => `<rect x="${i * 56 + 6}" y="18" width="50" height="66" rx="8" fill="${c ? '#fff' : '#4F709F'}" ${S}/>` + text(i * 56 + 31, 53, 46, c)).join(''))),
      game('pairs', 15, 'Read the cards before they turn over. Then flip them two at a time to match each word with its clue.', pairUp, () => card(300, tag(0, 130, 'word', '#FFE08A') + tag(160, 140, 'clue') + `<path d="M136 50H154" ${S}/>`)),
      game('glance', 8, 'A word flashes up and disappears. Tap the letters in order to spell it.', quickGlance, () => card(260, ['a', 'b', 'c'].map((c, i) => `<rect x="${i * 84 + 8}" y="12" width="74" height="74" rx="14" fill="#fff" ${S}/>` + text(i * 84 + 45, 50, 50, c)).join(''))),
      game('arrival', 7, 'Remember the words. Then tap the word that was not there.', newArrival, () => card(230, tag(0, 130, 'word') + text(180, 52, 84, '?'))),
      game('bins', 11, 'Is the word spelled right? Does the clue fit? Choose yes or no.', whichBin, () => card(260, tag(0, 125, 'Yes', '#C9F2DF') + tag(135, 125, 'No', '#FFD9D6'))),
      game('clues', 8, 'Only one word fits every clue. Tap it.', clueClub, () => card(230, tag(0, 130, 'word') + text(180, 52, 84, '✓', '#12866F'))),
      game('balloons', 10, 'Pop the words in ABC order, from A to Z.', inOrder, () => card(230, ['A', 'Z'].map((c, i) => `<ellipse cx="${58 + i * 114}" cy="50" rx="48" ry="44" fill="${COLORS[i ? 'blue' : 'red']}" ${S}/>` + text(58 + i * 114, 53, 54, c, '#fff')).join('')), 'A to Z'),
      game('clock', 11, 'Read the time in words. Then drag the hands, or use the arrows, to set the clock.', L => base('clock').make(L, true)),
      game('robot', 8, 'Read where the robot goes. Tap the square where it stops.', L => base('robot').make(L, true), () => card(100, A.robotIn(0))),
      game('piece', 7, 'Read the sentence. Tap the word that is missing.', missingPiece, () => card(260, `<path d="M8 74H62M198 74H252" ${S}/><rect x="72" y="22" width="116" height="60" rx="12" fill="#FFE08A" stroke-dasharray="9 7" ${S}/>${text(130, 54, 46, '?')}`)),
      game('twins', 6, 'Many words look alike. Tap the two that are the same.', twinHunt, () => card(270, tag(0, 130, 'word', '#C9F2DF') + tag(140, 130, 'word', '#C9F2DF'))),
      game('tidy', 8, 'Read the job, then tap words to clear them off the board.', tidyUp, () => card(230, tag(0, 130, 'word') + text(180, 52, 70, '✗', '#C9332A'))),
      game('facedown', 10, 'Remember the words before they turn over. Then flip only the ones that fit.', faceDown, () => card(270, tag(0, 130, 'word') + `<rect x="143" y="18" width="124" height="64" rx="14" fill="#7C5BD1" ${S}/><circle cx="205" cy="50" r="15" fill="#FFC21A" ${S}/>`)),
      game('parade', 10, 'Words pass by one at a time. Then tap them in backwards order, last one first.', backwardsParade, () => card(300, tag(0, 110, 'one', '#DDF1FF') + tag(190, 110, 'two', '#DDF1FF') + `<path d="M172 50H128M142 34 126 50 142 66" fill="none" ${S}/>`)),
      game('finish', 10, 'Read about the race and work out the order.', finishLine, () => card(210, at(4, 8, 84, animalIn('rabbit')) + at(118, 8, 84, animalIn('cat')))),
      game('stall', 9, 'Read what I want to buy and add up the prices.', snackStall),
      game('detective', 9, 'Read the clues. Only one number fits them all.', numberDetective, () => card(230, tag(0, 130, 'ten') + text(182, 52, 70, '10'))),
      game('together', 8, 'Read the clue. Tap the parts that make the word, in order.', pieceTogether, () => card(270, tag(0, 130, 'rain', '#FFE08A') + tag(134, 130, 'bow', '#C9F2DF'))),
      game('sheets', 8, 'Read where the shapes are. Tap the right picture.', stackedSheets, () => card(100, at(4, 4, 92, A.shapeIn('circle', 'blue')) + at(26, 24, 48, A.shapeIn('star', 'yellow'))))
    ];
  }

  window.English = { books, lessonOf, lessonWords, words, extra, games, parse, clash, slips, fit, wrap, sentence };
})();
