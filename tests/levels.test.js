/* Checks choosing a difficulty and moving between them. Needs Playwright: node tests/levels.test.js [screenshot folder] */
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
const url = 'file://' + path.join(__dirname, '../index.html'), shots = process.argv[2];
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), errors = [];
  const open = async (width, height) => { const p = await b.newPage({ viewport: { width, height }, hasTouch: true }); p.on('pageerror', e => errors.push(e.message)); await p.goto(url); return p; };
  const answer = (p, i, ok) => p.evaluate(([i, ok]) => {
    const x = Thunk.panels()[i]; if (x.job) x.job.dead = true;
    x.q = Games.GAMES[0].make(x.level); x.taps = []; x.question(); const right = x.q.answer[0]; x.tap(ok ? right : right ? 0 : 1); x.job.dead = true; return x.level;
  }, [i, ok]);
  const NAMES = await (await open(800, 600)).evaluate(() => Games.RANKS);

  const solo = async k => { // each difficulty starts where it says, climbs, and drops
    const p = await open(1280, 720); await p.click('.m3'); await p.click('.card'); await p.click(`.rank >> nth=${k}`);
    assert((await p.innerText('.ready .at')).includes(NAMES[k])); await p.click('.ready .big'); await p.waitForTimeout(2500);
    assert.strictEqual(await p.innerText('.rankname'), NAMES[k]);
    await answer(p, 0, true); await answer(p, 0, true); const up = await answer(p, 0, true);
    assert.strictEqual(up, Math.min(7, k + 2)); if (k < 6) assert((await p.innerText('.shift')).includes(NAMES[k + 1]));
    if (shots && k === 2) await p.screenshot({ path: `${shots}/l-up.png` });
    await answer(p, 0, false); assert.strictEqual(await answer(p, 0, false), Math.max(1, up - 1)); await p.close();
  };
  const race = async () => { // teams differ, never drop below their choice, and can change between rounds
    const p = await open(1920, 1080); await p.click('text=Touch smartboard'); await p.click('.m1');
    await p.click('.teams .lvl >> nth=1'); if (shots) await p.screenshot({ path: `${shots}/l-sheet.png` });
    await p.click('.sheet .rank >> nth=5'); if (shots) await p.screenshot({ path: `${shots}/l-setup.png` });
    await p.click('text=Most points in the time'); await p.click('.seg:text-is("30")'); await p.click('.box > .big');
    await p.click('.lineup .lvl >> nth=0'); await p.click('.sheet .rank >> nth=2'); if (shots) await p.screenshot({ path: `${shots}/l-pick.png` });
    await p.click('.card'); if (shots) await p.screenshot({ path: `${shots}/l-ready.png` }); await p.click('.ready .big'); await p.waitForTimeout(2500);
    assert.deepStrictEqual(await p.evaluate(() => Thunk.panels().map(x => x.level)), [3, 6]);
    await answer(p, 0, false); assert.strictEqual(await answer(p, 0, false), 3);
    for (let i = 0; i < 4; i++) await answer(p, 1, true);
    await p.waitForSelector('.board', { timeout: 45000 }); assert((await p.innerText('.box')).includes('start the next game at ' + NAMES[6]));
    if (shots) await p.screenshot({ path: `${shots}/l-score.png` });
    await p.click('text=Next round'); assert((await p.innerText('.lineup')).includes(NAMES[6]));
  };
  const small = async () => { for (const [n, w, h] of [['phone', 844, 390], ['tall', 390, 844]]) {
    const p = await open(w, h); const shot = s => shots && p.screenshot({ path: `${shots}/l-${n}-${s}.png` });
    await p.click('.m3'); await p.click('.card'); await shot('level');
    const box = await p.evaluate(() => [...document.querySelectorAll('.rank')].map(r => { const x = r.getBoundingClientRect(); return [x.left, x.right, x.width, r.scrollWidth - r.clientWidth]; }));
    assert(box.every(x => x[0] >= 0 && x[1] <= w && x[2] >= 44 && x[3] <= 0), n + ' cards do not fit ' + JSON.stringify(box));
    assert(!/grade|junior/i.test(await p.innerText('.ranks')), 'grades should not show');
    await p.goto(url); await p.click('.m2'); await shot('check'); await p.goto(url); await p.click('.m1'); await p.click('.seg:text-is("4")'); await p.click('.box > .big'); await shot('pick');
    await p.click('.card'); await shot('ready');
  } };
  await Promise.all([...Array(7).keys()].map(solo).concat(race(), small()));
  await b.close(); assert.deepStrictEqual(errors, []); console.log('All seven difficulties work');
})().catch(e => { console.error(e); process.exit(1); });
