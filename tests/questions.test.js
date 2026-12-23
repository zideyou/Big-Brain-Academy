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
console.log(`${made} questions checked, all fair`);
