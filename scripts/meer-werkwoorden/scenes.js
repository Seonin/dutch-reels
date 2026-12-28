// One picture per verb, 860x537, drawn with the pieces of ../wat-vindt-u/art.js.
// (t, p): t is the time in the reel; p(0) runs from the verb, p(1) from the sentence, later ones from what follows (negative: not yet).
for (const k of Object.keys(SCENES)) delete SCENES[k];
const flip = (x, y, s, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${-s} ${s})">${b}</g>`;
const ln = (d, c = INK, w = 5) => path(d, 'none', `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const room = (wall, floor, y = 440) => flat(0, 0, 860, 537, wall) + flat(0, y, 860, 540 - y, floor) + ln(`M0 ${y}H860`);
const land = (sky = C.sky, grass = '#8dbb73', y = 430) => flat(0, 0, 860, 537, sky) + flat(0, y, 860, 540 - y, grass);
const arch = 'Archivo Variable';
const trui = (f, l) => path('M-30-54L-82-24l20 44l22-12v72h80V8l22 12L82-24L30-54q-30 22-60 0z', f) + txt(0, 34, l, 50, '#fff');
const doos = (w, h) => rect(-w / 2, -h, w, h, '#d2a56d') + rect(-w * 0.1, -h, w * 0.2, h * 0.42, '#ead0a4') + ln(`M${-w / 2} ${-h}h${w}`);
const taart = () => rect(-62, -58, 124, 58, '#f0a9b6', 8) + path('M-62-44v-14q0-12 12-12h100q12 0 12 12v14q-12 16-25 0q-12 16-25 0q-12 16-24 0q-12 16-25 0q-12 16-25 0z', C.paper) + [-34, 0, 34].map((x) => circ(x, -78, 10, C.red)).join('') + rect(-78, -4, 156, 12, C.grey, 6);
const boom = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${tree()}</g>`;
const zon = (x, y, t, r = 48) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path transform="translate(${x} ${y}) rotate(${i * 45 + t * 8})" d="M0 ${-r - 14}v-20" stroke="${C.yellow}" stroke-width="9" stroke-linecap="round"/>`).join('') + circ(x, y, r, C.yellow);
const plant = (x, y, s = 1) => g(x, y, s, path('M0-60q-50-20-46-90q46 14 46 90zM0-60q50-30 40-104q-44 24-40 104zM0-60q-12-60 0-120q18 60 0 120z', C.green) + path('M-34-60h68l-10 60h-48z', '#c4673f'));
const bank = (w, f) => rect(-w / 2, -130, w, 100, f, 24) + rect(-w / 2 - 26, -92, 56, 92, f, 20) + rect(w / 2 - 30, -92, 56, 92, f, 20) + rect(-w / 2 + 26, -56, w - 52, 48, f, 12) + ln(`M${-w / 2 + 10} 0v16M${w / 2 - 10} 0v16`, INK, 9);
const raam = (x, y, w = 130, h = 110, f = C.sky) => cut(g(x, y, 1, rect(-w / 2, -h / 2, w, h, f) + ln(`M0 ${-h / 2}v${h}M${-w / 2} 0h${w}`)));
const muntje = (l = '€') => circ(0, 0, 36, C.yellow) + circ(0, 0, 26, '#f7d777') + txt(0, 14, l, 38);
const vink = circ(0, 0, 40, C.green) + ln('M-18 0l13 15l24-29', '#fff', 10);
const auto = (f, o = {}) => path('M-170-42q-6-60 46-64l44-56h124l58 56q66 4 66 64z', f) + path('M-66-108l28-38h44v38zM22-146h32l40 38H22z', C.sky) + ln('M14-104v58M-32-92h20M32-92h20') + (o.links === 0 ? path('M-140-42a42 42 0 0 1 84 0z', '#3b332c') : band(-98, -36, 1, o.lek)) + band(96, -36) + rect(150, -84, 18, 20, o.lamp || C.yellow, 5);
const band = (x, y, s = 1, lek = 0) => g(x, y, s, (lek ? path('M-37-10q6-32 37-32t37 32q4 20 14 44q-4 8-12 8h-78q-8 0-12-8q10-24 14-44z', '#4a423b') : circ(0, 0, 40, '#4a423b')) + circ(0, lek ? 4 : 0, 19, '#d9d9d5') + circ(0, lek ? 4 : 0, 5, INK, ''));
const bus = (f) => rect(-210, -182, 420, 150, f, 22) + rect(-208, -76, 416, 18, C.navy, 0, '') + [-190, -112, -34].map((x) => rect(x, -160, 66, 62, C.sky, 6)).join('') + rect(48, -160, 60, 120, '#e6f2f6', 4) + ln('M78-160v120') + path('M124-160h66q14 0 16 62h-82z', C.sky) + [-130, 140].map((x) => circ(x, -32, 30, '#4a423b') + circ(x, -32, 12, '#d9d9d5')).join('');
const bloem = (f) => [0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})"><ellipse cx="0" cy="-20" rx="13" ry="18" fill="${f}" ${S}/></g>`).join('') + circ(0, 0, 11, C.yellow);
const slinger = (y) => ln(`M0 ${y}q215 80 430 0q215 80 430 0`) + [...Array(12)].map((_, i) => { const x = 36 + i * 72, u = (x % 430) / 430, d = y + 160 * u * (1 - u); return path(`M${x - 20} ${d}h40l-20 40z`, [C.orange, C.yellow, C.blue, C.green][i % 4]); }).join('');
const hoed = (f) => path('M-32 0L2-70L34 0z', f) + circ(2, -72, 9, C.yellow);

