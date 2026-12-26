/* Thunk! screens, question panels, scoring and input. */
(function () {
  'use strict';
  const A = window.Art, EN = window.English, G = window.Games, { SKILLS, GAMES, RANKS, pick, range } = window.Games;
  const app = document.getElementById('app'), over = document.getElementById('over');
  const TEAM = [
    { name: 'Orange', color: '#FF7A4D' }, { name: 'Blue', color: '#6AA8FF' },
    { name: 'Green', color: '#2CC5A5' }, { name: 'Purple', color: '#B08CF5' }
  ];
  const skillOf = g => SKILLS.find(s => s.id === g.skill);
  /* Every game, or with the English option on, the ones that students read English to play. */
  const games = () => store.english.on ? englishGames() : GAMES;
  const gamesOf = s => games().filter(g => g.skill === s.id);

  /* ---------- saved settings (only on this device) ---------- */
  const KEY = 'thunk.v1';
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storage may be blocked */ }
  store = Object.assign({ sound: true, bugs: true, level: 1, best: {}, race: null, check: 0 }, store);
  window.Games.bugs = store.bugs;
  /* on: play in English. lessons: the chosen ones, such as 'ge1/3'. own: the teacher's lists, [{ id, name, words }]. */
  store.english = Object.assign({ on: false, lessons: ['ge1/1'], own: [] }, store.english);
  /* A phone starts in monitor mode, because it is most likely casting to one.
     'touch' = people tap the board. 'monitor' = answers get letters to call out or press. */
  if (!store.screen) store.screen = window.matchMedia && matchMedia('(any-pointer: coarse)').matches && Math.min(screen.width, screen.height) >= 600 ? 'touch' : 'monitor';
  const onMonitor = () => store.screen === 'monitor';
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* fine */ } };

  /* ---------- sound ---------- */
  let ac;
  function tone(freq, start, len, type, vol) {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + start;
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol || 0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len);
    return o;
  }
  const SOUNDS = {
    tap: () => tone(420, 0, 0.06, 'triangle', 0.12),
    right: () => { const o = tone(330, 0, 0.09, 'triangle', 0.4); o.frequency.exponentialRampToValueAtTime(130, ac.currentTime + 0.08); tone(880, 0.06, 0.16, 'sine', 0.12); },
    wrong: () => { tone(170, 0, 0.22, 'square', 0.05); tone(140, 0.09, 0.22, 'square', 0.05); },
    up: () => [523, 659, 784].forEach((f, i) => tone(f, i * 0.07, 0.16, 'triangle', 0.16)),
    tick: () => tone(900, 0, 0.05, 'square', 0.04),
    go: () => tone(700, 0, 0.35, 'triangle', 0.25),
    end: () => [784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.28, 'triangle', 0.18))
  };
  function sound(name, n) {
    if (!store.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      if (name === 'pad') tone([262, 330, 392, 523, 587, 659, 784, 880, 1047][n % 9], 0, 0.3, 'triangle', 0.2); else SOUNDS[name]();
    } catch (e) { /* no audio on this device */ }
  }

  /* ---------- one clock for everything, so Pause really pauses ---------- */
  let jobs = [], paused = false, last = 0;
  const wait = (ms, fn) => { const j = { left: ms, fn }; jobs.push(j); return j; };
  const every = fn => { const j = { each: fn }; jobs.push(j); return j; };
  const stop = j => { if (j) j.dead = true; };
  function frame(t) {
    const dt = Math.min(t - last, 1000); last = t;
    if (!paused) for (const j of jobs.slice()) {
      if (j.dead) continue;
      if (j.each) j.each(dt); else if ((j.left -= dt) <= 0) { j.dead = true; j.fn(); }
    }
    jobs = jobs.filter(j => !j.dead);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(t => { last = t; frame(t); });

  /* ---------- small helpers ---------- */
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function button(cls, html, fn) {
    const b = el('button', cls, html); b.type = 'button';
    b.addEventListener('click', () => { sound('tap'); fn(b); });
    return b;
  }
  let panels = [], relayout = null, back = null;
  function screen(name, onBack) {
    jobs.forEach(stop); jobs = []; paused = false; panels = []; relayout = null; back = onBack || null;
    over.innerHTML = ''; app.innerHTML = ''; app.className = 'screen ' + name; app.scrollTop = 0;
    return app;
  }
  function topbar(title, onBack) {
    const bar = el('header', 'bar');
    if (onBack) bar.append(button('ghost', '← Back', onBack));
    bar.append(el('h1', '', title));
    bar.append(tools());
    return bar;
  }
  function tools() {
    const t = el('div', 'tools');
    const s = button('ghost', '', () => { store.sound = !store.sound; save(); draw(); }), draw = () => { s.textContent = store.sound ? 'Sound on' : 'Sound off'; };
    draw(); t.append(s);
    const root = document.documentElement, ask = root.requestFullscreen || root.webkitRequestFullscreen;
    if (ask) t.append(button('ghost', 'Full screen', () => {
      if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else { const p = ask.call(root); if (p && p.catch) p.catch(() => {}); }
    }));
    return t;
  }
  function chooser(labelText, items, value, set, cls) {
    const box = el('div', 'field ' + (cls || '')); box.append(el('p', 'label', labelText));
    const r = el('div', 'segs'); r.setAttribute('role', 'group'); r.setAttribute('aria-label', labelText);
    items.forEach(([v, name]) => {
      const b = button('seg', name, () => { set(v); [...r.children].forEach(x => x.setAttribute('aria-pressed', x === b)); });
      b.setAttribute('aria-pressed', v === value); r.append(b);
    });
    box.append(r); return box;
  }
  /* The seven difficulty cards, used before every way of playing. */
  function levelCards(value, choose, extra) {
    const grid = el('div', 'ranks');
    RANKS.forEach((name, i) => {
      const more = extra && extra(i + 1);
      const b = button('rank', `<span class="pic">${A.rank(i + 1)}</span><b>${name}</b><small>Level ${i + 1}</small>${more ? `<em>${more}</em>` : ''}`, () => choose(i + 1));
      b.setAttribute('aria-pressed', i + 1 === value); grid.append(b);
    });
    return grid;
  }
  /* The same cards on top of the current screen, for one team. */
  function levelSheet(title, value, choose) {
    const before = back, sheet = el('div', 'sheet'), box = el('div', 'box wide'), h = el('h2'); h.textContent = title;
    const close = () => { sheet.remove(); back = before; };
    box.append(h, levelCards(value, v => { close(); choose(v); }), button('ghost dark', 'Cancel', close));
    sheet.append(box); over.append(sheet); back = close; box.querySelector('[aria-pressed=true]').focus();
  }
  const levelLabel = v => `<span class="pic">${A.rank(v)}</span><span><b>${RANKS[v - 1]}</b><small>Level ${v}</small></span>`;
  function levelButton(who, get, set) {
    const b = button('lvl', levelLabel(get()), () => levelSheet('Difficulty for ' + who(), get(), v => { set(v); b.innerHTML = levelLabel(v); b.focus(); }));
    return b;
  }

  /* ---------- the English option ---------- */
  const E = store.english, known = k => EN.lessonOf[k] || E.own.some(o => 'own/' + o.id === k);
  E.lessons = E.lessons.filter(known); if (!E.lessons.length) E.lessons = ['ge1/1'];
  let made = null;
  function englishGames() {
    const key = JSON.stringify([E.lessons, E.own]);
    if (!made || made.key !== key) made = { key, games: EN.games(EN.words(E.lessons, E.own), EN.extra(E.lessons)) };
    return made.games;
  }
  /* "GE1: L1 to L5". Lessons that do not follow each other are named apart, such as "GE1: L1 to L3, L7". */
  const short = l => (l.book.unit === 'Unit' ? 'U' : 'L') + l.no;
  function rangesOf(book) {
    const runs = []; book.lessons.forEach((l, i) => { if (!E.lessons.includes(l.key)) return; const r = runs[runs.length - 1]; if (r && r[1] === i - 1) r[1] = i; else runs.push([i, i]); });
    return runs.map(([x, y]) => short(book.lessons[x]) + (y > x ? ' to ' + short(book.lessons[y]) : '')).join(', ');
  }
  function lessonNames() {
    const books = EN.books.map(b => [b.name, rangesOf(b)]).filter(x => x[1]).map(x => x.join(': '));
    return books.concat(E.own.filter(o => E.lessons.includes('own/' + o.id)).map(o => o.name)).join(' · ');
  }
  /* The switch, for every way of playing. again() draws the screen it is on once more. */
  function englishField(again) {
    const box = el('div', 'english'), b = button('ghost dark lessons-now', '', () => chooseLessons(again));
    b.textContent = lessonNames(); b.title = 'Choose lessons'; b.hidden = !E.on;
    const note = el('p', 'note', 'Twenty of the games, played in simple English.'); note.hidden = !E.on;
    box.append(chooser('English', [[false, 'Off'], [true, 'On']], E.on, v => { E.on = v; save(); b.hidden = note.hidden = !v; if (again.redraw) again(); }), b, note);
    return box;
  }
  /* One line for each book: switch it on, then choose its first and last lesson from the menus. */
  function chooseLessons(done) {
    const s = screen('pick words', done), leave = () => { if (!E.lessons.length) E.lessons = ['ge1/1']; save(); done(); }; // without a lesson there is nothing to play
    s.append(topbar('Choose lessons', leave)); back = leave;
    const page = el('div', 'cards shelf'), foot = el('div', 'shelf-foot'), sum = el('p');
    const count = () => { const n = EN.words(E.lessons, E.own).length, some = E.lessons.length > 0; sum.textContent = some ? `${lessonNames()} (${n} words)` : 'Choose at least one book'; ok.disabled = see.disabled = !some; save(); };
    const bookRow = book => {
      const row = el('div', 'book'), keys = book.lessons.map(l => l.key), has = () => keys.map((k, i) => E.lessons.includes(k) ? i : -1).filter(i => i >= 0);
      const menu = name => {
        const m = el('select'); m.setAttribute('aria-label', `${name} ${book.unit.toLowerCase()} of ${book.name}`);
        book.lessons.forEach((l, i) => { const o = el('option'); o.value = i; o.textContent = short(l) + (l.title ? '  ' + l.title : ''); m.append(o); }); return m;
      };
      const from = menu('First'), to = menu('Last'), span = el('div', 'span'), note = el('small');
      const put = (x, y) => { E.lessons = E.lessons.filter(k => !keys.includes(k)).concat(x === null ? [] : keys.slice(x, y + 1)); draw(); count(); };
      const on = button('lesson', '', () => has().length ? put(null) : put(+from.value, Math.max(+from.value, +to.value))), name = el('b'); name.textContent = book.name; on.append(name, note);
      const draw = () => {
        const h = has(), gaps = h.length && h[h.length - 1] - h[0] >= h.length; on.setAttribute('aria-pressed', h.length > 0); span.hidden = !h.length;
        if (h.length) { from.value = h[0]; to.value = h[h.length - 1]; }
        note.textContent = gaps ? 'Now ' + rangesOf(book) : h.length ? 'On' : `Off, ${keys.length} ${book.unit.toLowerCase()}s`; // lessons picked one by one before there were menus stay as they are
      };
      from.addEventListener('change', () => put(+from.value, Math.max(+from.value, +to.value)));
      to.addEventListener('change', () => put(Math.min(+from.value, +to.value), +to.value));
      span.append(from, el('span', '', 'to'), to); row.append(on, span); draw(); return row;
    };
    const mine = el('div', 'mine');
    const drawOwn = () => {
      mine.innerHTML = ''; const head = el('div', 'shelf-head'), grid = el('div', 'lessons'); head.append(el('b', '', 'My lists'), button('ghost dark', 'New list', () => editList(null, drawOwn, count)));
      head.append(button('ghost dark', 'Copy the chosen lessons', () => { if (E.lessons.length) editList({ name: lessonNames().slice(0, 40), words: EN.words(E.lessons, E.own).map(w => [w.w, w.c]) }, () => { drawBooks(); drawOwn(); }, count); }));
      E.own.forEach(o => {
        const key = 'own/' + o.id, pair = el('div', 'own'), b = button('lesson', '', () => { E.lessons = E.lessons.includes(key) ? E.lessons.filter(k => k !== key) : E.lessons.concat(key); b.setAttribute('aria-pressed', E.lessons.includes(key)); count(); }), t = el('b');
        t.textContent = o.name; b.append(t, el('small', '', o.words.length + ' words')); b.setAttribute('aria-pressed', E.lessons.includes(key));
        pair.append(b, button('ghost dark', 'Edit', () => editList(o, drawOwn, count))); grid.append(pair);
      });
      if (!E.own.length) grid.append(el('p', 'note', 'Your own lists stay on this device. Start a new one, or copy the chosen lessons and change the words or clues.'));
      mine.append(head, grid);
    };
    const shelf = el('div', 'books'), drawBooks = () => shelf.replaceChildren(...EN.books.map(bookRow));
    const ok = button('big small', 'Done', leave), see = button('ghost', 'See the words', seeWords);
    drawBooks(); drawOwn(); page.append(shelf, mine); foot.append(sum, see, ok); s.append(page, foot); count();
  }
  function overlay(title, cls) {
    const before = back, sheet = el('div', 'sheet'), box = el('div', 'box wide ' + (cls || '')), h = el('h2'); h.textContent = title;
    const close = () => { sheet.remove(); back = before; };
    box.append(h); sheet.append(box); over.append(sheet); back = close; return { box, close };
  }
  function seeWords() {
    const { box, close } = overlay('Words and clues'), list = el('dl', 'wordlist');
    EN.words(E.lessons, E.own).forEach(w => { const a = el('dt'), b = el('dd'); a.textContent = w.w; b.textContent = w.c; list.append(a, b); });
    const b = button('big', 'Close', close); box.append(list, b); b.focus();
  }
  /* Write a list as "word = clue", one on each line. o is the list to change, a copy to start from, or null. */
  function editList(o, draw, count) {
    const { box, close } = overlay(o && o.id ? 'Change this list' : 'New list', 'editor'), name = el('input'), area = el('textarea'), say = el('p', 'note');
    name.value = o ? o.name : ''; name.maxLength = 40; name.placeholder = 'Name of the list'; name.setAttribute('aria-label', 'Name of the list');
    area.value = o ? o.words.map(w => w.join(' = ')).join('\n') : ''; area.placeholder = 'apple = a round red or green fruit\nbus = a long car that carries many people'; area.setAttribute('aria-label', 'Words and clues'); area.spellcheck = false;
    const LEAST = 4, check = () => {
      const { words, bad } = EN.parse(area.value), few = words.length < LEAST; keep.disabled = few || bad.length > 0;
      say.textContent = bad.length ? `Line ${bad.slice(0, 5).join(', ')} needs a word, then =, then a clue.` : few ? `Write at least ${LEAST} words, one on each line: word = clue` : `${words.length} words ready.`; return words;
    };
    const keep = button('big', 'Save', () => {
      const words = check(), title = name.value.trim() || 'My list';
      if (o && o.id) Object.assign(o, { name: title, words });
      else { const id = Date.now().toString(36); E.own.push({ id, name: title, words }); E.lessons = o ? ['own/' + id] : E.lessons.concat('own/' + id); }
      save(); close(); draw(); count();
    });
    const row = el('div', 'row'); row.append(keep, button('ghost dark', 'Cancel', close));
    if (o && o.id) { let sure = false; row.append(button('ghost dark', 'Delete', b => { if (!sure) { sure = true; b.textContent = 'Tap again to delete'; return; } E.own = E.own.filter(x => x !== o); E.lessons = E.lessons.filter(k => k !== 'own/' + o.id); save(); close(); draw(); count(); })); }
    area.addEventListener('input', check); check(); box.append(name, area, say, row); (o ? area : name).focus();
  }

  /* ---------- a question panel: one team or player ---------- */
  class Panel {
    constructor(opts) {
      Object.assign(this, { score: 0, right: 0, asked: 0, streak: 0, slips: 0, age: 0, start: 1, floor: 1 }, opts);
      this.level = this.top = this.start;
      this.el = el('section', 'panel'); this.el.style.setProperty('--team', this.color);
      this.el.innerHTML = '<div class="phead"><b class="who"></b><span class="rankname"></span><span class="pips"></span><b class="pts">0</b></div><div class="worth" aria-hidden="true"><span><i></i></span><b></b></div><p class="ask" aria-live="polite"></p><div class="play"><div class="stage"></div><div class="opts"></div></div><p class="hold" role="status"></p>';
      const q = s => this.el.querySelector(s);
      this.dom = { ask: q('.ask'), play: q('.play'), stage: q('.stage'), opts: q('.opts'), pts: q('.pts'), pips: q('.pips'), rank: q('.rankname'), worth: q('.worth'), hold: q('.hold') };
      q('.who').textContent = this.name; this.pips();
      if (this.scale === 'team') this.price(); else this.dom.worth.remove();
    }
    /* In a race a quick answer is worth up to double. The bonus runs out after twice the usual time for the game. */
    speed() { return this.scale === 'team' ? 1 - Math.min(1, this.age / (this.game.pace * 2000)) : 0; }
    worth() {
      const step = this.scale === 'team' ? 1 + 0.15 * (this.level - this.start) : 0.5 + 0.5 * this.level;
      return Math.round(this.game.pace * 5 * step * (1 + this.speed()));
    }
    /* Called on every frame of a round: the longer a question stays open, the less it is worth. */
    think(dt) {
      if (this.open) { this.age += dt; if (this.scale === 'team') this.price(); }
    }
    /* Teams playing together get their next questions at the same moment, so a team that is done waits here. */
    advance() { if (this.rest) { this.resting = true; this.rest(); } else this.next(); }
    hold(text) {
      if (text === this.held) return;
      this.held = text; this.el.classList.toggle('waiting', !!text); this.dom.hold.textContent = text;
    }
    /* Time is nearly up: the last seconds take over the bonus bar, which is empty by then. */
    hurry(left) {
      const n = Math.ceil(left / 1000), near = n <= 5; this.dom.worth.classList.toggle('hurry', near); if (!near) return;
      this.dom.worth.querySelector('i').style.transform = `scaleX(${Math.max(0, left / 5000)})`; this.dom.worth.lastChild.textContent = n + 's';
      if (n !== this.secs && n > 0) sound('tick');
      this.secs = n;
    }
    price() {
      this.dom.worth.querySelector('i').style.transform = `scaleX(${this.speed()})`;
      this.dom.worth.lastChild.textContent = '+' + this.worth();
    }
    pips() {
      this.dom.pips.innerHTML = range(7).map(i => `<i class="${i < this.level ? 'on' : ''}"></i>`).join('');
      this.dom.pips.setAttribute('aria-label', 'Level ' + this.level + ' of 7');
      this.dom.rank.textContent = RANKS[this.level - 1];
    }
    /* Moving up or down is announced, so the class sees questions change. */
    shift(by) {
      this.level += by; this.top = Math.max(this.top, this.level); this.pips();
      const n = el('div', 'shift ' + (by > 0 ? 'up' : 'down'), `<span class="pic">${A.rank(this.level)}</span><b>${by > 0 ? 'Harder!' : 'Easier'} ${RANKS[this.level - 1]}</b>`);
      this.el.firstChild.append(n); wait(1300, () => n.remove());
    }
    next() {
      if (this.over) return;
      let q, tries = 0;
      do q = this.game.make(this.level); while (this.lastKey === q.opts.join() + q.stage && ++tries < 5);
      this.lastKey = q.opts.join() + q.stage; this.q = q; this.taps = []; this.missed = 0; this.age = 0; this.answered = this.resting = false; this.hold(''); this.dom.worth.classList.remove('hurry'); this.cur = -1; this.open = false; if (this.scale === 'team') this.price();
      if (q.intro) {
        this.show(q.intro.ask, q.intro.art, q.intro.opts || []);
        this.dom.stage.append(el('div', 'fuse')); this.dom.stage.lastChild.style.animationDuration = q.intro.ms + 'ms';
        if (q.intro.opts) { this.layout(); q.cols = this.cols; } // cards shown face up stay in the same places when they turn over
        this.job = wait(q.intro.ms, () => this.question());
      } else if (q.flash) this.flash(); else this.question();
    }
    question() {
      const q = this.q; this.show(q.ask, q.stage, q.opts); this.open = true;
      if (q.kind === 'pop') this.popUp();
      if (q.live) q.live(this);
      if (q.kind === 'time') this.orbit();
    }
    /* Move the comet along its path. A tap just after it leaves still counts, because casting adds a short delay. */
    orbit() {
      const q = this.q, kids = this.dom.opts.children; let k = 0;
      const hop = () => {
        const i = q.path[k % q.path.length]; [...kids].forEach((x, j) => x.classList.toggle('lit', i === j));
        this.late = this.lit; this.lit = i; this.grace = true; stop(this.graceJob); this.graceJob = wait(180, () => { this.grace = false; });
        if (++k > q.path.length * q.laps) { this.finish(false, kids[q.answer[0]]); return; }
        this.job = wait(q.ms, hop);
      };
      this.lit = this.late = -1; hop();
    }
    flash() {
      const q = this.q; this.show(q.watch, null, q.opts); this.dom.opts.classList.add('watch');
      const b = [...this.dom.opts.children];
      const ready = () => { this.dom.opts.classList.remove('watch'); this.dom.ask.textContent = q.ask; this.open = true; };
      if (!q.flash.order) {
        this.job = wait(350, () => { q.answer.forEach(i => b[i].classList.add('lit')); this.job = wait(q.flash.ms, () => { b.forEach(x => x.classList.remove('lit')); ready(); }); });
        return;
      }
      const step = i => {
        if (i === q.answer.length) return ready();
        const x = b[q.answer[i]]; x.classList.add('lit'); sound('pad', q.answer[i]);
        this.job = wait(q.flash.ms * 0.7, () => { x.classList.remove('lit'); this.job = wait(q.flash.ms * 0.3, () => step(i + 1)); });
      };
      this.job = wait(400, () => step(0));
    }
    /* Repeat fn while this question is open. Pausing the game pauses it too. */
    every(ms, fn) { const q = this.q, go = () => { if (this.q !== q || !this.open || this.over) return; fn(); this.ticker = wait(ms, go); }; stop(this.ticker); this.ticker = wait(ms, go); }
    redraw() { this.dom.stage.innerHTML = this.q.scene(this.q.state); this.layout(); }
    /* Raise one group after another. A tap just after a group drops still counts, because casting adds a short delay. */
    popUp() {
      const q = this.q, kids = [...this.dom.opts.children]; let k = 0;
      const next = () => {
        if (k === q.path.length) return this.finish(false, kids[q.answer.find(i => !this.taps.includes(i))]);
        this.before = this.up || []; this.up = q.path[k++]; kids.forEach((b, i) => b.classList.toggle('up', this.up.includes(i) || this.taps.includes(i)));
        stop(this.lateJob); this.lateJob = wait(300, () => { this.before = []; });
        this.job = wait(q.ms, next);
      };
      this.up = []; next();
    }
    show(ask, stage, opts) {
      const d = this.dom; stop(this.ticker); d.stage.onpointerdown = d.stage.onpointermove = d.stage.onpointerup = d.stage.onpointercancel = null; d.stage.classList.toggle('drag', !!this.q.drag); d.stage.classList.remove('whole');
      d.ask.textContent = ask; d.stage.innerHTML = stage || ''; d.opts.innerHTML = '';
      d.opts.className = 'opts ' + (this.q.skin || '') + (this.letters && this.q.corner ? ' beside-key' : '');
      opts.forEach((o, i) => {
        const b = el('button', 'opt', o); b.type = 'button'; b.setAttribute('aria-label', this.q.keys ? 'Letter ' + this.q.keys[i] : 'Answer ' + LETTERS[i]);
        if (this.letters && !this.q.keys) b.append(el('span', 'tagkey', LETTERS[i]));
        b.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); this.tap(i); });
        b.addEventListener('click', e => { if (e.detail === 0) this.tap(i); });
        d.opts.append(b);
      });
      this.layout();
    }
    /* Give the picture and the answers the largest size that fits this panel. */
    layout() {
      const d = this.dom, fuse = d.stage.firstElementChild && d.stage.firstElementChild.className === 'fuse', W = d.play.clientWidth, H = d.play.clientHeight - (fuse ? 32 : 0), n = d.opts.children.length, q = this.q;
      if (!q || !W || !H) return;
      const size = s => { const v = s && s.firstElementChild; return v && v.dataset.w ? [+v.dataset.w, +v.dataset.h] : null; };
      const st = size(d.stage), gap = Math.max(n > 12 ? 4 : 8, Math.min(W, H) * 0.022);
      const o = size(d.opts.firstElementChild) || [100, 100], ar = o[0] / o[1] * (this.letters && q.corner ? 1.3 : 1);
      const fit = (w0, h0) => {
        let best = [0, 1];
        for (let c = q.cols || 1; c <= (q.cols || n); c++) {
          const r = Math.ceil(n / c), w = Math.min((w0 - gap * (c - 1)) / c, (h0 - gap * (r - 1)) / r * ar, 300 * Math.max(1, ar));
          if (w > best[0] + 0.5) best = [w, c];
        }
        return best;
      };
      let s = 0, best = [0, 1], beside = false;
      if (st) s = Math.min(W / st[0], H * (n ? q.share || (n > 6 ? 0.32 : 0.42) : 1) / st[1], n ? 3 : 4);
      if (n) best = fit(W, H - (st ? st[1] * s + gap * 2 : 0));
      if (n && st && W > H * 1.5) { // on a wide, low screen the picture can sit beside the answers
        const side = fit(W / 2 - gap, H);
        if (side[0] > best[0] * 1.3) { beside = true; best = side; s = Math.min((W / 2 - gap) / st[0], H * 0.8 / st[1], 3); }
      }
      d.play.classList.toggle('beside', beside);
      if (st) d.stage.firstElementChild.style.cssText = `width:${st[0] * s}px;height:${st[1] * s}px`;
      if (!n) return;
      const w = Math.floor(best[0]);
      d.opts.style.cssText = `grid-template-columns:repeat(${best[1]},${w}px);grid-auto-rows:${Math.floor(w / ar)}px;gap:${gap}px;--key:${Math.max(12, Math.min(w, w / ar) * 0.2)}px`;
      this.cols = best[1];
    }
    tap(i) {
      if (!this.open || paused || this.over) return;
      const q = this.q, b = this.dom.opts.children[i];
      if (q.kind === 'time') { stop(this.job); return this.finish(i === q.answer[0] && (this.lit === i || this.grace && this.late === i), b); }
      if (q.kind === 'pop') { // an empty hole does nothing
        if (this.taps.includes(i) || !this.up.includes(i) && !this.before.includes(i)) return;
        if (!q.answer.includes(i)) return this.finish(false, b);
      }
      if (q.kind === 'do') return this.act(i, b);
      if (q.kind === 'pick') return this.finish(i === q.answer[0], b);
      if (q.kind === 'set' || q.kind === 'pop') {
        if (this.taps.includes(i)) return;
        if (!q.answer.includes(i)) return this.finish(false, b);
      } else {
        if (q.answer[this.taps.length] !== i) return this.finish(false, b);
        sound('pad', i); b.classList.remove('blip'); void b.offsetWidth; b.classList.add('blip');
      }
      this.taps.push(i); if (q.kind === 'set' || q.kind === 'pop') { b.classList.add('held'); sound('tap'); }
      if (this.taps.length === q.answer.length) this.finish(true, b);
    }
    /* Hands-on games: change the board, redraw what moved, and see if it is solved. */
    act(i, b) {
      const q = this.q, r = q.press(i, q.state); if (r === false) return;
      this.taps.push(i);
      [...this.dom.opts.children].forEach((k, j) => {
        const art = q.face(j, q.state); if (art === q.opts[j]) return;
        q.opts[j] = art; k.firstElementChild.outerHTML = art;
      });
      if (q.scene) { this.dom.stage.innerHTML = q.scene(q.state); this.layout(); }
      if (q.done(q.state)) return this.finish(true, b);
      if (r === 'miss') { this.missed = (this.missed || 0) + 1; if (this.missed > q.misses) return this.finish(false, b); }
      if (this.taps.length >= q.max) return this.finish(false, b);
      sound('tap');
    }
    finish(ok, b) {
      this.open = false; this.answered = true; this.asked++; stop(this.job); stop(this.ticker);
      const kids = this.dom.opts.children, look = this.q.reveal ? 2000 : 0; // time to see the full picture
      if (look) this.dom.stage.classList.add('whole');
      if (ok) {
        const pts = this.worth();
        this.right++; this.streak++; this.slips = 0; this.score += pts; this.dom.pts.textContent = this.score;
        this.q.answer.forEach(i => kids[i].classList.add('good'));
        const pop = el('span', 'pop', '+' + pts); this.el.append(pop); wait(800, () => pop.remove());
        if (this.streak % 3 === 0 && this.level < 7) { this.shift(1); sound('up'); } else sound('right');
        this.job = wait(look || 480, () => this.advance());
      } else {
        this.streak = 0; if (b) b.classList.add('bad'); sound('wrong');
        if (this.q.kind !== 'do' || this.q.misses === 0) this.q.answer.forEach((i, k) => { kids[i].classList.add('show'); if (this.q.kind === 'order') kids[i].dataset.n = (kids[i].dataset.n ? kids[i].dataset.n + ' ' : '') + (k + 1); });
        if (++this.slips >= 2 && this.level > this.floor) { this.shift(-1); this.slips = 0; }
        this.job = wait(look || 1400, () => this.advance());
      }
      if (this.onScore) this.onScore();
    }
    move(dx, dy) {
      const n = this.dom.opts.children.length; if (!n || !this.open) return;
      const c = this.cols || 1;
      if (this.cur < 0) this.cur = 0;
      else { const x = this.cur % c + dx, y = Math.floor(this.cur / c) + dy, t = y * c + x; if (x >= 0 && x < c && y >= 0 && t < n) this.cur = t; }
      [...this.dom.opts.children].forEach((k, i) => k.classList.toggle('cur', i === this.cur));
    }
    key(ch) {
      const i = this.q && this.q.keys ? this.q.keys.findIndex(k => k.toUpperCase() === ch) : LETTERS.indexOf(ch); // spelling games use the letters themselves
      if (i >= 0 && i < this.dom.opts.children.length) this.tap(i);
    }
    press() { if (this.cur >= 0) this.tap(this.cur); else this.move(0, 0); }
    end() { this.over = true; this.open = false; stop(this.job); stop(this.ticker); }
  }

  /* ---------- home ---------- */
  function home() {
    const s = screen('home');
    const top = el('div', 'hometools'); top.append(tools()); s.append(top);
    const hero = el('div', 'hero', `<div class="tok">${A.mascot}</div><div><h1 class="logo">Thunk!</h1><p>Quick thinking games for the whole class</p></div>`);
    const nav = el('nav', 'modes');
    const mode = (cls, name, line, fn) => nav.append(button('mode ' + cls, `<b>${name}</b><span>${line}</span>`, fn));
    mode('m1', 'Team Race', '2 to 4 teams, together or in turns', raceSetup);
    mode('m2', 'Brain Check', 'One game from each skill, then a score', checkSetup);
    mode('m3', 'Practice', 'Pick any game and beat your best', () => practice());
    const where = chooser('Playing on', [['touch', 'Touch smartboard'], ['monitor', 'Monitor']], store.screen, v => { store.screen = v; save(); tip(); }, 'line where');
    const help = el('p', 'tip'), tip = () => { help.textContent = onMonitor() ? 'Cast your phone to the monitor. Students call out a letter and you tap it. A mouse or keyboard works too.' : 'Tap answers right on the board.'; };
    const bugs = chooser('Insects and spiders', [[true, 'Show'], [false, 'Hide']], store.bugs, v => { store.bugs = window.Games.bugs = v; save(); }, 'line where');
    const sets = el('div', 'sets'); sets.append(where, bugs);
    tip(); s.append(hero, nav, sets, help);
  }

  /* ---------- choosing a game: skill first, then game ---------- */
  function picker(mount, o) {
    let skill = o.skill || SKILLS[0];
    const wrap = el('div', 'picker'), rail = el('div', 'rail'), cards = el('div', 'cards');
    const draw = () => {
      wrap.style.setProperty('--skill', skill.color);
      [...rail.children].forEach((b, i) => b.setAttribute('aria-pressed', SKILLS[i] === skill));
      cards.innerHTML = '';
      gamesOf(skill).forEach(g => {
        const mine = o.best ? Object.values(bests(g)) : [], best = mine.length && Math.max(...mine);
        cards.append(button('card', `<span class="pic">${icon(g)}</span><b>${g.name}</b><small>${best ? 'Best ' + best : g.how}</small>`, () => o.choose(g, skill)));
      });
    };
    SKILLS.forEach(k => { const b = button('skill', `<b>${k.name}</b><small>${k.line}</small>`, () => { skill = k; draw(); }); b.style.setProperty('--skill', k.color); rail.append(b); });
    wrap.append(rail, cards); draw(); mount.append(wrap);
  }
  const icons = {};
  function icon(g) {
    if (!icons[g.id]) {
      const q = g.icon ? { stage: g.icon() } : g.make(3);
      icons[g.id] = g.id === 'lights' ? A.svg(100, 100, range(9).map(i => `<rect x="${8 + i % 3 * 29}" y="${8 + Math.floor(i / 3) * 29}" width="25" height="25" rx="5" fill="${[1, 3, 8].includes(i) ? '#FFC21A' : '#16324F'}"/>`).join(''))
        : g.id === 'robot' ? A.svg(100, 100, A.robotIn(0))
        : g.id === 'wanted' ? A.svg(200, 100, A.at(0, 0, 100, A.moteIn({ body: 'round', color: 'blue', top: 'leaf', side: 'wings', feet: 'boots', eyes: 'glasses', mouth: 'smile' })) + A.at(112, 14, 76, A.snackIn('apple')))
        : g.id === 'echo' ? A.svg(210, 100, A.at(0, 0, 100, A.shapeIn('star', 'yellow')) + A.at(110, 0, 100, A.shapeIn('drop', 'blue')))
        : g.id === 'bite' ? A.svg(200, 100, A.text(100, 52, 84, '7 > 4'))
        : g.id === 'stray' ? A.svg(320, 100, [0, 1, 2].map(i => A.at(i * 108, 0, 100, A.moteIn({ body: i === 1 ? 'cone' : 'round', color: i === 1 ? 'yellow' : 'green', top: 'bare', side: 'arms', feet: 'spring', eyes: 'happy', mouth: 'laugh' }))).join(''))
        : g.id === 'twins' ? A.svg(210, 100, [0, 1].map(i => A.at(i * 108, 0, 100, A.moteIn({ body: 'tall', color: 'purple', top: 'horns', side: 'claws', feet: 'claw', eyes: 'two', mouth: 'grin' }))).join(''))
        : g.id === 'arrival' ? A.svg(210, 100, A.at(0, 0, 100, A.moteIn({ body: 'block', color: 'red', top: 'cap', side: 'fins', feet: 'tentacles', eyes: 'one', mouth: 'tongue' })) + A.text(158, 52, 90, '?'))
        : g.id === 'clues' ? A.svg(210, 100, A.at(0, 0, 100, A.moteIn({ body: 'cone', color: 'blue', top: 'leaf', side: 'wings', feet: 'boots', eyes: 'two', mouth: 'smile' })) + A.text(158, 52, 90, '✓', '#12866F'))
        : g.id === 'comet' ? A.svg(330, 100, q.opts.slice(0, 2).map((o, i) => A.at(i * 110, 0, 100, o.replace(/^<svg[^>]*>|<\/svg>$/g, ''))).join('') + A.at(222, 0, 100, A.shapeIn('star', 'yellow')))
        : g.id === 'locker' ? q.intro.art
        : g.id === 'tidy' ? A.svg(320, 100, A.at(0, 0, 100, A.shapeIn('star', 'yellow')) + A.at(110, 0, 100, A.shapeIn('drop', 'blue')) + `<rect x="226" y="8" width="84" height="84" rx="14" fill="none" stroke="${A.INK}" stroke-width="5" stroke-dasharray="11 9"/>`)
        : ['pairs', 'lamps'].includes(g.id) ? (() => { const f = q.opts.map(o => o.replace(/^<svg[^>]*>|<\/svg>$/g, '')).slice(0, 3); if (g.id === 'pairs') { f[0] = f[2] = A.shapeIn('star', 'yellow'); } return A.svg(330, 100, f.map((x, i) => A.at(i * 112, 0, 100, x)).join('')); })()
        : g.id === 'path' ? A.svg(130, 100, [[20, 75], [50, 75], [50, 45], [80, 45], [80, 18], [110, 18]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="12" fill="${i % 2 ? '#FFC21A' : '#FFE08A'}" stroke="${A.INK}" stroke-width="4"/>`).join(''))
        : g.id === 'swap' ? A.svg(300, 100, A.at(0, 0, 100, A.moteIn({ body: 'round', color: 'red', top: 'horns', side: 'arms', feet: 'spring', eyes: 'three', mouth: 'oh' })) + A.at(200, 0, 100, A.moteIn({ body: 'tall', color: 'green', top: 'cap', side: 'claws', feet: 'claw', eyes: 'sleepy', mouth: 'flat' })) + `<path d="M112 42H188m-14-13 14 13-14 13M188 68H112m14-13-14 13 14 13" fill="none" stroke="${A.INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`)
        : g.id === 'slice' ? A.svg(100, 100, A.pieIn(3, 4, '#FFC21A'))
        : q.stage;
    }
    return icons[g.id];
  }

  /* Keep a casting phone awake while students think. */
  let awake;
  function stayAwake() {
    if (navigator.wakeLock && !document.hidden) navigator.wakeLock.request('screen').then(w => { if (awake) awake.release(); awake = w; }).catch(() => {});
  }

  /* ---------- a round: one or more panels against the clock, or racing to a points goal ----------
     With o.goal the round has no time limit and ends when a panel gets there.
     o.done gets the panels, and the one that reached the goal (if any). */
  function round(o) {
    const s = screen('round', () => halt()), skill = skillOf(o.game);
    s.style.setProperty('--skill', skill.color); if (o.goal) s.classList.add('chase');
    const bar = el('header', 'bar slim');
    const clock = el('div', o.goal ? 'clock lanes' : 'clock', o.goal ? o.players.map(p => `<span style="--team:${p.color}"><i></i></span>`).join('') + '<b></b>' : '<i></i><b></b>'), fill = clock.firstChild, num = clock.lastChild;
    let playing = false;
    const halt = () => pause(o.quit, o.goal && playing ? ['End this round now', () => finish()] : null);
    bar.append(button('ghost', 'Pause', () => halt()), el('h1', '', o.game.name), clock);
    const field = el('div', 'field-of-play n' + o.players.length); s.append(bar, field);
    panels = o.players.map(p => { const x = new Panel(Object.assign({ game: o.game, letters: onMonitor() && o.players.length === 1 }, p)); field.append(x.el); return x; });
    relayout = () => panels.forEach(p => p.layout());
    const lanes = () => panels.forEach((p, i) => { clock.children[i].firstChild.style.transform = `scaleX(${Math.min(1, p.score / o.goal)})`; });
    let left = o.goal ? Infinity : o.seconds * 1000, shown = -1;
    const draw = o.goal ? lanes : () => { const n = Math.ceil(left / 1000); if (n !== shown) { shown = n; num.textContent = n; clock.classList.toggle('low', n <= 5); if (n <= 5 && n > 0) sound('tick'); } fill.style.transform = `scaleX(${left / o.seconds / 1000})`; };
    const intro = el('div', 'sheet ready');
    intro.innerHTML = `<div class="box"><p class="tag">${skill.name}${o.game.english ? ', in English' : ''}</p><h2>${o.game.name}</h2><div class="pic">${icon(o.game)}</div><p>${o.game.how}</p><p class="at">${o.players.map(p => `<span style="--team:${p.color}">${o.players.length > 1 ? A.esc(p.name) + ': ' : 'Starts at '}<b>${RANKS[p.start - 1]}</b></span>`).join('')}</p></div>`;
    if (o.lead) { const l = el('p', 'lead'); l.textContent = o.lead; intro.firstChild.prepend(l); }
    if (o.goal) {
      const l = el('p', 'aimline'); l.textContent = `First to ${o.goal} points wins the round. Faster answers earn more.`;
      intro.firstChild.append(l);
    }
    num.textContent = o.goal ? 'First to ' + o.goal : o.seconds;
    const go = button('big', 'Start', () => {
      intro.innerHTML = '<div class="count"></div>'; const c = intro.firstChild; let n = 3;
      const tick = () => { if (!n) { intro.remove(); sound('go'); begin(); return; } c.innerHTML = `<b>${n}</b>`; sound('tick'); n--; wait(700, tick); };
      tick();
    });
    intro.firstChild.append(go); over.append(intro); go.focus();
    let t;
    function finish(first) {
      if (!playing) return;
      playing = false; stop(t); panels.forEach(p => p.end()); sound('end');
      const done = el('div', 'sheet', '<div class="count"><b></b></div>'), say = done.querySelector('b');
      if (first) { done.firstChild.classList.add('words'); done.style.setProperty('--team', first.color); say.textContent = first.name + ' wins the round!'; }
      else say.textContent = 'Time!';
      over.append(done); wait(first ? 2200 : 1300, () => o.done(panels, first));
    }
    /* Teams together all get the same time for a question, whoever answers first. Then it counts as a miss.
       Games where things pop up or fly past end each question by themselves. */
    const limit = Math.max(15000, o.game.pace * 4000);
    const rest = () => { if (panels.every(p => p.resting)) panels.forEach(p => p.next()); };
    function keepTogether() {
      const slow = panels.filter(p => !p.answered);
      const text = slow.length ? 'Waiting for ' + (slow.length > 2 ? 'the others' : slow.map(p => p.name).join(' and ')) : '';
      panels.forEach(p => { if (p.resting) p.hold(text); });
      slow.forEach(p => { if (!p.open || !playing || ['pop', 'time'].includes(p.q.kind)) return; p.hurry(limit - p.age); if (p.age >= limit) p.finish(false); });
    }
    function begin() {
      stayAwake(); playing = true;
      if (o.goal) panels.forEach(p => { p.onScore = () => { draw(); if (p.score >= o.goal) finish(p); }; });
      if (panels.length > 1) panels.forEach(p => { p.rest = rest; });
      panels.forEach(p => p.next());
      t = every(dt => {
        left = Math.max(0, left - dt); panels.forEach(p => p.think(dt)); if (panels.length > 1) keepTogether(); draw();
        if (!left) finish();
      });
    }
  }
  /* extra: [label, action], one more way out of the round. */
  function pause(quit, extra) {
    if (paused || over.querySelector('.ready')) { if (!paused) quit(); return; }
    const again = back;
    paused = true; document.body.classList.add('paused');
    const sheet = el('div', 'sheet', '<div class="box"><h2>Paused</h2></div>'), close = () => { sheet.remove(); paused = false; document.body.classList.remove('paused'); back = again; };
    const go = button('big', 'Keep playing', close);
    sheet.firstChild.append(go);
    if (extra) sheet.firstChild.append(button('ghost dark', extra[0], () => { close(); extra[1](); }));
    sheet.firstChild.append(button('ghost dark', 'Stop this game', () => { document.body.classList.remove('paused'); quit(); }));
    back = close; over.append(sheet); go.focus();
  }

  /* ---------- practice ---------- */
  function practice(skill) {
    const s = screen('pick', home), again = () => practice(skill); again.redraw = true; s.append(topbar('Practice', home), englishField(again));
    picker(s, { best: true, skill, choose: soloLevel });
  }
  /* Best scores are kept for each game at each difficulty. */
  const bests = g => { const b = store.best[g.id]; return typeof b === 'object' && b ? b : b ? { [store.level]: b } : {}; };
  function soloLevel(g) {
    const out = () => practice(skillOf(g)), s = screen('setup level', out); s.append(topbar(g.name, out));
    const box = el('div', 'box wide', '<h2>Choose a difficulty</h2><p>Three right in a row makes the questions harder. Two misses in a row makes them easier.</p>'), got = bests(g);
    box.append(levelCards(store.level, v => { store.level = v; save(); solo(g); }, v => got[v] ? `${medal(got[v], v)} ${got[v]}` : ''));
    s.append(box); box.querySelector('[aria-pressed=true]').focus();
  }
  /* A medal means the same at every difficulty: it compares the score with a steady minute that started there. */
  const MEDALS = [[1.25, 'Platinum'], [0.9, 'Gold'], [0.6, 'Silver'], [0.3, 'Bronze']];
  const medal = (v, start) => (MEDALS.find(m => v >= m[0] * 150 * (1 + Math.min(7, start + 1.5))) || [0, 'Good start'])[1];
  function solo(g) {
    const start = store.level, out = () => practice(skillOf(g));
    round({
      game: g, seconds: 60, quit: out, players: [{ name: 'You', color: skillOf(g).color, start }],
      done: ([p]) => {
        const all = bests(g), old = all[start] || 0, m = medal(p.score, start);
        if (p.score > old) { all[start] = p.score; store.best[g.id] = all; save(); }
        const s = screen('result', out);
        const box = el('div', 'box wide', `<p class="tag">${g.name}, ${RANKS[start - 1]}</p><div class="medal ${m.split(' ')[0].toLowerCase()}">${m}</div><p class="huge">${p.score}</p><p>${p.score > old && old ? 'New best! It was ' + old + '.' : old > p.score ? 'Your best is ' + old + '.' : 'That is your score to beat.'}</p><p>${p.right} right out of ${p.asked}. Highest difficulty reached: ${RANKS[p.top - 1]}.</p>`);
        const r = el('div', 'row'); r.append(button('big', 'Play again', () => solo(g)), button('ghost dark', 'Change difficulty', () => soloLevel(g)), button('ghost dark', 'Choose another', out)); box.append(r); s.append(box); r.firstChild.focus();
      }
    });
  }

  /* ---------- brain check ---------- */
  function checkSetup() {
    const s = screen('setup', home); s.append(topbar('Brain Check', home));
    const box = el('div', 'box wide', '<h2>Five skills, five games</h2><p>You get one surprise game from each skill, 45 seconds each. Three right in a row makes the questions harder. Choose a difficulty to begin.</p>');
    if (store.check) box.append(el('p', '', 'Best score on this device: ' + store.check));
    box.append(englishField(checkSetup));
    box.append(levelCards(store.level, v => { store.level = v; save(); check(SKILLS.map(k => pick(gamesOf(k))), []); })); s.append(box); box.querySelector('[aria-pressed=true]').focus();
  }
  function check(list, got) {
    const g = list[got.length];
    if (!g) return report(list, got);
    round({ game: g, seconds: 45, quit: checkSetup, lead: `Game ${got.length + 1} of 5`, players: [{ name: 'You', color: skillOf(g).color, start: store.level }], done: ([p]) => check(list, got.concat(p)) });
  }
  function report(list, got) {
    const s = screen('result', home), total = got.reduce((n, p) => n + p.score, 0), max = Math.max(1, ...got.map(p => p.score));
    const lead = SKILLS[got.findIndex(p => p.score === max)] || null, low = SKILLS[got.indexOf(got.slice().sort((a, b) => a.score - b.score)[0])];
    const isBest = total > store.check; if (isBest) { store.check = total; save(); }
    const box = el('div', 'box wide report');
    box.innerHTML = `<div><p class="tag">Your brain today</p><h2>${lead ? lead.type : 'Warming up'}</h2><p>${lead ? lead.about : 'Try again and see what lights up.'}</p><p class="huge">${total}</p><p>${isBest ? 'Best score on this device!' : 'Best on this device: ' + store.check}</p></div>
      <div class="bars">${SKILLS.map((k, i) => `<div><b>${k.name}</b><span><i style="width:${Math.max(2, got[i].score / max * 100)}%;background:${k.color}"></i></span><em>${got[i].score}</em></div>`).join('')}${lead ? `<p>To grow next: practise ${low.name}.</p>` : ''}</div>`;
    const r = el('div', 'row'); r.append(button('big', 'Try again', checkSetup), button('ghost dark', 'Practise ' + low.name, () => practice(low)), button('ghost dark', 'Home', home)); box.append(r); s.append(box); r.firstChild.focus();
  }

  /* ---------- team race ---------- */
  /* A round is won by the first team to a points goal ('goal') or by the clock ('time').
     Only teams playing together can race to a goal, so taking turns always uses the clock.
     m.totals holds rounds won in a goal race, and points in a timed one. */
  const GOALS = [200, 300, 500, 1000, 2000], MOST_ROUNDS = 15;
  const winBy = c => c.style === 'turns' ? 'time' : c.win;
  const raceOver = m => m.round >= m.cfg.rounds;
  function raceSetup() {
    if (store.race && !store.race.win) { delete store.race.goal; if (store.race.rounds === 'goal') delete store.race.rounds; } // saved when the goal was for the whole race
    const c = store.race = Object.assign({ teams: 2, style: 'together', rounds: 5, win: 'goal', goal: 500, choose: 'teams', seconds: 45, names: TEAM.map(t => t.name), levels: [1, 1, 1, 1], even: true }, store.race);
    const s = screen('setup', home); s.append(topbar('Team Race', home));
    if (c.screen !== store.screen) { c.screen = store.screen; c.style = onMonitor() ? 'turns' : 'together'; save(); }
    const box = el('div', 'box wide'), teams = el('div', 'teams');
    const draw = () => {
      teams.innerHTML = '';
      range(c.teams).forEach(i => {
        const t = el('div', 'team'); t.style.setProperty('--team', TEAM[i].color);
        const name = el('input'); name.value = c.names[i]; name.maxLength = 14; name.setAttribute('aria-label', 'Team ' + (i + 1) + ' name');
        name.addEventListener('input', () => { c.names[i] = name.value.trim() || TEAM[i].name; save(); });
        const lv = levelButton(() => c.names[i], () => c.levels[i], v => { c.levels[i] = v; save(); });
        t.append(name, lv); teams.append(t);
      });
    };
    const set = k => v => { c[k] = v; save(); if (k === 'teams') draw(); how(); };
    const note = el('p', 'note'), styles = el('div');
    const how = () => {
      next.textContent = c.choose === 'wheel' ? 'Go to the wheel' : 'Choose the first game';
      const crowd = onMonitor() && c.teams > 2; // one keyboard only has room for two teams
      if (crowd) c.style = 'turns';
      styles.innerHTML = '';
      styles.append(chooser('How to play', crowd ? [['turns', 'Take turns']] : [['together', 'All together'], ['turns', 'Take turns']], c.style, set('style')));
      note.textContent = c.style === 'turns' ? (onMonitor() ? 'One team plays at a time. They call out a letter and you tap it on your phone.' : 'One team plays at a time and has the whole board.')
        : onMonitor() ? 'This one needs a keyboard, not a phone. Team 1 uses W A S D and Space, team 2 uses the arrow keys and Enter.' : 'Every team has its own side of the board. The next question comes when every team has answered.';
      const race = winBy(c) === 'goal'; ways.hidden = c.style === 'turns'; aim.hidden = !race; clock.hidden = race;
      rule.textContent = race ? 'The first team to the goal wins the round. The team with the most rounds wins the game.'
        : (c.style === 'turns' ? 'Every team gets the same time' : 'Every round lasts the same time') + ', and points add up over the whole game.';
      rule.textContent += ' Faster answers earn more points.';
    };
    box.append(englishField(raceSetup), chooser('Teams', [[2, '2'], [3, '3'], [4, '4']], c.teams, set('teams')), teams, styles, note);
    /* the points goal: a ready-made number, or any other */
    const aim = el('div', 'aim'), own = el('input'); own.type = 'number'; own.min = 50; own.max = 99999; own.step = 50; own.inputMode = 'numeric'; own.value = c.goal; own.setAttribute('aria-label', 'Points needed to win a round');
    const picks = chooser('Points to win a round', GOALS.map(v => [v, String(v)]), c.goal, v => { c.goal = v; own.value = v; save(); });
    own.addEventListener('input', () => { const v = Math.round(+own.value); if (v >= 50 && v <= 99999) { c.goal = v; save(); picks.querySelectorAll('.seg').forEach((b, i) => b.setAttribute('aria-pressed', GOALS[i] === v)); } });
    own.addEventListener('change', () => { own.value = c.goal; });
    const clock = chooser('Seconds each', [[30, '30'], [45, '45'], [60, '60'], [90, '90']], c.seconds, set('seconds')), rule = el('p', 'note');
    /* the number of rounds is a slider */
    const slide = el('label', 'field slide', '<span class="label">Rounds <output></output></span>'), knob = el('input'), many = slide.querySelector('output');
    knob.type = 'range'; knob.min = 1; knob.max = MOST_ROUNDS; knob.step = 1; knob.value = c.rounds;
    const slid = () => { c.rounds = +knob.value; many.textContent = c.rounds; knob.style.setProperty('--at', (c.rounds - 1) / (MOST_ROUNDS - 1)); };
    knob.addEventListener('input', () => { slid(); save(); }); slid(); slide.append(knob);
    picks.querySelector('.segs').append(own); aim.append(picks);
    const ways = chooser('How to win a round', [['goal', 'Race to a points goal'], ['time', 'Most points in the time']], c.win, set('win'));
    const two = el('div', 'pair'); two.append(slide, ways, aim, clock, rule,
      chooser('Who chooses the games', [['teams', 'The teams'], ['wheel', 'Spinning wheel']], c.choose, set('choose')),
      chooser('Runaway winner moves up a difficulty', [[true, 'Yes'], [false, 'No']], c.even, set('even')));
    const next = button('big', '', () => racePick({ cfg: Object.assign(JSON.parse(JSON.stringify(c)), { win: winBy(c) }), round: 1, totals: range(c.teams).map(() => 0) }));
    draw(); how(); box.append(two, next); s.append(box);
  }
  /* gained: what each team did in the round just played, as text. */
  function board(m, gained) {
    const race = m.cfg.win === 'goal', max = race ? m.cfg.rounds : Math.max(1, ...m.totals);
    return `<div class="board${race ? ' wins' : ''}">${m.totals.map((t, i) => `<div style="--team:${TEAM[i].color}"><b>${A.esc(m.cfg.names[i])}</b><span><i style="width:${Math.max(2, t / max * 100)}%"></i></span><em>${t}${race ? ' won' : ''} <small>${gained[i]}</small></em></div>`).join('')}</div>`;
  }
  /* A wheel of up to 30 games, the same number from each skill if there are enough. It picks one, and nobody can steer it.
     A round has one spin and one more try. m.wheel remembers them, so leaving the wheel and coming back gives no extra spins. */
  const WHEEL = 30, SPINS = 2, SPIN_MS = 5500;
  function wheel(m) {
    if (!m.wheel || m.wheel.round !== m.round) {
      const left = SKILLS.map(k => G.shuffle(gamesOf(k).filter(g => g !== m.game))), slots = [];
      for (let i = 0; slots.length < WHEEL && left.some(l => l.length); i++) { const k = i % SKILLS.length; if (left[k].length) slots.push({ k: SKILLS[k], g: left[k].pop() }); }
      m.wheel = { round: m.round, slots, angle: 0, spins: 0, win: null };
    }
    const st = m.wheel, { slots } = st, n = slots.length, a = 360 / n, at = (deg, r) => [200 + r * Math.sin(deg * Math.PI / 180), 200 - r * Math.cos(deg * Math.PI / 180)].map(v => v.toFixed(1)).join(' ');
    const pointed = () => slots[((Math.round((90 - st.angle) / a) % n) + n) % n]; // the pointer is on the right, a quarter turn from the top
    const box = el('div', 'spinner'), disc = el('div', 'disc'), side = el('div', 'verdict'), pic = el('span', 'pic'), tag = el('p', 'tag'), title = el('h2'), line = el('p', 'how'), row = el('div', 'row');
    disc.innerHTML = `<svg viewBox="4 4 414 392" role="img" aria-label="Spinning wheel"><g class="turning">${slots.map(({ k, g }, i) => `<path d="M200 200L${at((i - 0.5) * a, 190)}A190 190 0 0 1 ${at((i + 0.5) * a, 190)}Z" fill="${k.color}" stroke="${A.INK}" stroke-width="3"/><g transform="rotate(${i * a - 90} 200 200)">${A.text(364, 201, g.name.length > 15 ? 12 : g.name.length > 12 ? 13.5 : 15, g.name, A.INK, 'end')}</g>`).join('')}</g><circle cx="200" cy="200" r="24" fill="#FFFDF5" stroke="${A.INK}" stroke-width="5"/><path d="M370 200 414 180V220Z" fill="#fff" stroke="${A.INK}" stroke-width="5" stroke-linejoin="round"/></svg>`;
    const turning = disc.querySelector('.turning'), turn = () => { turning.setAttribute('transform', `rotate(${st.angle.toFixed(2)} 200 200)`); };
    const show = ({ k, g }) => { side.style.setProperty('--skill', k.color); tag.textContent = k.name; title.textContent = g.name; pic.innerHTML = icon(g); };
    const landed = () => {
      const { k, g } = st.win; show(st.win); line.textContent = g.how;
      const play = button('big', 'Play it', () => { m.skill = k; race(m, g); }); row.replaceChildren(play);
      if (st.spins < SPINS) row.append(button('ghost dark', 'Spin again (1 left)', spin));
      if (!over.firstChild) play.focus({ preventScroll: true });
    };
    function spin() {
      const from = st.angle, win = Math.floor(Math.random() * n), stopAt = 90 - win * a + (Math.random() - 0.5) * a * 0.7; // somewhere inside the slice, never on a line
      const to = stopAt + 360 * (Math.ceil((from - stopAt) / 360) + 4); let t = 0, was = null, seen = 1e9, ticked = 1e9;
      st.spins++; st.win = slots[win]; // decided now, so leaving during a spin does not undo it
      const wait1 = button('big', 'Spinning…', () => {}); wait1.disabled = true; row.replaceChildren(wait1); line.textContent = '';
      const job = every(dt => {
        t += dt; seen += dt; ticked += dt; const x = Math.min(1, t / SPIN_MS); st.angle = x === 1 ? to % 360 : from + (to - from) * (1 - Math.pow(1 - x, 3.2)); turn();
        /* the game at the pointer, at most ten a second so that it does not flicker */
        const now = pointed(); if (now !== was && ticked > 60) { sound('tick'); ticked = 0; }
        if (now !== was && seen > 95) { show(now); was = now; seen = 0; }
        if (x === 1) { stop(job); sound('up'); landed(); }
      });
    }
    turn(); side.append(pic, tag, title, line, row); box.append(disc, side);
    if (st.win) { st.angle = 90 - slots.indexOf(st.win) * a; turn(); landed(); }
    else { pic.innerHTML = A.mascot; title.textContent = 'Spin the wheel'; line.textContent = 'It picks the next game. You can spin again one time.'; row.append(button('big', 'Spin', spin)); }
    return box;
  }
  function racePick(m, spin) {
    spin = spin === undefined ? m.cfg.choose === 'wheel' : spin;
    const s = screen('pick', raceSetup); s.append(topbar(`Round ${m.round} of ${m.cfg.rounds}` + (m.cfg.win === 'goal' ? `, race to ${m.cfg.goal}` : ''), raceSetup));
    const line = el('div', 'surprise');
    let who = 'Pick a skill, then a game.';
    if (m.round > 1) { const low = Math.min(...m.totals); who = m.cfg.names[m.totals.indexOf(low)] + ' picks the next game.'; }
    const p = el('p'); p.textContent = who;
    line.append(p, button('big small', spin ? 'Choose a game instead' : 'Spin the wheel', () => racePick(m, !spin)));
    if (spin) p.textContent = 'The wheel decides what everyone plays next.';
    const now = el('div', 'lineup');
    range(m.cfg.teams).forEach(i => {
      const t = el('div', 'team'), n = el('b', 'who'); t.style.setProperty('--team', TEAM[i].color); n.textContent = m.cfg.names[i];
      t.append(n, levelButton(() => m.cfg.names[i], () => m.cfg.levels[i], v => { m.cfg.levels[i] = v; })); now.append(t);
    });
    s.append(line, now); if (spin) { const w = wheel(m); s.append(w); w.querySelector('button').focus({ preventScroll: true }); } else picker(s, { skill: m.skill, choose: (g, k) => { m.skill = k; race(m, g); } });
  }
  function race(m, g) {
    m.game = g; const c = m.cfg;
    const player = i => ({ name: c.names[i], color: TEAM[i].color, start: c.levels[i], floor: c.levels[i], scale: 'team' });
    const quit = () => racePick(m);
    const finish = (got, first) => { // got: each team's score. first: the team that reached the goal, if any
      if (c.win === 'time') { m.totals = m.totals.map((t, i) => t + got[i]); m.line = ''; even(m, got); return raceScore(m, got.map(x => '+' + x)); }
      const top = Math.max(1, ...got), won = first >= 0 ? [first] : range(c.teams).filter(i => got[i] === top); // nobody got there if the round was ended early
      won.forEach(i => m.totals[i]++);
      m.line = !won.length ? 'Nobody won round ' + m.round : won.map(i => c.names[i]).join(' and ') + (won.length > 1 ? ' share round ' : ' wins round ') + m.round; even(m, got);
      raceScore(m, got.map(x => x + ' points'));
    };
    if (c.style === 'together') return round({ game: g, seconds: c.seconds, goal: c.win === 'goal' ? c.goal : 0, quit, players: range(c.teams).map(player), done: (ps, first) => finish(ps.map(p => p.score), ps.indexOf(first)) });
    const go = got => got.length === c.teams ? finish(got) : round({ game: g, seconds: c.seconds, quit, lead: c.names[got.length] + ', you’re up!', players: [player(got.length)], done: ([p]) => go(got.concat(p.score)) });
    go([]);
  }
  /* If one team wins a round by half as much again, it starts the next one a step harder. */
  function even(m, got) {
    m.moved = null;
    const order = range(got.length).sort((a, b) => got[b] - got[a]), a = order[0];
    if (!m.cfg.even || raceOver(m) || m.cfg.levels[a] >= 7 || got[a] <= got[order[1]] * 1.5) return;
    m.cfg.levels[a]++; m.moved = `${m.cfg.names[a]} won by a lot, so they start the next game at ${RANKS[m.cfg.levels[a] - 1]}.`;
  }
  function raceScore(m, got) {
    const end = raceOver(m), s = screen('result' + (end ? ' final' : ''), home);
    const best = Math.max(...m.totals), won = m.totals.map((t, i) => t === best ? m.cfg.names[i] : null).filter(Boolean);
    const box = el('div', 'box wide');
    box.innerHTML = `<p class="tag">${end ? 'Final score' : m.game.name}</p><h2></h2>${board(m, got)}`;
    box.querySelector('h2').textContent = end ? (won.length > 1 ? 'It’s a tie: ' + won.join(' and ') : won[0] + ' wins the game!') : m.line ? m.line + '!' : `After round ${m.round}`;
    if (end && m.line) { const p = el('p'); p.textContent = m.line + '.'; box.append(p); }
    if (m.moved && !end) { const p = el('p'); p.textContent = m.moved; box.append(p); }
    const r = el('div', 'row');
    if (end) { box.prepend(el('div', 'tok', A.mascot)); r.append(button('big', 'Race again', raceSetup), button('ghost dark', 'Home', home)); sound('end'); }
    else r.append(button('big', 'Next round', () => { m.round++; racePick(m); }), button('ghost dark', 'End the race here', () => { m.round = m.cfg.rounds; raceScore(m, got); }));
    box.append(r); s.append(box); r.firstChild.focus();
  }

  /* ---------- keyboard ---------- */
  const KEYS = [
    { KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0], Space: 'go' },
    { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], Enter: 'go' }
  ];
  function roam(dx, dy) {
    const root = over.lastElementChild || app, all = [...root.querySelectorAll('button')].filter(b => b.offsetParent !== null);
    const now = document.activeElement; if (!all.includes(now)) { if (all[0]) all[0].focus(); return; }
    const mid = b => { const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, a = mid(now);
    let best = null, score = Infinity;
    all.forEach(b => { const p = mid(b), along = (p[0] - a[0]) * dx + (p[1] - a[1]) * dy, off = Math.abs((p[0] - a[0]) * dy) + Math.abs((p[1] - a[1]) * dx); if (b !== now && along > 5 && along + off * 2 < score) { score = along + off * 2; best = b; } });
    if (best) best.focus();
  }
  document.addEventListener('keydown', e => {
    const tag = e.target.tagName;
    if (e.key === 'Escape' && back) { back(); return; }
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (panels.length === 1 && panels[0].letters && !over.firstChild && /^(Key[A-Z]|Digit[1-4])$/.test(e.code)) {
      e.preventDefault(); if (!e.repeat) panels[0].key(e.code.slice(-1)); return;
    }
    const k = KEYS.findIndex(m => e.code in m); if (k < 0) return;
    const a = KEYS[k][e.code];
    if (panels.length && !over.firstChild) {
      e.preventDefault(); const p = panels[panels.length === 1 ? 0 : k];
      if (a === 'go') { if (!e.repeat) p.press(); } else p.move(a[0], a[1]);
    } else if (a !== 'go') { e.preventDefault(); roam(a[0], a[1]); }
  });
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => relayout && relayout(), 60); });
  document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.panel')) e.preventDefault(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && awake) stayAwake(); if (document.hidden && panels.length && !over.firstChild && back) back(); });
  addEventListener('load', () => setTimeout(window.Games.loadPhotos, 1500)); // after the page itself, so the menu is not slowed down
  window.Thunk = { panels: () => panels, home };
  home();
})();
