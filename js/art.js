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

  /* Motes: the little creatures that live in the game. */
  const BODIES = {
    round: '<ellipse cx="50" cy="58" rx="35" ry="33"/>',
    tall: '<rect x="25" y="22" width="50" height="69" rx="25"/>',
    block: '<rect x="16" y="28" width="68" height="62" rx="13"/>',
    cone: '<path d="M50 20C58 20 88 78 84 86 80 93 20 93 16 86 12 78 42 20 50 20Z"/>'
  };
  const TOPS = {
    bare: '',
    horns: '<path d="M34 32 22 8 46 26ZM66 32 78 8 54 26Z" fill="#fff"/>',
    leaf: '<path d="M50 28V16M50 17C36 18 32 8 33 3 45 3 51 8 50 17ZM50 17C64 18 68 8 67 3 55 3 49 8 50 17Z" fill="#7BD389"/>',
    cap: '<path d="M30 27H70L64 9H36Z" fill="#fff"/><path d="M24 28H76" stroke-width="7"/>'
  };
  const MARKS = {
    plain: '',
    spots: '<g fill="#fff" stroke="none"><circle cx="35" cy="75" r="6"/><circle cx="51" cy="82" r="5"/><circle cx="66" cy="74" r="6"/></g>',
    stripes: '<path d="M32 73H68M35 82H65" stroke="#fff" stroke-width="5"/>'
  };
  const EYES = {
    1: '<circle cx="50" cy="48" r="11" fill="#fff"/><circle cx="50" cy="48" r="4.5" fill="#1B2A41" stroke="none"/>',
    2: '<circle cx="40" cy="48" r="8" fill="#fff"/><circle cx="60" cy="48" r="8" fill="#fff"/><g fill="#1B2A41" stroke="none"><circle cx="40" cy="48" r="3.5"/><circle cx="60" cy="48" r="3.5"/></g>',
    3: '<circle cx="50" cy="39" r="6.5" fill="#fff"/><circle cx="38" cy="51" r="6.5" fill="#fff"/><circle cx="62" cy="51" r="6.5" fill="#fff"/><g fill="#1B2A41" stroke="none"><circle cx="50" cy="39" r="3"/><circle cx="38" cy="51" r="3"/><circle cx="62" cy="51" r="3"/></g>'
  };
  const moteIn = m =>
    `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><g fill="${COLORS[m.color]}">${BODIES[m.body]}</g>${TOPS[m.top]}${MARKS[m.mark]}${EYES[m.eyes]}<path d="M44 64Q50 69 56 64" fill="none"/></g>`;
  const mote = m => svg(100, 100, moteIn(m));
  const MOTE = {
    body: Object.keys(BODIES), color: COLOR_NAMES, top: Object.keys(TOPS),
    mark: Object.keys(MARKS), eyes: [1, 2, 3]
  };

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

  window.Art = { INK, COLORS, COLOR_NAMES, SHAPE_NAMES, MOTE, SNACK_NAMES, svg, at, esc, text, shape, shapeIn, mote, moteIn, fishIn, snackIn, robotIn, pieIn, mascot };
})();
