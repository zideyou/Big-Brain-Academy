/* Answers every game at every level with each kind of input, using real browser events.
   Needs Playwright: node tests/inputs.test.js [screenshot folder] */
const { chromium } = require('playwright'), path = require('path');
const url = 'file://' + path.join(__dirname, '../index.html'), shots = process.argv[2];
const INPUTS = { phone: 'Monitor', touch: 'Touch smartboard', mouse: 'Monitor', letters: 'Monitor', arrows: 'Monitor' };
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const bad = [];
  const run = async ([input, mode]) => {
    const p = await b.newPage({ viewport: input === 'phone' ? { width: 844, height: 390 } : { width: 1920, height: 1080 }, hasTouch: input === 'touch' || input === 'phone' });
    p.on('pageerror', e => bad.push(input + ': ' + e.message));
    await p.goto(url); await p.click(`.seg:text-is("${mode}")`);
    if (shots && input === 'phone') await p.screenshot({ path: `${shots}/p-home.png` });
    if (shots && input === 'letters') { await p.screenshot({ path: `${shots}/m-home.png` }); await p.click('.m1'); await p.screenshot({ path: `${shots}/m-setup.png` }); await p.keyboard.press('Escape'); }
    let played = 0;
    const games = await p.evaluate(() => Games.GAMES.map(g => g.id));
    for (const [k, id] of games.entries()) for (let L = 1; L <= 7; L++) {
      if (k % 6 === 0 && L === 1 || ['burrow', 'comet'].includes(id) && L % 2) { // a fresh round now and then, so its clock never runs out
        await p.goto(url); await p.click(`.seg:text-is("${mode}")`); await p.click('.m3'); await p.click('.card'); await p.click('.rank'); await p.click('.ready .big'); await p.waitForTimeout(2500);
      }
      const a = await p.evaluate(([id, L]) => {
        const x = Thunk.panels()[0]; for (const j of [x.job, x.ticker]) if (j) j.dead = true;
        x.over = false; x.game = Games.GAMES.find(g => g.id === id); x.level = L; x.q = x.game.make(L); x.taps = []; x.cur = -1; x.question(); x.was = x.right;
        return { list: x.q.answer, cols: x.cols, kind: x.q.kind };
      }, [id, L]);
      if (shots && input === 'phone' && L === 7) await p.screenshot({ path: `${shots}/p-${id}.png` });
      if (shots && input === 'letters' && L === 5) await p.screenshot({ path: `${shots}/m-${id}.png` });
      let cur = 0; if (input === 'arrows') await p.keyboard.press('ArrowRight');
      const lit = i => a.kind === 'time' ? p.waitForFunction(i => Thunk.panels()[0].lit === i, i) : a.kind === 'pop' && p.waitForFunction(i => Thunk.panels()[0].up.includes(i), i); // wait for the light, or for it to pop up
      for (const i of a.list) {
        if (input === 'letters') { await lit(i); await p.keyboard.press('ABCDEFGHIJKLMNOPQRSTUVWXYZ1234'[i].toLowerCase()); }
        else if (input === 'arrows') {
          const go = async (n, plus, minus) => { for (let k = 0; k < Math.abs(n); k++) await p.keyboard.press(n > 0 ? plus : minus); };
          const across = (i % a.cols) - (cur % a.cols), down = Math.floor(i / a.cols) - Math.floor(cur / a.cols);
          if (down < 0) { await go(down, 'ArrowDown', 'ArrowUp'); await go(across, 'ArrowRight', 'ArrowLeft'); } else { await go(across, 'ArrowRight', 'ArrowLeft'); await go(down, 'ArrowDown', 'ArrowUp'); }
          cur = i; await lit(i); await p.keyboard.press('Enter');
        } else {
          const r = await p.evaluate(i => { const r = Thunk.panels()[0].dom.opts.children[i].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, i);
          await lit(i); if (input === 'touch' || input === 'phone') await p.touchscreen.tap(...r); else await p.mouse.click(...r);
        }
      }
      if (await p.evaluate(() => { const x = Thunk.panels()[0]; return x.right === x.was + 1; })) played++; else bad.push(`${input}: ${id} level ${L} did not accept the right answer`);
    }
    console.log(`${input}: ${played} of ${games.length * 7} right answers accepted`);
  };
  await Promise.all(Object.entries(INPUTS).map(run));
  await b.close();
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
  console.log('Every game works with every input');
})();
