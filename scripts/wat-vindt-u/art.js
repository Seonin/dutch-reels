// The drawings. Every scene is a function of time: (t, p) => SVG, where p(i) is the time since phrase i was spoken.
const INK = '#2b211c', C = { orange: '#e55317', yellow: '#f2c03c', blue: '#3f83b0', teal: '#5b9186', green: '#5d9f49', red: '#d6362b', navy: '#33446b', paper: '#fbf8ee', brown: '#b98a5a', grey: '#a9adb0', sky: '#c5e1ef' };
const SK = { a: '#f3c8a0', b: '#8a5230', c: '#c98d5f', d: '#5f3822' };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 3;
const back = (x) => { x = clamp(x); return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
const S = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const rect = (x, y, w, h, f, r = 0, s = S) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${s}/>`;
const circ = (x, y, r, f, s = S) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`;
const path = (d, f = 'none', s = S) => `<path d="${d}" fill="${f}" ${s}/>`;
const flat = (x, y, w, h, f) => rect(x, y, w, h, f, 0, '');
const txt = (x, y, t, size, f = INK, font = 'Anton', a = 'middle') => `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" ${font === 'Anton' ? '' : 'font-weight="750"'} fill="${f}" text-anchor="${a}">${t}</text>`;
const g = (x, y, s, body, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
const cut = (body) => `<g filter="url(#cut)">${body}</g>`;                     // paper cut-out: white edge and shadow
const pop = (dt, x, y, body, s = 1, r = 0) => dt < 0 ? '' : g(x, y, Math.max(0.01, back(dt / 0.4)) * s, cut(body), r);
const limb = (pts, col, w = 20) => { const d = 'M' + pts.map((q) => q.join(' ')).join('L'); return path(d, 'none', `stroke="${INK}" stroke-width="${w + 10}" stroke-linejoin="round" stroke-linecap="round"`) + path(d, 'none', `stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`); };

/* A person. The feet stand at 0,0 (or the seat, when sitting). They look to the right. */
function person({ skin = SK.a, hair = '#5b3a22', style = 'short', shirt = C.orange, pants = C.navy, mouth = 'smile', arm, arm2, legs = 'stand', step = 0, brow = 0, beard = 0 }) {
  let o = '';
  const hip = legs === 'stand' ? -112 : -14, sh = hip - 104, hd = sh - 58;
  if (arm2) o += limb(arm2.map(([x, y]) => [x, y + sh]), skin, 17);
  if (legs === 'stand') o += limb([[-13, hip], [-15 - step, -8]], pants, 22) + limb([[13, hip], [15 + step, -8]], pants, 22) + path(`M${-28 - step} 0h34v-9q-10-9-20-9h-14z`, INK) + path(`M${2 + step} 0h38v-9q-12-9-24-9h-14z`, INK);
  if (legs === 'sit') o += limb([[0, hip], [66, hip], [70, 82]], pants, 24) + path('M56 96h42v-9q-14-10-26-10h-16z', INK);
  o += rect(-9, sh - 32, 18, 40, skin, 4) + rect(-31, sh, 62, 112, shirt, 20);
  // head
  if (style === 'pony') o += path(`M-24 ${hd - 6}q-44 6-34 62q22-4 24-40z`, hair);
  if (style === 'long') o += path(`M-40 ${hd - 8}q-10 60-4 88h52v-60z`, hair);
  if (style === 'curl') for (const [x, y] of [[-36, 8], [-38, -14], [-24, -34], [0, -42], [22, -34]]) o += circ(x, hd + y, 19, hair);
  o += circ(0, hd, 38, skin);
  if (style === 'curl') for (const [x, y] of [[-26, -18], [-8, -30], [14, -30]]) o += circ(x, hd + y, 14, hair, '');
  else o += path(`M-38 ${hd + 6}q-6-52 38-50q38 0 38 34q-26 4-40-10q-8 22-24 14z`, hair);
  if (beard) o += path(`M-14 ${hd + 8}q4 22 26 14q14-2 22-8q0 26-26 26q-24-4-22-32z`, hair);
  o += circ(10, hd - 2, 4.5, INK, '') + circ(27, hd - 2, 4.5, INK, '');
  if (brow) o += path(`M2 ${hd - 17}l12 ${brow * 5}M22 ${hd - 17 + brow * 5}l12 ${-brow * 5}`, 'none', `stroke="${INK}" stroke-width="4" stroke-linecap="round"`);
  const m = { smile: `M8 ${hd + 13}q10 11 21 1`, sad: `M9 ${hd + 20}q10-10 20 0`, flat: `M9 ${hd + 16}h19`, talk: '' }[mouth];
  o += m ? path(m, 'none', `stroke="${INK}" stroke-width="4" stroke-linecap="round"`) : `<ellipse cx="19" cy="${hd + 16}" rx="8" ry="${7}" fill="${INK}"/>`;
  if (arm) { const q = arm.map(([x, y]) => [x, y + sh]); o += limb(q, skin, 17) + limb([q[0], [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2]], shirt, 20) + circ(q.at(-1)[0], q.at(-1)[1], 13, skin); }
  return o;
}
const face = (kind) => {
  const f = { leuk: C.yellow, mooi: '#f4a9a0', lekker: '#f0b46a', spannend: '#a9cbe0', vervelend: '#ea7b57', saai: '#cfc9b8' }[kind];
  const st = `stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"`, eye = (x, r = 8) => circ(x, -14, r, INK, '');
  return circ(0, 0, 70, f) + {
    leuk: eye(-24) + eye(24) + `<path d="M-36 12q36 46 72 0z" fill="${INK}"/>`,
    mooi: [-26, 26].map((x) => `<path transform="translate(${x} -14) scale(.62)" d="M0 24C-40-4-22-32 0-12C22-32 40-4 0 24z" fill="${C.red}"/>`).join('') + `<path d="M-28 20q28 28 56 0" ${st}/>`,
    lekker: `<path d="M-36-12q12-14 24 0M12-12q12-14 24 0M-32 14q32 26 64 0" ${st}/><path d="M6 27q2 26 20 22q14-6 4-28z" fill="${C.red}" ${S}/>`,
    spannend: circ(-24, -14, 17, '#fff') + circ(24, -14, 17, '#fff') + circ(-22, -14, 7, INK, '') + circ(26, -14, 7, INK, '') + `<ellipse cx="0" cy="32" rx="12" ry="15" fill="${INK}"/>`,
    vervelend: eye(-24) + eye(24) + `<path d="M-42-38l28 12M42-38l-28 12M-28 36q28-28 56 0" ${st}/>`,
    saai: `<path d="M-38-14h26M12-14h26M-22 26h44" ${st}/>`,
  }[kind];
};
const heart = (f = C.red) => path('M0 26C-52-8-28-44 0-18C28-44 52-8 0 26z', f);
const cloud = (f) => path('M-70 30q-34-4-28-34q8-24 34-20q10-34 46-30q30 2 36 30q32-8 42 18q6 32-26 36z', f);
const bubble = (w, h, tail, body, f = C.paper) => path(`M${-w / 2 + 16} ${-h / 2}h${w - 32}q16 0 16 16v${h - 32}q0 16-16 16h${-(w - 32) / 2 + (tail < 0 ? -10 : 40)}l${tail} 30l${tail < 0 ? 2 : -44}-30H${-w / 2 + 16}q-16 0-16-16v${-(h - 32)}q0-16 16-16z`, f) + body;
const tag = (t, f = C.orange, c = '#fff', size = 40) => { const w = t.length * size * 0.47 + 36; return rect(-w / 2, -size * 0.75, w, size * 1.5, f, 4) + txt(0, size * 0.42, t, size, c); };
const clock = (h, m, r = 56) => circ(0, 0, r, C.paper) + [0, 90, 180, 270].map((a) => `<path transform="rotate(${a})" d="M0 ${-r + 8}v10" ${S}/>`).join('') + `<path transform="rotate(${h})" d="M0 0V${-r * 0.45}" ${S}/><path transform="rotate(${m})" d="M0 0V${-r * 0.68}" stroke="${C.orange}" stroke-width="6" stroke-linecap="round"/>`;
const tree = (s = 1) => `<g transform="scale(${s})">${rect(-11, -70, 22, 70, C.brown)}${path('M-8-64q-62 4-56-46q-22-46 30-62q18-40 60-14q46 4 38 52q14 58-40 66z', C.green)}</g>`;

/* The one who asks, on the exam screen. Four different people. */
const ASK = [
  { skin: SK.b, style: 'curl', hair: '#2e2019', shirt: C.blue }, { skin: SK.a, style: 'long', hair: '#7a4524', shirt: C.teal },
  { skin: SK.c, style: 'short', hair: '#2e2019', shirt: C.yellow, beard: 1 }, { skin: SK.a, style: 'pony', hair: '#c98b2f', shirt: C.orange },
];
function asker(t, n, talking, waves = talking) {
  const beatOpen = talking && Math.floor(t * 6) % 2 === 0, wave = Math.floor(t * 3) % 3;
  return flat(0, 0, 860, 620, ['#eadccb', '#d8e6e1', '#e6dfcf', '#dbe5ec'][n % 4]) + cut(g(170, 150, 1, rect(-80, -70, 160, 140, C.sky) + path('M0-70v140M-80 0h160')))
    + (waves ? path(`M600 200q22 40 0 84`, 'none', `stroke="${C.orange}" stroke-width="10" stroke-linecap="round"`) + (wave > 0 ? path('M640 170q40 70 0 144', 'none', `stroke="${C.orange}" stroke-width="10" stroke-linecap="round"`) : '') : '')
    + g(420, 905, 2.15, cut(person({ ...ASK[n % 4], mouth: beatOpen ? 'talk' : 'smile', arm: [[14, 22], [30, 84], [92, talking ? 62 + 8 * Math.sin(t * 3) : 78]], arm2: [[-20, 24], [-52, 90], [-46, 130]] })));
}

const wheel = (x, y, r, a) => circ(x, y, r, 'none', `stroke="${INK}" stroke-width="8"`) + [0, 60, 120].map((d) => `<path transform="translate(${x} ${y}) rotate(${a + d})" d="M${-r} 0H${r}" stroke="${INK}" stroke-width="2.5"/>`).join('') + circ(x, y, 7, INK, '');
const train = (w = 520) => rect(0, -150, w, 130, C.yellow, 26) + flat(3, -62, w - 6, 26, C.navy) + Array.from({ length: Math.floor((w - 130) / 92) }, (_, i) => rect(26 + i * 92, -126, 66, 46, C.sky, 8)).join('') + path(`M${w - 92}-126h52q22 12 28 46h-80z`, C.sky) + Array.from({ length: Math.floor(w / 130) }, (_, i) => circ(60 + i * 130, -14, 18, '#5a5148')).join('');
const car = (f, sad) => path('M-120-26q-4-46 34-48l28-40h84l40 42q46 4 46 46z', f) + path('M-46-76l18-28h28v28zM12-104h22l28 28H12z', C.sky) + circ(-66, -20, 24, '#4a423b') + circ(-66, -20, 9, '#ddd') + circ(66, -20, 24, '#4a423b') + circ(66, -20, 9, '#ddd') + (sad ? circ(96, -50, 7, C.yellow) : '');
const house = (x, w, h, f, top) => { const y = 440 - h, roof = top === 0 ? `M${x} ${y}h${w * 0.18}v-26h${w * 0.18}v-26h${w * 0.28}v26h${w * 0.18}v26h${w * 0.18}` : top === 1 ? `M${x} ${y}q${w * 0.3}-6 ${w * 0.3}-54h${w * 0.4}q0 48 ${w * 0.3} 54` : `M${x} ${y}l${w / 2}-62l${w / 2} 62`;
  let o = path(`${roof}V440H${x}z`, f); for (let r = 0; r < Math.floor((h - 90) / 72); r++) for (const c of [0.2, 0.58]) o += rect(x + w * c, y + 22 + r * 72, w * 0.23, 46, '#e9f3f6'); return o + rect(x + w * 0.36, 440 - 64, w * 0.28, 64, INK, 4); };

const SCENES = {
  park: (t, p) => flat(0, 0, 860, 620, C.sky) + circ(710, 110, 48, C.yellow) + flat(0, 420, 860, 200, '#8dbb73') + `<ellipse cx="560" cy="520" rx="250" ry="52" fill="#8cc1d8"/>`
    + `<path d="M${430 + 8 * Math.sin(t)} 512h70M${590 - 8 * Math.sin(t)} 534h90" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`
    + cut(g(110, 440, 1.25, tree())) + cut(g(770, 430, 0.95, tree()))
    + cut(g(300, 420, 1, rect(-96, -20, 214, 18, C.brown) + rect(-96, -82, 214, 18, C.brown) + path('M-76 0v78M96 0v78M-80-82v60M100-82v60'))) + g(290, 416, 1.1, cut(person({ legs: 'sit', shirt: C.orange, style: 'pony', hair: '#7a4524', arm: [[8, 24], [34, 66], [66, 84]] })))
    + cut(g(560 + 26 * Math.sin(t * 0.7), 506 + 3 * Math.sin(t * 2), 0.8, path('M-46 0q44 40 86-6q14-20 12-44q-22-20-34 4q0 24-22 24q-26-2-42-14z', C.paper) + circ(34, -44, 4, INK, '') + path('M50-44l22 6l-20 8z', C.orange))),

  weer: (t, p) => { const r = p(1) >= 0, a = t * 26;
    let rain = ''; if (r) for (let i = 0; i < 34; i++) { const x = (i * 97) % 900, y = ((i * 151 + t * 620) % 720) - 60; rain += `<path d="M${x} ${y}l-10 34" stroke="#4d8db5" stroke-width="5" stroke-linecap="round" opacity="${ease(p(1) / 0.4)}"/>`; }
    return flat(0, 0, 860, 620, r ? '#b4c6cf' : '#c4d6de') + flat(0, 450, 860, 170, '#83ad68') + path('M0 540q220-26 430 0t430 0v80H0z', '#8cbfd6', '')
      + cut(g(670, 470, 1, path('M-52 0l18-190h68l18 190z', '#a9603f') + rect(-46, -80, 92, 14, C.paper) + path('M-38-190q38-54 76 0z', INK) + rect(-14, -50, 28, 50, C.green) + `<g transform="translate(0 -196) rotate(${a})">${[0, 90, 180, 270].map((d) => `<g transform="rotate(${d})">${path('M0 0V-150')}${rect(2, -148, 32, 104, C.paper)}</g>`).join('')}</g>` + circ(0, -196, 9, INK)))
      + cut(g(210 + 14 * Math.sin(t * 0.5), 110, 1.25, cloud('#8d9aa3'))) + cut(g(510 - 12 * Math.sin(t * 0.4), 84, 1, cloud('#a9b4bb'))) + rain
      + g(300, 580, 1.12, cut(person({ shirt: C.yellow, mouth: 'sad', brow: -1, hair: '#2e2019', skin: SK.c, arm: [[10, 26], [44, 52], [56, 8]] }) + path('M56-206V-392') + path('M-66-352q22-92 122-92t122 92q-20-20-40 0q-20-20-41 0q-21-20-41 0q-20-20-41 0q-20-20-40 0q-21-20-41 0z', C.orange)))
      + pop(p(2), 90, 360, rect(-26, -110, 52, 180, C.paper, 26) + circ(0, 70, 36, C.blue) + rect(-9, -10, 18, 80, C.blue, 8, '') + txt(0, -56, '3°', 34)); },

  stad: (t, p) => flat(0, 0, 860, 620, C.sky) + cut(house(20, 130, 270, '#a9603f', 0) + house(150, 120, 320, '#6d4a36', 1) + house(270, 140, 280, '#c98456', 2) + house(410, 120, 330, C.teal, 0) + house(530, 140, 290, '#8f3f33', 1) + house(670, 150, 250, '#d8b27a', 0))
      + flat(0, 440, 860, 180, '#7fb6cf') + flat(0, 440, 860, 16, '#8d8377') + [0, 1, 2, 3].map((i) => `<path d="M${(i * 230 + t * 14) % 900 - 60} ${500 + (i % 2) * 60}h70" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`).join('')
      + cut(g(-140 + (p(1) < 0 ? 330 : 330 + 250 * ease(p(1) / 5)), 570 + 3 * Math.sin(t * 2), 1, path('M-140-40h290l-34 50h-222z', C.red) + rect(-70, -84, 140, 44, C.paper, 6) + [-54, -12, 30].map((x) => rect(x, -74, 28, 24, C.sky)).join('')))
      + pop(p(0), 430, 74, tag('AMSTERDAM', INK, '#fff', 52), 1, -2) + pop(p(1), 740, 480, heart(), 1.5, 8),

  fiets: (t, p) => { const a = t * 230, bx = (k, v) => ((k - t * v) % 1100 + 1100) % 1100 - 120;
    return flat(0, 0, 860, 620, '#cfe7f0') + circ(730, 110, 46, C.yellow) + flat(0, 430, 860, 40, '#8dbb73') + cut(g(bx(300, 60), 440, 1, tree()) + g(bx(850, 60), 440, 0.8, tree())) + flat(0, 470, 860, 90, '#b3614a') + flat(0, 560, 860, 60, '#8dbb73') + [0, 1, 2].map((i) => flat(bx(i * 367, 150), 510, 90, 8, '#f0d9cc')).join('')
      + g(400, 520 + 2 * Math.sin(t * 8), 1.18, cut(wheel(-110, -52, 52, a) + wheel(110, -52, 52, a) + path('M-110-52L-46-140L62-140L0-52zM-46-140L0-52M62-140L110-52M-54-164l8 24M50-176l12 36', 'none', `stroke="${C.teal}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"`) + path('M-80-168h44M36-180h36')
        + limb([[-50, -176], [6 + 14 * Math.cos(a / 57), -122 + 10 * Math.sin(a / 57)], [18 * Math.cos(a / 57), -46 + 20 * Math.sin(a / 57)]], C.navy, 24) + g(-52, -170, 1, person({ legs: 'none', shirt: C.orange, skin: SK.a, hair: '#7a4524', style: 'long', arm: [[12, 26], [56, 54], [112, 88]] }), 9)))
      + pop(p(1), 140, 130, heart() + path('M-34-4h20l8-18l12 34l8-16h20', 'none', `stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`), 1.8, -6) + pop(p(2), 590, 130, circ(0, 0, 56, C.yellow) + circ(0, 0, 42, '#f7d777') + txt(0, 25, '€ 0', 46), 1.05, 6); },

  eten: (t, p) => { const steam = (x) => [0, 1, 2].map((i) => `<path d="M${x + i * 30} ${250 + 6 * Math.sin(t * 3 + i)}q-14-20 0-38t0-38" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>`).join('');
    return flat(0, 0, 860, 620, '#dfe9de') + flat(0, 330, 860, 290, '#c79a68') + [410, 500].map((y) => flat(0, y, 860, 4, '#ab7f51')).join('') + steam(180)
      + cut(g(220, 440, 1.1, `<ellipse rx="170" ry="66" fill="${C.paper}" ${S}/><ellipse rx="128" ry="44" fill="#efe9d8"/>` + [[-74, -16], [-14, -34], [48, -20], [-40, 10], [26, 12]].map(([x, y]) => circ(x, y, 32, '#a8652f') + `<path d="M${x - 12} ${y - 12}l6 5M${x + 6} ${y - 14}l5 6M${x - 4} ${y + 6}l7 3" stroke="#6d3d18" stroke-width="4" stroke-linecap="round"/>`).join('') + `<ellipse cx="102" cy="4" rx="34" ry="19" fill="${C.yellow}" ${S}/>`))
      + pop(p(0), 220, 210, tag('BITTERBALLEN', C.paper, INK, 42), 1, -2) + pop(p(0) - 0.35, 350, 330, face('lekker'), 0.72, 6)
      + (p(1) < 0 ? '' : steam(610)) + pop(p(1), 640, 440, `<ellipse rx="170" ry="66" fill="${C.paper}" ${S}/>` + path('M-116-4q8-66 70-62q46-34 94 0q62 0 66 62q-110 40-230 0z', '#d9cf82') + [[-60, -30], [-8, -48], [44, -22], [80, -34], [-30, -8]].map(([x, y]) => path(`M${x} ${y}q10-14 22-2q-4 14-22 2z`, C.green, '')).join('') + path('M-66-52q66-44 136-6', 'none', `stroke="${INK}" stroke-width="40" stroke-linecap="round"`) + path('M-66-52q66-44 136-6', 'none', `stroke="#b4472f" stroke-width="30" stroke-linecap="round"`), 1.1)
      + pop(p(1), 640, 210, tag('STAMPPOT', C.paper, INK, 42), 1, 2) + pop(p(1) - 0.35, 780, 330, face('saai'), 0.72, -6); },

  trein: (t, p) => { const go = p(1) < 0 ? 0 : 230 * ease(p(1) / 3.2), c = ((t * 60) % 230);
    return flat(0, 0, 860, 620, C.sky) + flat(0, 300, 860, 60, '#8dbb73') + cut(g(120, 312, 0.75, tree()) + g(760, 312, 0.85, tree())) + flat(0, 360, 860, 40, '#b8a992') + [...Array(12)].map((_, i) => flat(((i * 80 - t * 160) % 960 + 960) % 960 - 60, 372, 26, 12, '#7a5a40')).join('') + flat(0, 366, 860, 6, INK)
      + cut(g(20 + go, 372 + Math.sin(t * 14), 1.12, train(500))) + flat(0, 400, 860, 220, '#8f9395') + [0, 1, 2, 3, 4].map((i) => flat(i * 230 - c, 508, 110, 10, '#fff')).join('')
      + cut(g(330 - (p(1) < 0 ? 0 : 90 * ease(p(1) / 3.2)), 588, 1.15, car(C.red))) + (p(1) < 0 ? '' : `<path d="M${10 + go} 250h-70M${10 + go} 290h-110M${10 + go} 330h-60" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`)
      + pop(p(1), 150, 96, tag('SNEL', C.green, '#fff', 56), 1, -3) + pop(p(2), 700, 104, tag('€ € €', C.orange, '#fff', 60), 1.05, 4); },

  werk: (t, p) => { const w = Math.sin(t * 4) * 8;
    return flat(0, 0, 860, 620, '#efe2d3') + flat(0, 480, 860, 140, '#c79a68') + cut(g(150, 150, 1, rect(-90, -80, 180, 160, C.sky) + path('M0-80v160'))) + cut(g(700, 170, 1, rect(-80, -60, 160, 120, C.paper) + [0, 1, 2].map((i) => rect(-60 + i * 44, 34 - i * 26, 30, 14 + i * 26, [C.blue, C.yellow, C.orange][i])).join('')))
      + g(210, 545, 1.2, cut(person({ skin: SK.b, hair: '#2e2019', style: 'curl', shirt: C.blue, arm: [[14, 24], [52, 40], [78, w - 26]] })))
      + g(650, 545, 1.2, `<g transform="scale(-1 1)">${cut(person({ skin: SK.a, hair: '#c98b2f', style: 'pony', shirt: C.teal, arm: [[14, 24], [50, 44], [74, -20 - w]] }))}</g>`)
      + g(430, 545, 1.2, cut(person({ skin: SK.c, hair: '#5b3a22', shirt: C.orange, arm: [[12, 28], [34, 74], [66, 70]] }) + rect(66, -160, 26, 28, C.paper, 4)))
      + cut(rect(290, 470, 300, 22, C.brown) + path('M310 492v110M570 492v110') + rect(330, 420, 86, 50, '#6d7880', 6))
      + pop(p(1), 212, 74, bubble(250, 78, -24, txt(0, 15, 'Goedemorgen!', 31, INK, 'Archivo Variable')), 1, -2) + pop(p(1) - 0.3, 640, 72, bubble(210, 78, 24, txt(0, 15, 'Koffie?', 34, INK, 'Archivo Variable')), 1, 2) + pop(p(1) - 0.6, 430, 150, heart(), 1.1); },

  hond: (t, p) => { const b = p(1) >= 0, j = b ? Math.abs(Math.sin(p(1) * 7)) * 18 * Math.exp(-p(1) * 0.5) : 0, open = b && Math.floor(p(1) * 5) % 2 === 0;
    return flat(0, 0, 860, 620, C.sky) + flat(0, 440, 860, 180, '#8dbb73') + [...Array(10)].map((_, i) => cut(path(`M${i * 92} 450v-110l26-26l26 26v110z`, C.paper))).join('') + flat(0, 380, 860, 12, C.paper)
      + g(190, 575, 1.25, cut(person({ skin: SK.a, style: 'long', hair: '#5b3a22', shirt: C.yellow, mouth: b ? 'talk' : 'flat', brow: -1, arm: [[14, 24], [54, 34], [70, b ? -28 : 20]], arm2: [[-14, 24], [30, 70], [62, 44]] })), b ? -5 : 0)
      + g(590 - j * 2, 570 - j, 1.25, cut(path(`M96-96q48-${40 + 18 * Math.sin(t * 9)} 34-76`, 'none', `stroke="${INK}" stroke-width="22" stroke-linecap="round"`) + path(`M96-96q48-${40 + 18 * Math.sin(t * 9)} 34-76`, 'none', `stroke="#9a6236" stroke-width="12" stroke-linecap="round"`) + limb([[-50, -60], [-56, -8]], '#9a6236', 20) + limb([[80, -60], [86, -8]], '#9a6236', 20) + rect(-84, -128, 192, 78, '#9a6236', 38) + limb([[-34, -58], [-34, -8]], '#b4764a', 20) + limb([[60, -58], [62, -8]], '#b4764a', 20)
        + rect(-96, -132, 40, 16, C.red, 6) + circ(-98, -164, 46, '#b4764a') + path('M-84-206q34-10 40 40q-22 14-36-6z', '#6d4224') + path(open ? 'M-128-178h-50q-14 14 4 26l52 2z' : 'M-128-176h-50q-14 18 4 34h54z', '#d9a878') + (open ? path('M-124-148l-48 12q8 18 34 14l22-8z', '#d9a878') + path('M-170-152l6 14l8-13l8 13l8-13l8 12', '#fff', `stroke="${INK}" stroke-width="3"`) : path('M-168-150h40')) + circ(-178, -176, 9, INK) + circ(-114, -176, 5, INK, '') + (b ? path('M-130-194l20 8') : '')))
      + pop(p(1), 420, 150, path('M0-86l22 40l46-22l-10 46l52 14l-46 26l18 44l-50-12l-24 40l-24-42l-50 14l16-46l-46-24l52-16l-12-46l48 22z', C.orange) + txt(0, 20, 'WOEF!', 50, '#fff'), 1.25, -6); },

  thriller: (t, p) => { const f = 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 3.7);
    return flat(0, 0, 860, 620, '#3a4258') + flat(0, 500, 860, 120, '#2c3044') + `<path d="M470 130L70 620H860V470z" fill="#cfe0ea" opacity="${0.1 * f}"/>`
      + cut(g(610, 230, 1, rect(-190, -130, 380, 250, INK, 10) + rect(-172, -112, 344, 214, '#8fb0c0') + circ(90, -50, 34, '#f4efd6', '') + path('M-172 102V40l60-54l50 40l40-86l56 100l60-30l78 40v52z', '#2f3a4a', '') + g(-70 + 12 * t % 60, 96, 0.55, path('M-34 0q-6-120 34-150q40 30 34 150z', '#10141c', '') + circ(0, -160, 36, '#10141c', '') + path('M-56-172h112l-22-14l-6-34h-56l-6 34z', '#10141c', '')) + rect(-30, 120, 60, 40, INK)))
      + cut(rect(40, 420, 330, 130, C.teal, 26) + rect(20, 360, 70, 190, C.teal, 26)) + g(200, 436, 1.2, cut(person({ legs: 'sit', skin: SK.a, hair: '#7a4524', shirt: C.orange, mouth: 'talk', brow: -1, arm: [[12, 26], [44, 60], [66, 34]] }) + path('M52-104h52l-8 62h-36z', C.red) + [0, 1, 2, 3].map((i) => circ(58 + i * 13, -108 - (i % 2) * 8, 10, '#fbf0c8', `stroke="${INK}" stroke-width="3"`)).join('')))
      + [0, 1, 2].map((i) => pop(p(1) - i * 0.3, 150 + i * 110, 110 - (i % 2) * 24 + 5 * Math.sin(t * 3 + i), tag('?', i % 2 ? C.yellow : C.orange, i % 2 ? INK : '#fff', 58), 1, (i - 1) * 9)).join(''); },

  examen: (t, p) => flat(0, 0, 860, 620, '#dbe5ec') + flat(0, 500, 860, 120, '#b9a78c') + cut(g(130, 150, 1, clock(270, (t * 6) % 360)))
      + g(330, 470, 1.35, cut(rect(-60, -20, 110, 16, INK, 6) + path('M-6 0v100M-46 100h84') + person({ legs: 'sit', skin: SK.c, style: 'pony', hair: '#2e2019', shirt: C.blue, mouth: 'talk', arm: [[14, 26], [56, 62], [104, 52]] }) + path('M-34-178q-6-54 34-54t36 40', 'none', `stroke="${INK}" stroke-width="9" stroke-linecap="round"`) + rect(-28, -190, 22, 34, C.orange, 8) + path('M-16-158q10 26 34 20')))
      + cut(rect(400, 430, 400, 24, C.brown) + path('M430 454v150M770 454v150') + rect(550, 250, 210, 150, INK, 10) + rect(564, 264, 182, 118, C.paper) + txt(655, 316, 'EXAMEN', 40) + txt(655, 360, 'SPREKEN A2', 28, C.orange) + rect(630, 400, 50, 30, INK))
      + pop(p(1), 520, 110, cloud(C.paper), 1.65) + pop(p(1) - 0.3, 508, 96, rect(-84, -46, 168, 92, '#fff', 4) + txt(0, -4, 'DIPLOMA', 36, C.orange) + path('M-54 16h70M-54 30h50', 'none', `stroke="${INK}" stroke-width="4"`) + circ(50, 22, 15, C.red), 1, -3) + (p(1) < 0 ? '' : cut(circ(420, 176, 13, C.paper) + circ(400, 202, 8, C.paper))),

  file: (t, p) => { const c = (i) => 6 * Math.max(0, Math.sin(t * 1.3 - i * 0.6));
    return flat(0, 0, 860, 620, C.sky) + flat(0, 300, 860, 60, '#8dbb73') + cut(g(90, 312, 0.8, tree())) + flat(0, 350, 860, 270, '#8f9395') + flat(0, 350, 860, 12, '#e8e4da') + [0, 1, 2, 3].map((i) => flat(20 + i * 230, 478, 120, 10, '#fff')).join('')
      + cut([C.teal, C.yellow, C.blue, C.grey].map((f, i) => g(-20 + i * 270 + c(i), 462, 1, car(f, 1))).join('')) + cut([C.paper, C.red, C.green, C.orange].map((f, i) => g(90 + i * 280 + c(i + 2), 600, 1.12, car(f, 1))).join(''))
      + cut(g(430, 200, 1, rect(-200, -62, 400, 110, INK, 8) + txt(0, 14, 'FILE  8 KM', 64, C.yellow) + path('M-150 48v104M150 48v104')))
      + pop(p(1), 130, 130, clock(277, 90 + 18 * ease(p(1) / 2)), 1.25, -4) + pop(p(1) - 0.3, 730, 116, tag('TE LAAT', C.orange, '#fff', 54), 1, 5); },

  vertraging: (t, p) => { const q = p(1) >= 0;
    return flat(0, 0, 860, 620, '#cddbe2') + rect(-10, 30, 880, 26, C.navy, 0, S) + path('M120 56v330M740 56v330') + flat(0, 386, 860, 60, '#b8a992') + flat(0, 396, 860, 7, INK) + flat(0, 440, 860, 180, '#c9bfae') + flat(0, 440, 860, 14, C.paper)
      + cut(g(520, 160, 1, rect(-230, -84, 460, 150, C.blue, 8) + txt(-206, -24, 'Utrecht', 46, '#fff', 'Archivo Variable', 'start') + txt(206, -24, '9:14', 46, '#fff', 'Archivo Variable', 'end') + rect(-210, -4, 420, 54, C.paper, 4) + (p(0) < 0 || Math.floor(t * 1.6) % 4 ? txt(0, 38, '+ 25 MINUTEN', 42, C.red) : '')))
      + cut(rect(150, 500, 250, 18, C.brown) + path('M172 518v78M378 518v78')) + g(262, 496, 1.2, cut(person({ legs: 'sit', skin: SK.b, hair: '#2e2019', style: 'curl', shirt: C.yellow, mouth: 'sad', brow: 1, arm: [[12, 26], [44, 66], [60, 18]] })))
      + cut(g(500, 596, 1, rect(-40, -96, 80, 96, C.red, 10) + path('M-18-96v-40h36v40M-14-74v52M14-74v52')))
      + pop(p(1), 700, 420, clock(270 + (q ? p(1) * 14 : 0), q ? p(1) * 170 : 0), 1.5, 4); },
};
