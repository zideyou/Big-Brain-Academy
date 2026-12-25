/* Thunk! twenty more question makers, built on well-known kinds of puzzle.
   They use the same question format as games.js, plus:
   kind 'pop'   things pop up in groups (`path` lists the groups); tap every answer while it is up
   live(panel)  runs once the question is showing, for dragging on the picture or moving things in it */
(function () {
  'use strict';
  const A = window.Art, G = window.Games;
  const { INK, COLORS, COLOR_NAMES, SHAPE_NAMES, SNACK_NAMES, ITEM_NAMES, svg, at, text } = A;
  const { ri, pick, shuffle, sample, range, by, choice, label, nearby, motes, newMote, changed, norm, turn, flip, poly, canon, polyArt, hands, birdsEye } = G.kit;
  let ids = 0;
  const uid = () => 'm' + (++ids);
  const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const card = inner => svg(100, 100, inner);
  const minus = v => String(v).replace('-', '−');

  /* ---------- animals ---------- */
  const EARS = {
    point: c => `<path d="M20 48 18 10 46 28ZM80 48 82 10 54 28Z" fill="${c}"/>`,
    round: c => `<circle cx="23" cy="26" r="14" fill="${c}"/><circle cx="77" cy="26" r="14" fill="${c}"/>`,
    big: c => `<circle cx="20" cy="28" r="19" fill="${c}"/><circle cx="80" cy="28" r="19" fill="${c}"/>`,
    long: c => `<ellipse cx="35" cy="22" rx="10" ry="20" fill="${c}"/><ellipse cx="65" cy="22" rx="10" ry="20" fill="${c}"/>`,
    flop: c => `<path d="M26 28C6 26 4 60 14 70 26 70 28 48 32 38ZM74 28C94 26 96 60 86 70 74 70 72 48 68 38Z" fill="${c}"/>`,
    mane: c => `<circle cx="50" cy="54" r="44" fill="${c}"/>`,
    eyes: c => `<circle cx="30" cy="28" r="15" fill="${c}"/><circle cx="70" cy="28" r="15" fill="${c}"/>`
  };
  const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 4.5}" fill="${INK}" stroke="none"/>`;
  const smile = '<path d="M42 74Q50 81 58 74" fill="none"/>';
  const nose = '<path d="M44 62H56L50 69Z" fill="#1B2A41"/>' + smile;
  const beast = (ears, earColor, color, face) => EARS[ears](earColor) + `<ellipse cx="50" cy="58" rx="34" ry="31" fill="${color}"/>` + face;
  const ANIMALS = {
    cat: beast('point', '#F29A3A', '#F29A3A', dot(37, 52) + dot(63, 52) + nose + '<path d="M8 58 26 62M8 72 26 69M92 58 74 62M92 72 74 69" fill="none"/>'),
    dog: beast('flop', '#7A4B2A', '#D9A566', dot(38, 50) + dot(62, 50) + '<ellipse cx="50" cy="63" rx="8" ry="6" fill="#1B2A41"/>' + smile),
    rabbit: beast('long', '#E9E4F5', '#E9E4F5', dot(38, 52) + dot(62, 52) + '<path d="M44 62H56L50 69Z" fill="#F28FB0"/><path d="M44 71H56V81H44Z" fill="#fff"/>'),
    bear: beast('round', '#7A4B2A', '#7A4B2A', '<ellipse cx="50" cy="68" rx="16" ry="13" fill="#E0BE94"/>' + dot(37, 50) + dot(63, 50) + '<ellipse cx="50" cy="63" rx="6" ry="4" fill="#1B2A41"/>'),
    pig: beast('point', '#F28FB0', '#F9B4CB', dot(35, 50) + dot(65, 50) + '<ellipse cx="50" cy="65" rx="15" ry="10" fill="#F28FB0"/>' + dot(45, 65, 3) + dot(55, 65, 3)),
    frog: beast('eyes', '#5CC26B', '#5CC26B', '<circle cx="30" cy="28" r="8" fill="#fff"/><circle cx="70" cy="28" r="8" fill="#fff"/>' + dot(30, 28, 4) + dot(70, 28, 4) + '<path d="M28 66Q50 84 72 66" fill="none"/>'),
    owl: beast('point', '#9A6B43', '#9A6B43', '<circle cx="36" cy="52" r="13" fill="#fff"/><circle cx="64" cy="52" r="13" fill="#fff"/>' + dot(36, 52, 6) + dot(64, 52, 6) + '<path d="M44 62H56L50 74Z" fill="#FFC21A"/>'),
    mouse: beast('big', '#B7BECB', '#B7BECB', dot(38, 52) + dot(62, 52) + '<circle cx="50" cy="66" r="6" fill="#F28FB0"/>' + smile),
    panda: beast('round', '#1B2A41', '#fff', '<ellipse cx="36" cy="52" rx="10" ry="12" fill="#1B2A41"/><ellipse cx="64" cy="52" rx="10" ry="12" fill="#1B2A41"/><circle cx="37" cy="51" r="4" fill="#fff" stroke="none"/><circle cx="63" cy="51" r="4" fill="#fff" stroke="none"/>' + nose),
    lion: beast('mane', '#C9702B', '#FFC860', dot(37, 52) + dot(63, 52) + nose)
  };
  const ANIMAL_NAMES = Object.keys(ANIMALS);
  const animalIn = n => `<g ${S}>${ANIMALS[n]}</g>`;
  Object.assign(G.kit, { ANIMAL_NAMES, animalIn }); // the English games use the animals too

  /* ---------- SPOT ---------- */
  /* Everyday items whose outlines are easy to mix up. */
  const LIKE = [['pencil', 'spoon', 'fork', 'toothbrush', 'paintbrush', 'hammer'], ['hat', 'cap', 'bell', 'lamp', 'bulb', 'umbrella'], ['cup', 'teapot', 'bottle', 'jar', 'basket', 'bulb'],
    ['handbag', 'basket', 'backpack', 'suitcase', 'gift', 'book'], ['shoe', 'boot', 'sock', 'glove', 'shirt', 'cap'], ['clock', 'watch', 'glasses', 'key', 'scissors', 'phone']];
  function burrowPop(L) {
    const n = by(L, [4, 5, 6, 6, 8, 9, 9]), k = by(L, [1, 2, 2, 3, 3, 3, 4]), up = by(L, [2, 2, 2, 3, 3, 3, 3]), [c, c2, c3] = sample(COLOR_NAMES, 3);
    let want, decoys;
    if (L <= 3) {
      const [t, t2, t3] = sample(ITEM_NAMES, 3);
      want = A.itemIn(t, c); decoys = (L === 1 ? [[t2, c2], [t3, c3]] : [[t, c2], [t2, c], [t, c3], [t3, c]]).map(d => A.itemIn(...d));
    } else if (L <= 5) {
      const [t, t2, t3, t4] = shuffle(pick(LIKE)); want = A.itemIn(t, c); decoys = (L === 4 ? [[t2, c], [t3, c], [t, c2]] : [[t2, c], [t3, c], [t4, c], [t, c2]]).map(d => A.itemIn(...d));
    } else { // the same thing, turned or as in a mirror
      const t = pick(['key', 'cup', 'teapot', 'hammer', 'shoe', 'boot', 'cap', 'sock', 'toothbrush']), a = pick([0, 90, 180, 270]), mirror = s => `<g transform="translate(100 0) scale(-1 1)">${s}</g>`, g = (r, m) => at(0, 0, 100, m ? mirror(A.itemIn(t, c)) : A.itemIn(t, c), (r + 360) % 360);
      want = g(a); decoys = L === 6 ? [g(a + 90), g(a + 180), g(a + 270)] : [g(a + 45), g(a - 45), g(a, 1), g(a + 180, 1)];
    }
    const answer = sample(range(n), k), item = range(n).map(i => answer.includes(i) ? want : pick(decoys));
    const path = []; for (let lap = 0; lap < 3; lap++) { const o = shuffle(range(n)); while (o.length) path.push(o.splice(0, up)); }
    const hole = i => card(`<ellipse cx="50" cy="86" rx="44" ry="11" fill="#5B4230"/><g class="popper">${at(16, 6, 68, item[i])}</g><path d="M4 86Q50 106 96 86V100H4Z" fill="#8CCB6B" stroke="${INK}" stroke-width="3"/>`);
    return { ask: `Tap ${k === 1 ? 'the one that looks' : k === 2 ? 'both that look' : 'all ' + k + ' that look'} exactly like this`, kind: 'pop', skin: 'burrow', share: 0.27, stage: card(want), opts: range(n).map(hole), answer, path, ms: by(L, [2600, 2500, 2400, 2300, 2100, 1900, 1700]) };
  }
  function torchPatrol(L) {
    const kinds = by(L, [2, 3, 3, 4, 4, 5, 5]), top = by(L, [4, 4, 5, 5, 6, 6, 7]), gap = by(L, [2, 2, 1, 1, 1, 1, 1]), names = sample(ANIMAL_NAMES, kinds), id = uid();
    const all = shuffle([].concat(...names.map((a, i) => range(i ? ri(Math.max(1, top - gap - 2), top - gap) : top).map(() => a))));
    const across = Math.ceil(Math.sqrt(all.length * 2)), down = Math.ceil(all.length / across), W = across * 60, H = down * 60;
    const spots = shuffle(range(across * down)), r = by(L, [48, 46, 44, 42, 40, 38, 35]);
    const art = all.map((a, i) => `<g${L >= 4 ? ` class="roam" style="animation-delay:-${ri(0, 40) / 10}s"` : ''}>${at((spots[i] % across) * 60 + ri(6, 10), Math.floor(spots[i] / across) * 60 + ri(6, 10), 44, animalIn(a))}</g>`).join('');
    const o = a => card(animalIn(a));
    return choice({
      ask: 'It is dark! Move the torch. Which animal is there most of?', share: 0.62, drag: true,
      stage: svg(W, H, `<clipPath id="${id}"><circle class="beam" cx="${W / 2}" cy="${H / 2}" r="${r}"/></clipPath><rect width="${W}" height="${H}" rx="10" fill="#101B33"/><circle class="beam" cx="${W / 2}" cy="${H / 2}" r="${r}" fill="#FFF1B8"/><g clip-path="url(#${id})">${art}</g>`),
      live: p => { // the torch drifts by itself until someone takes hold of it
        let t = 0, held = false;
        const aim = (x, y) => p.dom.stage.querySelectorAll('.beam').forEach(b => { b.setAttribute('cx', x); b.setAttribute('cy', y); });
        const drift = p.every(50, () => { if (held) return; t += 0.05; aim(W / 2 + W * 0.4 * Math.sin(t * 1.1), H / 2 + H * 0.38 * Math.sin(t * 1.9)); });
        p.dom.stage.onpointerdown = p.dom.stage.onpointermove = e => { held = true; const b = p.dom.stage.firstElementChild.getBoundingClientRect(); aim((e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H); };
        return drift;
      }
    }, o(names[0]), names.slice(1).map(o));
  }
  function missingPiece(L) {
    const W = 240, H = 150, s = 50, lanes = 7, cols = shuffle(COLOR_NAMES).map(c => COLORS[c]), amp = by(L, [6, 8, 10, 12, 13, 14, 15]), f = ri(20, 34) / 1000, ph = Math.random() * 6;
    const wave = (y, c) => { let d = ''; for (let x = -10; x <= W + 10; x += 6) d += `${d ? 'L' : 'M'}${x} ${(y + amp * Math.sin(x * f * 2 + ph) + x * 0.06).toFixed(1)}`; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="13"/>`; };
    const scene = by5 => `<rect x="-60" y="-60" width="360" height="280" fill="#FFF4D9"/>` + range(lanes).map(i => wave(i * 27 - 14, cols[(i + by5) % 5])).join('');
    const x = ri(30, W - s - 30), y = ri(25, H - s - 25), step = by(L, [13, 12, 11, 10, 9, 8, 7]);
    const piece = (dy, by5) => card(`<svg x="4" y="4" width="92" height="92" viewBox="${x} ${y + dy} ${s} ${s}">${scene(by5)}</svg><rect x="4" y="4" width="92" height="92" fill="none" stroke="${INK}" stroke-width="3"/>`);
    const wrong = [piece(0, 2), piece(step, 0), piece(-step, 0), piece(step, 2), piece(0, 3)].slice(0, by(L, [2, 3, 3, 3, 4, 5, 5]));
    return choice({ ask: 'Which piece fills the gap?', corner: true, share: 0.5, stage: svg(W, H, `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${scene(0)}</svg><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="7 5"/>${text(x + s / 2, y + s / 2 + 1, 30, '?')}`) }, piece(0, 0), wrong);
  }
  /* Photos, five in each group (photos/CREDITS.md says who took them). A group is one category in one color, such as red fruit or white animals. */
  const PHOTOS = ['tananimals', 'whiteanimals', 'grayanimals', 'grayfur', 'orangefur', 'blackwhite', 'spotted', 'blackbirds', 'brownbirds',
    'redfruit', 'orangefruit', 'greenfruit', 'yellowfruit', 'redslices', 'baked', 'buns', 'chocolate', 'yellowwheels',
    'redwheels', 'bluewheels', 'whitewheels', 'blackwheels', 'greenwheels', 'brownmusic', 'goldmusic', 'whitekitchen', 'flowerpots',
    'lights', 'blackbugs', 'stripedbugs', 'greenbugs', 'redbugs', 'yellowflowers', 'redflowers', 'whiteflowers', 'purpleflowers',
    'bluesea', 'orangesea'];
  const five = s => range(5).map(i => `${s}-${i + 1}`), ready = new Set(), kept = [];
  /* Photos with an insect or spider in them, left out while G.bugs is false. One of the white kitchen photos is a mug with a butterfly drawn on it. */
  const BUGS = /bugs-|^whitekitchen-1$/;
  G.bugs = true;
  const photosOf = s => five(s).filter(n => G.bugs || !BUGS.test(n));
  const photoAt = n => (window.PhotoData || {})[n] || `photos/${n}.jpg`; // the one-file copy carries its photos inside
  const photoIn = n => `<image href="${photoAt(n)}" width="100" height="100"/>`;
  /* Fetches the photos one after another, so that they are there when Slow Reveal needs them. */
  G.loadPhotos = () => { const left = shuffle(PHOTOS).flatMap(five); const next = () => { const n = left.shift(); if (!n) return; const p = new Image(); p.onload = () => { ready.add(n); next(); }; p.onerror = next; p.src = photoAt(n); kept.push(p); }; next(); next(); next(); };
  /* Every level has four answers from one group: different things, but alike in color. Harder levels have smaller squares or a slower zoom. */
  function slowReveal(L) {
    const all = PHOTOS.filter(s => photosOf(s).length >= 4), here = all.filter(s => photosOf(s).every(n => ready.has(n))), set = pick(here.length ? here : all);
    const names = sample(photosOf(set), 4), zoom = L >= 2 && Math.random() < 0.5, a = photoIn(names[0]);
    let art;
    if (zoom) {
      const id = uid(), x = ri(32, 68), y = ri(32, 68), z = by(L, [6, 6, 7, 8, 9, 10, 12]), secs = by(L, [9, 10, 12, 14, 16, 18, 20]);
      art = `<style>@keyframes ${id}{from{transform:translate(${50 - x * z}px,${50 - y * z}px) scale(${z})}}</style><g class="zoom" style="animation:${id} ${secs}s linear">${a}</g>`;
    } else {
      const c = by(L, [7, 9, 11, 13, 15, 18, 20]), secs = by(L, [10, 11, 13, 15, 17, 19, 20]), u = 100 / c, order = shuffle(range(c * c));
      art = a + order.map((t, i) => `<rect class="peel" style="animation-delay:${(i / (c * c) * secs).toFixed(2)}s" x="${(t % c * u).toFixed(2)}" y="${(Math.floor(t / c) * u).toFixed(2)}" width="${(u + 0.3).toFixed(2)}" height="${(u + 0.3).toFixed(2)}" fill="${(t % c + Math.floor(t / c)) % 2 ? '#3E5C8A' : '#4F709F'}"/>`).join('');
    }
    const o = x => card(photoIn(x));
    return choice({ ask: 'Which photo is it? Answer as soon as you know', reveal: true, share: 0.5, stage: card(art) }, o(names[0]), names.slice(1).map(o));
  }

  /* ---------- REMEMBER ---------- */
  function quickGlance(L) {
    const len = by(L, [3, 4, 4, 5, 6, 7, 8]), signs = L >= 4 && Math.random() < 0.4, n = signs ? 6 : L === 1 ? 5 : 10, shapes = sample(SHAPE_NAMES, n);
    const sign = i => signs ? A.shapeIn(shapes[i], COLOR_NAMES[i % 5]) : text(50, 53, 78, n === 5 ? i + 1 : (i + 1) % 10), seq = [];
    while (seq.length < len) { const x = ri(0, n - 1); if (x !== seq[seq.length - 1]) seq.push(x); }
    const art = svg(len * 84, 100, seq.map((x, i) => `<rect x="${i * 84 + 3}" y="6" width="78" height="88" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>` + at(i * 84 + 12, 20, 60, sign(x))).join(''));
    return { ask: 'Tap what you saw, in the same order', kind: 'order', cols: signs ? 3 : 5, opts: range(n).map(i => card(sign(i))), answer: seq, intro: { ask: 'Quick, look!', art, ms: by(L, [1900, 1900, 1600, 1700, 1800, 1900, 2000]) } };
  }
  function faceDown(L) {
    const [cols, rows] = by(L, [[3, 2], [4, 2], [4, 2], [5, 2], [4, 3], [5, 3], [4, 4]]), n = cols * rows;
    const thing = () => pick([
      () => { const x = pick(ANIMAL_NAMES); return { t: 'animal', id: x, art: animalIn(x) }; },
      () => { const x = pick(SNACK_NAMES); return { t: 'snack', id: x, art: A.snackIn(x) }; },
      () => { const s = pick(SHAPE_NAMES), c = pick(COLOR_NAMES); return { t: 'shape', c, id: c + s, art: A.shapeIn(s, c) }; },
      () => { const v = ri(1, L >= 5 ? 99 : 20); return { t: 'number', v, id: 'n' + v, art: text(50, 53, 66, v) }; }
    ].slice(0, L === 1 ? 2 : 4))();
    for (;;) {
      const seen = new Set(), all = []; while (all.length < n) { const x = thing(); if (!seen.has(x.id)) { seen.add(x.id); all.push(x); } }
      const c = pick(COLOR_NAMES), rules = [['every animal', x => x.t === 'animal'], ['every snack', x => x.t === 'snack'], ['every number', x => x.t === 'number'], ['every shape', x => x.t === 'shape'], [`every ${c} shape`, x => x.c === c], ['every even number', x => x.v && x.v % 2 === 0], ['every odd number', x => x.v % 2 === 1], ['every animal and every number', x => x.t === 'animal' || x.t === 'number'], ['everything that is not a shape or a snack', x => x.t !== 'shape' && x.t !== 'snack']];
      const [say, ok] = pick(by(L, [rules.slice(0, 2), rules.slice(0, 4), rules.slice(0, 4), rules.slice(0, 5), rules.slice(4, 7), rules.slice(4, 8), rules.slice(4)]));
      const answer = range(n).filter(i => ok(all[i]));
      if (answer.length < 2 || answer.length > by(L, [3, 3, 4, 4, 5, 6, 8])) continue;
      const back = `<rect x="5" y="5" width="90" height="90" rx="14" fill="#7C5BD1" ${S}/><circle cx="50" cy="50" r="20" fill="#FFC21A" ${S}/>`;
      return hands({ ask: 'Flip over ' + say, cols, size: n, answer, state: [], max: 99, misses: L >= 5 ? 1 : 0,
        intro: { ask: 'Remember the cards', art: svg(cols * 110, rows * 110, all.map((x, i) => `<rect x="${i % cols * 110 + 5}" y="${Math.floor(i / cols) * 110 + 5}" width="100" height="100" rx="14" fill="#fff" ${S}/>` + at(i % cols * 110 + 17, Math.floor(i / cols) * 110 + 17, 76, x.art)).join('')), ms: 1500 + n * 420 },
        face: (i, st) => card(st.includes(i) ? all[i].art : back),
        press: (i, st) => { if (st.includes(i)) return false; st.push(i); return ok(all[i]) ? undefined : 'miss'; },
        done: st => answer.every(i => st.includes(i)) });
    }
  }
  function backwardsParade(L) {
    const n = by(L, [3, 4, 5, 6, 6, 8, 9]), len = by(L, [2, 3, 3, 4, 5, 6, 7]), t = by(L, [1100, 1000, 950, 900, 850, 800, 700]), a = sample(ANIMAL_NAMES, n), seq = sample(range(n), len);
    const art = svg(160, 120, `<rect x="4" y="4" width="152" height="112" rx="14" fill="#DDF1FF" ${S}/>` + seq.map((x, i) => `<g class="cameo" style="animation-duration:${t}ms;animation-delay:${i * t + 300}ms">${at(33, 12, 94, animalIn(a[x]))}</g>`).join(''));
    return { ask: 'Now tap them backwards, last one first', kind: 'order', opts: a.map(x => card(animalIn(x))), answer: seq.slice().reverse(), intro: { ask: 'Watch the parade', art, ms: len * t + 500 } };
  }
  function moteShuffle(L) {
    const n = by(L, [3, 3, 4, 5, 5, 6, 6]), k = by(L, [1, 1, 2, 2, 3, 3, 3]), swaps = by(L, [2, 3, 4, 5, 6, 7, 9]), ms = by(L, [1000, 900, 800, 700, 600, 520, 460]);
    const who = motes(k), home = sample(range(n), k), slot = range(n), look = 1800, drop = 600, T = look + drop + swaps * ms, pc = t => (t / T * 100).toFixed(3) + '%', id = uid();
    const keys = range(n).map(i => [`0%,${pc(look + drop)}{transform:translate(${i * 110}px,0)}`]);
    let last = '';
    for (let s = 0; s < swaps; s++) {
      let a, b; do [a, b] = sample(range(n), 2).sort((x, y) => x - y); while (n > 2 && a + '-' + b === last); last = a + '-' + b;
      const from = look + drop + s * ms, x = slot.indexOf(a), y = slot.indexOf(b), mid = (a + b) * 55;
      keys[x].push(`${pc(from)}{transform:translate(${a * 110}px,0)}${pc(from + ms * 0.45)}{transform:translate(${mid}px,-34px)}${pc(from + ms * 0.9)}{transform:translate(${b * 110}px,0)}`);
      keys[y].push(`${pc(from)}{transform:translate(${b * 110}px,0)}${pc(from + ms * 0.45)}{transform:translate(${mid}px,34px)}${pc(from + ms * 0.9)}{transform:translate(${a * 110}px,0)}`);
      slot[x] = b; slot[y] = a;
    }
    const cage = `<g fill="none" ${S}><path d="M14 92V44Q14 10 50 10T86 44V92Z"/><path d="M32 92V20M50 92V10M68 92V20"/></g>`;
    const dome = `<path d="M8 94V48Q8 6 50 6T92 48V94Z" fill="#8FA3C2" ${S}/><path d="M22 50Q24 26 42 20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="8" r="6" fill="#FFC21A" ${S}/>`;
    const art = svg(n * 110, 180, `<style>${keys.map((x, i) => `@keyframes ${id}-${i}{${x.join('')}100%{transform:translate(${slot[i] * 110}px,0)}}`).join('')}</style>` + range(n).map(i => `<g style="animation:${id}-${i} ${T}ms linear both"><g transform="translate(5 42)">${home.includes(i) ? at(20, 28, 60, A.moteIn(who[home.indexOf(i)])) : ''}${cage}<g class="lid" style="animation-delay:${look}ms">${dome}</g></g></g>`).join(''));
    return { ask: k === 1 ? 'Where is the mote now?' : `Where are the ${k} motes now?`, kind: 'set', cols: n, opts: range(n).map(() => card(dome)), answer: home.map(i => slot[i]), intro: { ask: 'Watch the cages closely', art, ms: T + 300 } };
  }

  /* ---------- blocks seen from a corner, shared by two games ---------- */
  function iso(hs, colour, extra) {
    const n = hs.length, tall = Math.max(...[].concat(...hs)), X = (r, c) => (c - r) * 30, Y = (r, c, z) => (r + c) * 16 - z * 32, pt = (r, c, z) => `${X(r, c)} ${Y(r, c, z)}`, E = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;
    let art = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (let z = 0; z < hs[r][c]; z++) {
      art += `<path d="M${pt(r + 1, c, z)}L${pt(r + 1, c + 1, z)}L${pt(r + 1, c + 1, z + 1)}L${pt(r + 1, c, z + 1)}Z" fill="#D8DEE9" ${E}/><path d="M${pt(r, c + 1, z)}L${pt(r + 1, c + 1, z)}L${pt(r + 1, c + 1, z + 1)}L${pt(r, c + 1, z + 1)}Z" fill="#AEB8CA" ${E}/>`;
      if (z === hs[r][c] - 1) art += `<path d="M${pt(r, c, z + 1)}L${pt(r + 1, c, z + 1)}L${pt(r + 1, c + 1, z + 1)}L${pt(r, c + 1, z + 1)}Z" fill="${colour(r, c)}" ${E}/>`;
    }
    const pad = extra ? 46 : 4, W = n * 60 + pad * 2, up = tall * 32 + (extra ? 48 : 4), H = up + n * 32 + (extra ? 34 : 4);
    return svg(W, H, `<g transform="translate(${W / 2} ${up})">${extra ? extra(n) : ''}${art}</g>`);
  }

  /* ---------- REASON ---------- */
  function blockCount(L) {
    const n = by(L, [2, 2, 3, 3, 3, 4, 4]), tall = by(L, [1, 2, 2, 3, 3, 3, 4]), c0 = COLORS[pick(COLOR_NAMES)], hs = range(n).map(() => Array(n).fill(0));
    let sum = 0;
    do { // stacks never get taller towards the front, so every stack shows its top
      for (let r = n - 1; r >= 0; r--) for (let c = n - 1; c >= 0; c--) { const lo = Math.max(0, r < n - 1 ? hs[r + 1][c] : 0, c < n - 1 ? hs[r][c + 1] : 0); hs[r][c] = Math.min(tall, lo + (Math.random() < 0.5 ? 1 : 0) + (Math.random() < 0.15 ? 1 : 0)); }
      sum = [].concat(...hs).reduce((a, b) => a + b, 0);
    } while (sum < by(L, [2, 4, 7, 9, 12, 18, 24]) || hs[0][0] < tall);
    return choice({ ask: 'How many blocks? Count the hidden ones underneath too', share: 0.55, stage: iso(hs, () => c0) }, label(sum), shuffle([1, 2, 3, -1, -2, -3]).map(d => sum + d).filter(v => v > 0).slice(0, 3).map(v => label(v)));
  }
  function tipTheScales(L) {
    const n = by(L, [3, 3, 4, 4, 4, 5, 5]), it = sample(SNACK_NAMES, n); // it[0] is heaviest, and every other one loses to an earlier one
    const row = (name, k, x, y) => range(k).map(i => at(x - k * 18 + i * 36, y - 39, 36, A.snackIn(name))).join('');
    const one = i => {
      const j = L <= 2 ? i - 1 : ri(Math.max(0, i - 2), i - 1), type = L <= 2 ? 0 : L <= 4 ? pick([0, 1]) : pick([1, 2, 2]);
      const [a, b, level] = type === 0 ? [1, 1, 0] : type === 1 ? [1, 2, 0] : [...pick([[1, 2], [1, 3], [2, 3]]), 1], left = Math.random() < 0.5, d = level ? 0 : left ? 9 : -9;
      const yl = 62 + d, yr = 62 - d, L1 = left ? [it[j], a] : [it[i], b], R1 = left ? [it[i], b] : [it[j], a];
      return `<path d="M110 66 92 108H128Z" fill="#FFC21A" ${S}/><path d="M12 ${yl + d * 0.3}L208 ${yr - d * 0.3}" ${S} stroke-width="8"/>` + `<g>${row(L1[0], L1[1], 58, yl - 2)}${row(R1[0], R1[1], 162, yr - 2)}</g>`;
    };
    const scales = shuffle(range(n - 1)).map(i => one(i + 1)), across = n > 3 ? 2 : n - 1;
    const stage = svg(across * 240, Math.ceil(scales.length / across) * 118, scales.map((s, i) => `<g transform="translate(${i % across * 240 + 10} ${Math.floor(i / across) * 118})">${s}</g>`).join('')), o = x => card(A.snackIn(x));
    return choice({ ask: 'Which one is the heaviest?', share: 0.55, stage }, o(it[0]), it.slice(1).map(o));
  }
  function carveIt(L) {
    const [c, r] = by(L, [[3, 2], [3, 3], [4, 3], [4, 3], [4, 4], [5, 4], [5, 5]]), size = by(L, [3, 4, 5, 5, 6, 7, 8]), extra = by(L, [1, 2, 3, 4, 5, 7, 9]), color = COLORS[pick(COLOR_NAMES)];
    let t, h, w; do { t = norm(poly(size)); h = Math.max(...t.map(x => x[0])) + 1; w = Math.max(...t.map(x => x[1])) + 1; } while (h > r || w > c);
    const dy = ri(0, r - h), dx = ri(0, c - w), keep = t.map(([y, x]) => (y + dy) * c + x + dx), goal = JSON.stringify(t);
    const answer = sample(range(c * r).filter(i => !keep.includes(i)), extra), start = range(c * r).map(i => keep.includes(i) || answer.includes(i) ? 1 : 0);
    const cells = st => range(c * r).filter(i => st[i] === 1).map(i => [Math.floor(i / c), i % c]);
    const block = `<rect x="4" y="4" width="92" height="92" rx="10" fill="${color}" ${S}/><path d="M66 18H82V34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    return hands({ ask: 'Knock blocks out until only this shape is left', cols: c, size: c * r, share: 0.3, answer, state: start.slice(), max: 99,
      scene: () => svg(w * 40 + 8, h * 40 + 8, t.map(([y, x]) => `<rect x="${x * 40 + 4}" y="${y * 40 + 4}" width="40" height="40" fill="${INK}" stroke="${INK}"/>`).join('')),
      face: (i, st) => card(st[i] ? block : start[i] ? '<rect x="22" y="22" width="56" height="56" rx="8" fill="none" stroke="#B9B2A0" stroke-width="4" stroke-dasharray="8 7"/>' : ''),
      press: (i, st) => { if (!start[i]) return false; st[i] = st[i] ? 0 : 1; }, done: st => { const x = cells(st); return x.length === size && JSON.stringify(norm(x)) === goal; } });
  }
  function whichBin(L) {
    const len = by(L, [4, 5, 5, 6, 6, 7, 8]), word = s => text(80, 47, s.length > 8 ? 26 : 34, s), cols = sample(COLOR_NAMES, 3), shp = sample(SHAPE_NAMES, 3);
    const paint = { say: 'Sort by color', bins: cols.map(c => `<rect x="35" y="12" width="90" height="66" rx="12" fill="${COLORS[c]}" ${S}/>`), of: x => cols.indexOf(x.c) };
    const form = { say: 'Sort by shape', bins: shp.map(s => at(45, 10, 70, A.shapeIn(s, '#fff'))), of: x => shp.indexOf(x.s) };
    const kind = { say: 'What is it?', bins: ['Animal', 'Snack', 'Number'].map(word), of: x => x.t };
    const parity = { say: 'Odd or even?', bins: ['Odd', 'Even'].map(word), of: x => x.v % 2 ? 0 : 1 }, size = { say: 'Up to 50, or more?', bins: ['Up to 50', 'Over 50'].map(word), of: x => x.v > 50 ? 1 : 0 };
    const shape = () => { const c = pick(cols), s = pick(shp); return { c, s, art: A.shapeIn(s, c) }; }, number = () => { const v = ri(1, 99); return { v, art: text(50, 53, 64, v) }; };
    const any = () => { const t = ri(0, 2); return { t, art: t === 0 ? animalIn(pick(ANIMAL_NAMES)) : t === 1 ? A.snackIn(pick(SNACK_NAMES)) : text(50, 53, 64, ri(1, 99)) }; };
    const flip2 = (a, b) => range(len).map(i => i < Math.ceil(len / 2) ? a : b);
    const plan = by(L, [() => [range(len).map(() => Object.assign({}, paint, { bins: paint.bins.slice(0, 2) })), () => { let x; do x = shape(); while (x.c === cols[2]); return x; }], () => [range(len).map(() => paint), shape], () => [range(len).map(() => kind), any], () => [range(len).map(() => parity), number], () => [flip2(paint, form), shape], () => [flip2(parity, size), number], () => [range(len).map(() => pick([paint, form])), shape]])();
    const rules = plan[0], items = range(len).map(plan[1]), rule = st => rules[Math.min(st.k, len - 1)];
    return hands({ ask: 'Send each thing to the right place', size: rules[0].bins.length, cols: rules[0].bins.length, share: 0.5, answer: items.map((x, i) => rules[i].of(x)), state: { k: 0 }, max: 99, misses: 0,
      scene: st => svg(300, 160, text(150, 18, 27, rule(st).say) + `<rect x="95" y="38" width="110" height="110" rx="16" fill="#fff" ${S}/>` + (st.k < len ? at(105, 48, 90, items[st.k].art) : '') + text(262, 92, 30, `${Math.min(st.k + 1, len)}/${len}`)),
      face: (i, st) => svg(160, 90, rule(st).bins[i]), press: (i, st) => { if (rules[st.k].of(items[st.k]) !== i) return 'miss'; st.k++; }, done: st => st.k >= len });
  }

  /* ---------- COUNT ---------- */
  function perfectPair(L) {
    const n = by(L, [4, 5, 6, 8, 8, 8, 10]), top = by(L, [8, 12, 25, 50, 99, 20, 60]), low = L >= 6 ? -top : 1;
    for (;;) {
      const v = new Set(); while (v.size < n) { const x = ri(low, top); if (x) v.add(x); }
      const a = [...v], want = a[0] + a[1], hits = [];
      range(n).forEach(i => range(i).forEach(j => { if (a[i] + a[j] === want) hits.push(1); }));
      if (hits.length !== 1 || L >= 6 && Math.min(a[0], a[1]) > 0) continue;
      const o = shuffle(a);
      return { ask: 'Tap the two numbers that make', kind: 'set', share: 0.28, stage: svg(220, 100, `<rect x="4" y="4" width="212" height="92" rx="18" fill="#FFC21A" ${S}/>` + text(110, 53, 66, minus(want))), opts: o.map(x => label(minus(x))), answer: [o.indexOf(a[0]), o.indexOf(a[1])] };
    }
  }
  function chipAway(L) {
    const n = by(L, [4, 5, 6, 6, 8, 8, 9]), k = by(L, [1, 1, 2, 2, 3, 3, 4]), v = range(n).map(() => ri(1, by(L, [6, 9, 9, 15, 12, 25, 40]))), answer = sample(range(n), k), sum = st => v.reduce((s, x, i) => s + (st[i] ? x : 0), 0);
    const goal = v.reduce((s, x, i) => s + (answer.includes(i) ? 0 : x), 0);
    return hands({ ask: `Knock out blocks until the rest add up to ${goal}`, size: n, share: 0.26, answer, state: v.map(() => 1), max: 99,
      scene: st => svg(440, 100, text(110, 24, 26, 'Goal') + text(110, 68, 58, goal) + (L <= 4 ? text(330, 24, 26, 'Now') + text(330, 68, 58, sum(st)) : text(330, 24, 26, 'Blocks left') + text(330, 68, 58, st.filter(Boolean).length))),
      face: (i, st) => card(st[i] ? `<rect x="5" y="5" width="90" height="90" rx="12" fill="#F2B36B" ${S}/>${text(50, 53, 50, v[i])}` : `<path d="M20 82 34 60 48 78 62 56 80 82Z" fill="#E3D5BD" stroke="#B9A98A" stroke-width="4" stroke-linejoin="round"/>${text(50, 34, 26, v[i], '#8A7B5E')}`),
      press: (i, st) => { st[i] = st[i] ? 0 : 1; }, done: st => sum(st) === goal });
  }
  const NUM = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], MINS = { 5: 'five', 10: 'ten', 15: 'quarter', 20: 'twenty', 25: 'twenty-five', 30: 'half', 35: 'thirty-five', 40: 'forty', 45: 'forty-five', 50: 'fifty', 55: 'fifty-five' };
  /* A time in words, such as "quarter to five". Minutes go up in fives. */
  const inWords = t => { const h = Math.floor(t / 60) % 12, m = t % 60; return m === 0 ? NUM[h || 12] + ' o’clock' : m <= 30 ? `${MINS[m]} past ${NUM[h || 12]}` : `${MINS[60 - m]} to ${NUM[(h + 1) % 12 || 12]}`; };
  function setTheClock(L, english) {
    const step = by(L, [30, 15, 5, 5, 5, 5, 5]), show = english ? inWords : t => `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, '0')}`, wrap = t => (t % 720 + 720) % 720;
    const shift = L <= 3 ? 0 : by(L, [0, 0, 0, ri(1, 6) * 5, ri(5, 11) * 5, ri(13, 30) * 5, pick([-1, 1]) * ri(9, 40) * 5]);
    const from = ri(0, 720 / step - 1) * step, goal = wrap(from + shift);
    let state = { h: Math.floor(from / 60), m: from % 60 };
    if (!shift) do state = { h: ri(0, 11), m: ri(0, 60 / step - 1) * step }; while (state.h * 60 + state.m === from);
    const gh = Math.floor(goal / 60), gm = goal % 60, way = (d, size) => { d = (d % size + size) % size; return d <= size / 2 ? [d, 1] : [size - d, 0]; };
    const [dh, uh] = way(gh - state.h, 12), [dm, um] = way((gm - state.m) / step, 60 / step), answer = range(dh).map(() => uh).concat(range(dm).map(() => 2 + um));
    const long = Math.abs(shift), hrs = Math.floor(long / 60), mins = long % 60 && (long % 60 === 15 ? 'fifteen' : long % 60 === 30 ? 'thirty' : MINS[long % 60]) + ' minutes';
    const span = english ? [hrs && `${NUM[hrs]} hour${hrs > 1 ? 's' : ''}`, mins].filter(Boolean).join(' and ') : long < 60 ? `${long} minutes` : `${Math.floor(long / 60)} hour${long >= 120 ? 's' : ''}${long % 60 ? ` ${long % 60} minutes` : ''}`;
    const hand = (deg, len, w, c) => `<path d="M100 100V${100 - len}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" transform="rotate(${deg} 100 100)"/>`;
    const press = (i, st) => { if (i < 2) st.h = (st.h + (i ? 1 : 11)) % 12; else st.m = (st.m + (i === 3 ? step : 60 - step)) % 60; }, done = st => st.h === gh && st.m === gm;
    return hands({ ask: shift ? `It is ${show(from)}. Set the clock to ${span} ${shift > 0 ? 'later' : 'earlier'}` : `Set the clock to ${show(from)}`, size: 4, share: 0.6, drag: true, answer, state, max: 99,
      scene: st => svg(200, 200, `<circle cx="100" cy="100" r="95" fill="#fff" stroke="${INK}" stroke-width="7"/>` + range(60).map(i => `<path d="M100 9v${i % 5 ? 4 : 9}" stroke="${INK}" stroke-width="${i % 5 ? 1.5 : 3}" transform="rotate(${i * 6} 100 100)"/>`).join('') + range(12).map(i => text(+(100 + 70 * Math.sin((i + 1) * Math.PI / 6)).toFixed(1), +(101 - 70 * Math.cos((i + 1) * Math.PI / 6)).toFixed(1), 21, i + 1)).join('') + hand(st.m * 6, 78, 7, '#3B86F0') + hand(st.h * 30 + st.m / 2, 46, 12, '#E5483D') + `<circle cx="100" cy="100" r="8" fill="${INK}"/>`),
      face: i => svg(160, 90, text(80, 26, 28, i < 2 ? 'Hour' : 'Minutes', i < 2 ? '#C9332A' : '#1F62C7') + `<path d="${i % 2 ? 'M52 64H108m-16-14 16 14-16 14' : 'M108 64H52m16-14-16 14 16 14'}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`),
      press, done,
      live: p => { // the hands can also be dragged round; letting go checks the time
        const s = p.dom.stage; let held = null;
        const polar = e => { const b = s.firstElementChild.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2; return [(Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, Math.hypot(x, y) / b.width * 200]; };
        const move = e => { if (!held || !p.open) return; const [a] = polar(e); if (held === 'm') state.m = Math.round(a / 6 / step) * step % 60; else state.h = (Math.round((a - state.m / 2) / 30) + 12) % 12; p.redraw(); };
        s.onpointerdown = e => { const [a, r] = polar(e), off = x => Math.abs((a - x + 540) % 360 - 180), dh2 = off(state.h * 30 + state.m / 2), dm2 = off(state.m * 6); held = Math.abs(dh2 - dm2) < 25 ? (r > 50 ? 'm' : 'h') : dh2 < dm2 ? 'h' : 'm'; s.setPointerCapture(e.pointerId); move(e); };
        s.onpointermove = move;
        s.onpointerup = s.onpointercancel = () => { held = null; if (p.open && done(state)) p.finish(true, p.dom.opts.firstElementChild); };
      } });
  }
  function lowToHigh(L) {
    const n = by(L, [4, 4, 5, 5, 6, 6, 7]), seen = new Set(), all = [];
    const plain = (a, b) => { const v = ri(a, b); return [v, minus(v)]; }, plus = m => { const a = ri(1, m), b = ri(1, m); return [a + b, `${a}+${b}`]; }, take = () => { const a = ri(6, 20), b = ri(1, 9); return [a - b, minus(`${a}-${b}`)]; }, times = m => { const a = ri(2, m), b = ri(2, 9); return [a * b, `${a}×${b}`]; };
    const frac = () => { const d = pick([2, 4, 5, 10]), t = ri(1, 2 * d - 1); return [t / d, `${t}/${d}`]; }, deci = () => { const v = ri(1, 19) / 10; return [v, v.toFixed(1)]; };
    while (all.length < n) { const x = by(L, [() => plain(1, 10), () => plain(1, 40), () => plain(1, 99), () => pick([() => plus(9), () => plain(2, 18)])(), () => pick([() => plus(12), take, () => times(5)])(), () => pick([() => plain(-20, 20), take, () => times(4)])(), () => pick([frac, deci])()])(); if (!seen.has(x[0].toFixed(3))) { seen.add(x[0].toFixed(3)); all.push(x); } }
    const answer = range(n).sort((a, b) => all[a][0] - all[b][0]), cols = range(n).map(i => COLORS[COLOR_NAMES[i % 5]]), tint = shuffle(cols);
    return hands({ ask: 'Pop the balloons from lowest to highest', size: n, answer, state: { k: 0 }, max: 99, misses: 0,
      face: (i, st) => svg(100, 120, answer.indexOf(i) < st.k ? '' : `<g class="bob" style="animation-delay:-${i * 0.7}s"><path d="M50 92Q42 104 52 116" fill="none" ${S}/><ellipse cx="50" cy="48" rx="42" ry="42" fill="${tint[i]}" ${S}/><path d="M43 97 50 88 57 97Z" fill="${tint[i]}" ${S}/><rect x="14" y="30" width="72" height="37" rx="12" fill="#fff"/>${text(50, 50, String(all[i][1]).length > 3 ? 27 : 33, all[i][1])}</g>`),
      press: (i, st) => { const at0 = answer.indexOf(i); if (at0 < st.k) return false; if (at0 > st.k) return 'miss'; st.k++; }, done: st => st.k === n });
  }

  /* ---------- PICTURE ---------- */
  const turns = p => { const out = new Map(); for (let f = 0, x = norm(p); f < 2; f++, x = flip(x)) for (let i = 0; i < 4; i++, x = turn(x)) out.set(JSON.stringify(x), x); return [...out.values()]; };
  function fits(target, pieces) { // can these pieces, turned or flipped, cover the target exactly?
    const go = (left, rest) => {
      if (!rest.length) return !left.size;
      const [r, c] = [...left].map(k => k.split(',').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0];
      return rest.some((p, i) => p.some(o => { const cells = o.map(([y, x]) => `${y - o[0][0] + r},${x - o[0][1] + c}`); return cells.every(k => left.has(k)) && go(new Set([...left].filter(k => !cells.includes(k))), rest.filter((_, j) => j !== i)); }));
    };
    return go(new Set(target.map(x => x.join())), pieces.map(turns));
  }
  const combos = (a, k) => k === 0 ? [[]] : a.flatMap((x, i) => combos(a.slice(i + 1), k - 1).map(r => [x, ...r]));
  function pieceTogether(L) {
    const size = by(L, [5, 6, 7, 8, 8, 9, 10]), k = by(L, [2, 2, 2, 2, 3, 3, 3]), n = by(L, [3, 4, 4, 5, 5, 6, 6]), linked = p => { const s = new Set(p.map(x => x.join())), q = [p[0].join()]; s.delete(q[0]); while (q.length) { const [r, c] = q.pop().split(',').map(Number); [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].forEach(x => { if (s.delete(x.join())) q.push(x.join()); }); } return !s.size; };
    const wide = p => Math.max(...norm(p).map(x => Math.max(...x))) + 1;
    for (;;) {
      const t = norm(poly(size)); if (wide(t) > 5) continue;
      const parts = range(k).map(() => []); shuffle(t).forEach(x => pick(parts).push(x));
      // regrow the parts as connected pieces from random starting cells
      const seeds = sample(t, k), own = new Map(seeds.map((s, i) => [s.join(), i])); let grew = true;
      while (grew) { grew = false; for (const x of shuffle(t)) if (!own.has(x.join())) { const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(d => own.get(`${x[0] + d[0]},${x[1] + d[1]}`)).filter(v => v !== undefined); if (near.length) { own.set(x.join(), pick(near)); grew = true; } } }
      const good = range(k).map(i => t.filter(x => own.get(x.join()) === i));
      if (good.some(p => p.length < 2 || wide(p) > 4 || !linked(p))) continue;
      const bad = []; while (bad.length < n - k) { const p = poly(pick(good).length + ri(0, 1)); if (wide(p) <= 4) bad.push(norm(p)); }
      const all = good.concat(bad); if (new Set(all.map(canon)).size < n) continue;
      if (combos(range(n), k).filter(c => c.reduce((s, i) => s + all[i].length, 0) === size && fits(t, c.map(i => all[i]))).length !== 1) continue;
      const order = shuffle(range(n)), w = Math.max(...t.map(x => x[1])) + 1, h = Math.max(...t.map(x => x[0])) + 1;
      return { ask: `Tap the ${k} pieces that build this shape${L > 2 ? '. Pieces can turn' : ''}`, kind: 'set', share: 0.4, stage: svg(w * 30 + 8, h * 30 + 8, t.map(([y, x]) => `<rect x="${x * 30 + 4}" y="${y * 30 + 4}" width="30" height="30" fill="${INK}" stroke="${INK}"/>`).join('')), opts: order.map((i, j) => polyArt(all[i], COLOR_NAMES[j % 5], L > 2 ? pick([0, 90, 180, 270]) : 0)), answer: range(n).filter(j => order[j] < k) };
    }
  }
  const shade = art => art.replace(/(fill|stroke)="(?!none)[^"]*"/g, '$1="#2A3550"');
  function shadowShow(L) {
    const n = by(L, [3, 4, 4, 5, 5, 6, 6]), k = L >= 4 ? 2 : 1; let all;
    // Easy levels: motes that differ in several places. Harder levels: only one or two parts of the outline change.
    const base = newMote(), look = m => [m.body, m.top, m.side, m.feet], far = by(L, [4, 3, 3, 2, 2, 1, 1]), who = [base];
    for (let tries = 0; who.length < n; tries++) {
      const m = newMote(); if (L >= 5) sample(['body', 'top', 'side', 'feet'], L >= 6 ? 3 : 2).forEach(p => { m[p] = base[p]; });
      // Never only the body: feet and wings can hide that change in a shadow.
      if (who.every(w => [m.top, m.side, m.feet].join() !== [w.top, w.side, w.feet].join() && look(w).filter((v, i) => v !== look(m)[i]).length >= Math.min(far, tries > 200 ? 2 : 4, tries > 400 ? 1 : 4))) who.push(m);
    }
    all = who.map(A.moteIn);
    const order = shuffle(range(n)), pos = k === 1 ? [90] : [62, 122];
    const casts = pos.map((x, i) => `<g class="sway" style="animation-delay:-${ri(0, 30) / 10}s;animation-duration:${by(L, [5, 4.6, 4.2, 4, 3.6, 3.2, 2.8]) + i}s;transform-origin:${x + 50}px 80px">${at(x, 26, 100, shade(all[i]), L >= 6 ? pick([-20, 20]) : 0)}</g>`).join('');
    const stage = svg(280, 170, `<rect x="4" y="4" width="272" height="150" rx="10" fill="#FFF1B8" ${S}/>${casts}<path d="M0 158H280" ${S} stroke-width="8"/>`);
    return { ask: k === 1 ? 'Who is making this shadow?' : 'Which two motes are making these shadows?', kind: k === 1 ? 'pick' : 'set', share: 0.52, stage, opts: order.map(i => card(all[i])), answer: range(n).filter(j => order[j] < k) };
  }
  /* Track sides: 0 up, 1 right, 2 down, 3 left. A piece joins two sides; '+' is a crossing. */
  const STEP = [[-1, 0], [0, 1], [1, 0], [0, -1]], SIDE = [[50, 0], [100, 50], [50, 100], [0, 50]];
  const rail = j => { const d = j === '+' ? ['M50 0V100', 'M0 50H100'] : [`M${SIDE[j[0]].join(' ')}Q50 50 ${SIDE[j[1]].join(' ')}`]; return d.map(p => `<path d="${p}" fill="none" stroke="#8A6A4A" stroke-width="34"/><path d="${p}" fill="none" stroke="#fff" stroke-width="20"/><path d="${p}" fill="none" stroke="${INK}" stroke-width="24" stroke-dasharray="4 10"/><path d="${p}" fill="none" stroke="#C9CED8" stroke-width="13"/>`).join(''); };
  function trackLayer(L) {
    const [cols, rows] = by(L, [[4, 3], [4, 3], [5, 3], [5, 3], [5, 4], [5, 4], [6, 4]]), gaps = by(L, [1, 2, 2, 3, 3, 4, 5]), least = by(L, [6, 7, 8, 9, 11, 12, 14]), cross = L >= 6, slow = by(L, [2600, 2500, 2400, 2200, 2000, 1800, 1700]);
    for (;;) {
      let r = ri(0, rows - 1), c = 0, into = 3; const path = [], used = {};
      for (let guard = 0; guard < 40; guard++) { // walk from the left edge to the right edge
        const k = r * cols + c, was = used[k];
        const outs = shuffle([0, 1, 2, 3]).filter(d => {
          if (d === into || was && (was.n > 1 || (into + 2) % 4 !== d || (was.a + was.b) % 2 || was.a % 2 === into % 2)) return false;
          const y = r + STEP[d][0], x = c + STEP[d][1]; if (c === cols - 1 && d === 1) return path.length + 1 >= least;
          if (y < 0 || x < 0 || y >= rows || x >= cols) return false; const u = used[y * cols + x]; return !u || cross && u.n === 1 && u.a % 2 === u.b % 2 && u.a % 2 !== d % 2;
        });
        if (!outs.length) break;
        const out = outs[0]; path.push({ k, r, c, a: into, b: out });
        if (was) was.n = 2; else used[k] = { a: into, b: out, n: 1 };
        if (c === cols - 1 && out === 1) { path.end = true; break; }
        r += STEP[out][0]; c += STEP[out][1]; into = (out + 2) % 4;
      }
      if (!path.end || path.length < least || cross && !Object.values(used).some(u => u.n === 2)) continue;
      const join = p => used[p.k].n === 2 ? '+' : [p.a, p.b].sort().join(''), first = {}; path.forEach((p, i) => { if (!(p.k in first)) first[p.k] = i; });
      const free = Object.values(first).filter(i => i >= (L >= 5 ? 3 : 2) && i < path.length - 1), must = free.filter(i => join(path[i]) === '+').slice(0, 1);
      if (free.length < gaps) continue;
      const holes = must.concat(sample(free.filter(i => !must.includes(i)), gaps - must.length)).sort((a, b) => a - b), need = holes.map(i => join(path[i]));
      const kinds = ['13', '02', '01', '12', '23', '03'].concat(cross ? ['+'] : []), tray = kinds.filter(j => need.includes(j)); shuffle(kinds.filter(j => !tray.includes(j))).slice(0, Math.max(0, by(L, [3, 4, 4, 5, 6, 7, 7]) - tray.length)).forEach(j => tray.push(j));
      tray.sort((a, b) => kinds.indexOf(a) - kinds.indexOf(b));
      const where = t => { const i = Math.min(Math.floor(t), path.length - 1), p = path[i], f = Math.min(t - i, 1), a = SIDE[p.a], b = SIDE[p.b], q = d => (1 - f) * (1 - f) * a[d] + 2 * f * (1 - f) * 50 + f * f * b[d], dx = 2 * (1 - f) * (50 - a[0]) + 2 * f * (b[0] - 50), dy = 2 * (1 - f) * (50 - a[1]) + 2 * f * (b[1] - 50); return `translate(${(p.c * 100 + q(0)).toFixed(1)} ${(p.r * 100 + q(1)).toFixed(1)}) rotate(${(Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1)})`; };
      const train = `<rect x="-34" y="-20" width="62" height="40" rx="9" fill="#E5483D" ${S}/><rect x="-26" y="-13" width="22" height="26" rx="4" fill="#FFC21A" ${S}/><circle cx="14" cy="0" r="8" fill="#fff" ${S}/>`;
      const base = Array.from({ length: cols * rows }, (_, i) => `<rect x="${i % cols * 100}" y="${Math.floor(i / cols) * 100}" width="100" height="100" fill="${(i % cols + Math.floor(i / cols)) % 2 ? '#CDEBB8' : '#BFE3A6'}"/>`).join('');
      const end = path[path.length - 1];
      return hands({ ask: 'Tap the track that fits the yellow gap, before the train gets there', size: tray.length, share: 0.58, answer: need.map(j => tray.indexOf(j)), state: { k: 0, t: 0 }, max: 99, misses: 0,
        scene: st => svg(cols * 100 + 60, rows * 100, base + Object.values(first).map(i => { const p = path[i], g = holes.indexOf(i), open = g >= st.k, x = p.c * 100, y = p.r * 100; return `<g transform="translate(${x} ${y})">${open ? `<rect x="6" y="6" width="88" height="88" rx="10" fill="${g === st.k ? '#FFC21A' : '#fff'}" ${S} stroke-dasharray="12 9"/>${g === st.k ? text(50, 53, 56, '?') : ''}` : rail(join(p))}</g>`; }).join('') + `<path d="M${cols * 100 + 14} ${end.r * 100 + 90}V${end.r * 100 + 14}L${cols * 100 + 54} ${end.r * 100 + 32} ${cols * 100 + 14} ${end.r * 100 + 50}" fill="#2FA866" ${S} stroke-width="6"/><g class="train" transform="${where(st.t)}">${train}</g>`),
        face: i => card(`<rect width="100" height="100" rx="8" fill="#BFE3A6"/>${rail(tray[i])}`),
        press: (i, st) => { if (tray[i] !== need[st.k]) return 'miss'; st.k++; }, done: st => st.k >= gaps,
        live: p => p.every(50, () => {
          const st = p.q.state; st.t += 50 / slow; const g = p.dom.stage.querySelector('.train'); if (g) g.setAttribute('transform', where(st.t));
          if (st.t >= holes[st.k] - 0.3) p.finish(false, p.dom.opts.children[tray.indexOf(need[st.k])]);
        }) });
    }
  }
  function spinTable(L) {
    if (L >= 3 && Math.random() < 0.2) return birdsEye(L);
    const n = by(L, [2, 2, 3, 3, 3, 3, 4]), tall = by(L, [2, 3, 3, 3, 4, 4, 4]), side = pick(L <= 2 ? ['front', 'right'] : ['front', 'right', 'back', 'left']);
    const seen0 = (h, r, c, v) => (r < 1 || h[r - 1][c] <= 0 || v <= h[r - 1][c] + 1) && (c < 1 || v <= h[r][c - 1] + 1) && (r < 1 || c < 1 || v <= h[r - 1][c - 1]);
    let hs, view, others;
    const views = h => { const colMax = range(n).map(c => Math.max(...h.map(r => r[c]))), rowMax = h.map(r => Math.max(...r)); return { front: colMax, back: colMax.slice().reverse(), right: rowMax.slice().reverse(), left: rowMax }; };
    do { // every stack keeps its top in sight from the drawn corner
      hs = range(n).map(() => Array(n).fill(0));
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const ok = range(tall).map(i => i + 1).filter(v => seen0(hs, r, c, v)); hs[r][c] = pick(ok.length ? ok : [1]); }
      const v = views(hs); view = v[side]; others = Object.values(v);
    } while (view.join() === view.slice().reverse().join());
    const seen = new Set([view.join()]), wrong = [], add = x => { if (wrong.length < 3 && !seen.has(x.join())) { seen.add(x.join()); wrong.push(x); } };
    add(view.slice().reverse()); shuffle(others).slice(0, 2).forEach(add);
    while (wrong.length < 3) add(view.map(h => Math.random() < 0.5 ? h : ri(1, tall)));
    const PALE = Object.values(COLORS), arrow = m => { // arrow on the floor, pointing at the chosen side
      const X = (r, c) => (c - r) * 30, Y = (r, c) => (r + c) * 16, h = m / 2, lift = side === 'back' ? Math.max(...hs[0]) : side === 'left' ? Math.max(...hs.map(x => x[0])) : 0, [r, c, dr, dc] = { front: [m + 1.25, h, -1, 0], back: [-1.25, h, 1, 0], right: [h, m + 1.25, 0, -1], left: [h, -1.25, 0, 1] }[side], q = (f, s) => `${X(r + dr * f + dc * s, c + dc * f + dr * s).toFixed(1)} ${(Y(r + dr * f + dc * s, c + dc * f + dr * s) - lift * 32).toFixed(1)}`;
      return `<ellipse cx="0" cy="${m * 16}" rx="${m * 30 + 6}" ry="${m * 16 + 6}" fill="#E9DCC0" stroke="${INK}" stroke-width="3"/><path d="M${q(-0.3, 0.32)}L${q(0.5, 0.32)}L${q(0.5, 0.72)}L${q(1.15, 0)}L${q(0.5, -0.72)}L${q(0.5, -0.32)}L${q(-0.3, -0.32)}Z" fill="#E5483D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`; // an arrow behind the blocks floats above them, so it is never hidden
    };
    const flat = v => { const u = 88 / Math.max(n, tall); return card(v.map((h, i) => range(h).map(z => `<rect x="${50 + (i - n / 2) * u}" y="${94 - (z + 1) * u}" width="${u}" height="${u}" fill="#8DBBFF" stroke="${INK}" stroke-width="3"/>`).join('')).join('')); };
    const behind = side === 'back' || side === 'left';
    return choice({ ask: behind ? 'Look from behind, along the red arrow. What do you see?' : 'Look along the red arrow. What do you see?', share: 0.62, stage: iso(hs, (r, c) => PALE[(r * 2 + c) % 5], arrow) }, flat(view), wrong.map(flat));
  }

  const add = (skill, id, name, pace, how, make, icon) => G.GAMES.push({ id, skill, name, pace, how, make, icon });
  add('spot', 'burrow', 'Burrow Pop', 5, 'Everyday things pop up. Tap only the ones that match the picture exactly.', burrowPop, () => svg(100, 100, `<ellipse cx="50" cy="86" rx="44" ry="11" fill="#5B4230"/>${at(16, 12, 68, A.itemIn('teapot', 'blue'))}<path d="M4 82Q50 104 96 82V100H4Z" fill="#8CCB6B"/>`));
  add('spot', 'torch', 'Torch Patrol', 8, 'Drag the torch around the dark room. Tap the animal there is most of.', torchPatrol, () => svg(160, 100, `<rect width="160" height="100" rx="10" fill="#101B33"/><circle cx="80" cy="50" r="42" fill="#FFF1B8"/>${at(52, 20, 56, animalIn('owl'))}`));
  add('spot', 'piece', 'Missing Piece', 5, 'A piece is missing from the picture. Tap the one whose lines and colors join up.', missingPiece);
  add('spot', 'reveal', 'Slow Reveal', 8, 'A photo appears little by little. Tap the same photo as soon as you know which one it is.', slowReveal, () => svg(100, 100, photoIn('blackwhite-2') + '<rect width="50" height="50" fill="#4F709F"/><rect x="50" y="50" width="50" height="50" fill="#4F709F"/>'));
  add('remember', 'glance', 'Quick Glance', 6, 'A row flashes up and disappears. Tap it back in the same order.', quickGlance, () => svg(260, 100, ['7', '2', '9'].map((x, i) => text(50 + i * 80, 53, 84, x)).join('')));
  add('remember', 'facedown', 'Face Down', 9, 'Remember the cards. When they turn over, flip only the ones you are asked for.', faceDown, () => svg(210, 100, at(0, 0, 100, animalIn('cat')) + `<rect x="116" y="8" width="84" height="84" rx="14" fill="#7C5BD1" ${S}/><circle cx="158" cy="50" r="18" fill="#FFC21A" ${S}/>`));
  add('remember', 'parade', 'Backwards Parade', 7, 'Animals pass by one at a time. Tap them back from last to first.', backwardsParade, () => svg(320, 100, ['mouse', 'pig', 'frog'].map((x, i) => at(i * 108, 0, 100, animalIn(x))).join('')));
  add('remember', 'shuffle', 'Mote Shuffle', 9, 'Covers drop over the cages and they swap places. Tap the cages with motes inside.', moteShuffle, () => svg(210, 100, moteShuffleIcon()));
  add('reason', 'blocks', 'Block Count', 6, 'Count every block, even the ones hidden underneath.', blockCount);
  add('reason', 'scales', 'Tip the Scales', 7, 'Compare the scales and tap the heaviest thing.', tipTheScales);
  add('reason', 'carve', 'Carve It', 7, 'Knock out blocks until only the dark shape is left. Tap again to put one back.', carveIt);
  add('reason', 'bins', 'Which Bin?', 7, 'Send each thing to the right place. Watch out, the rule can change.', whichBin);
  add('count', 'pair', 'Perfect Pair', 5, 'Tap the two numbers that add up to the total.', perfectPair);
  add('count', 'chip', 'Chip Away', 7, 'Knock out blocks until the rest add up to the goal. Tap again to put one back.', chipAway, () => svg(210, 100, ['8', '5'].map((x, i) => `<rect x="${i * 108 + 5}" y="5" width="90" height="90" rx="12" fill="#F2B36B" ${S}/>` + text(i * 108 + 50, 53, 60, x)).join('')));
  add('count', 'clock', 'Set the Clock', 9, 'Drag the hands, or use the arrows, until the clock shows the right time.', setTheClock);
  add('count', 'balloons', 'Low to High', 7, 'Pop the balloons in order, from the lowest number to the highest.', lowToHigh, () => svg(210, 100, [['red', 3], ['blue', 8]].map(([c, v], i) => `<ellipse cx="${50 + i * 110}" cy="50" rx="42" ry="45" fill="${COLORS[c]}" ${S}/>` + text(50 + i * 110, 53, 54, v, '#fff')).join('')));
  add('picture', 'together', 'Piece Together', 8, 'Picture the pieces joined up. Tap the ones that build the dark shape.', pieceTogether);
  add('picture', 'shadow', 'Shadow Show', 5, 'Motes make shadows that grow, shrink and overlap. Look at the outlines and tap who is making them.', shadowShow);
  add('picture', 'track', 'Track Layer', 9, 'The track has gaps. Tap the right piece for the yellow gap before the train gets there.', trackLayer);
  add('picture', 'spin', 'Spin Table', 6, 'Picture the blocks from where the red arrow points. Tap the matching view.', spinTable);
  function moteShuffleIcon() { return at(0, 0, 100, A.moteIn({ body: 'round', color: 'green', top: 'horns', side: 'arms', feet: 'boots', eyes: 'cross', mouth: 'fangs' })) + `<path d="M118 94V48Q118 10 158 10T198 48V94Z" fill="#8FA3C2" ${S}/>`; }
  G.GAMES.sort((a, b) => G.SKILLS.findIndex(s => s.id === a.skill) - G.SKILLS.findIndex(s => s.id === b.skill));
})();
