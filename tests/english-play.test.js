/* Plays the English option in a browser. Needs Playwright: node tests/english-play.test.js [part]
   Parts: board, laptop, phone, tall (does everything fit?), race, check, lists, keys. With no part, all of them run. */
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
const url = 'file://' + path.join(__dirname, '../index.html'), sizes = { board: [1920, 1080], laptop: [1280, 720], phone: [844, 390], tall: [390, 844] };
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), bad = [];
  const open = async (name, w, h, english, screen, speed) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: true });
    if (speed) await p.addInitScript(k => { const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = f => raf(t => f(t * k)); }, speed); // the game's own clock runs faster
    p.on('pageerror', e => bad.push(name + ': ' + e.message)); await p.goto(url);
    await p.evaluate(([e, s]) => localStorage.setItem('thunk.v1', JSON.stringify({ screen: s, sound: false, english: e })), [Object.assign({ on: true, lessons: ['ge1/5'], own: [] }, english), screen || 'touch']); await p.reload(); return p;
  };
  /* every game and level: do answers and words fit, for 1, 2 and 4 teams? */
  const fits = name => async () => {
    for (const n of [1, 2, 4]) {
      const p = await open(name, ...sizes[name]);
      if (n === 1) { await p.click('.m3'); await p.click('.card'); await p.click('.rank'); } else { await p.click('.m1'); await p.click(`.seg:text-is("${n}")`); await p.click('.box > .big'); await p.click('.card'); }
      await p.click('.ready .big'); await p.waitForTimeout(2500);
      const r = await p.evaluate(() => {
        const x = Thunk.panels()[0], out = [], keys = English.books.flatMap(b => b.lessons.map(l => l.key)), gs = English.games(English.words(keys), English.extra(keys));
        const measure = (at) => {
          const box = x.dom.play.getBoundingClientRect(), k = [...x.dom.opts.children].map(o => o.getBoundingClientRect()), s = x.dom.stage.getBoundingClientRect();
          const spill = Math.max(0, ...k.map(r => Math.max(r.right - box.right, r.bottom - box.bottom, box.left - r.left)), s.height ? Math.max(box.top - s.top, box.left - s.left, s.right - box.right) : 0);
          let cut = ''; // words that stick out of their picture
          x.el.querySelectorAll('.play svg').forEach(v => { const f = v.getBoundingClientRect(); v.querySelectorAll('text').forEach(t => { if (t.closest('.popper')) return; const r = t.getBoundingClientRect(); if (r.left < f.left - 1 || r.right > f.right + 1) cut = t.textContent; }); });
          const text = Math.min(...[...x.el.querySelectorAll('.play svg text')].map(t => t.getAttribute('font-size') * t.getScreenCTM().a), 99);
          out.push([at, Math.round(Math.min(...k.map(r => Math.min(r.width, r.height)), 999)), Math.round(spill), cut, Math.round(text * 10) / 10]);
        };
        for (const g of gs) for (let L = 1; L <= 7; L++) for (let i = 0; i < 4; i++) {
          if (x.job) x.job.dead = true; x.game = g; x.level = L; x.q = g.make(L); x.taps = [];
          if (x.q.intro) { x.show(x.q.intro.ask, x.q.intro.art, x.q.intro.opts || []); measure(`${g.id}/${L} intro`); if (x.q.intro.opts) x.q.cols = x.cols; }
          x.question(); x.open = false; if (x.job) x.job.dead = true; measure(`${g.id}/${L}`);
        }
        return out;
      });
      const spill = [...new Set(r.filter(x => x[2] > 2).map(x => x[0] + ':' + x[2]))], cut = [...new Set(r.filter(x => x[3]).map(x => x[0] + ':' + x[3]))], small = [...new Set(r.filter(x => x[1] < 30).map(x => x[0]))], tiny = r.reduce((a, x) => x[4] < a[4] ? x : a);
      console.log(`${name}, ${n} panel(s): smallest answer ${Math.min(...r.map(x => x[1]))}px${small.length ? ' (' + small.join(' ') + ')' : ''}, smallest letters ${tiny[4]}px in ${tiny[0]}`);
      if (spill.length) bad.push(`${name} ${n}: does not fit ${spill.join(' ')}`); if (cut.length) bad.push(`${name} ${n}: words cut off ${cut.join(' ')}`);
      await p.close();
    }
  };
  const player = p => p.evaluate(() => setInterval(() => Thunk.panels().forEach((x, i) => { if (!x.open) return; const a = x.q.answer[x.taps.length], t = a === undefined || Math.random() < 0.05 * (i + 1) ? Math.floor(Math.random() * x.q.opts.length) : a; x.dom.opts.children[t].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); }), 120));
  const parts = {
    /* a race with the wheel, two teams together */
    race: async () => {
      const p = await open('race', 1280, 720, { lessons: ['lll1/70', 'lll2/16'] }, 'touch', 3); await p.click('.m1'); assert(/^LLL1: L70 · LLL2: L16$/.test(await p.innerText('.lessons-now')));
      await p.fill('.slide input', '3'); await p.click('.seg:text-is("200")'); await p.click('.box > .big'); await player(p); const seen = [];
      for (let r = 0; r < 3; r++) {
        await p.click('text=Spin the wheel'); await p.click('.verdict .big'); await p.click('text=Play it', { timeout: 15000 }); seen.push(await p.innerText('.ready h2')); assert(/in English/i.test(await p.innerText('.ready .tag')));
        await p.click('.ready .big'); await p.waitForSelector('.board', { timeout: 90000 }); if (r < 2) await p.click('text=Next round');
      }
      console.log('Race in English:', seen.join(', '), '-', await p.innerText('h2'));
    },
    /* Brain Check, then the English option off again */
    check: async () => {
      const p = await open('check', 1280, 720, {}, 'monitor', 5); await p.click('.m2'); await p.click('.rank'); await player(p);
      for (let i = 0; i < 5; i++) { await p.click('.ready .big', { timeout: 60000 }); assert.strictEqual(await p.evaluate(() => Thunk.panels()[0].game.english), true); }
      await p.waitForSelector('.report', { timeout: 60000 }); console.log('Brain Check in English:', await p.innerText('.huge'));
      await p.goto(url); await p.click('.m3'); const few = await p.locator('.card').count(); await p.click('.english .seg:text-is("Off")'); const many = await p.locator('.card').count(); assert(few === 5 && many === 12, `${few} and ${many} games`); assert(await p.isHidden('.lessons-now'));
      await p.reload(); await p.click('.m3'); assert.strictEqual(await p.locator('.card').count(), many, 'the switch is remembered');
      /* on a monitor, the spelling game uses the letters of the word as keys */
      await p.click('.english .seg:text-is("On")'); await p.click('.skill:has-text("Remember")'); await p.click('.card:has-text("Quick Glance")'); await p.click('.rank'); await p.click('.ready .big'); await p.waitForFunction(() => Thunk.panels()[0].open, null, { timeout: 15000 });
      assert.strictEqual(await p.locator('.tagkey').count(), 0); const word = await p.evaluate(() => { const q = Thunk.panels()[0].q; return q.answer.map(a => q.keys[a]).join(''); });
      for (const c of word) await p.keyboard.press(c.toLowerCase()); assert.strictEqual(await p.evaluate(() => Thunk.panels()[0].right), 1, 'typing ' + word);
    },
    /* every game but the clock and Burrow Pop (inputs.test.js has those), on a monitor: the letters on the answers play it, at an easy, a middle and the hardest level */
    keys: async () => {
      const names = await (async () => { const p = await open('keys', 1280, 720); const n = await p.evaluate(() => English.games(English.words(['ge1/5']), English.extra(['ge1/5'])).filter(g => !['clock-en', 'burrow-en'].includes(g.id)).map(g => [g.name, Games.SKILLS.find(s => s.id === g.skill).name])); await p.close(); return n; })();
      const todo = names.flatMap(n => [1, 4, 7].map(L => [...n, L])), done = todo.length;
      await Promise.all([1, 2, 3, 4].map(async () => {
        const p = await open('keys', 1280, 720, { lessons: ['ge1/5', 'lll1/72'] }, 'monitor', 4);
        while (todo.length) {
          const [name, skill, L] = todo.pop(), at = `${name} level ${L}`; await p.goto(url); await p.click('.m3'); await p.click(`.skill:has-text("${skill}")`); await p.click(`.card:has-text("${name}")`); await p.locator('.rank').nth(L - 1).click(); await p.click('.ready .big');
          for (let turn = 1; turn <= 2; turn++) {
            await p.waitForFunction(() => Thunk.panels()[0].open, null, { timeout: 30000 });
            const keys = await p.evaluate(() => { const x = Thunk.panels()[0], q = x.q, tags = [...x.dom.opts.children].map(o => (o.querySelector('.tagkey') || {}).textContent); return q.answer.map(a => q.keys ? q.keys[a] : tags[a]); });
            assert(keys.every(Boolean), at + ' has no letters');
            for (const k of keys) { if (await p.evaluate(n => Thunk.panels()[0].right >= n, turn)) break; await p.keyboard.press(k.toLowerCase()); }
            assert.strictEqual(await p.evaluate(() => Thunk.panels()[0].right), turn, `${at}: pressing ${keys} is not right`); await p.waitForFunction(() => !Thunk.panels()[0].open);
          }
        }
      }));
      console.log(`${done} games and levels played with the letter keys`);
    },
    /* choosing lessons and writing a list */
    lists: async () => {
      const p = await open('lists', 1280, 720); await p.click('.m1'); await p.click('.lessons-now'); const sum = () => p.innerText('.shelf-foot p');
      const book = n => p.click(`.book b:text-is("${n}")`), menu = (which, n, i) => p.selectOption(`[aria-label="${which} of ${n}"]`, String(i));
      assert.strictEqual(await sum(), 'GE1: L5 (10 words)'); assert.deepStrictEqual((await p.locator('.book b').allInnerTexts()), ['GE1', 'GE2', 'Beginners', 'LLL1', 'LLL2']);
      /* the first and last lesson come from menus, and never cross */
      await menu('First lesson', 'GE1', 0); assert.match(await sum(), /^GE1: L1 to L5 \(/); await menu('First lesson', 'GE1', 6); assert.match(await sum(), /^GE1: L7 \(/); await menu('Last lesson', 'GE1', 8); await menu('Last lesson', 'GE1', 2); assert.match(await sum(), /^GE1: L3 \(/);
      await book('Beginners'); await menu('Last unit', 'Beginners', 10); assert.match(await sum(), /^GE1: L3 · Beginners: U4 to U14 \(/); await book('Beginners'); await book('GE1'); assert(await p.isDisabled('text=Done')); assert(await p.isHidden('[aria-label="First lesson of GE1"]'));
      await book('LLL2'); await menu('First lesson', 'LLL2', 119); assert.strictEqual(await sum(), 'LLL2: L120 (8 words)');
      await p.click('text=Copy the chosen lessons'); assert(/^information = /.test(await p.inputValue('textarea')));
      await p.fill('textarea', 'sun = <i>hot</i>\nmoon = at night\nstar'); assert(await p.isDisabled('text=Save')); await p.fill('.editor input', 'Sky <b>'); await p.fill('textarea', 'sun = <i>hot</i>\nmoon = at night\nstar = small light\ncloud = white and soft'); await p.click('text=Save');
      assert.strictEqual(await sum(), 'Sky <b> (4 words)'); await p.click('text=See the words'); assert.strictEqual(await p.innerText('.wordlist dd'), '<i>hot</i>'); await p.click('text=Close'); await p.click('text=Done'); assert.strictEqual(await p.innerText('.lessons-now'), 'Sky <b>');
      await p.reload(); await p.click('.m1'); await p.click('.lessons-now'); await p.click('text=Edit'); await p.click('text=Delete'); await p.click('text=Tap again to delete'); assert.strictEqual(await sum(), 'Choose at least one book');
      await p.click('.bar .ghost'); assert.strictEqual(await p.innerText('.lessons-now'), 'GE1: L1'); await p.click('.box > .big'); await p.click('.card'); await p.click('.ready .big'); console.log('Lesson lists work');
    }
  };
  Object.keys(sizes).forEach(k => { parts[k] = fits(k); });
  await Promise.all((process.argv[2] ? [process.argv[2]] : Object.keys(parts)).map(k => parts[k]().catch(e => bad.push(k + ': ' + e.message))));
  await b.close(); if (bad.length) { console.log(bad.join('\n')); process.exit(1); } console.log('No problems found');
})();
