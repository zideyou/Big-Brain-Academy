/* Thunk! artwork. Everything is drawn here as SVG, so it stays sharp on any screen. */
(function () {
  'use strict';
  const INK = '#1B2A41';
  const COLORS = {
    red: '#E5483D', yellow: '#FFC21A', green: '#2FA866', blue: '#3B86F0', purple: '#9259DB'
  };
  const COLOR_NAMES = Object.keys(COLORS);
  const svg = (w, h, inner) =>
    `<svg viewBox="0 0 ${w} ${h}" data-w="${w}" data-h="${h}" aria-hidden="true">${inner}</svg>`;
  const at = (x, y, size, inner, rot) =>
    `<g transform="translate(${x} ${y}) scale(${size / 100})${rot ? ` rotate(${rot} 50 50)` : ''}">${inner}</g>`;
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const text = (x, y, size, str, fill, anchor) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill || INK}" text-anchor="${anchor || 'middle'}" dominant-baseline="central" font-weight="700">${esc(str)}</text>`;

  const SHAPES = {
    circle: '<circle cx="50" cy="50" r="38"/>',
    square: '<rect x="15" y="15" width="70" height="70" rx="8"/>',
    triangle: '<path d="M50 12 90 84H10Z"/>',
    star: '<path d="M50 8 62 37 93 39 69 59 77 90 50 73 23 90 31 59 7 39 38 37Z"/>',
    moon: '<path d="M62 10A42 42 0 1 0 90 66 34 34 0 0 1 62 10Z"/>',
    drop: '<path d="M50 6C66 32 80 44 80 63a30 30 0 0 1-60 0C20 44 34 32 50 6Z"/>',
    heart: '<path d="M50 88C10 58 8 40 12 28 20 10 42 12 50 30 58 12 80 10 88 28 92 40 90 58 50 88Z"/>',
    bolt: '<path d="M58 5 18 56H46L38 95 82 40H54Z"/>',
    hex: '<path d="M28 13H72L94 50 72 87H28L6 50Z"/>',
    cross: '<path d="M36 10H64V36H90V64H64V90H36V64H10V36H36Z"/>',
    arrow: '<path d="M50 8 90 50H66V92H34V50H10Z"/>'
  };
  const SHAPE_NAMES = ['circle', 'square', 'triangle', 'star', 'moon', 'drop', 'heart', 'bolt', 'hex', 'cross'];
  const shapeIn = (name, color) =>
    `<g fill="${COLORS[color] || color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round">${SHAPES[name]}</g>`;
  const shape = (name, color, rot) => svg(100, 100, at(0, 0, 100, shapeIn(name, color), rot));

  /* Motes: the little creatures that live in the game. Their faces vary too,
     but what tells them apart is always the outline (body, head, sides and feet) or the color. */
  const around = (n, r) => Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n - Math.PI / 2, q = r(i); return `${(50 + q * Math.cos(a)).toFixed(1)} ${(52 + q * Math.sin(a)).toFixed(1)}`; });
  const puffs = around(9, () => 24);
  const BODIES = {
    round: '<ellipse cx="50" cy="52" rx="28" ry="27"/>',
    tall: '<rect x="30" y="22" width="40" height="59" rx="20"/>',
    block: '<rect x="23" y="27" width="54" height="51" rx="9"/>',
    cone: '<path d="M50 20C57 20 83 70 80 77 77 82 23 82 20 77 17 70 43 20 50 20Z"/>',
    fluffy: `<path d="M${puffs[0]}${puffs.slice(1).concat(puffs[0]).map(p => `A9.5 9.5 0 0 1 ${p}`).join('')}Z"/>`,
    spiky: `<path d="M${around(22, i => i % 2 ? 24 : 32).join('L')}Z"/>`
  };
  const both = s => s + `<g transform="translate(100 0) scale(-1 1)">${s}</g>`; // the same on the left and on the right
  const limb = (d, c, w) => `<path d="${d}" fill="none" stroke-width="${w || 13}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${(w || 13) - 7}"/>`;
  const TOPS = {
    bare: () => '',
    horns: () => both('<path d="M34 38C18 34 12 18 19 3 25 16 34 20 47 26Z" fill="#fff"/>'),
    leaf: () => '<path d="M50 30V16M50 17C34 19 28 8 29 2 43 2 51 7 50 17ZM50 17C66 19 72 8 71 2 57 2 49 7 50 17Z" fill="#7BD389"/>',
    cap: () => '<path d="M34 25V5H66V25Z" fill="#fff"/><path d="M23 27H77" stroke-width="7"/>',
    antennae: () => both('<path d="M42 32Q40 18 28 12" fill="none"/><circle cx="26" cy="10" r="7" fill="#FFC21A"/>'),
    ears: c => both(`<ellipse cx="37" cy="19" rx="8.5" ry="17" transform="rotate(-14 37 19)" fill="${c}"/>`),
    crest: () => '<path d="M27 38 22 14 36 24 41 4 50 20 59 4 64 24 78 14 73 38Z" fill="#FF7A4D"/>'
  };
  const SIDES = {
    arms: c => both(limb('M36 58Q15 60 13 38', c) + `<path d="M13 41C5 41 3 33 5 26L10 31 13 22 17 31 23 27C24 35 21 41 13 41Z" fill="${c}"/>`),
    wings: () => both('<path d="M38 42 5 20Q9 33 3 45 12 44 14 56 22 53 27 64L40 62Z" fill="#fff"/>'),
    claws: c => both(limb('M36 62Q17 64 16 48', c, 11) + `<path d="M16 50C3 48 0 32 8 22L14 36 21 21C31 31 29 48 16 50Z" fill="${c}"/>`),
    fins: c => both(`<path d="M40 36 4 50 15 57 6 72 40 68Z" fill="${c}"/>`)
  };
  const FEET = {
    boots: () => both('<path d="M34 70H46V95H22Q22 84 34 84Z" fill="#5A6780"/>'),
    claw: () => both(limb('M39 74V89M39 89 28 95M39 89V96M39 89 48 95', '#FFC21A', 9)),
    tentacles: c => `<path d="M26 66Q26 86 13 88 17 98 29 95 38 91 39 82 40 91 35 97H47Q49 90 50 83 51 90 53 97H65Q60 91 61 82 62 91 71 95 83 98 87 88 74 86 74 66Z" fill="${c}"/>`,
    spring: () => limb('M50 74 62 80 38 86 62 92', '#C9CED8', 9) + '<rect x="32" y="91" width="36" height="7" rx="3" fill="#C9CED8"/>'
  };
  const moteEye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r * 0.47}" fill="${INK}" stroke="none"/>`;
  const line = d => `<path d="${d}" fill="none"/>`, two = moteEye(41, 48, 7.5) + moteEye(59, 48, 7.5);
  const EYES = {
    two: () => two,
    one: () => moteEye(50, 46, 11),
    three: () => moteEye(50, 38, 6) + moteEye(40, 50, 6) + moteEye(60, 50, 6),
    sleepy: c => two + `<path d="M33.5 48A7.5 7.5 0 0 1 48.5 48ZM51.5 48A7.5 7.5 0 0 1 66.5 48Z" fill="${c}"/>`,
    happy: () => line('M35 50Q41 40 47 50M53 50Q59 40 65 50'),
    cross: () => two + line('M34 38 46 43M66 38 54 43'),
    glasses: () => `<rect x="33" y="41" width="15" height="13" rx="3" fill="#fff"/><rect x="52" y="41" width="15" height="13" rx="3" fill="#fff"/>${line('M48 46H52')}<g fill="${INK}" stroke="none"><circle cx="41" cy="48" r="3"/><circle cx="59" cy="48" r="3"/></g>`,
    wink: () => moteEye(41, 48, 7.5) + line('M53 50Q59 43 65 50'),
    uneven: () => moteEye(39, 46, 9.5) + moteEye(60, 49, 5.5),
    stars: () => '<path d="M40.5 39.0L42.9 44.8L49.1 45.2L44.3 49.2L45.8 55.3L40.5 52.0L35.2 55.3L36.7 49.2L31.9 45.2L38.1 44.8ZM59.5 39.0L61.9 44.8L68.1 45.2L63.3 49.2L64.8 55.3L59.5 52.0L54.2 55.3L55.7 49.2L50.9 45.2L57.1 44.8Z" fill="#fff" stroke-width="3"/>'
  };
  const open = 'M41 61H59Q58 72 50 72 42 72 41 61Z';
  const MOUTHS = {
    smile: line('M43 62Q50 69 57 62'),
    grin: `<path d="${open}" fill="#fff"/>`,
    laugh: `<path d="${open}" fill="#7A1F2B"/>`,
    oh: '<ellipse cx="50" cy="65" rx="4.5" ry="5.5" fill="#7A1F2B"/>',
    flat: line('M43 64H57'),
    frown: line('M43 67Q50 60 57 67'),
    fangs: '<path d="M43 63 45 70 48 63M52 63 55 70 57 63" fill="#fff" stroke-width="3"/>' + line('M40 62H60'),
    tongue: '<path d="M47 65V69Q47 73 51 73 55 73 55 69V64Z" fill="#FF8FA3" stroke-width="3"/>' + line('M42 62Q50 68 58 62'),
    cat: line('M40 62Q41 68 45.5 68 50 68 50 62 50 68 54.5 68 59 68 60 62'),
    wobbly: line('M40 65 45 62 50 67 55 62 60 65'),
    teeth: '<path d="M45 63H55V71H45Z" fill="#fff" stroke-width="3"/><path d="M50 63V71" stroke-width="2.5"/>' + line('M41 62H59')
  };
  const moteIn = m => {
    const c = COLORS[m.color] || m.color, top = TOPS[m.top](c), hat = m.top === 'cap';
    return `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${FEET[m.feet](c)}${SIDES[m.side](c)}${hat ? '' : top}<g fill="${c}">${BODIES[m.body]}</g>${hat ? top : ''}${EYES[m.eyes](c)}${MOUTHS[m.mouth]}</g>`;
  };
  const mote = m => svg(100, 100, moteIn(m));
  const MOTE = { body: Object.keys(BODIES), color: COLOR_NAMES, top: Object.keys(TOPS), side: Object.keys(SIDES), feet: Object.keys(FEET), eyes: Object.keys(EYES), mouth: Object.keys(MOUTHS) };

  const fishIn = (color, striped) =>
    `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M30 50 6 26V74Z" fill="${COLORS[color]}"/><ellipse cx="57" cy="50" rx="35" ry="24" fill="${COLORS[color]}"/>${striped ? '<path d="M44 30V70M57 27V73" stroke="#fff" stroke-width="7"/>' : ''}<circle cx="76" cy="45" r="4" fill="${INK}" stroke="none"/></g>`;

  const SNACKS = {
    apple: '<path d="M50 30C30 18 12 32 16 56 20 82 38 92 50 84 62 92 80 82 84 56 88 32 70 18 50 30Z" fill="#E5483D"/><path d="M50 30Q50 16 60 8" fill="none"/>',
    cheese: '<path d="M8 62 80 24 92 44V80H8Z" fill="#FFC21A"/><circle cx="34" cy="69" r="6" fill="#fff"/><circle cx="66" cy="58" r="8" fill="#fff"/>',
    juice: '<path d="M26 30H74L68 92H32Z" fill="#3B86F0"/><path d="M50 30 58 6H72" fill="none"/><path d="M28 48H72" stroke="#fff"/>',
    cookie: '<circle cx="50" cy="50" r="38" fill="#C98A4B"/><g fill="#1B2A41" stroke="none"><circle cx="38" cy="38" r="6"/><circle cx="62" cy="44" r="6"/><circle cx="44" cy="64" r="6"/><circle cx="66" cy="68" r="4"/></g>',
    pear: '<path d="M50 20C62 20 60 38 68 50 84 72 70 92 50 92 30 92 16 72 32 50 40 38 38 20 50 20Z" fill="#2FA866"/><path d="M50 20V6" fill="none"/>',
    grapes: '<g fill="#9259DB"><circle cx="30" cy="38" r="13"/><circle cx="52" cy="38" r="13"/><circle cx="73" cy="38" r="13"/><circle cx="41" cy="58" r="13"/><circle cx="62" cy="58" r="13"/><circle cx="51" cy="78" r="13"/></g><path d="M52 25V8" fill="none"/>'
  };
  const SNACK_NAMES = Object.keys(SNACKS);
  const snackIn = n => `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${SNACKS[n]}</g>`;

  const robotIn = rot =>
    `<g transform="rotate(${rot || 0} 50 50)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"><rect x="20" y="26" width="60" height="56" rx="12" fill="#3B86F0"/><path d="M34 26 50 6 66 26Z" fill="#FFC21A"/><circle cx="38" cy="50" r="8" fill="#fff"/><circle cx="62" cy="50" r="8" fill="#fff"/></g>`;

  function pieIn(num, den, color) {
    const p = a => [50 + 42 * Math.sin(a), 50 - 42 * Math.cos(a)].map(v => v.toFixed(2)).join(' ');
    let s = '';
    for (let i = 0; i < den; i++) {
      const a = i / den * 2 * Math.PI, b = (i + 1) / den * 2 * Math.PI;
      s += `<path d="M50 50 L${p(a)} A42 42 0 0 1 ${p(b)} Z" fill="${i < num ? color : '#fff'}"/>`;
    }
    return `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round">${s}</g>`;
  }

  /* One badge for each difficulty rank, from egg to phoenix. */
  const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${INK}" stroke="none"/>`;
  const beak = (x, y, s) => `<path d="M${x} ${y - 5 * s} ${x + 15 * s} ${y} ${x} ${y + 5 * s}Z" fill="#FF7A4D"/>`;
  const RANK_ART = [
    '<path d="M50 14C70 14 80 44 80 60a30 30 0 0 1-60 0C20 44 30 14 50 14Z" fill="#FFF4D9"/><g fill="#F0B79B" stroke="none"><circle cx="40" cy="44" r="5"/><circle cx="60" cy="58" r="6"/><circle cx="42" cy="70" r="4"/></g>',
    `<circle cx="50" cy="42" r="25" fill="#FFC21A"/>${eye(57, 38)}${beak(72, 44, 0.9)}<path d="M18 52 30 62 40 52 50 62 60 52 70 62 82 52C84 78 68 92 50 92 32 92 16 78 18 52Z" fill="#FFF4D9"/>`,
    `<path d="M16 62 6 50 26 52Z" fill="#1E8A50"/><circle cx="48" cy="54" r="32" fill="#2FA866"/><path d="M42 24 46 8 54 22Z" fill="#FFC21A"/>${eye(60, 46)}${beak(78, 52, 1)}<path d="M28 54Q36 76 52 64Q44 52 28 54Z" fill="#1E8A50"/>`,
    `<path d="M20 62 2 78 28 80Z" fill="#1F62C7"/><ellipse cx="50" cy="58" rx="34" ry="24" fill="#3B86F0"/><path d="M54 54 26 12 72 44Z" fill="#8DBBFF"/>${eye(70, 52)}${beak(82, 58, 1)}`,
    `<path d="M26 58 2 46 8 60 2 74Z" fill="#6B3BB0"/><path d="M22 58C40 42 66 44 84 56 66 72 40 74 22 58Z" fill="#9259DB"/><path d="M58 50 14 10 40 52Z" fill="#C9A8F5"/><path d="M54 64 22 94 42 60Z" fill="#C9A8F5"/>${eye(70, 54)}${beak(82, 57, 0.9)}`,
    `<path d="M50 40 4 14 12 48 34 62ZM50 40 96 14 88 48 66 62Z" fill="#A35A2A"/><path d="M36 74 50 94 64 74Z" fill="#7A3F1B"/><path d="M50 22C66 22 70 40 68 58 66 76 58 82 50 82 42 82 34 76 32 58 30 40 34 22 50 22Z" fill="#C98A4B"/><path d="M37 38 47 42M63 38 53 42"/>${eye(42, 46)}${eye(58, 46)}<path d="M44 52H56L50 66Z" fill="#FFC21A"/>`,
    `<path d="M50 44 2 34 14 20 6 6 34 16ZM50 44 98 34 86 20 94 6 66 16Z" fill="#FF7A4D"/><path d="M50 70 26 96 40 90 50 98 60 90 74 96Z" fill="#FFC21A"/><path d="M50 20C64 20 70 40 68 56 66 72 58 78 50 78 42 78 34 72 32 56 30 40 36 20 50 20Z" fill="#E5483D"/><path d="M40 22 38 4 48 14 54 2 58 14 66 8 60 24Z" fill="#FFC21A"/>${eye(42, 42)}${eye(58, 42)}<path d="M44 48H56L50 60Z" fill="#FFC21A"/>`
  ];
  const rank = level => svg(100, 100, `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${RANK_ART[level - 1]}</g>`);

  /* Tok the woodpecker, the host. */
  const mascot = svg(220, 260, `
    <g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M58 196 34 250 78 232Z" fill="#12866F"/>
      <path d="M46 116C46 64 80 44 116 44 156 44 172 74 172 108 172 170 150 224 104 224 62 224 46 176 46 116Z" fill="#19B394"/>
      <path d="M92 128C122 122 152 130 160 146 152 192 132 218 106 218 84 206 78 152 92 128Z" fill="#FFF4D9"/>
      <path d="M84 52C62 44 56 20 66 8 78 14 82 20 86 26 90 12 102 4 114 4 112 16 116 22 118 28 128 18 140 16 150 20 144 34 140 42 132 48Z" fill="#FFC21A"/>
      <path d="M166 78 216 92 168 108Z" fill="#FF7A4D"/>
      <circle cx="136" cy="86" r="20" fill="#fff"/><circle cx="142" cy="87" r="8" fill="${INK}" stroke="none"/>
      <path d="M56 124C48 152 58 184 86 194 98 170 92 136 56 124Z" fill="#12866F"/>
      </g><path d="M96 224V246H112M124 220V246H140" fill="none" stroke="#FF7A4D" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`);

  /* Everyday items. c is the main color. Each one has its own outline, so they also work as shadows. */
  const W = '#fff', GOLD = '#FFC21A', GRAY = '#C9CED8', WOOD = '#C98B4F', DARK = '#1B2A41';
  const ITEMS = {
    umbrella: c => `<path d="M50 50V84Q50 94 41 94 33 94 33 86" fill="none"/><path d="M6 52Q10 12 50 10 90 12 94 52 84 43 72 52 61 43 50 52 39 43 28 52 16 43 6 52Z" fill="${c}"/><path d="M50 10V4M50 10Q30 26 28 52M50 10Q70 26 72 52" fill="none"/>`,
    key: c => `<path d="M46 43H94V68H82V56H72V64H61V56H46Z" fill="${c}"/><circle cx="28" cy="50" r="23" fill="${c}"/><circle cx="24" cy="50" r="8" fill="${W}"/>`,
    cup: c => `<path d="M68 38H80Q94 38 94 54 94 72 66 72" fill="none"/><path d="M12 26H72V68Q72 88 52 88H32Q12 88 12 68Z" fill="${c}"/><path d="M12 42H72" stroke="#fff"/>`,
    teapot: c => `<path d="M72 44Q94 38 94 56 94 72 72 72" fill="none"/><path d="M28 52Q14 50 12 34L4 36Q8 72 30 76Z" fill="${c}"/><ellipse cx="50" cy="60" rx="29" ry="27" fill="${c}"/><path d="M34 38Q50 24 66 38Z" fill="${W}"/><circle cx="50" cy="24" r="6" fill="${GOLD}"/>`,
    bottle: c => `<path d="M41 18V34Q28 42 28 56V94H72V56Q72 42 59 34V18Z" fill="${c}"/><rect x="38" y="5" width="24" height="13" rx="3" fill="${W}"/><path d="M28 60H72V78H28Z" fill="${W}"/>`,
    jar: c => `<path d="M24 26H76L82 40V84Q82 94 72 94H28Q18 94 18 84V40Z" fill="${W}"/><path d="M18 52H82V84Q82 94 72 94H28Q18 94 18 84Z" fill="${c}"/><rect x="20" y="8" width="60" height="18" rx="5" fill="${GOLD}"/>`,
    pencil: c => `<g transform="rotate(45 50 50)"><path d="M40 12H60V74L50 98 40 74Z" fill="#F6D7A8"/><path d="M40 14H60V74H40Z" fill="${c}"/><rect x="40" y="0" width="20" height="14" rx="4" fill="#F28FB0"/><path d="M47 90H53L50 98Z" fill="${DARK}"/></g>`,
    spoon: c => `<g transform="rotate(35 50 50)"><rect x="45" y="42" width="10" height="56" rx="5" fill="${c}"/><ellipse cx="50" cy="24" rx="17" ry="23" fill="${c}"/></g>`,
    fork: c => `<g transform="rotate(35 50 50)"><path d="M33 2V30Q33 42 45 44V93Q45 98 50 98 55 98 55 93V44Q67 42 67 30V2H60V26H54V2H46V26H40V2Z" fill="${c}"/></g>`,
    toothbrush: c => `<g transform="rotate(40 50 50)"><rect x="44" y="0" width="12" height="100" rx="6" fill="${c}"/><path d="M56 6H72V34H56Z" fill="${W}"/><path d="M56 15H72M56 25H72"/></g>`,
    hammer: c => `<g transform="rotate(30 50 50)"><rect x="44" y="26" width="13" height="72" rx="5" fill="${c}"/><path d="M22 10H66Q82 10 86 28 74 22 66 32H22Z" fill="${GRAY}"/></g>`,
    paintbrush: c => `<g transform="rotate(35 50 50)"><path d="M45 44H55L58 92Q50 102 42 92Z" fill="${WOOD}"/><rect x="38" y="30" width="24" height="16" fill="${GRAY}"/><path d="M38 30Q30 14 50 0 70 14 62 30Z" fill="${c}"/></g>`,
    scissors: c => `<path d="M40 56 68 4Q76 14 72 24L54 62ZM60 56 32 4Q24 14 28 24L46 62Z" fill="${GRAY}"/><circle cx="31" cy="76" r="16" fill="${c}"/><circle cx="69" cy="76" r="16" fill="${c}"/><circle cx="31" cy="76" r="7" fill="${W}"/><circle cx="69" cy="76" r="7" fill="${W}"/>`,
    hat: c => `<ellipse cx="50" cy="70" rx="46" ry="14" fill="${c}"/><path d="M24 68Q22 22 50 22 78 22 76 68 50 78 24 68Z" fill="${c}"/><path d="M24 56Q50 66 76 56V68Q50 78 24 68Z" fill="${W}"/>`,
    cap: c => `<path d="M12 64Q10 24 44 24 78 24 78 62Z" fill="${c}"/><path d="M42 62Q80 54 98 72 70 78 42 72Z" fill="${c}"/><path d="M12 64H78" fill="none"/><circle cx="44" cy="22" r="5" fill="${W}"/>`,
    shoe: c => `<path d="M8 36Q20 44 34 34L58 56Q92 58 94 78H8Z" fill="${c}"/><path d="M6 76H95V86H6Z" fill="${W}"/><path d="M42 48 50 40M52 56 60 48"/>`,
    boot: c => `<path d="M28 6H64V52Q90 56 92 82H28Z" fill="${c}"/><path d="M26 82H94V94H26Z" fill="${DARK}"/><path d="M28 20H64"/>`,
    sock: c => `<path d="M36 6H72V54Q70 66 56 76L36 90Q18 98 12 82 10 72 22 64L36 54Z" fill="${c}"/><path d="M36 6H72V22H36Z" fill="${W}"/>`,
    glove: c => `<path d="M26 92V60L8 44Q4 34 14 34L28 44V20Q28 10 38 10 44 10 46 16 50 6 58 8 64 10 65 18 78 14 78 28V62L72 92Z" fill="${c}"/><path d="M26 78H75V94H26Z" fill="${W}"/>`,
    shirt: c => `<path d="M34 12Q50 26 66 12L94 28 84 50 74 45V90H26V45L16 50 6 28Z" fill="${c}"/><path d="M34 12Q50 32 66 12" fill="none"/>`,
    clock: c => `<path d="M26 82 16 96M74 82 84 96"/><circle cx="24" cy="18" r="13" fill="${c}"/><circle cx="76" cy="18" r="13" fill="${c}"/><circle cx="50" cy="54" r="37" fill="${c}"/><circle cx="50" cy="54" r="26" fill="${W}"/><path d="M50 38V54L61 60" fill="none"/>`,
    lamp: c => `<rect x="46" y="48" width="8" height="38" fill="${GOLD}"/><path d="M32 8H68L86 52H14Z" fill="${c}"/><ellipse cx="50" cy="88" rx="25" ry="8" fill="${GOLD}"/>`,
    book: c => `<path d="M50 22Q30 8 6 16V80Q30 72 50 86 70 72 94 80V16Q70 8 50 22Z" fill="${c}"/><path d="M50 26Q32 14 14 20V70Q32 64 50 76 68 64 86 70V20Q68 14 50 26ZM50 26V76" fill="${W}"/>`,
    phone: c => `<rect x="26" y="4" width="48" height="92" rx="10" fill="${c}"/><rect x="33" y="16" width="34" height="60" fill="${W}"/><circle cx="50" cy="86" r="4" fill="${W}"/>`,
    handbag: c => `<path d="M30 42Q30 8 50 8 70 8 70 42" fill="none"/><path d="M14 38H86L94 92H6Z" fill="${c}"/><rect x="42" y="50" width="16" height="13" rx="3" fill="${GOLD}"/>`,
    backpack: c => `<path d="M38 18Q38 4 50 4 62 4 62 18" fill="none"/><path d="M18 46Q18 14 50 14 82 14 82 46V84Q82 94 72 94H28Q18 94 18 84Z" fill="${c}"/><rect x="28" y="56" width="44" height="27" rx="6" fill="${W}"/><path d="M8 52H18V84H8ZM82 52H92V84H82Z" fill="${c}"/><path d="M34 40H66"/>`,
    suitcase: c => `<path d="M36 28V12H64V28" fill="none"/><rect x="6" y="28" width="88" height="58" rx="9" fill="${c}"/><path d="M24 28V86M76 28V86" stroke="#fff"/><path d="M18 86V93M82 86V93"/>`,
    glasses: c => `<path d="M6 34 14 48M94 34 86 48M42 52Q50 44 58 52" fill="none"/><circle cx="26" cy="56" r="20" fill="${c}"/><circle cx="74" cy="56" r="20" fill="${c}"/><circle cx="26" cy="56" r="11" fill="#DDF1FF"/><circle cx="74" cy="56" r="11" fill="#DDF1FF"/>`,
    chair: c => `<path d="M28 6H40V54H28ZM28 66H38V96H28ZM70 66H80V96H70Z" fill="${WOOD}"/><rect x="24" y="50" width="60" height="17" rx="5" fill="${c}"/><path d="M26 10H42V34H26Z" fill="${c}"/>`,
    bell: c => `<circle cx="50" cy="86" r="9" fill="${GOLD}"/><path d="M50 12Q76 14 76 48 76 66 90 78H10Q24 66 24 48 24 14 50 12Z" fill="${c}"/><circle cx="50" cy="10" r="6" fill="${GOLD}"/>`,
    gift: c => `<path d="M50 28Q28 2 20 16 16 28 50 30 84 28 80 16 72 2 50 28Z" fill="${W}"/><rect x="14" y="44" width="72" height="50" fill="${c}"/><rect x="8" y="28" width="84" height="18" rx="3" fill="${c}"/><path d="M43 28H57V94H43Z" fill="${W}"/>`,
    basket: c => `<path d="M20 48Q20 8 50 8 80 8 80 48" fill="none"/><path d="M6 46H94L82 92H18Z" fill="${c}"/><path d="M12 62H90M16 77H86" stroke="#fff"/>`,
    bulb: c => `<path d="M50 6Q82 6 82 38 82 54 66 68H34Q18 54 18 38 18 6 50 6Z" fill="${c}"/><path d="M36 68H64V86Q50 98 36 86Z" fill="${GRAY}"/><path d="M36 77H64M42 48 50 36 58 48" fill="none"/>`,
    watch: c => `<path d="M36 4H64L68 30H32ZM36 96H64L68 70H32Z" fill="${c}"/><circle cx="50" cy="50" r="27" fill="${GOLD}"/><circle cx="50" cy="50" r="18" fill="${W}"/><path d="M50 40V50H58" fill="none"/>`
  };
  const ITEM_NAMES = Object.keys(ITEMS);
  const itemIn = (name, color) => `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${ITEMS[name](COLORS[color] || color)}</g>`;

  window.Art = { INK, COLORS, COLOR_NAMES, SHAPE_NAMES, MOTE, SNACK_NAMES, ITEM_NAMES, itemIn, svg, at, esc, text, shape, shapeIn, mote, moteIn, fishIn, snackIn, robotIn, pieIn, rank, mascot };
})();
