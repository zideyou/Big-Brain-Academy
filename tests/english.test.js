/* Checks the word lists and the English games, using every lesson of every book by itself.
   Run with: node tests/english.test.js, or a third of it with 1/3, 2/3 and 3/3 side by side. */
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
/* every word has a sentence with one gap, and the sentence does not give the word away */
for (const l of lessons) for (const [w, c] of l.words) {
  const s = EN.sentence(w, c); assert(s !== '___ = ' + c, `${l.key} ${w}: no sentence`); assert(s.includes('___') && s.length <= 92, `${l.key} ${w}: ${s}`);
  if (c !== s) assert(!` ${s.toLowerCase().replace(/[^a-z']+/g, ' ')} `.includes(` ${w.toLowerCase()} `), `${l.key} ${w}: the sentence holds the word`);
}
/* the words in a picture, joined again where a line was broken */
const read = svg => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1].replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n))).join(' ');
/* the numbers one to a hundred in words, and which shapes and animals a picture shows, in the order they were drawn */
const TENS = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'], ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const num = s => { if (s === 'one hundred') return 100; const [a, b] = s.split('-'); return ONES.includes(a) ? ONES.indexOf(a) : TENS.includes(a) ? (TENS.indexOf(a) + 2) * 10 + (b ? ONES.indexOf(b) : 0) : assert.fail('not a number: ' + s); };
const kit = Games.kit, drawn = kit.ANIMAL_NAMES.map(a => [a, kit.animalIn(a)]), animal = s => drawn.find(d => s.includes(d[1]))[0];
const SHAPES = [].concat(...['circle', 'square', 'triangle', 'star', 'heart'].map(k => Art.COLOR_NAMES.map(c => [k, c, Art.shapeIn(k, c)])));
const shapesOf = s => SHAPES.flatMap(([k, c, art]) => { const out = []; for (let i = s.indexOf(art); i >= 0; i = s.indexOf(art, i + 1)) out.push({ k, c, i }); return out; }).sort((a, b) => a.i - b.i).map(x => { const m = s.slice(0, x.i).match(/.*translate\(([-\d.]+)[ ,]+([-\d.]+)\)|.*<svg x="([-\d.]+)" y="([-\d.]+)"/s); return { k: x.k, c: x.c, x: +(m[1] || m[3]), y: +(m[2] || m[4]) }; });
/* does a word fit a rule such as 'that starts with “b”'? */
const letters = (rule, w) => { let m; const x = plain(w);
  if (m = rule.match(/that starts with “(.)” or “(.)”/)) return x[0] === m[1] || x[0] === m[2];
  if (m = rule.match(/that starts with “(.)”/)) return x[0] === m[1];
  if (/that starts with a, e, i, o or u/.test(rule)) return 'aeiou'.includes(x[0]);
  if (m = rule.match(/that ends with “(.)”/)) return x.slice(-1) === m[1];
  if (m = rule.match(/with “(.)” but not “(.)”/)) return x.includes(m[1]) && !x.includes(m[2]);
  if (m = rule.match(/without the letter “(.)”/)) return !x.includes(m[1]);
  if (m = rule.match(/with the letter “(.)”/)) return x.includes(m[1]);
  if (/with a double letter/.test(rule)) return /(.)\1/.test(x);
  if (m = rule.match(/with (\w+) letters/)) return x.length === num(m[1]);
  throw Error('unknown rule: ' + rule); };