Object.assign(SCENES, {
  bestellen: (t, p) => room('#f3e3cf', '#c79a68', 450) + cut(rect(560, 60, 250, 16, C.brown) + rect(590, 22, 60, 38, '#d9984e', 18) + rect(670, 26, 70, 34, '#e2b36a', 16))
    + flip(660, 520, 1.12, cut(person({ skin: SK.c, hair: '#2e2019', shirt: C.paper, arm: [[14, 24], [44, 50], [84, 30]], arm2: [[-16, 24], [-44, 70], [-50, 100]] }) + path('M-40-306q-26-46 14-54q24-26 48 0q42 6 18 54z', C.paper)))
    + cut(rect(440, 350, 400, 190, C.brown, 6) + rect(424, 334, 432, 22, '#8c6239', 5) + rect(470, 380, 340, 90, '#e6f2f6', 6) + ln('M470 470h340')) + cut(g(560, 468, 0.72, taart()) + g(720, 468, 0.72, taart()))
    + g(190, 520, 1.12, cut(person({ style: 'pony', hair: '#c98b2f', shirt: C.teal, mouth: p(1) >= 0 && p(1) < 2.4 && Math.floor(t * 6) % 2 ? 'talk' : 'smile', arm: [[14, 24], [56, 40], [96, 14 + 6 * Math.sin(t * 3)]], arm2: [[-20, 24], [-40, 84], [-32, 124]] })))
    + pop(p(0) - 0.3, 372, 92, bubble(250, 136, -70, g(-52, 44, 0.86, taart()) + txt(66, 18, 'za', 58, C.orange)), 1, -2),

  reserveren: (t, p) => room('#ead9d2', '#b98a5a', 450)
    + g(180, 520, 1.12, cut(person({ skin: SK.b, style: 'curl', hair: '#2e2019', shirt: C.blue, mouth: Math.floor(t * 5) % 2 && p(2) < 0 ? 'talk' : 'smile', arm2: [[-20, 24], [-44, 80], [-20, 116]], arm: [[14, 24], [62, 26], [46, -44]] }) + rect(38, -290, 20, 48, INK, 5)))
    + cut(ln('M600 400v110M540 516h120', INK, 12) + `<ellipse cx="600" cy="392" rx="150" ry="34" fill="${C.paper}" ${S}/>` + path('M452 398q8 54 24 60q14-20 34 8q24 14 40 0q26-22 50 4q26 20 50-2q20-20 40 2q22 6 32-14q14-10 26-58', C.paper)
      + ln('M424 516V330M424 420h64v96M776 516V330M776 420h-64v96', C.brown, 16) + circ(540, 386, 22, '#e6f2f6') + circ(660, 386, 22, '#e6f2f6') + rect(594, 326, 12, 60, C.paper) + path('M600 324q-16-18 0-40q16 22 0 40z', C.orange))
    + pop(p(1) - 0.7, 370, 100, bubble(230, 110, -50, txt(-52, 22, '2 x', 56) + circ(40, -14, 17, C.orange) + path('M12 34q0-28 28-28t28 28z', C.orange)), 1, -2)
    + pop(p(2), 600, 232, rect(-140, -36, 280, 72, C.red, 6) + txt(0, 18, 'GERESERVEERD', 44, '#fff'), 1, -3),

  kosten: (t, p) => land('#dfeaea', '#b9a78c', 450) + cut(path('M60 40h740v70q-46 40-92 0q-46 40-93 0q-46 40-92 0q-46 40-93 0q-46 40-92 0q-46 40-93 0q-46 40-92 0q-46 40-93 0z', C.orange) + [1, 3, 5].map((i) => path(`M${60 + i * 92.5} 40h92.5v70q-46 40-92.5 0z`, C.paper)).join('') + ln('M90 118v400M770 118v400', C.brown, 14))
    + cut([0, 1, 2, 3, 4].map((i) => circ(170 + i * 66, 300 + (i % 2) * 6, 36, C.red) + ln(`M${170 + i * 66} ${264 + (i % 2) * 6}q4-16 14-20`)).join('') + [0, 1, 2, 3].map((i) => circ(202 + i * 66, 272, 34, i % 2 ? C.red : '#e0503f') + ln(`M${202 + i * 66} 238q4-14 12-18`)).join('') + rect(120, 326, 380, 130, C.brown, 6) + ln('M120 370h380M120 412h380'))
    + pop(p(0), 310, 392, rect(-86, -40, 172, 80, C.paper, 6) + txt(0, 24, '€ 2,00', 58, INK), 1.12, -3)
    + pop(p(1) - 0.7, 610, 330, muntje('1'), 1.6, -8) + pop(p(1) - 1, 690, 390, muntje('1'), 1.6, 8),

  passen: (t, p) => { const jas = (s) => person({ skin: SK.a, style: 'long', hair: '#7a4524', shirt: C.yellow, arm: s ? [[14, 24], [50, 66], [84, 40]] : [[14, 24], [44, 74], [34, 118]], arm2: [[-20, 24], [-48, 74], [-40, 122]], mouth: p(2) >= 0 ? 'smile' : 'flat' })
      + path('M-34-214h26l-2 124h-30zM12-214h22l8 124h-34z', C.orange) + limb([[-24, -194], [-46, -146]], C.orange, 24) + limb([[18, -194], s ? [48, -152] : [44, -146]], C.orange, 24) + circ(18, -150, 4, INK, '') + circ(18, -120, 4, INK, '');
    return room('#e9e1ee', '#c9bfae', 450) + cut(rect(20, 60, 180, 400, '#a987b3') + ln('M56 60v400M96 60v400M136 60v400M174 60v400M0 60h220', INK, 4))
      + g(370, 520, 1.18, cut(jas(1))) + cut(rect(560, 60, 220, 430, C.brown, 14) + rect(580, 80, 180, 390, '#dcebf1', 6)) + `<clipPath id="sp"><rect x="582" y="82" width="176" height="386"/></clipPath><g clip-path="url(#sp)">${flip(670, 500, 1.02, jas(1))}</g>` + ln('M600 130l40-36M600 170l70-64', '#fff', 7)
      + pop(p(2) - 0.4, 520, 120, vink, 1.35); },

  ruilen: (t, p) => { const k = ease((p(1) - 0.3) / 1.1), a = Math.PI * (1 - k), h = 74 * Math.sin(Math.PI * k);
    return room('#dfe6ee', '#c9bfae', 450) + g(140, 520, 1.12, cut(person({ skin: SK.c, style: 'pony', hair: '#2e2019', shirt: C.yellow, arm: [[14, 24], [56, 56], [100, 34]] }))) + flip(720, 520, 1.12, cut(person({ skin: SK.a, hair: '#8b8b88', shirt: C.navy, arm: [[14, 24], [56, 56], [100, 34]] })))
      + cut(rect(270, 390, 320, 150, C.brown, 6) + rect(256, 374, 348, 22, '#8c6239', 5))
      + cut(g(345 + 170 * k, 306 - h, 0.92, trui(C.blue, 'S'))) + cut(g(515 - 170 * k, 306 + h * 0.2, 1.05, trui(C.blue, 'L')))
      + pop(p(0), 430, 120, ln('M-74-10q74-66 148 0M74-10l-6-34M74-10l-36 2M74 34q-74 66-148 0M-74 34l6 34M-74 34l36-2', C.orange, 11), 1); },

  verzamelen: (t, p) => { const it = (i, x, body) => { const d = p(1) - 0.2 - i * 0.45, y = d < 0 ? -80 : 336 - 260 * (1 - clamp(d / 0.35)) ** 2; return d < 0 ? '' : cut(g(x, y, 1, body, (i - 1.5) * 6)); };
    return room('#e3e9dc', '#b9a78c', 450) + g(130, 520, 1.12, cut(person({ skin: SK.b, hair: '#2e2019', shirt: C.orange, arm: [[14, 24], [58, 30], [100, -10 + 8 * Math.sin(t * 4)]] }))) + flip(730, 520, 1.12, cut(person({ skin: SK.a, style: 'long', hair: '#c98b2f', shirt: C.teal, arm: [[14, 24], [58, 30], [100, -10 - 8 * Math.sin(t * 4)]] })))
      + it(0, 330, rect(-24, -80, 48, 90, C.red, 6) + rect(-24, -58, 48, 34, C.paper, 0)) + it(1, 400, path('M-30 10v-84l14-26h32l14 26v84z', C.paper) + rect(-30, -44, 60, 30, C.blue, 0)) + it(2, 474, rect(-46, -60, 92, 66, '#d9984e', 26) + ln('M-20-52l10 16M4-54l10 16')) + it(3, 536, circ(0, -22, 30, C.green) + ln('M0-52q4-14 14-16'))
      + cut(rect(282, 340, 296, 170, '#d2a56d', 4) + rect(262, 330, 336, 26, '#b98a5a', 4) + rect(306, 386, 248, 74, C.paper, 4) + txt(430, 440, 'VOEDSELBANK', 44, C.green)) + pop(p(2), 430, 110, heart(), 1.6); },

  wonen: (t, p) => flat(0, 0, 860, 537, C.sky) + cut(g(210 + 8 * Math.sin(t * 0.6), 84, 0.7, cloud(C.paper))) + `<g transform="translate(0 6)">` + cut(house(-20, 130, 250, '#6d4a36', 1) + house(110, 140, 290, '#c98456', 2) + house(610, 130, 280, C.teal, 0) + house(740, 140, 240, '#8f3f33', 1))
    + cut(path('M250 446V130h50V96h50V62h160v34h50v34h50v316z', '#a9603f') + rect(300, 160, 260, 150, '#f7e6c8') + ln('M300 160h260v150H300z', C.paper, 12) + rect(380, 342, 90, 104, INK, 4) + circ(452, 398, 6, C.yellow)) + '</g>'
    + `<clipPath id="wn"><rect x="306" y="172" width="248" height="138"/></clipPath><g clip-path="url(#wn)">${g(420, 494, 1, person({ skin: SK.c, hair: '#2e2019', shirt: C.orange, beard: 1, arm: [[14, 24], [56, 14], [66, -44 + 10 * Math.sin(t * 5)]] }))}${plant(520, 316, 0.5)}</g>`
    + flat(0, 452, 860, 90, '#7fb6cf') + flat(0, 446, 860, 14, '#8d8377') + [0, 1, 2, 3].map((i) => ln(`M${((i * 230 + t * 14) % 900) - 60} ${490 + (i % 2) * 24}h70`, '#fff')).join('')
    + pop(p(1) - 0.5, 430, 76, tag('AMSTERDAM', INK, '#fff', 50), 1, -2) + pop(p(0), 620, 170, heart(), 1.4, 10),

  verhuizen: (t, p) => { const w = 8 * Math.sin(t * 5);
    return land(C.sky, '#b8b3a6', 450) + flat(0, 420, 860, 30, '#8dbb73') + cut(path('M20 430V240l100-80l100 80v190z', '#f0dcb8') + path('M4 250L120 152l116 98', C.red) + rect(88, 330, 64, 100, C.teal, 4) + rect(44, 270, 44, 44, C.sky) + rect(152, 270, 44, 44, C.sky))
      + cut(rect(500, 190, 230, 250, C.paper, 8) + rect(516, 206, 198, 220, '#8d8377', 4) + path('M730 280h66q44 10 48 90v70H730z', C.orange) + path('M748 298h44q26 10 30 60h-74z', C.sky)) + g(570, 426, 0.9, doos(96, 80)) + g(662, 426, 0.9, doos(90, 100)) + g(610, 340, 0.9, doos(100, 74)) + cut(circ(570, 446, 34, '#4a423b') + circ(570, 446, 13, '#ddd') + circ(780, 446, 34, '#4a423b') + circ(780, 446, 13, '#ddd'))
      + flip(400 - 40 * ease(p(1) / 3), 526 - Math.abs(w) * 0.6, 1.08, cut(person({ skin: SK.a, hair: '#5b3a22', shirt: C.blue, step: w, arm2: [[-14, 24], [30, 76], [78, 70]], arm: [[14, 24], [44, 74], [92, 78]] }) + g(98, -128, 1, doos(104, 84)))) + pop(p(1) - 0.6, 122, 96, tag('NIEUW', C.green, '#fff', 44), 1, -4); },

  drogen: (t, p) => { const z = (i) => 5 * Math.sin(t * 2.2 + i);
    return land() + zon(740, 100, t) + boom(70, 440, 0.95) + ln('M150 470V130M790 470V170', C.brown, 14) + ln('M150 140Q470 190 790 180') + cut(`<g transform="translate(260 206) rotate(${z(0)})">${trui(C.orange, '')}</g><g transform="translate(420 160) rotate(${z(1)})">${path('M-42 0h84l10 150h-38L0 50l-14 100h-38z', C.navy)}</g><g transform="translate(560 226) rotate(${z(2)})">${trui(C.teal, '')}</g><g transform="translate(696 174) rotate(${z(3)})">${rect(-46, 0, 92, 130, C.paper) + rect(-46, 90, 92, 16, C.blue)}</g>`)
      + g(330, 526, 1, cut(person({ skin: SK.c, style: 'pony', hair: '#2e2019', shirt: C.yellow, arm: [[14, 24], [46, -20], [76, -74]], arm2: [[-14, 24], [-46, -16], [-52, -80]] }))) + cut(path('M430 440h170l-18 84H448z', '#e6cf9e') + ln('M440 470h150M444 496h140') + path('M446 440q20-34 50-14q30-30 56 0q22-12 34 14z', C.sky))
      + [0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return `<path transform="translate(${290 + i * 150} ${350 + 60 * k})" d="M0-12q12 16 0 22q-12-6 0-22z" fill="${C.blue}" opacity="${p(1) > 1.5 ? 0 : 1 - k}"/>`; }).join(''); },

  liggen: (t, p) => { const b = 3 * Math.sin(t * 1.6);
    return room('#dbe2ee', '#b98a5a', 460) + raam(170, 130, 150, 130, '#4a5a86') + circ(196, 112, 16, '#f7ecc0', '') + cut(rect(620, 200, 110, 90, C.paper) + path('M632 280l30-46l22 28l18-20l20 38z', C.green)) + cut(rect(110, 250, 26, 250, C.brown, 8) + rect(734, 330, 26, 170, C.brown, 8) + rect(126, 410, 620, 60, C.brown, 6) + rect(130, 366, 610, 56, C.paper, 18) + rect(142, 330, 130, 50, '#f4efe0', 22))
      + cut(`<g transform="translate(598 344) rotate(-90) scale(1.12)">${person({ skin: SK.a, hair: '#7a4524', style: 'short', shirt: C.orange, arm: [[14, 24], [44, 74], [24, 116]] })}</g>`) + cut(path(`M420 ${352 + b / 2}q20-${64 + b} 120-58t190 30q14 40 8 92H424q-14-30-4-64z`, C.teal) + ln(`M440 ${340 + b / 2}q-8 40 4 72`, '#fff', 4))
      + [0, 1, 2].map((i) => { const k = p(1) - i * 0.5; return k < 0 ? '' : g(300 + i * 44, 218 - i * 46 + b, 1, txt(0, 0, 'z', 50 + i * 16, C.navy)); }).join(''); },

  ontspannen: (t, p) => room('#f0e3d0', '#c79a68', 450) + raam(140, 140) + plant(780, 500, 1.15) + cut(rect(250, 56, 150, 100, C.paper) + circ(300, 96, 18, C.yellow) + path('M252 154q40-50 76-10q30-40 70 10z', C.teal))
    + cut(g(420, 486, 1.15, bank(400, C.teal))) + g(360, 426, 1.15, cut(person({ legs: 'none', skin: SK.d, style: 'curl', hair: '#2e2019', shirt: C.orange, arm2: [[-20, 24], [-60, 20], [-30, -40]], arm: [[14, 26], [40, 72], [78, 48 + 3 * Math.sin(t * 2)]] }) + limb([[0, -14], [96, -20], [190, 0]], C.navy, 24) + path('M182 14h24V-32q-14-6-22 6z', INK) + rect(78, -100, 32, 30, C.paper, 5) + ln('M110-94q14 6 0 16')), -4) + cut(rect(556, 446, 110, 66, C.yellow, 16))
    + [0, 1, 2].map((i) => { const k = (t * 0.35 + i / 3) % 1; return `<g opacity="${(1 - k).toFixed(3)}" transform="translate(${470 + i * 50 + 12 * Math.sin(t * 2 + i)} ${220 - 120 * k})">${circ(0, 0, 11, INK, '') + ln('M10 0v-44l26 8', INK, 6)}</g>`; }).join('') + [0, 1, 2].map((i) => ln(`M${456 + i * 11} ${300 + 3 * Math.sin(t * 3 + i)}q-8-12 0-22`, '#fff', 4)).join(''),

  verwelken: (t, p) => { const k = clamp((p(1) + 0.2) / 2.6), e = k * k * (3 - 2 * k), dor = (a, b) => `color-mix(in srgb, ${a}, ${b} ${(e * 100).toFixed(0)}%)`;
    const steel = (x, a, f, i) => { const len = 170, b = a * (1 - e) + (a < 0 ? -118 : 118) * e, r = b * Math.PI / 180, hx = Math.sin(r) * len * (0.72 + 0.28 * (1 - e)), hy = -120 - 90 * (1 - e) - Math.cos(r) * 90 * (e < 0.02 ? 1 : 1); return ln(`M${x * 0.3} -110Q${x * 0.6 + hx * 0.2} ${-250 + 20 * e} ${hx + x * 0.3} ${hy}`, INK, 15) + ln(`M${x * 0.3} -110Q${x * 0.6 + hx * 0.2} ${-250 + 20 * e} ${hx + x * 0.3} ${hy}`, dor(C.green, '#97834a'), 7) + `<g transform="translate(${hx + x * 0.3} ${hy}) rotate(${b}) scale(${1.35 - 0.3 * e})">${bloem(dor(f, '#a98a63'))}</g>`; };
    return room('#e6e3ef', '#b98a5a', 470) + raam(690, 140, 170, 160) + cut(ln('M180 460v90M660 460v90', '#8c6239', 26) + rect(110, 438, 620, 30, C.paper, 6)) + g(400, 442, 1.12, cut(steel(-60, -34, C.red, 0) + steel(0, 6, C.orange, 1) + steel(60, 38, '#e58fb0', 2) + path('M-46-130h92q-14 34 8 66q14 40-10 64h-88q-24-24-10-64q22-32 8-66z', '#a9cbe0')))
      + [0, 1, 2, 3].map((i) => { const d = p(1) - 1.4 - i * 0.35; return d < 0 ? '' : `<g transform="translate(${290 + i * 74 + 12 * Math.sin(d * 4)} ${Math.min(434, 260 + 190 * d)}) rotate(${i * 50 + 60 * Math.min(d, 0.9)})"><ellipse rx="15" ry="9" fill="#a98a63" ${S}/></g>`; }).join('')
      + pop(p(1) - 0.2, 150, 150, path('M0-60q54 66 36 96q-36 36-72 0q-18-30 36-96z', C.blue) + ln('M-60-50L60 60', C.red, 14), 1.1); },

  reizen: (t, p) => { const mv = (k, v, m = 1000) => ((k - t * v) % m + m) % m - 90;
    return flat(0, 0, 860, 537, C.sky) + zon(730, 92, t, 40) + cut(g(mv(260, 16), 90, 0.8, cloud(C.paper))) + flat(0, 330, 860, 90, '#8dbb73') + cut(g(mv(200, 90), 356, 0.8, tree()) + g(mv(560, 90), 356, 1, tree()) + g(mv(860, 90), 356, 0.7, tree())) + flat(0, 404, 860, 60, '#b8a992') + [...Array(13)].map((_, i) => flat(mv(i * 80, 260, 1040), 426, 34, 14, '#7a5a40')).join('') + flat(0, 418, 860, 8, INK) + flat(0, 464, 860, 80, '#a5c98d')
      + cut(g(70, 420 + 1.6 * Math.sin(t * 16), 1.36, train(520))) + `<clipPath id="rz"><rect x="233" y="252" width="86" height="58" rx="9"/></clipPath><g clip-path="url(#rz)">${g(270, 486, 0.72, person({ skin: SK.c, style: 'long', hair: '#2e2019', shirt: C.orange }))}</g>` + ln('M30 280h-60M44 320h-90', INK)
      + pop(p(1) - 0.5, 300, 116, rect(-240, -44, 480, 88, C.paper, 10) + txt(-160, 16, 'THUIS', 44) + ln('M-86 0H66', C.orange, 8) + ln('M50-16l20 16l-20 16', C.orange, 8) + txt(152, 16, 'WERK', 44), 1, -1.5); },

  stoppen: (t, p) => { const k = ease((p(1) + 0.3) / 1), x = 670 - 460 * (1 - ease((p(2) + 0.6) / 1.5)), rood = p(2) > 0.7;
    return flat(0, 0, 432, 537, '#e9e1ee') + flat(0, 440, 432, 100, '#c79a68')
      + cut(ln('M130 300q0-120 86-120t86 120', INK, 26) + ln('M130 300q0-120 86-120t86 120', C.teal, 15)) + cut(g(216, 150 + 146 * k, 1, rect(-52, -70, 104, 140, C.red, 6) + rect(-40, -70, 10, 140, '#a92a20', 0, '') + rect(-18, -44, 56, 30, C.paper, 3) , -6 * (1 - k))) + (k < 0.7 ? cut(limb([[330, -30], [286, 30 + 70 * k], [250, 90 + 130 * k]], SK.b, 26)) : '') + cut(path('M86 300h260l26 200H60z', C.teal) + ln('M86 300h260', INK, 8) + rect(180, 360, 72, 44, C.yellow, 6))
      + `<clipPath id="st"><rect x="434" y="0" width="430" height="540"/></clipPath><g clip-path="url(#st)">${flat(430, 0, 440, 537, C.sky) + flat(430, 400, 440, 40, '#8dbb73') + flat(430, 430, 440, 110, '#8f9395') + flat(430, 430, 440, 12, '#e8e4da') + cut(boom(480, 410, 0.8)) + cut(ln('M806 470V170', INK, 10) + rect(766, 110, 80, 80, C.blue, 8) + txt(806, 170, 'H', 58, '#fff')) + cut(g(x - 40, 516 - (p(2) > 0.4 && p(2) < 0.9 ? 2 : 0), 0.9, bus(C.orange) + (rood ? circ(-206, -84, 9, '#ff3b26') : ''))) + (p(2) > 0 && p(2) < 0.6 ? ln('M440 380h50M440 420h36') : '')}</g>` + ln('M432 0v540', C.paper, 14); },

  tanken: (t, p) => { const v = clamp((p(1) - 1) / 3.4), a = -60 + 120 * v;
    return land(C.sky, '#a9a69c', 440) + cut(rect(20, 40, 820, 60, C.orange, 6) + txt(430, 88, 'TANKSTATION', 48, '#fff') + ln('M60 100v340M800 100v340', C.grey, 18)) + cut(rect(630, 190, 130, 270, C.red, 12) + rect(650, 214, 90, 66, C.paper, 5) + txt(695, 262, `${Math.round(v * 40)} L`, 40) + rect(670, 300, 50, 60, C.paper, 5) + path('M695 308q18 22 0 40q-18-18 0-40z', C.blue))
      + cut(flip(200, 486, 1.12, auto(C.blue))) + ln('M640 330q-70 150-120 90T470 330', INK, 13) + g(500, 524, 1.06, cut(flipP(person({ skin: SK.a, hair: '#5b3a22', shirt: C.yellow, arm: [[14, 24], [54, 60], [100, 74]] }) + path('M92-146h30l26 12-6 10-26-8-6 22h-18z', INK))))
      + pop(p(0), 170, 190, path('M-84 40a84 84 0 0 1 168 0z', C.paper) + txt(-56, 30, 'E', 34, C.red) + txt(56, 30, 'F', 34, C.green) + `<g transform="translate(0 34) rotate(${a})">${ln('M0 0v-56', C.orange, 9)}</g>` + circ(0, 34, 10, INK), 1.15); },

  hebben: (t, p) => { const sm = [0, 1, 2, 3].map((i) => { const k = (t * 0.45 + i / 4) % 1; return `<g opacity="${(0.9 * (1 - k)).toFixed(3)}">${circ(318 + 40 * Math.sin(i * 2 + t) * k, 270 - 190 * k, 22 + 40 * k, '#b9bcbc', '')}</g>`; }).join('');
    return land(C.sky, '#8f9395', 430) + flat(0, 390, 860, 40, '#8dbb73') + cut(boom(780, 404, 1.05)) + flat(0, 430, 860, 12, '#e8e4da') + [0, 1, 2].map((i) => flat(40 + i * 300, 510, 150, 9, '#fff')).join('')
      + sm + cut(g(230, 480, 1.25, auto(C.red, { lamp: Math.floor(t * 2) % 2 ? '#ff9c2b' : '#7a4a1a' }) + path('M92-106l30-78l14 6l-14 74z', C.red))) + g(560, 520, 1.12, cut(person({ skin: SK.b, hair: '#2e2019', shirt: C.yellow, mouth: 'sad', brow: 1, arm: [[14, 24], [60, 10], [40, -58 + 5 * Math.sin(t * 5)]], arm2: [[-20, 24], [-52, 72], [-30, 104]] })))
      + cut(g(740, 516, 1, path('M0-96L62 0H-62z', C.red) + path('M0-60L30-16H-30z', C.paper))) + pop(p(1), 716, 104, tag('PECH!', C.orange, '#fff', 60), 1, 4); },

  verwisselen: (t, p) => { const k = ease((p(1) - 0.2) / 1.2), k2 = ease((p(1) - 1.5) / 1.1);
    return land(C.sky, '#8f9395', 430) + flat(0, 390, 860, 40, '#8dbb73') + cut(boom(800, 404, 0.9)) + flat(0, 430, 860, 12, '#e8e4da')
      + cut(g(560, 462, 1.35, auto(C.teal, { links: 0 }), 3.5)) + cut(path('M486 500h74l-20-36h-34z', C.orange) + ln('M523 464v-22', INK, 12))
      + cut(band(428 - 330 * k, 412 + 60 * k, 1.35, 1)) + cut(`<g transform="translate(${250 + 178 * k2} ${470 - 62 * k2}) rotate(${k2 * 200})">${band(0, 0, 1.35)}</g>`)
      + g(250 + 20 * k2, 528, 1.1, cut(person({ skin: SK.a, style: 'pony', hair: '#c98b2f', shirt: C.navy, pants: '#6a7a9a', arm: k2 > 0.02 ? [[14, 24], [44, 70], [82 + 26 * k2, 74 - 8 * k2]] : [[14, 24], [40, 74], [30, 120]] })))
      + pop(p(1) - 0.9, 98, 366, tag('LEK', C.red, '#fff', 44), 1, -5) + pop(p(1) - 2.7, 330, 110, tag('NIEUW', C.green, '#fff', 44), 1, 3); },

  trappen: (t, p) => { const k = p(1) < 0 ? 0 : ease((p(1) + 0.05) / 0.45), y = 250 + 190 * k, f = (i) => [430 + 150 * Math.cos(t * 3 + i * 2.1), 330 + 60 * Math.sin(t * 4.3 + i)];
    return land(C.sky, '#b8b3a6', 400) + flat(0, 370, 860, 40, '#8dbb73') + cut(boom(110, 384, 1.1) + boom(760, 384, 0.85)) + ln('M0 470h860', '#a19b8d', 4) + ln('M200 400l-60 140M640 400l70 140', '#a19b8d', 4)
      + cut(path(`M${350 - 26 * k} 494q-10-34 30-40q-10-${34 - 18 * k} 34-${36 - 14 * k}q0-${30 - 22 * k} 26-${34 - 22 * k}q2 24 24 ${34 - 18 * k}q36 4 28 36q40 8 24 40z`, '#7a4a26')) + (k > 0.9 ? cut(path('M300 494q-30-20-54-4q24 14 54 4zM566 494q30-22 58-4q-26 16-58 4z', '#7a4a26')) : '')
      + cut(limb([[330, -40], [400, y - 90]], C.navy, 74) + path(`M352 ${y - 96}h92v44q80 10 92 58h-184z`, C.orange) + rect(344, y - 8, 202, 22, C.paper, 10) + ln(`M452 ${y - 44}l-16 22M480 ${y - 36}l-14 20`, C.paper, 6))
      + [0, 1, 2].map((i) => { const [x, yy] = f(i); return k > 0.5 ? '' : circ(x, yy, 6, INK, '') + ln(`M${x - 8} ${yy - 8}l6 4M${x + 8} ${yy - 8}l-6 4`, '#fff', 4); }).join('')
      + pop(p(1) - 0.4, 650, 150, path('M0-100l28 46l54-24l-12 54l60 16l-54 30l22 52l-58-14l-28 48l-28-50l-60 18l20-54l-54-28l60-20l-14-54l58 26z', C.orange) + txt(0, 22, 'BAH!', 60, '#fff'), 1.15, 6); },

  regenen: (t, p) => { let r = ''; for (let i = 0; i < 46; i++) { const x = (i * 97) % 920, y = ((i * 151 + t * 640) % 640) - 60; r += ln(`M${x} ${y}l-10 34`, '#4d8db5'); }
    return land('#b4c6cf', '#7fa568', 430) + cut(house(560, 200, 210, '#d8b27a', 2)) + flat(0, 430, 860, 110, '#8f9395') + cut(g(180 + 10 * Math.sin(t * 0.6), 80, 1.3, cloud('#8d9aa3'))) + cut(g(500 - 10 * Math.sin(t * 0.5), 70, 1.15, cloud('#a0adb5'))) + cut(g(760, 90, 1, cloud('#8d9aa3')))
      + `<ellipse cx="480" cy="500" rx="110" ry="16" fill="#a9cbe0"/>` + [0, 1].map((i) => { const k = (t * 1.3 + i / 2) % 1; return `<ellipse cx="${440 + i * 80}" cy="500" rx="${8 + 26 * k}" ry="${3 + 6 * k}" fill="none" stroke="#fff" stroke-width="4" opacity="${1 - k}"/>`; }).join('') + r
      + g(290, 520, 1.02, cut(person({ skin: SK.c, hair: '#2e2019', style: 'curl', shirt: C.yellow, mouth: 'flat', step: 5 * Math.sin(t * 4), arm: [[10, 26], [44, 52], [56, 8]] }) + ln('M56-206V-392', INK, 8) + path('M-66-352q22-92 122-92t122 92q-20-20-40 0q-20-20-41 0q-21-20-41 0q-20-20-41 0q-20-20-40 0q-21-20-41 0z', C.orange))); },

  waaien: (t, p) => { const w = Math.sin(t * 5), fly = Math.max(0, p(1) + 0.2), hx = 520 + 210 * ease(fly / 2.6), hy = 150 - 70 * ease(fly / 2.6) + 14 * Math.sin(t * 4), wind = (y, o) => { const k = ((t * 0.7 + o) % 1) * 1100 - 260; return `<g transform="translate(${k} ${y})">${ln('M0 0h170q40 0 40-28t-28-24q-22 2-18 22', '#fff', 9)}</g>`; };
    return land('#bcd3de', '#8dbb73', 440) + cut(g(((t * 60) % 1100) - 120, 80, 0.9, cloud('#dfe6ea'))) + cut(`<g transform="translate(200 460) rotate(${12 + 3 * w}) skewX(${-10 - 3 * w})">${tree(1.9)}</g>`) + wind(120, 0) + wind(230, 0.45) + wind(340, 0.75) + [0, 1, 2, 3].map((i) => { const k = (t * 0.6 + i / 4) % 1; return `<g transform="translate(${260 + 620 * k} ${230 + i * 40 + 30 * Math.sin(k * 9 + i)}) rotate(${k * 500})"><ellipse rx="14" ry="8" fill="${i % 2 ? C.green : C.yellow}" ${S}/></g>`; }).join('')
      + cut(`<g transform="translate(500 522) rotate(${9 + w})">${flipP(person({ skin: SK.a, style: 'long', hair: '#b5532c', shirt: C.yellow, mouth: 'talk', brow: -1, arm: [[14, 24], [54, 40], [84, 10]], arm2: [[-20, 24], [-62, 0], [-84, -50]] }))}${ln('M-24-210q24 12 48 0', '#e58fb0', 20)}${ln(`M22-206q50 ${24 + 16 * w} 110 ${4 + 10 * w}`, '#e58fb0', 18)}</g>`)
      + cut(g(hx, hy, 1, path('M-34 0v-34q34-20 68 0V0z', C.navy) + `<ellipse cx="0" cy="2" rx="62" ry="14" fill="${C.navy}" ${S}/>` + rect(-34, -14, 68, 12, C.orange, 0), 20 + 30 * Math.sin(t * 3))); },

  sneeuwen: (t, p) => { let s = ''; for (let i = 0; i < 60; i++) { const x = ((i * 547.3) % 880) + 14 * Math.sin(t + i), y = ((i * i * 71.7 + t * (50 + (i % 4) * 16)) % 580) - 20; s += circ(x.toFixed(1), y.toFixed(1), 5 + (i % 3) * 2, '#fff', ''); }
    return flat(0, 0, 860, 537, '#a9bccb') + cut(g(150, 80, 1.1, cloud('#d5dde2')) + g(620, 70, 1.3, cloud('#d5dde2'))) + cut(path('M620 430V280h190v150z', '#a9603f') + path('M590 290l125-104l125 104q-14 18-30 0q-16 20-34 0q-20 20-40 0q-20 20-42 0q-20 20-40 0q-16 18-34 0q-14 16-30 0z', '#fff') + rect(694, 340, 48, 90, INK, 4)) + path('M0 420q200-34 430 0t430-6v130H0z', '#f6f8f8', '')
      + cut(circ(470, 440, 70, '#fff') + circ(470, 336, 50, '#fff') + circ(470, 258, 38, '#fff') + circ(460, 250, 5, INK, '') + circ(484, 250, 5, INK, '') + path('M472 262l44 10l-42 8z', C.orange) + rect(436, 212, 68, 12, INK, 4) + rect(446, 164, 48, 50, INK, 4) + ln('M424 330l-54-40M516 330l54-44', C.brown, 9) + circ(470, 324, 5, INK, '') + circ(470, 348, 5, INK, '') + ln('M438 290h64', C.red, 16))
      + g(210, 512, 1.06, cut(person({ skin: SK.a, hair: '#7a4524', shirt: C.red, arm: [[14, 24], [56, 10], [84, -44 + 10 * Math.sin(t * 5)]], arm2: [[-20, 24], [-58, 10], [-84, -44 - 10 * Math.sin(t * 5)]] }) + path('M-42-284q0-52 42-52t42 52z', C.blue) + circ(0, -338, 14, C.paper) + rect(-46, -292, 92, 18, C.paper, 9))) + s; },

  vieren: (t, p) => { let c = ''; const k = p(1); if (k > 0) for (let i = 0; i < 40; i++) { const y = ((i * 53) % 600) - 600 + 170 * k + 14 * Math.sin(t * 3 + i); if (y > -30) c += `<rect x="${(i * 89) % 860}" y="${y.toFixed(1)}" width="13" height="20" rx="3" fill="${[C.orange, C.yellow, C.blue, C.green, C.red][i % 5]}" transform="rotate(${(i * 40 + t * 120) % 360} ${(i * 89) % 860} ${y.toFixed(1)})"/>`; }
    const vl = (x) => `<g transform="translate(${x} 0)">${rect(-5, -50, 10, 34, C.paper, 2, `stroke="${INK}" stroke-width="3"`)}<path d="M0-52q-${10 + 2 * Math.sin(t * 9 + x)}-14 0-32q${10 + 2 * Math.sin(t * 8 + x)} 18 0 32z" fill="${C.orange}"/></g>`;
    const j = 6 * Math.abs(Math.sin(t * 4));
    return room('#e3edf0', '#c79a68', 450) + cut(slinger(24)) + g(170, 520 - j, 1.08, cut(person({ skin: SK.c, style: 'long', hair: '#2e2019', shirt: C.teal, arm: [[14, 24], [50, -10], [62, -80]] }) + g(0, -310, 1, hoed(C.yellow), -4))) + flip(690, 520 - 6 + j, 1.08, cut(person({ skin: SK.a, hair: '#5b3a22', shirt: C.orange, arm: [[14, 24], [50, -10], [62, -80]] }) + g(0, -310, 1, hoed(C.blue), -4)))
      + g(430, 480, 1.08, cut(person({ skin: SK.b, style: 'curl', hair: '#2e2019', shirt: C.blue }) + g(0, -316, 1, hoed(C.red), -3))) + cut(rect(270, 420, 320, 20, C.paper, 5) + path('M286 440h288v100H286z', '#e58f6a')) + cut(g(430, 414, 0.92, taart() + g(0, -34, 1, vl(-20) + vl(20) + vl(0)))) + c; },

  verkleden: (t, p) => { const on = p(1) - 0.9, m = clamp(on / 0.3);
    return room('#e9e1ee', '#c79a68', 450) + cut(slinger(20)) + cut(rect(600, 120, 170, 370, '#8c6239', 8) + rect(616, 136, 138, 338, '#5a4332', 4) + ln('M616 170h138', C.grey, 8) + rect(630, 172, 40, 160, C.teal, 6) + rect(684, 172, 44, 190, C.yellow, 6)) + cut(ln('M110 480V180', C.brown, 10) + rect(110, 184, 130, 30, C.red, 0) + rect(110, 214, 130, 30, C.paper, 0) + rect(110, 244, 130, 30, C.blue, 0))
      + g(400, 522, 1.2, (m ? cut(`<g opacity="${m}">${path('M-38-214q-70 90-74 206h224q-4-120-74-206z', C.red) + path('M-112-22h224v26h-224z', C.paper) + [-90, -50, -10, 30, 70].map((x) => circ(x, -9, 5, INK, '')).join('')}</g>`) : '') + cut(person({ skin: SK.a, hair: '#c98b2f', shirt: C.orange, arm: [[14, 24], [52, 60], [86, m ? 20 : 40]], arm2: [[-20, 24], [-50, 70], [-62, 112]] })) + (m ? cut(ln('M88-270V-60', C.yellow, 12) + circ(88, -276, 17, C.yellow)) + cut(path('M-44-214q44 40 88 0l4 26q-48 40-96 0z', C.paper)) : ''))
      + (on < 0 ? '' : pop(on, 401, 154, path('M-52 30l-12-66l32 28L0-52l32 44l32-28l-12 66z', C.yellow) + circ(0, 10, 8, C.red) + circ(-28, 14, 6, C.blue) + circ(28, 14, 6, C.blue), 1)); },

  filmen: (t, p) => { const j = (i) => 26 * Math.abs(Math.sin(t * 3 + i * 1.4)), rec = Math.floor(t * 2) % 2;
    return land() + zon(90, 90, t, 40) + cut(boom(800, 444, 1.2)) + g(170, 524, 1.12, cut(person({ skin: SK.c, style: 'long', hair: '#2e2019', shirt: C.teal, arm2: [[-14, 24], [40, 30], [84, -12]], arm: [[14, 24], [54, 40], [92, -8]] }) + rect(84, -276, 26, 70, INK, 6)))
      + g(500, 500 - j(0), 0.78, cut(person({ skin: SK.c, style: 'pony', hair: '#2e2019', shirt: C.orange, arm: [[14, 24], [50, -14], [60, -80]], arm2: [[-20, 24], [-54, -10], [-64, -76]] }))) + flip(680, 500 - j(1), 0.72, cut(person({ skin: SK.b, hair: '#2e2019', shirt: C.yellow, arm: [[14, 24], [50, -14], [60, -80]], arm2: [[-20, 24], [-54, -10], [-64, -76]] }))) + cut(circ(590, 250 - 60 * Math.abs(Math.sin(t * 2.4)), 26, C.red))
      + (p(0) < 0 ? '' : `<g opacity="${clamp(p(0) / 0.2)}">${ln('M400 170v-60h60M700 110h60v60M760 450v60h-60M460 510h-60v-60', '#fff', 11)}</g>` + pop(p(0) - 0.2, 480, 80, rect(-66, -28, 132, 56, INK, 8) + circ(-38, 0, 12, rec ? '#ff3b26' : '#7a2018', '') + txt(20, 17, 'REC', 40, '#fff'), 1)); },

  maken: (t, p) => { const w = 8 * Math.sin(t * 5), k = ease((p(1) + 0.2) / 1);
    return room('#dfe9de', '#c98c5c', 440) + ln('M0 490h860', C.paper, 7) + cut(rect(280, 34, 300, 74, C.blue, 8) + txt(430, 90, 'SPORTCLUB', 52, '#fff')) + cut(ln('M770 440V150', C.grey, 12) + rect(700, 120, 130, 90, C.paper, 5) + ln('M740 210l8 46h40l8-46', C.orange, 7) + ln('M738 210h64', C.orange, 9))
      + g(60 + 160 * k, 522, 1.1, cut(person({ skin: SK.b, style: 'curl', hair: '#2e2019', shirt: C.orange, step: k < 1 && k > 0 ? w : 0, arm: [[14, 24], [54, 6], [88, -34 + w]] }))) + g(430, 522, 1.1, cut(person({ skin: SK.a, style: 'pony', hair: '#c98b2f', shirt: C.teal, mouth: 'smile', arm: [[14, 24], [50, 6], [82, -34 - w]], arm2: [[-20, 24], [-54, 6], [-84, -34 + w]] }))) + flip(650, 522, 1.1, cut(person({ skin: SK.c, hair: '#2e2019', shirt: C.yellow, arm: [[14, 24], [54, 6], [88, -34 - w]] })))
      + cut(circ(330, 500, 28, C.paper) + path('M330 484l14 11l-6 16h-16l-6-16z', INK)) + pop(p(1) - 0.9, 322, 172, heart(), 1.15, -8) + pop(p(1) - 1.2, 542, 168, heart(C.orange), 1.15, 8); },

  worden: (t, p) => { const k = ease((p(1) - 0.2) / 1.2), up = p(1) < 0 ? 26 * Math.abs(Math.sin(t * 2)) : 40 * Math.abs(Math.sin(p(1) * 1.8)), y = -80 - up, R = 26 + 34 * k;
    return room('#dbe5ec', '#8f9395', 450) + raam(120, 140) + cut(ln('M640 470V300M800 470V300M630 330h180M630 400h180', C.grey, 10) + [660, 700, 740, 780].map((x) => circ(x, 318, 20, INK)).join('') + [670, 720, 770].map((x) => circ(x, 388, 20, C.orange)).join(''))
      + g(400, 520, 1.12, cut(person({ skin: SK.c, hair: '#2e2019', shirt: C.orange, pants: C.navy, brow: k > 0.5 && up > 20 ? -1 : 0, arm2: [[-18, 24], [-66, 0], [-70, y]], arm: [[16, 24], [66, 0], [70, y]] }) + limb([[-20, -192], [-60, -214]], SK.c, 17 + 15 * k) + limb([[18, -192], [60, -214]], SK.c, 17 + 15 * k) + ln(`M-150 ${y - 216}h300`, INK, 11) + [-1, 1].map((s) => rect(s * 116 - 12, y - 216 - R, 24, R * 2, k > 0.4 ? C.red : C.blue, 7) + (k > 0.5 ? rect(s * 142 - 9, y - 216 - R * 0.75, 18, R * 1.5, C.yellow, 6) : '')).join('')))
      + pop(p(1) - 1.4, 150, 330, tag('STERK!', C.orange, '#fff', 56), 1, -5); },

  knippen: (t, p) => { const o = 18 * Math.abs(Math.sin(t * 6)), v = [0, 1, 2, 3, 4].map((i) => { const k = (t * 0.8 + i / 5) % 1; return ln(`M${350 + i * 24} ${250 + 210 * k}q8 10 2 20`, '#7a4524', 6); }).join('');
    return room('#e3dcea', '#c9bfae', 450) + cut(rect(560, 60, 220, 270, C.brown, 12) + rect(576, 76, 188, 238, '#dcebf1', 6) + ln('M600 130l44-40M600 176l80-72', '#fff', 8) + rect(530, 360, 290, 24, '#8c6239', 5) + rect(600, 306, 26, 54, C.teal, 5) + rect(640, 322, 30, 38, C.orange, 5) + rect(690, 300, 24, 60, C.yellow, 5))
      + g(190, 520, 1.14, cut(person({ skin: SK.b, hair: '#2e2019', style: 'short', beard: 1, shirt: INK, arm2: [[-14, 24], [40, 40], [96, 6]], arm: [[14, 24], [52, 10], [92, -34]] })))
      + g(400, 452, 1.1, cut(rect(-60, -110, 22, 120, INK, 8) + rect(-54, -12, 100, 18, INK, 6) + ln('M-4 6v50M-46 60h84', INK, 12) + person({ legs: 'sit', skin: SK.a, style: 'long', hair: '#7a4524', shirt: C.blue }) + path('M-30-124h60q36 40 54 122h-150q8-80 36-122z', C.blue)))
      + cut(`<g transform="translate(326 190)">${`<g transform="rotate(${-o})">${ln('M0 0l74-6', C.grey, 11)}${circ(-22, 14, 14, 'none', `stroke="${C.red}" stroke-width="9"`)}</g><g transform="rotate(${o})">${ln('M0 0l74 6', C.grey, 11)}${circ(-22, -14, 14, 'none', `stroke="${C.red}" stroke-width="9"`)}</g>`}${circ(0, 0, 5, INK)}</g>`) + v; },

  plassen: (t, p) => { const w = 5 * Math.sin(t * 9);
    return room('#dcebe8', '#b9c6c4', 450) + [0, 1, 2, 3].map((i) => ln(`M0 ${90 + i * 90}h860`, '#c9dcd8', 3)).join('') + cut(rect(430, 50, 370, 420, C.paper, 6) + rect(452, 72, 326, 398, '#cfe3e8', 3)) + cut(rect(610, 170, 120, 96, '#fff', 10) + rect(640, 158, 60, 14, C.grey, 5) + path('M592 330h156q4 70-50 84v54h-60v-54q-50-14-46-84z', '#fff') + rect(582, 312, 176, 24, '#fff', 12) + rect(500, 236, 52, 14, C.grey, 5) + rect(502, 246, 48, 44, C.paper, 8))
      + cut(path('M430 50l-96 44v420l96-44z', C.teal) + circ(352, 310, 8, C.yellow)) + g(200 + w, 520, 1.1, cut(person({ skin: SK.a, hair: '#5b3a22', shirt: C.orange, mouth: 'flat', brow: 1, step: -9 + w * 0.6, arm: [[14, 24], [40, 66], [14, 104]], arm2: [[-20, 24], [-34, 70], [-2, 108]] })))
      + pop(p(0), 340, 74, rect(-62, -40, 124, 80, C.blue, 8) + txt(0, 24, 'WC', 62, '#fff'), 1, -3) + pop(p(1) - 0.4, 110, 90, clock(0, t * 200), 1.05) + (p(1) < 0.4 ? '' : ln('M60 180l14 16M40 130l20 6', C.orange, 8)); },
});
function flipP(b) { return `<g transform="scale(-1 1)">${b}</g>`; }
