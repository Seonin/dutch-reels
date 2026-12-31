reel({
  title: 'Bezoek voor een oude man',
  q: 'Wat doet de vrouw? Wat vindt u daarvan?',
  a: 'De vrouw *leest* een boek voor|aan een oude man.|Misschien *doet* ze vrijwilligerswerk.|Ik *vind* dat heel lief van haar,|_want_ de man *is* misschien alleen|en zo *heeft* hij gezelschap.',
  hint: ['De vrouw …', 'Ik vind dat …', 'want …'],
  pics: 1,
  see: ['a woman reads a book to an old man in an armchair'],
  scenes: [
    (t) => muur('#e3dcea', '#b98a5a', 470) + raam(150, 160, 170, 160) + zet(430, 150, 1, rect(-62, -52, 124, 104, C.paper) + circ(0, -12, 20, SK.a) + path('M-34 48q4-40 34-40t34 40z', C.teal))
      + zet(790, 500, 1.25, ding.lamp())
      + zet(0, -18, 1, rect(612, 530, 18, 30, C.brown) + rect(738, 530, 18, 30, C.brown) + rect(692, 226, 76, 316, C.green, 36) + rect(596, 424, 172, 118, C.green, 16))
      + spiegel(660, 410, 1.34, wie('opa', { legs: 'sit', shirt: C.blue, arm: [46, 62], arm2: [40, 84], mouth: 'smile' }) + path('M-20-34h90q18 2 20 24l4 66h-60l-4-34h-50z', C.red) + ln('M-14-12h92M44 22h44', C.yellow, 5))
      + zet(0, -18, 1, rect(606, 390, 154, 152, '#4d8a3b', 14) + rect(592, 374, 172, 36, C.green, 18))
      + zet(210, 538, 1.34, ding.stoel(C.orange))
      + zet(200, 402, 1.34, wie('vrouw2', { legs: 'sit', shirt: C.yellow, mouth: praat(t * 0.7), arm: [70, 44], arm2: [78, 40], vast: g(24, -22 + 1.5 * Math.sin(t * 2), 0.82, ding.openboek(C.red), -8) })),
  ],
});