/* every order in which the runners can have come in */
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map(p => [x, ...p]));
const PRICED = { 'apple': 'apple', 'cookie': 'cookie', 'pear': 'pear', 'piece of cheese': 'cheese', 'glass of juice': 'juice', 'bunch of grapes': 'grapes' }, one = s => s.replace(/^(pieces|glasses|bunches) of/, x => ({ 'pieces of': 'piece of', 'glasses of': 'glass of', 'bunches of': 'bunch of' })[x]).replace(/^(apple|cookie|pear)s$/, '$1');
let made = 0;
function test(keys, own, times) {
  const pool = EN.words(keys, own), spare = EN.extra(keys), all = pool.concat(spare), games = EN.games(pool, spare), known = new Set(all.map(e => e.w));
  const chosen = new Set(pool.map(e => e.w)), clues = new Map(); all.forEach(e => clues.set(e.c, (clues.get(e.c) || []).concat(e.w)));
  assert.strictEqual(games.length, 20);
  for (const g of games) for (let L = 1; L <= 7; L++) for (let i = 0; i < times; i++) {
    const q = g.make(L), at = `${g.id} level ${L}, ${keys.join()}`, right = q.answer.map(a => q.opts[a]), said = q.opts.map(read);
    assert(q.ask && q.opts.length >= 2 && q.opts.length <= LETTERS && q.answer.length, at);
    assert(q.answer.every(a => a >= 0 && a < q.opts.length), at + ' answer out of range');
    assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)), at + ' bad value');
    if (q.kind === 'pick' && !['robot-en', 'finish-en', 'sheets-en'].includes(g.id)) assert.strictEqual(new Set(said).size, said.length, at + ' repeated options: ' + said);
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
    if (g.id === 'piece-en') {
      const line = read(q.stage), own = all.filter(e => EN.sentence(e.w, e.c) === line); assert(line.includes('___'), at); assert(own.some(e => e.w === said[q.answer[0]]), `${at}: ${line} / ${said}`);
      said.forEach((s, k) => { if (k !== q.answer[0]) assert(!own.every(e => e.w === s || all.filter(z => z.w === s).every(z => EN.clash(e, z))), `${at}: ${s} also fits ${line}`); });
    }
    if (g.id === 'twins-en') { const low = said.map(s => s.toLowerCase()); assert.deepStrictEqual(low.map((s, k) => low.filter(x => x === s).length > 1 ? k : -1).filter(k => k >= 0), q.answer.slice().sort((a, b) => a - b), `${at}: ${said}`); assert(L < 6 || said[q.answer[0]] !== said[q.answer[1]], at); }
    if (g.id === 'tidy-en') assert.deepStrictEqual(said.map((s, k) => letters(q.ask, s) ? k : -1).filter(k => k >= 0), q.answer.slice().sort((a, b) => a - b), `${at}: ${q.ask} / ${said}`);
    if (g.id === 'facedown-en') {
      const seen = q.intro.opts.map(read); assert(said.every(s => !s), at + ' words still show'); assert.strictEqual(new Set(seen).size, seen.length, at);
      if (/these clues|this clue/.test(q.ask)) { const asked = read(q.stage).split(/(?:^| )\d\. /).filter(Boolean); assert.strictEqual(asked.length, q.answer.length, at); seen.forEach((s, k) => assert.strictEqual(asked.some(c => (clues.get(c) || []).includes(s)), q.answer.includes(k), `${at}: ${s} / ${asked}`)); }
      else assert.deepStrictEqual(seen.map((s, k) => letters(q.ask, s) ? k : -1).filter(k => k >= 0), q.answer.slice().sort((a, b) => a - b), `${at}: ${q.ask} / ${seen}`);
    }
    if (g.id === 'parade-en') { assert.strictEqual(new Set(said).size, said.length, at); assert.strictEqual(q.answer.slice().reverse().map(a => said[a]).join(' '), read(q.intro.art), at + ' order'); }
    if (g.id === 'together-en') {
      const word = q.answer.map(a => said[a]).join(''), clue = read(q.stage); assert(clues.get(clue).includes(word), `${at}: ${word} / ${clue}`); assert.strictEqual(new Set(said).size, said.length, `${at}: ${said}`);
      const go = (s, left, d) => d ? left.flatMap((p, i) => go(s + p, left.filter((_, j) => j !== i), d - 1)) : [s.toLowerCase()], every = go('', said, q.answer.length);
      assert.strictEqual(every.filter(w => clues.get(clue).some(x => x.toLowerCase() === w)).length, 1, `${at}: ${said} make a word for "${clue}" in two ways`);
    }
    if (g.id === 'finish-en') {
      const field = q.opts.map(animal), place = q.ask.match(/came (\w+)\?/)[1], at0 = place === 'last' ? field.length - 1 : ['first', 'second', 'third', 'fourth', 'fifth'].indexOf(place), lines = read(q.stage).split(/(?<=\.) /);
      const ok = o => lines.every(s => { let m; const p = x => { assert(o.includes(x), at + ' unknown animal ' + x); return o.indexOf(x); };
        if (m = s.match(/^The (\w+) came in after the (\w+) but before the (\w+)\.$/)) return p(m[1]) > p(m[2]) && p(m[1]) < p(m[3]);
        if (m = s.match(/^The (\w+) came in (before|after) the (\w+)\.$/)) return m[2] === 'before' ? p(m[1]) < p(m[3]) : p(m[1]) > p(m[3]);
        if (m = s.match(/^The (\w+) won the race\.$/)) return p(m[1]) === 0;
        if (m = s.match(/^The (\w+) was just behind the winner\.$/)) return p(m[1]) === 1;
        throw Error(at + ' unknown line: ' + s); });
      const orders = perms(field).filter(ok); assert(orders.length && orders.every(o => o[at0] === field[q.answer[0]]), `${at}: ${lines} ${q.ask}`);
    }
    if (g.id === 'stall-en') {
      const line = read(q.stage).replace(/ \$[\d ].*$/, m => m.includes('Here') ? m : ''), order = line.match(/I would like (.*?)(?:, please)?\./)[1], tags = {}, art = q.stage;
      const at1 = Object.values(PRICED).map(f => [f, art.indexOf(Art.snackIn(f))]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]), cost = [...art.matchAll(/>\$(\d+)</g)].map(m => +m[1]); assert.strictEqual(at1.length, cost.length, at); at1.forEach(([f], k) => { tags[f] = cost[k]; });
      let sum = 0; order.split(/, | and /).forEach(s => { const m = s.match(/^(a dozen|half a dozen|[a-z]+) (.*)$/), k = m[1] === 'a dozen' ? 12 : m[1] === 'half a dozen' ? 6 : num(m[1]), f = PRICED[k > 1 ? one(m[2]) : m[2]]; assert(f in tags, `${at}: ${s}`); assert(k === 1 || one(m[2]) !== m[2], `${at}: ${s}`); sum += k * tags[f]; });
      const paid = read(q.stage).match(/Here is (?:\$(\d+)|([a-z ]+?) dollars)\./); if (paid) sum = (paid[1] ? +paid[1] : num(paid[2])) - sum;
      assert.strictEqual(said[q.answer[0]], '$' + sum, `${at}: ${read(q.stage)}`); assert(sum > 0, at);
    }
    if (g.id === 'detective-en') {
      const facts = read(q.stage).split(/(?<=\.) /), d = v => [Math.floor(v / 10), v % 10], ok = v => facts.every(s => { let m;
        if (m = s.match(/^It is more than (.*)\.$/)) return v > num(m[1]); if (m = s.match(/^It is less than (.*)\.$/)) return v < num(m[1]);
        if (m = s.match(/^It is between (.*) and (.*)\.$/)) return v > num(m[1]) && v < num(m[2]); if (m = s.match(/^It is an (odd|even) number\.$/)) return v % 2 === (m[1] === 'odd' ? 1 : 0);
        if (m = s.match(/^Its (first|last) digit is (\w+)\.$/)) return String(v)[m[1] === 'first' ? 0 : String(v).length - 1] === String(num(m[2])); if (m = s.match(/^Its two digits add up to (.*)\.$/)) return v > 9 && d(v)[0] + d(v)[1] === num(m[1]);
        if (m = s.match(/^You say it when you count by (\w+)\.$/)) return v % { threes: 3, fours: 4, fives: 5, tens: 10 }[m[1]] === 0; if (m = s.match(/^Its first digit is (bigger|smaller) than its last digit\.$/)) return v > 9 && (m[1] === 'bigger' ? d(v)[0] > d(v)[1] : d(v)[0] < d(v)[1]);
        throw Error(at + ' unknown clue: ' + s); });
      assert.deepStrictEqual(said.filter(s => ok(+s)), [said[q.answer[0]]], `${at}: ${facts} / ${said}`);
    }
    if (g.id === 'sheets-en') {
      const lines = read(q.stage).split(/(?<=\.) /), ok = s => { const l = shapesOf(s), pile = l.every(o => o.x < 60 && Math.abs(o.x - o.y) < 4), find = n => { const a = n.split(' '), k = a.pop(); return l.findIndex(o => o.k === k && (!a.length || o.c === a[0])); };
        return lines.every(t => { let m;
          if (m = t.match(/^The (.+) is on the (left|right)\.$/)) { const i = find(m[1]); return i >= 0 && l.every(o => m[2] === 'left' ? o.x >= l[i].x : o.x <= l[i].x); }
          if (m = t.match(/^The (.+) is between the (.+) and the (.+)\.$/)) { const [b, a, c] = m.slice(1).map(find); return Math.min(a, b, c) >= 0 && (l[b].x - l[a].x) * (l[c].x - l[b].x) > 0; }
          m = t.match(/^The (.+) is (on top of|under|above|below|to the left of|to the right of) the (.+)\.$/); assert(m, at + ' unknown line: ' + t); const i = find(m[1]), j = find(m[3]); if (i < 0 || j < 0) return false; const a = l[i], b = l[j];
          return m[2] === 'on top of' ? pile && i === j + 1 : m[2] === 'under' ? pile && i === j - 1 : m[2] === 'above' ? a.x === b.x && a.y < b.y : m[2] === 'below' ? a.x === b.x && a.y > b.y : m[2] === 'to the left of' ? a.y === b.y && a.x < b.x : a.y === b.y && a.x > b.x; }); };
      assert.deepStrictEqual(q.opts.map(ok), q.opts.map((_, k) => k === q.answer[0]), `${at}: ${lines}`); assert.strictEqual(new Set(q.opts).size, q.opts.length, at);
    }
    if (q.kind === 'do') {
      assert(!q.done(q.state), at + ' starts solved'); let taps = 0;
      for (const k of q.answer) { if (q.done(q.state)) break; assert(q.press(k, q.state) !== 'miss', at + ' solution misses'); taps++; }
      assert(q.done(q.state) && taps < q.max, at + ' is not solved by its answer');
    }
    made++;
  }
  return chosen;
}
const [part, parts] = (process.argv[2] || '1/1').split('/').map(Number), mine = (_, i) => i % parts === part - 1;
lessons.filter(mine).forEach(l => test([l.key], [], 3));
EN.books.filter(mine).forEach(b => test(b.lessons.map(l => l.key), [], 60));
test(['ge1/5', 'll1/20', 'lll2/77'].filter(k => EN.lessonOf[k]), [], 60);
/* a teacher's own list, with things typed that must not break the page */
const own = [{ id: 'x', name: 'Mine', words: EN.parse('sun = <b>hot</b> & bright\nice cream = cold = sweet\nTaipei\ta city\nzebra crossing = where you walk over the road').words }];
assert.strictEqual(own[0].words.length, 4); assert.deepStrictEqual(own[0].words[1], ['ice cream', 'cold = sweet']); assert.deepStrictEqual(EN.parse('a = b\n\nnothing here').bad, [3]);
for (const g of EN.games(EN.words(['own/x'], own), EN.extra(['own/x']))) for (let L = 1; L <= 7; L++) for (let i = 0; i < 60; i++) { const q = g.make(L); assert(!/<b>/.test(q.opts.join() + q.stage), 'typed text is escaped'); assert(q.answer.length); made++; }
/* every word gets its turn before one comes back */
const g = EN.games(EN.words(['ge1/5']), [])[1], got = Array.from({ length: 10 }, () => read(g.make(1).stage)); assert.strictEqual(new Set(got).size, 10, 'all ten words of a lesson come up');
console.log(`${lessons.length} lessons, ${lessons.reduce((n, l) => n + l.words.length, 0)} words, ${made} English questions checked, all fair`);
