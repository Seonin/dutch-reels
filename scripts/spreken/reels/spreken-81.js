// Ruben gets his bike ready: in daylight, at dusk and in the evening.
const ruben = (o) => mens({ skin: 'a', hair: HAAR.rood, shirt: C.orange, pants: '#4a5a86', ...o });
const ketting = (d) => ln(d, INK, 24) + path(d, 'none', `stroke="${C.grey}" stroke-width="13" stroke-linecap="round" stroke-dasharray="10 21"`);
const lantaarn = (x) => zet(x, 470, 1, ln('M0 0V-330', INK, 13) + path('M-30-330h60l-10-54h-40z', C.yellow) + rect(-28, -396, 56, 14, INK, 4));
reel({
  title: 'Ruben en zijn fiets',
  q: 'Ruben maakt zijn fiets klaar. Vertel wat Ruben doet. Vertel iets over alle plaatjes.',
  a: '_Eerst_ *pompt* Ruben zijn band op,|_want_ die *is* een beetje zacht.|_Daarna_ *zet* hij het licht aan,|_want_ het *wordt* al donker.|_Tot slot_ *zet* hij zijn fiets op slot,|_want_ hij *wil* niet dat iemand hem *steelt*.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 2, 2, 3, 3],
  see: ['Ruben pumps up the soft front tyre of his bike', 'Ruben switches on the lamp of his bike, it is getting dark', 'Ruben kneels at the wheel and locks his bike with a chain'],
  scenes: [
    (t) => { const k = 0.5 + 0.5 * Math.sin(t * 2.6), hy = 560 - 1.5 * (124 + 34 * k), y = (hy - 290) / 1.25;
      return decor.tuin(t) + spiegel(592, 560, 1.36, ding.fiets(0, C.teal) + path('M80-24Q66 1 88 1H132Q154 1 140-24Q110 0 80-24z', INK))
        + zet(288, 560, 1.5, ln('M-24 0h48', INK, 10) + rect(-12, -100, 24, 98, C.blue, 5) + ln(`M0-100v${-24 - 34 * k}M-30 ${-124 - 34 * k}h60`, INK, 10) + ln('M12-14C40 10 60-10 76-28', INK, 8))
        + zet(172, 560, 1.25, ruben({ arm2: [72, y - 2], arm: [106, y - 2] })); },
    (t) => buiten('#7c7fae', '#5c7d5a', 440) + circ(120, 130, 34, '#f7ecc0', '') + [[250, 90], [560, 110], [700, 180], [400, 60]].map(([x, y], i) => circ(x, y, 4 + 0.8 * Math.sin(t * 1.5 + i), '#f7ecc0', '')).join('')
      + cut(boom(70, 446, 1.1)) + flat(0, 500, 860, 120, '#6f7384')
      + path('M470 306L880 190V470z', '#f7e79a', `opacity="${(0.72 + 0.06 * Math.sin(t * 2)).toFixed(3)}"`)
      + zet(310, 572, 1.8, ding.fiets(0, C.teal) + ln('M-48-138L-66-134', INK, 8) + rect(-84, -146, 18, 24, C.red, 4) + rect(56, -164, 34, 30, INK, 6) + path('M88-168h16v38h-16z', C.yellow))
      + zet(272, 580, 1.36, ruben({ arm2: [70, -26], arm: [104, 14] })),
    (t) => buiten('#3d4a78', '#6f7384', 470) + cut([[40, 190, 260, '#7a4b38', 0], [250, 170, 300, '#4f4038', 1], [640, 190, 280, '#6f3a33', 2]].map((h) => house(...h)).join('')) + flat(0, 0, 860, 470, '#3d4a7877')
      + path('M450 90L300 560H730L510 90z', '#f7e79a44', '') + lantaarn(480) + [[90, 110], [390, 70], [610, 130], [800, 100]].map(([x, y], i) => circ(x, y, 4 + 0.9 * Math.sin(t * 1.5 + i * 2), '#f7ecc0', '')).join('')
      + zet(462, 440, 1, ketting('M-90 0A90 30 0 0 1 90 0')) + zet(560, 566, 1.45, ding.fiets(0, C.teal)) + zet(462, 440, 1, ketting('M-90 0A90 30 0 0 0 90 0'))
      + zet(394, 524, 1, ding.slot(), 2 * Math.sin(t * 2))
      + zet(236, 570, 1.4, ruben({ legs: 'hurk', arm2: [84, 52], arm: [82 + 1.5 * Math.sin(t * 2), 98] })),
  ],
});
