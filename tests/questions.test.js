/* Makes many questions at every level and checks that each has a fair answer.
   Run with: node tests/questions.test.js */
const fs = require('fs'), path = require('path'), assert = require('assert');
global.window = global;
for (const f of ['art', 'games', 'more']) (0, eval)(fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8'));
assert.strictEqual(new Set(Games.GAMES.map(g => g.id)).size, Games.GAMES.length, 'two games share an id');
let made = 0;
for (const g of Games.GAMES) for (let L = 1; L <= 7; L++) for (let i = 0; i < 400; i++) {
  const q = g.make(L), at = `${g.id} level ${L}`;
  assert(q.ask && q.opts.length >= 2 && q.answer.length, at);
  assert(q.answer.every(a => a >= 0 && a < q.opts.length), at + ' answer out of range');
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)), at + ' bad value');
  if (q.kind === 'pick' && !['robot'].includes(g.id)) {
    const right = q.opts[q.answer[0]];
    assert.strictEqual(q.opts.filter(o => o === right).length, 1, at + ' right answer appears twice');
    if (g.id !== 'stray') assert.strictEqual(new Set(q.opts).size, q.opts.length, at + ' repeated options');
  }
  if (q.kind === 'do') { // the listed taps must solve it, and it must not start solved
    assert(!q.done(q.state), at + ' starts solved');
    let taps = 0;
    for (const i of q.answer) { if (q.done(q.state)) break; assert(q.press(i, q.state) !== 'miss', at + ' solution misses'); taps++; }
    assert(q.done(q.state) && taps < q.max, at + ' is not solved by its answer');
  }
  if (q.kind === 'set') assert.strictEqual(new Set(q.answer).size, q.answer.length, at);
  made++;
}
/* Slow Reveal: four answers of one category and color at every level, and every photo is in its folder with a credit */
{
  const g = Games.GAMES.find(x => x.id === 'reveal'), seen = new Set(), fs = require('fs'), dir = require('path').join(__dirname, '../photos/');
  for (let L = 1; L <= 7; L++) for (let i = 0; i < 600; i++) {
    const q = g.make(L), names = q.opts.map(o => o.match(/photos\/([\w-]+)\.jpg/)[1]); names.forEach(n => seen.add(n));
    assert.strictEqual(new Set(names).size, 4); assert.strictEqual(new Set(names.map(n => n.split('-')[0])).size, 1); assert(q.stage.includes(`photos/${names[q.answer[0]]}.jpg`));
  }
  /* with insects and spiders hidden, none of their photos come up, and everything else still does */
  const buggy = n => n.includes('bugs-') || n === 'whitekitchen-1', rest = new Set(); Games.bugs = false;
  for (let L = 1; L <= 7; L++) for (let i = 0; i < 600; i++) { const names = g.make(L).opts.map(o => o.match(/photos\/([\w-]+)\.jpg/)[1]); assert.strictEqual(new Set(names).size, 4); names.forEach(n => { assert(!buggy(n), n + ' should be hidden'); rest.add(n); }); }
  Games.bugs = true; assert.deepStrictEqual([...rest].sort(), [...seen].filter(n => !buggy(n)).sort());
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg')), credits = fs.readFileSync(dir + 'CREDITS.md', 'utf8');
  assert.deepStrictEqual([...seen].map(n => n + '.jpg').sort(), files.sort()); files.forEach(f => assert(credits.includes(`| ${f} | [`), f + ' has no credit'));
}
/* Fold and Poke: fold every point of the sheet along, and see that the right answer has a hole exactly where the poke goes through */
{
  const g = Games.GAMES.find(x => x.id === 'fold'), kinds = new Set(), inside = (h, x, y) => { let on = false; h.forEach((p, i) => { const q = h[(i + 1) % h.length]; if (p[1] > y !== q[1] > y && x < (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]) + p[0]) on = !on; }); return on; };
  const drawn = o => [...o.match(/<path d="([^"]*)" fill="#1B2A41"/)[1].matchAll(/M([^Z]*)Z/g)].map(m => m[1].split('L').map(p => p.split(' ').map(v => (v - 50) / 23)));
  for (let L = 1; L <= 7; L++) for (let i = 0; i < 200; i++) kinds.add(JSON.stringify(g.make(L).folded.steps));
  for (let L = 1; L <= 7; L++) for (let i = 0; i < 80; i++) {
    const q = g.make(L), { steps, holes, sheet } = q.folded, looks = q.opts.map(drawn), off = q.opts.map(() => 0);
    const poked = (x, y) => { let p = [x, y]; steps.forEach(s => s.forEach(([a, b, k]) => { const v = a * p[0] + b * p[1] - k; if (v < 0) p = [p[0] - 2 * v * a / (a * a + b * b), p[1] - 2 * v * b / (a * a + b * b)]; })); return holes.some(h => inside(h, p[0], p[1])); };
    for (let x = -1.96; x < 2; x += 0.08) for (let y = -1.95; y < 2; y += 0.08) {
      const hit = poked(x, y), e = 0.01, miss = inside(sheet, x, y) ? looks.map((d, n) => d.some(h => inside(h, x, y)) === hit ? -1 : n).filter(n => n >= 0) : [];
      if (miss.length && [[e, e], [-e, e], [e, -e], [-e, -e]].every(d => poked(x + d[0], y + d[1]) === hit)) miss.forEach(n => off[n]++); // points right at an edge do not count
    }
    off.forEach((n, k) => k === q.answer[0] ? assert.strictEqual(n, 0, `fold level ${L}: the right answer is off by ${n}`) : assert(n >= 8, `fold level ${L}: a wrong answer looks right (off by ${n})`));
  }
  assert(kinds.size > 100, 'only ' + kinds.size + ' ways to fold');
  console.log(kinds.size + ' ways to fold in Fold and Poke');
}
console.log(`${made} questions checked, all fair`);
