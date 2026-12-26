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
    await p.click('text=Touch smartboard'); await p.click('.m1'); await p.click(`text=${style}`); await p.fill('.slide input', '3'); if (style === 'All together') await p.click('text=Most points in the time'); await p.click('.seg:text-is("30")'); await p.click('.box > .big');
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
  /* with a points goal, the first team there wins the round, and the most rounds win the game */
  const goal = async () => {
    const p = await open(); await p.evaluate(() => localStorage.setItem('thunk.v1', JSON.stringify({ screen: 'touch', race: { rounds: 'goal', goal: 3000, screen: 'touch' } }))); await p.reload();
    await p.click('.m1'); if (await p.innerText('.slide output') !== '5' || await p.inputValue('.aim input') !== '500') bad.push('an old whole-race goal should turn into the new defaults');
    if (shots) await p.screenshot({ path: `${shots}/goal-setup.png` });
    const knob = await p.locator('.slide input').boundingBox(); await p.touchscreen.tap(knob.x + knob.width - 10, knob.y + knob.height / 2);
    if (await p.innerText('.slide output') !== '15') bad.push('tapping the end of the slider should set 15 rounds');
    await p.fill('.slide input', '3'); await p.fill('.aim input', '150'); await p.click('.box > .big');
    if (!(await p.innerText('.bar')).includes('Round 1 of 3, race to 150')) bad.push('the round and goal should show');
    const start = async () => { await p.click('.card'); await p.click('.ready .big'); await p.waitForFunction(() => Thunk.panels()[0].open); };
    const hit = i => p.evaluate(i => { const x = Thunk.panels()[i]; if (x.job) x.job.dead = true; x.q = Games.GAMES[0].make(x.level); x.taps = []; x.question(); const was = x.score; x.tap(x.q.answer[0]); return x.score - was; }, i);
    const winRound = async i => { while (await p.evaluate(i => !Thunk.panels()[i].over, i)) await hit(i); };
    await start();
    const speed = await p.evaluate(() => { const x = Thunk.panels()[0]; x.level = x.start; return [0, 1000, 3000, 60000].map(ms => { x.age = ms; return x.worth(); }); });
    if (!(speed[0] > speed[1] && speed[1] > speed[2] && speed[2] > speed[3] && Math.abs(speed[0] - speed[3] * 2) <= 1)) bad.push('faster answers should earn more: ' + speed);
    await hit(0); if (shots) await p.screenshot({ path: `${shots}/goal-race.png` }); await winRound(1);
    await p.waitForSelector('.words'); if (!(await p.innerText('.words')).includes('Blue wins the round')) bad.push('Blue got there first');
    if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: `${shots}/goal-won.png` }); }
    await p.waitForSelector('.board'); const one = await p.innerText('.box'); if (!one.includes('Blue wins round 1') || one.includes('Final')) bad.push('a goal should win the round, not the game: ' + one);
    if (shots) await p.screenshot({ path: `${shots}/goal-score.png` });
    await p.click('text=Next round'); await start(); await winRound(0); await p.waitForSelector('.board'); await p.click('text=Next round');
    /* ending a round early gives it to the team in front */
    await start(); await hit(1); await p.keyboard.press('Escape'); await p.click('text=End this round now'); await p.waitForSelector('.board');
    const end = await p.innerText('.box'); if (!end.includes('Blue wins the game') || !end.includes('2 won') || !end.includes('1 won')) bad.push('two rounds of three should win the game: ' + end);
    if (shots) await p.screenshot({ path: `${shots}/goal-final.png` });
  };
  /* teams taking turns get the same time each, and are never offered a points goal */
  const turns = async () => {
    const p = await open(); await p.click('text=Touch smartboard'); await p.click('.m1');
    const goal = p.locator('text=Race to a points goal'), secs = p.locator('text=Seconds each');
    if (!await goal.isVisible() || await secs.isVisible()) bad.push('teams together should race to a goal at first');
    await p.click('text=Take turns');
    if (await goal.isVisible() || await p.locator('.aim').isVisible() || !await secs.isVisible()) bad.push('taking turns should offer seconds, not a goal');
    if (shots) { await p.evaluate(() => document.querySelector('.slide').scrollIntoView()); await p.screenshot({ path: `${shots}/turns-setup.png` }); }
    await p.fill('.slide input', '1'); await p.click('.box > .big'); if ((await p.innerText('.bar')).includes('race to')) bad.push('no goal should show in turns');
    await p.click('.card'); if (/points wins/.test(await p.innerText('.ready'))) bad.push('no goal should show before a turn');
    await p.click('.ready .big'); await p.waitForFunction(() => Thunk.panels()[0].open);
    await p.evaluate(() => { const x = Thunk.panels()[0]; x.score = 600; if (x.job) x.job.dead = true; x.q = Games.GAMES[0].make(1); x.taps = []; x.question(); x.tap(x.q.answer[0]); });
    if (await p.evaluate(() => Thunk.panels()[0].over)) bad.push('passing 500 points should not end a turn');
    if (await p.locator('.lanes').count()) bad.push('a turn should show the clock');
    await p.keyboard.press('Escape'); await p.click('text=Stop this game'); await p.click('text=Back'); await p.click('text=All together');
    if (!await goal.isVisible() || !await p.locator('.aim').isVisible()) bad.push('the goal should come back for teams together');
  };
  /* teams together answer in step: the early ones wait, and a slow one runs out of time */
  const step = async () => {
    const p = await open(); await p.click('text=Touch smartboard'); await p.click('.m1'); await p.click('.seg:text-is("3")'); await p.click('.box > .big'); await p.click('.card'); await p.click('.ready .big');
    const all = f => p.evaluate(f), allOpen = () => p.waitForFunction(() => Thunk.panels().every(x => x.open));
    const tap = (i, ok) => p.evaluate(([i, ok]) => { const x = Thunk.panels()[i], a = x.q.answer[0]; x.tap(ok ? a : a ? 0 : 1); }, [i, ok]);
    await allOpen(); await all(() => { window.was = Thunk.panels().map(x => x.q); });
    await tap(0, true); await p.waitForTimeout(900);
    if (await p.innerText('.hold >> nth=0') !== 'Waiting for Blue and Green') bad.push('an early team should wait: ' + await p.innerText('.hold >> nth=0'));
    if (shots) await p.screenshot({ path: `${shots}/wait.png` });
    await tap(1, false); await p.waitForTimeout(1800);
    if (await all(() => Thunk.panels().some((x, i) => x.q !== was[i]))) bad.push('nobody should move on before every team has answered');
    if (await p.innerText('.hold >> nth=1') !== 'Waiting for Green') bad.push('the message should name who is left');
    await tap(2, true); await p.waitForFunction(() => Thunk.panels().every((x, i) => x.q !== was[i] && x.open), null, { timeout: 3000 });
    if (await p.locator('.waiting').count()) bad.push('waiting should end with the next question');
    /* two teams answer, the third does nothing */
    const began = await all(() => Thunk.panels()[2].age); await p.waitForTimeout(3000); await tap(0, true); await tap(1, true);
    await p.waitForSelector('.hurry', { timeout: 12000 }); const age = await all(() => Thunk.panels()[2].age); if (began > 1500 || age < 9900 || age > 11000) bad.push('the time should run from the start of the question, not from the first answer: ' + age); if (shots) await p.screenshot({ path: `${shots}/hurry.png` });
    await p.keyboard.press('Escape'); const late = await all(() => Thunk.panels()[2].age); await p.waitForTimeout(600); if (late !== await all(() => Thunk.panels()[2].age)) bad.push('the time left should stop while paused'); await p.click('text=Keep playing');
    await p.waitForFunction(() => Thunk.panels()[2].asked === 2, null, { timeout: 9000 }); await allOpen();
    if (!await all(() => Thunk.panels().every(x => x.asked === 2) && Thunk.panels()[2].right === 1)) bad.push('a team out of time should miss, and all should move on');
    /* Comet Catch: a tap just after the comet leaves still counts while another team waits */
    await all(() => Thunk.panels().forEach(x => { if (x.job) x.job.dead = true; x.game = Games.GAMES.find(g => g.id === 'comet'); x.next(); }));
    await allOpen(); await all(() => { Thunk.panels()[0].finish(false); window.score = Thunk.panels()[1].right; });
    await p.evaluate(() => new Promise(done => { const x = Thunk.panels()[1], a = x.q.answer[0]; let on = false; (function look() { if (x.lit === a) on = true; else if (on) return requestAnimationFrame(() => requestAnimationFrame(() => { x.tap(a); done(); })); requestAnimationFrame(look); })(); }));
    if (!await all(() => Thunk.panels()[1].right === score + 1)) bad.push('a slightly late tap in Comet Catch should count');
  };
  /* on a monitor, 3 or more teams must take turns */
  const crowd = async () => {
    const p = await open(); await p.click('text="Monitor"'); await p.click('.m1'); await p.click('.seg:text-is("2")');
    if (await p.locator('text=All together').count() !== 1) bad.push('two teams on a monitor should have both choices');
    await p.click('.seg:text-is("4")');
    if (await p.locator('text=All together').count()) bad.push('four teams on a monitor should take turns');
  };
  /* Slow Reveal shows the whole picture after a right or wrong answer, and hiding insects and spiders is remembered */
  const reveal = async () => {
    const p = await open(), hide = p.locator('.sets .field:last-child .seg').nth(1);
    await hide.click(); await p.reload(); if (await hide.getAttribute('aria-pressed') !== 'true' || await p.evaluate(() => Games.bugs)) bad.push('hiding insects and spiders should be remembered');
    await p.click('.m3'); await p.click('.card'); await p.click('.rank'); await p.click('.ready .big'); await p.waitForFunction(() => Thunk.panels()[0].open);
    for (const [name, zoom] of [['squares', false], ['zoom', true]]) for (const right of [true, false]) {
      await p.evaluate(zoom => { const x = Thunk.panels()[0]; if (x.job) x.job.dead = true; x.game = Games.GAMES.find(g => g.id === 'reveal'); do x.q = x.game.make(4); while (x.q.stage.includes('class="zoom"') !== zoom); x.taps = []; x.question(); }, zoom);
      const whole = () => p.evaluate(() => { const s = Thunk.panels()[0].dom.stage, z = s.querySelector('.zoom'); return z ? getComputedStyle(z).transform === 'none' : [...s.querySelectorAll('.peel')].every(r => getComputedStyle(r).opacity === '0'); });
      await p.waitForTimeout(500); if (await whole()) bad.push(name + ' should start covered'); if (shots) await p.screenshot({ path: `${shots}/reveal-${name}-before.png` });
      await p.evaluate(right => { const x = Thunk.panels()[0], a = x.q.answer[0]; window.asked = x.q; x.tap(right ? a : (a + 1) % 4); }, right); if (!await whole()) bad.push(name + ' should show the full picture after an answer');
      await p.waitForTimeout(1500); if (!await p.evaluate(() => Thunk.panels()[0].q === asked)) bad.push(name + ' should leave time to see the picture'); if (shots) await p.screenshot({ path: `${shots}/reveal-${name}-${right ? 'right' : 'wrong'}.png` });
      await p.waitForFunction(() => Thunk.panels()[0].q !== asked); if (await p.evaluate(() => Thunk.panels()[0].dom.stage.classList.contains('whole'))) bad.push(name + ': the next picture should start covered');
    }
  };
  /* the wheel: 30 games, the game at the pointer is named while it turns, and there is one more try in each round */
  const wheel = async () => {
    const p = await open(); await p.evaluate(() => localStorage.setItem('thunk.v1', JSON.stringify({ screen: 'touch', race: { screen: 'touch', choose: 'wheel' } }))); await p.reload(); await p.click('.m1'); await p.click('.box > .big');
    if (await p.locator('.turning text').count() !== 30) bad.push('the wheel should have 30 games');
    /* the name on the slice that touches the tip of the pointer */
    const at = () => p.evaluate(() => { const r = document.querySelector('.disc svg > path').getBoundingClientRect(), y = r.top + r.height / 2; for (let x = r.left + 4; x > r.left - 40; x -= 2) { const e = document.elementsFromPoint(x, y).find(e => e.matches('.turning path')); if (e) return e.nextElementSibling.textContent; } });
    const names = new Set(), spin = async () => { while (await p.locator('.verdict .big:disabled').count()) { names.add(await p.innerText('.verdict h2') + (await p.locator('.verdict .pic svg').count() ? '' : ' without a picture')); await p.waitForTimeout(60); } };
    for (const again of [true, false]) {
      await p.click(again ? '.verdict .big' : 'text=Spin again'); await spin(); const said = await p.innerText('.verdict h2');
      if (await at() !== said) bad.push(`the pointer is at ${await at()}, not ${said}`); if (await p.locator('text=Spin again').count() !== (again ? 1 : 0)) bad.push('there should be one more try');
      await p.click('text=Choose a game instead'); await p.click('text=Spin the wheel'); if (await p.innerText('.verdict h2') !== said || await at() !== said || await p.locator('text=Spin again').count() !== (again ? 1 : 0)) bad.push('leaving the wheel should not give another try');
    }
    if (names.size < 10 || [...names].some(n => n.includes('without'))) bad.push('games should show while the wheel turns: ' + [...names]);
    console.log('Wheel:', names.size, 'games named while turning');
  };
  await Promise.all([...Object.entries(sizes).map(look), race('All together'), race('Take turns'), check(), crowd(), goal(), turns(), step(), reveal(), wheel()]);
  await b.close();
  if (bad.length) { console.error([...new Set(bad)].join('\n')); process.exit(1); }
  console.log('Everything passed');
})();
