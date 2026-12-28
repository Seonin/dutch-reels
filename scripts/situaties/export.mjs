// Copy the word drawings of the six situations out of the Woordenkaart app into cards.json. The app itself is only read.
// Usage: node export.mjs <Woordenkaart folder>
import { readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import script, { DECK_IDS } from './decks.mjs';
const APP = resolve(process.argv[2]), load = (p) => import(pathToFileURL(`${APP}/data/${p}`));
const FILE = { restaurant: '07-restaurant', kledingwinkel: '15-kledingwinkel', taalles: '18-school', weer: '21-weer', verhuizen: '37-verhuizen', feest: '30-feest' };
const { person, rect, path, line, circ, ell, at, spot, indoor, street, table, sparkle, text, tick, cross, bg, HAIR, SKIN, GY, W } = await load('cardkit.mjs');

/* A few drawings made again for the reels: the word has to be clear from the picture alone. */
const shop = () => indoor('#f1eef6', '#d8d2c8');
const jacket = (c = '#6f9ec4') => path('M-22,-46 L-8,-52 L0,-40 L8,-52 L22,-46 L40,-20 L32,-10 L24,-24 L24,30 L-24,30 L-24,-24 L-32,-10 L-40,-20 Z', c, { sw: 2.2 }) + line(0, -40, 0, 30, { sw: 1.6 }) + [-24, -10, 4, 18].map((y) => circ(6, y, 2.4, '#f2c14e', { sw: 1 })).join('');
const cardboard = (x, y, w, h) => rect(x - w / 2, y - h, w, h, '#dba768', { sw: 2.5 }) + rect(x - 7, y - h, 14, h * 0.32, '#ecd9a8', { stroke: 'none' });
const lady = { hair: 'long', hairColor: HAIR.brown, mouth: 'smile' };
const bday = { shirt: '#e79ac0', hair: 'long', hairColor: HAIR.black, skin: SKIN.tan, mouth: 'grin' };
const hat = (p) => path(`M${p.head[0] - 10},${p.head[1] - 12} L${p.head[0] + 2},${p.head[1] - 46} L${p.head[0] + 12},${p.head[1] - 12} Z`, '#e2574c', { sw: 1.8 }) + circ(p.head[0] + 2, p.head[1] - 48, 4, '#f2c14e', { sw: 1.2 });
const NEW = {
  kledingwinkel: {
    passen: shop() + rect(24, 26, 86, 192, '#8a5ba8', { sw: 2.5 }) + [44, 66, 88].map((x) => line(x, 30, x, 214, { sw: 1.4, op: 0.5 })).join('') + line(14, 26, 120, 26, { sw: 4 }) +
      person({ x: 196, y: GY, ...lady, shirt: '#ffffff', coat: '#6f9ec4', sleeve: 'long', armF: { to: [226, 120] }, armB: [-14, 16] }).svg +
      rect(272, 32, 96, 186, '#a7744a', { rx: 6, sw: 3 }) + rect(281, 41, 78, 168, '#e8f5fb', { sw: 2 }) + path('M290,86 L312,54 M290,104 L322,58', null, { sw: 3, stroke: '#ffffff' }) +
      person({ x: 324, y: GY - 14, face: 'left', scale: 0.86, ...lady, shirt: '#ffffff', coat: '#6f9ec4', sleeve: 'long', armF: { to: [300, 124] }, armB: [-14, 16] }).svg,
    dragen: shop() + spot(200, 122, 102) + person({ x: 200, y: GY, scale: 1.05, legs: 'walk', ...lady, shirt: '#d9473c', skirt: '#d9473c', mouth: 'grin', armF: [26, 16], armB: [-26, 16] }).svg + sparkle(126, 84, 1.4) + sparkle(278, 70, 1.2) + sparkle(290, 150, 0.9),
    'te klein': shop() + spot(200, 122, 102) + (() => { const p = person({ x: 200, y: GY, scale: 1.15, shirt: '#d9473c', skin: SKIN.tan, hair: 'curly', hairColor: HAIR.black, mouth: 'sad', armF: [42, 8], armB: [-42, 8] }), y = p.hip[1] - 9;
      return p.svg + path(`M179,${y - 16} L221,${y - 16} L220,${y} A20,20 0 0 1 180,${y} Z`, SKIN.tan, { sw: 2.2 }) + circ(203, y - 2, 1.8, '#a86f45', { stroke: 'none' }); })() +
      path('M110,120 L142,128 M132,119 L142,128 L129,133 M292,120 L260,128 M270,119 L260,128 L273,133', null, { sw: 4 }),
    '+betalen': shop() + rect(196, 140, 186, 78, '#c9b08e', { sw: 2.5 }) + rect(188, 132, 202, 12, '#8a6a4a', { rx: 3, sw: 2.5 }) + person({ x: 112, y: GY, ...lady, shirt: '#e0ad4f', armF: { to: [164, 118] }, armB: [-10, 12] }).svg +
      rect(162, 104, 34, 22, '#2f9e5b', { rx: 3, sw: 1.8 }) + rect(162, 109, 34, 5, '#1f5f3b', { stroke: 'none' }) + rect(214, 100, 26, 32, '#45484c', { rx: 4, sw: 2 }) + rect(218, 104, 18, 10, '#bfe0f2', { sw: 1.2 }) + at(302, 108, 0.62, jacket()) +
      rect(268, 22, 70, 32, '#ffffff', { rx: 6, sw: 2.2 }) + text(303, 45, '€ 50', { size: 20, weight: 800 }),
  },
  taalles: {
    'de leerling': indoor('#f2ede3', '#d9ccb6') + spot(200, 122, 102) + rect(158, 116, 26, 48, '#e0a83e', { rx: 8, sw: 2.2 }) + person({ x: 200, y: GY, shirt: '#e2574c', hair: 'ponytail', hairColor: HAIR.red, mouth: 'grin', armF: { to: [240, 130] }, armB: [-10, 12] }).svg +
      at(254, 118, 1, rect(-15, -22, 36, 46, '#7fae74', { rx: 3, sw: 2.2 }) + rect(-7, -13, 20, 11, '#ffffff', { rx: 1, sw: 1.4 }), 10),
    'de fout': bg('#f2ede3') + spot(200, 125, 112) + rect(104, 29, 192, 192, '#ffffff', { sw: 2.5 }) + [['2 + 2 = 4', 78], ['3 + 3 = 6', 126], ['5 + 2 = 9', 174]].map(([s, y]) => text(184, y, s, { size: 26, weight: 700 })).join('') +
      tick(270, 70, 0.8) + tick(270, 118, 0.8) + ell(231, 165, 19, 21, 'none', { stroke: '#d9473c', sw: 4 }) + cross(270, 166, 0.8),
  },
  verhuizen: {
    'het adres': street() + spot(200, 122, 106) + rect(134, 104, 132, 114, '#e9a46a', { sw: 2.5 }) + path('M120,106 L200,46 L280,106 Z', '#8a5a35', { sw: 2.5 }) + rect(154, 142, 44, 76, '#5b4030', { sw: 2 }) + rect(210, 134, 42, 30, '#ffffff', { rx: 4, sw: 2.2 }) + text(231, 157, '12', { size: 22, weight: 800 }) +
      rect(28, 50, 78, 52, '#f6efe0', { sw: 2 }) + path('M28,50 L67,80 L106,50', null, { sw: 2 }) + path('M332,104 C306,72 310,38 332,38 C354,38 358,72 332,104 Z', '#e2574c', { sw: 2.2 }) + circ(332, 62, 9, '#ffffff', { sw: 1.8 }),
    'de huur': street() + rect(40, 118, 140, 100, '#e9a46a', { sw: 2.5 }) + path('M26,120 L110,58 L194,120 Z', '#8a5a35', { sw: 2.5 }) + rect(92, 162, 38, 56, '#5b4030', { sw: 2 }) + rect(54, 140, 28, 26, '#bfe0f2', { sw: 2 }) + rect(140, 140, 28, 26, '#bfe0f2', { sw: 2 }) +
      person({ x: 310, y: GY, face: 'left', shirt: '#6f9ec4', hair: 'short', hairColor: HAIR.brown, mouth: 'smile', armF: { to: [270, 134] }, armB: [-10, 12] }).svg + rect(206, 114, 66, 34, '#7fb08a', { rx: 3, sw: 2 }) + text(239, 138, '€ 700', { size: 19, weight: 800 }) +
      rect(214, 22, 60, 56, '#ffffff', { rx: 4, sw: 2.2 }) + rect(214, 22, 60, 16, '#d9473c', { rx: 4, sw: 2.2 }) + [[224, 46], [238, 46], [252, 46], [224, 60], [238, 60], [252, 60]].map(([x, y], i) => rect(x, y, 10, 9, i ? '#e4e8ea' : '#f2c14e', { sw: 1 })).join(''),
    dragen: street() + rect(20, 50, 110, 168, '#e9a46a', { sw: 2.5 }) + path('M8,50 L75,8 L142,50 Z', '#8a5a35', { sw: 2.5 }) + rect(52, 128, 44, 90, '#5b4030', { sw: 2 }) + rect(54, 72, 40, 34, '#bfe0f2', { sw: 2 }) +
      person({ x: 210, y: GY, legs: 'walk', shirt: '#2f6fb0', hair: 'short', hairColor: HAIR.brown, mouth: 'smile', armF: { to: [256, 150] }, armB: { to: [250, 152] } }).svg + cardboard(266, 156, 64, 50) + path('M320,70 L368,70 M356,60 L368,70 L356,80', null, { sw: 4, stroke: '#2f9e5b' }),
  },
  feest: {
    'jarig zijn': (await load('cards/30-feest.mjs')).default['het cadeau'].split('<circle cx="200"')[0] +
      (() => { const p = person({ x: 150, y: GY, ...bday, armF: { to: [196, 112] }, armB: { to: [106, 116] } }); return p.svg + hat(p); })() + table(214, GY, 150, 66) +
      rect(252, 116, 74, 36, '#f6d7e1', { rx: 3, sw: 2 }) + rect(252, 104, 74, 14, '#ffffff', { rx: 5, sw: 2 }) + [270, 289, 308].map((x, i) => rect(x - 3, 84, 6, 20, ['#6f9ec4', '#f2c14e', '#7fae74'][i], { sw: 1.4 }) + ell(x, 78, 3.4, 5.4, '#f08a2a', { sw: 1.2 })).join('') + sparkle(80, 96, 1.4) + sparkle(222, 74, 1.1),
  },
};

const cards = {}, any = {};
for (const f of readdirSync(`${APP}/data/cards`)) { cards[f] = (await load(`cards/${f}`)).default; for (const [k, v] of Object.entries(cards[f])) any[k] ??= v; }
const out = {};
for (const id of DECK_IDS) {
  out[id] = {};
  for (const w of new Set(script(id).beats.flatMap((b) => [b.card, ...(b.cards || [])]).filter(Boolean))) {
    const svg = NEW[id]?.[w] ?? cards[`${FILE[id]}.mjs`][w] ?? any[w];
    if (!svg) throw new Error(`no drawing for ${w}`);
    out[id][w] = svg.replace(/>\s+</g, '><').replace(/(\d+\.\d)\d+/g, '$1').replaceAll('fill="true"', id === 'feest' && w === 'dansen' ? 'fill="#c0659a"' : 'fill="#7a4f86"');
  }
}
writeFileSync(new URL('cards.js', import.meta.url), `// Made by export.mjs from the Woordenkaart app.\nwindow.CARDS = ${JSON.stringify(out).replace(/("[^"]+":")/g, '\n$1')};\n`);
console.log(DECK_IDS.map((d) => `${d} ${Object.keys(out[d]).length}`).join(', '), W);
