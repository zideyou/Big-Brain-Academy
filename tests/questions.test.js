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
console.log(`${made} questions checked, all fair`);
