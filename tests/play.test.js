/* Plays the real page in a browser. Needs Playwright: node tests/play.test.js [screenshot folder] */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const shots = process.argv[2]; if (shots) fs.mkdirSync(shots, { recursive: true });
const url = 'file://' + path.join(__dirname, '../index.html');
const sizes = { board: [1920, 1080], laptop: [1280, 720], phone: [844, 390], tall: [390, 844] };
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const bad = [];
  const look = async ([name, [width, height]]) => {
    const p = await b.newPage({ viewport: { width, height }, hasTouch: true });
    p.on('pageerror', e => bad.push(name + ': ' + e.message));
    const shot = n => shots && p.screenshot({ path: `${shots}/${name}-${n}.png` });
    await p.goto(url); await p.waitForTimeout(200); await shot('home');
    await p.click('.m1'); await shot('setup');
    await p.click('.box > .big'); await shot('pick');
    await p.click('.card'); await shot('ready');
    await p.click('.ready .big'); await p.waitForTimeout(2600); await shot('race');
    /* every game and level: do all answers fit, and are they big enough to tap? */
    for (const n of [1, 2, 4]) {
      if (n === 1) { await p.keyboard.press('Escape'); await p.click('text=Stop this game'); await p.goto(url); await p.click('.m3'); await shot('practice'); await p.click('.card'); await shot('level'); await p.click('.rank'); await p.click('.ready .big'); await p.waitForTimeout(2600); }
      else { await p.goto(url); await p.click('text=Touch smartboard'); await p.click('.m1'); await p.click(`.seg:text-is("${n}")`); await p.click('.box > .big'); await p.click('.card'); await p.click('.ready .big'); await p.waitForTimeout(2600); await shot('teams' + n); }
      const r = await p.evaluate(() => {
        const x = Thunk.panels()[0], out = [];
        for (const g of Games.GAMES) for (let L = 1; L <= 7; L++) {
          clearTimeout(0); if (x.job) x.job.dead = true; x.game = g; x.level = L; x.q = g.make(L); x.question();
          const box = x.dom.play.getBoundingClientRect(), k = [...x.dom.opts.children].map(o => o.getBoundingClientRect()), s = x.dom.stage.getBoundingClientRect();
          const w = Math.min(...k.map(r => Math.min(r.width, r.height)));
          const spill = Math.max(...k.map(r => Math.max(r.right - box.right, r.bottom - box.bottom, box.left - r.left)), s.height ? Math.max(box.top - s.top, box.left - s.left, s.right - box.right) : 0);
          out.push([g.id, L, Math.round(w), Math.round(spill)]);
        }
        return out;
      });
      const small = r.filter(x => x[2] < 30), spill = r.filter(x => x[3] > 2);
      console.log(`${name}, ${n} panel(s): smallest answer ${Math.min(...r.map(x => x[2]))}px`, small.length ? 'under 30px: ' + small.map(x => x.slice(0, 3).join('/')).join(' ') : '');
      if (spill.length) bad.push(`${name} ${n}: does not fit ${spill.map(x => x.join('/')).join(' ')}`);
      if (shots && (name === 'board' && n === 2 || name === 'phone' && n === 2)) for (const L of [2, 5]) for (const s of ['spot', 'remember', 'reason', 'count', 'picture']) {
        for (let half = 0; half < 2; half++) {
          await p.evaluate(([L, s, half]) => { const gs = Games.GAMES.filter(g => g.skill === s).slice(half * 2); Thunk.panels().forEach((x, i) => { if (x.job) x.job.dead = true; x.game = gs[i]; x.level = L; x.q = gs[i].make(L); x.question(); }); }, [L, s, half]);
          await shot(`${s}${half}-L${L}`);
        }
      }
    }
    await p.close();
  };
  const open = async () => {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, hasTouch: true });
    p.on('pageerror', e => bad.push('play: ' + e.message)); await p.goto(url); return p;
  };
  /* a whole race by tapping */
  const race = async style => {
    const p = await open();
    await p.click('text=Touch smartboard'); await p.click('.m1'); await p.click(`text=${style}`); await p.click('.seg:text-is("3") >> nth=1'); await p.click('.seg:text-is("30")'); await p.click('.box > .big');
    await p.evaluate(() => setInterval(() => Thunk.panels().forEach((x, i) => { if (!x.open) return; const a = x.q.answer[x.taps.length], t = a === undefined || Math.random() < 0.1 * (i + 1) ? Math.floor(Math.random() * x.q.opts.length) : a; /* after a slip in a hands-on game, tap anything */ x.dom.opts.children[t].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); }), 90));
    for (let r = 0; r < 3; r++) {
      await p.click('text=Spin the wheel'); await p.click('.verdict .big'); const said = await (await p.waitForSelector('.verdict .big:text-is("Play it")', { timeout: 15000 })).evaluate(b => b.closest('.verdict').querySelector('h2').textContent);
      await p.click('text=Play it'); if (await p.innerText('.ready h2') !== said) bad.push('the wheel should start the game it landed on');
      for (let t = 0; t < (style === 'Take turns' ? 2 : 1); t++) await p.click('.ready .big', { timeout: 60000 });
      await p.waitForSelector('.board', { timeout: 60000 });
      if (r < 2) await p.click('text=Next round');
    }
    console.log(style + ':', await p.innerText('h2'));
    if (shots) await p.screenshot({ path: `${shots}/final-${style.split(' ')[1]}.png` });
  };
  /* a whole Brain Check by keyboard, with a pause */
  const check = async () => {
    const p = await open(); await p.click('.m2'); await p.click('.rank');
    for (let i = 0; i < 5; i++) {
      await p.click('.ready .big', { timeout: 60000 }); await p.waitForTimeout(2400);
      if (i === 0) {
        await p.keyboard.press('Escape'); const a = await p.innerText('.clock b'); await p.waitForTimeout(1500); if (a !== await p.innerText('.clock b')) bad.push('clock runs while paused'); await p.click('text=Keep playing');
      }
      for (let k = 0; k < 40; k++) { await p.keyboard.press(['ArrowRight', 'ArrowDown', 'ArrowLeft'][k % 3]); await p.keyboard.press('Enter'); await p.waitForTimeout(300); }
    }
    await p.waitForSelector('.report', { timeout: 60000 }); if (shots) await p.screenshot({ path: `${shots}/report.png` });
    console.log('Brain Check:', await p.innerText('.report .huge'), 'points by keyboard');
  };
  /* a race to a points goal ends when a team gets there */
  const goal = async () => {
    const p = await open(); await p.click('text=Touch smartboard'); await p.click('.m1'); await p.click('text=Points goal'); await p.fill('.aim input', '1150'); await p.click('text=Spinning wheel'); await p.click('.seg:text-is("30")'); await p.click('.box > .big');
    if (!(await p.innerText('.bar')).includes('1150')) bad.push('the chosen goal should show'); await p.click('.verdict .big'); await p.click('text=Play it', { timeout: 15000 });
    await p.click('.ready .big'); await p.waitForTimeout(2500); await p.evaluate(() => { Thunk.panels()[1].score = 1200; });
    await p.waitForSelector('.board', { timeout: 60000 }); if (!(await p.innerText('.box')).includes('Final score')) bad.push('reaching the goal should end the race');
  };
  /* on a monitor, 3 or more teams must take turns */
  const crowd = async () => {
    const p = await open(); await p.click('text="Monitor"'); await p.click('.m1'); await p.click('.seg:text-is("2")');
    if (await p.locator('text=All together').count() !== 1) bad.push('two teams on a monitor should have both choices');
    await p.click('.seg:text-is("4")');
    if (await p.locator('text=All together').count()) bad.push('four teams on a monitor should take turns');
  };
  await Promise.all([...Object.entries(sizes).map(look), race('All together'), race('Take turns'), check(), crowd(), goal()]);
  await b.close();
  if (bad.length) { console.error([...new Set(bad)].join('\n')); process.exit(1); }
  console.log('Everything passed');
})();
