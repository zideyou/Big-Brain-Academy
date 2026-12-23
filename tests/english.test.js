/* Checks the word lists and the English games, using every lesson of every book by itself.
   Run with: node tests/english.test.js */
const fs = require('fs'), path = require('path'), assert = require('assert');
global.window = global;
for (const f of ['art', 'games', 'more', 'words', 'english']) (0, eval)(fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8'));
const EN = English, lessons = EN.books.flatMap(b => b.lessons), LETTERS = 30;
assert.deepStrictEqual(EN.books.map(b => b.name), ['GE1', 'GE2', 'Beginners', 'LLL1', 'LLL2']);
/* every word has a clue that does not give the word away */
const plain = s => s.toLowerCase().replace(/[^a-z]/g, '');
for (const l of lessons) {
  assert(l.words.length >= 3, l.key + ' is too short');
  for (const [w, c] of l.words) {
    assert(c && c.length <= 90, `${l.key} ${w}: clue is missing or too long`);
    assert(!/[^\x20-\x7e]/.test(w + c), `${l.key} ${w}: only plain English letters`);
    if (/^[A-Za-z]+$/.test(w)) assert(!c.toLowerCase().split(/[^a-z]+/).includes(plain(w)), `${l.key} ${w}: the clue holds the word`);
  }
}
/* the words in a picture, joined again where a line was broken */
const read = svg => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1].replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n))).join(' ');
let made = 0;
function test(keys, own, times) {
  const pool = EN.words(keys, own), spare = EN.extra(keys), all = pool.concat(spare), games = EN.games(pool, spare), known = new Set(all.map(e => e.w));
  const chosen = new Set(pool.map(e => e.w)), clues = new Map(); all.forEach(e => clues.set(e.c, (clues.get(e.c) || []).concat(e.w)));
  assert.strictEqual(games.length, 10);
  for (const g of games) for (let L = 1; L <= 7; L++) for (let i = 0; i < times; i++) {
    const q = g.make(L), at = `${g.id} level ${L}, ${keys.join()}`, right = q.answer.map(a => q.opts[a]), said = q.opts.map(read);
    assert(q.ask && q.opts.length >= 2 && q.opts.length <= LETTERS && q.answer.length, at);
    assert(q.answer.every(a => a >= 0 && a < q.opts.length), at + ' answer out of range');
    assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)), at + ' bad value');
    if (q.kind === 'pick' && g.id !== 'robot-en') assert.strictEqual(new Set(said).size, said.length, at + ' repeated options: ' + said);
    if (g.id === 'burrow-en') {
      const word = said[q.answer[0]], fits = clues.get(read(q.stage)); assert(fits.includes(word), `${at}: ${word} does not fit ${read(q.stage)}`);
      said.forEach((s, k) => { if (!q.answer.includes(k)) assert(!fits.includes(s), `${at}: ${s} also fits`); });
    }
    if (g.id === 'reveal-en') { // the word is shown one letter at a time
      const word = read(q.stage).replace(/ /g, ''), fits = all.filter(e => e.w.replace(/ /g, '') === word).map(e => e.c);
      said.forEach((s, k) => assert.strictEqual(fits.includes(s), k === q.answer[0], `${at}: ${word}, ${s}`));
    }
    if (g.id === 'glance-en') assert.strictEqual(q.answer.map(a => q.keys[a]).join(''), read(q.intro.art), at + ' spelling');
    if (g.id === 'arrival-en') { const seen = read(q.intro.art); said.forEach((s, k) => assert.strictEqual(seen.includes(s) && k !== q.answer[0], k !== q.answer[0], at + ' new word')); }
    if (g.id === 'balloons-en') { const o = q.answer.map(a => said[a].toLowerCase()); assert.deepStrictEqual(o, o.slice().sort(), at + ' ABC order'); }
    if (g.id === 'clues-en') {
      const facts = [...q.stage.matchAll(/./g)].length && read(q.stage).split(/(?=It )/).map(s => s.trim()).filter(Boolean);
      const N = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13 };
      const ok = w => facts.every(f => { let m; w = w.toLowerCase();
        if (m = f.match(/starts with “(.)”/)) return w[0] === m[1];
        if (m = f.match(/ends with “(.)”/)) return w.slice(-1) === m[1];
        if (m = f.match(/not have the letter “(.)”/)) return !w.includes(m[1]);
        if (m = f.match(/has the letter “(.)”/)) return w.includes(m[1]);
        if (m = f.match(/has (\w+) letters/)) return w.length === N[m[1]];
        if (/double letter/.test(f)) return /(.)\1/.test(w);
        if (m = f.match(/It means: (.*)/)) return (clues.get(m[1]) || []).some(x => x.toLowerCase() === w);
        throw Error(at + ' unknown clue: ' + f); });
      assert.deepStrictEqual(said.filter(ok), [said[q.answer[0]]], `${at}: ${facts} / ${said}`);
    }
    if (g.id === 'bins-en') q.answer.forEach((a, k) => {
      const t = [...q.scene({ k }).matchAll(/<text[^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)], shown = read(q.scene({ k })), spell = shown.startsWith('Is the word spelled right?');
      const rest = shown.replace(/^.*?\? \d+\/\d+ /, ''), hit = all.filter(e => rest === e.w + ' ' + e.c);
      if (spell) assert.strictEqual(hit.length > 0 || all.some(e => rest === plain(e.w) + ' ' + e.c), a === 0, `${at}: ${rest}`); else assert.strictEqual(hit.length > 0, a === 0, `${at}: ${rest}`);
    });
    if (q.kind === 'do') {
      assert(!q.done(q.state), at + ' starts solved'); let taps = 0;
      for (const k of q.answer) { if (q.done(q.state)) break; assert(q.press(k, q.state) !== 'miss', at + ' solution misses'); taps++; }
      assert(q.done(q.state) && taps < q.max, at + ' is not solved by its answer');
    }
    made++;
  }
  return chosen;
}
lessons.forEach(l => test([l.key], [], 3));
EN.books.forEach(b => test(b.lessons.map(l => l.key), [], 60));
test(['ge1/5', 'll1/20', 'lll2/77'].filter(k => EN.lessonOf[k]), [], 60);
/* a teacher's own list, with things typed that must not break the page */
const own = [{ id: 'x', name: 'Mine', words: EN.parse('sun = <b>hot</b> & bright\nice cream = cold = sweet\nTaipei\ta city\nzebra crossing = where you walk over the road').words }];
assert.strictEqual(own[0].words.length, 4); assert.deepStrictEqual(own[0].words[1], ['ice cream', 'cold = sweet']); assert.deepStrictEqual(EN.parse('a = b\n\nnothing here').bad, [3]);
for (const g of EN.games(EN.words(['own/x'], own), EN.extra(['own/x']))) for (let L = 1; L <= 7; L++) for (let i = 0; i < 60; i++) { const q = g.make(L); assert(!/<b>/.test(q.opts.join() + q.stage), 'typed text is escaped'); assert(q.answer.length); made++; }
/* every word gets its turn before one comes back */
const g = EN.games(EN.words(['ge1/5']), [])[1], got = Array.from({ length: 10 }, () => read(g.make(1).stage)); assert.strictEqual(new Set(got).size, 10, 'all ten words of a lesson come up');
console.log(`${lessons.length} lessons, ${lessons.reduce((n, l) => n + l.words.length, 0)} words, ${made} English questions checked, all fair`);
