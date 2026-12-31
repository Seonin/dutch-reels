// The guest wears yellow, outside a red coat. Her friends are the man with the beard and the woman with long red hair.
const gast = (o) => mens({ skin: 'b', hair: HAAR.zwart, style: 'bun', bril: 1, shirt: C.yellow, pants: C.navy, ...o });
const stoel80 = (x, y, s, kant = 1) => (kant > 0 ? zet : spiegel)(x, y, s, ding.stoel('#a9764a'));
reel({
  title: 'Op visite bij vrienden',
  q: 'Een vrouw gaat op visite bij vrienden. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ *schrijft* de vrouw de afspraak in haar agenda.|_Daarna_ *gaat* ze naar haar vrienden|en *belt* ze aan.|_Tot slot_ *drinken* ze samen koffie met een koekje,|_want_ dat *is* gezellig.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 2, 3, 3],
  see: ['a woman at a table writes in her diary', 'she rings the bell at the door, with flowers', 'she drinks coffee with her two friends, biscuits on the table'],
  scenes: [
    (t) => muur('#ead9c9', '#c79a68') + zet(600, 180, 0.95, ding.kalender('MEI', 9))
      + stoel80(196, 566, 1.28)
      + zet(560, 0, 1, ln('M-170 440V566M220 440V566', INK, 24) + ln('M-170 440V566M220 440V566', C.brown, 13) + path('M-190 352h400l50 82h-490z', '#d9a56c') + rect(-240, 434, 500, 22, C.brown, 5))
      + zet(505, 398, 1, path('M-138-40h276l26 76h-328z', C.blue) + path('M-128-40q64-20 128 0l0 68q-76-18-150 0z', C.paper) + path('M128-40q-64-20-128 0l0 68q76-18 150 0z', C.paper) + ln('M24-32q40-8 88 0M24-14q46-8 94 0M24 6q50-8 102 0M-112-32q44-8 88 0', '#b9b09a', 4) + ln('M-60 0q8-14 16 0t16 0t16 0', C.red, 5))
      + zet(748, 386, 1.25, ding.kopje(C.orange, t))
      + zet(210, 424, 1.38, gast({ legs: 'sit', arm: [101 + 3 * Math.sin(t * 5), 62 + 1.5 * Math.cos(t * 5)], vast: ln('M-14-34L30 26', INK, 15) + ln('M-14-34L24 18', C.red, 7) })),
    (t) => muur('#c98456', '#c4bba9', 540) + [0, 1, 2, 3, 4, 5, 6].map((r) => [0, 1, 2, 3].map((i) => ln(`M${30 + i * 230 + (r % 2) * 110} ${60 + r * 74}h70`, '#a9603f', 6)).join('')).join('')
      + zet(610, 566, 1, rect(-150, -26, 300, 28, C.grey, 4)) + ding.deur(610, 540, 1.36, C.teal) + zet(420, 180, 1.2, rect(-34, -26, 68, 48, C.paper, 4) + txt(0, 16, '12', 40))
      + zet(420, 290, 1.35, ding.bel()) + [0, 1].map((i) => ln(`M${462 + i * 13} ${274 - i * 8}q${10 + i * 5} ${16 + i * 8} 0 ${32 + i * 16}`, C.paper, 6 + Math.sin(t * 3 - i))).join('')
      + zet(244, 566, 1.34, gast({ jas: C.red, arm: [113, 14 + 2 * Math.sin(t * 3)], arm2: [52, 98], vast2: g(8, -4, 0.95, ding.bloemen()) })),
    (t) => decor.woonkamer(t)
      + zet(424, 500, 1.32, wie('man3', { legs: 'none', shirt: C.teal, mouth: praat(t), arm2: 'rust', arm: [66, 8 + 4 * Math.sin(t * 2)], vast: g(4, -8, 1, ding.kopje(C.paper, t)) }))
      + stoel80(128, 572, 1.2) + stoel80(734, 572, 1.2, -1)
      + zet(430, 566, 1, path('M-168-136q-10 60-22 96q24 18 48 0t48 0t47 0t47 0t47 0t47 0t48 0t48 0q-12-36-22-96z', '#a9cfc6') + ov(0, -138, 168, 28, '#c3e0d8')) + zet(430, 428, 1.1, ding.bord([[-44, -8], [0, -12], [44, -8], [-22, 4], [22, 4]].map(([x, y]) => g(x, y, 1.05, ding.koekje())).join('')))
      + zet(140, 438, 1.3, gast({ legs: 'sit', arm: [62, 6 + 5 * Math.sin(t * 1.5)], vast: g(4, -6, 1.1, ding.kopje(C.orange, t)) }))
      + spiegel(722, 438, 1.3, wie('vrouw', { legs: 'sit', shirt: C.blue, mouth: 'smile', arm: [70, 26], vast: g(4, -6, 1.1, ding.kopje(C.red, t)) })),
  ],
});
