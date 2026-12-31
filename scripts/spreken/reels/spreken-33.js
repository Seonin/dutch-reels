const visbord = (t) => [0, 1, 2].map((i) => ln(`M${-34 + i * 32} ${-44 + 3 * Math.sin(t * 3 + i)}q-9-12 0-24t0-20`, '#fff', 6)).join('') + ov(0, 0, 104, 26, C.paper) + path('M-78-8q38-38 84-8l28-20l-4 28l8 18l-32-10q-44 22-84-8z', '#d98f5a') + circ(-56, -10, 4, INK, '') + ln('M-26-22q8 12 0 26', INK, 4) + circ(52, -8, 12, C.green) + circ(70, -10, 12, C.green) + circ(62, -22, 12, C.green) + path('M34 8l38 2l-4 8l-34-2z', C.orange);
reel({
  title: 'De ober brengt het eten',
  q: 'Wat doet de ober? Wat vindt u daarvan?',
  a: 'De ober *brengt* een bord met vis en groente|naar de gast.|Ik *vind* dat knap,|_want_ hij *moet* de hele dag lopen|en altijd vriendelijk blijven.|Dat *lijkt* me zwaar werk.',
  hint: ['De ober brengt …', 'Ik vind dat …', 'want …'],
  pics: 1,
  see: ['a waiter brings a plate with fish and vegetables to a guest at a table'],
  scenes: [
    (t) => muur('#e9d3c4', '#a9764a') + zet(110, 170, 1, rect(-70, -80, 140, 150, INK, 6) + tekst(0, -28, 'MENU', 40, C.yellow) + ln('M-46 0h92M-46 24h70M-46 46h84', C.paper, 5)) + cut(ln('M560 0v80', INK, 5) + path('M500 130q8-52 60-52t60 52z', C.orange))
      + spiegel(752, 548, 1.12, ding.stoel('#6d3d18')) + spiegel(746, 424, 1.18, wie('vrouw', { hair: HAAR.wit, bril: 1, style: 'bun', shirt: C.blue, pants: C.navy, legs: 'sit', arm: [70, 62] }))
      + zet(590, 552, 1.2, ding.rondetafel()) + zet(560, 398, 1, ding.glas(C.red))
      + zet(290, 556, 1.32, wie('man', { skin: 'c', hair: HAAR.zwart, shirt: C.paper, das: INK, schort: '#3b332c', pants: '#3b332c', step: 12, arm: [96, 0], vast: g(44, -14 + 2 * Math.sin(t * 2.4), 0.92, visbord(t)), arm2: [-40, 84] })),
  ],
});
