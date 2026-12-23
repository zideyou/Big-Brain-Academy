/* Thunk! the English option. The rules of ten games stay the same, but students read English to play them.
   English.words(keys, own) gathers the chosen lessons; English.games(words, extra) returns those ten games,
   in the same shape as Games.GAMES. Word lists are in words.js. */
(function () {
  'use strict';
  const A = window.Art, G = window.Games, W = window.WordLists;
  const { INK, COLORS, COLOR_NAMES, svg, at, text } = A;
  const { ri, pick, shuffle, sample, range, by, choice, motes, hands } = G.kit;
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
      game('robot', 8, 'Read where the robot goes. Tap the square where it stops.', L => base('robot').make(L, true), () => card(100, A.robotIn(0)))
    ];
  }

  window.English = { books, lessonOf, lessonWords, words, extra, games, parse, clash, slips, fit, wrap };
})();
