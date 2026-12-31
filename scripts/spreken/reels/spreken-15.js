reel({
  title: 'Uw verzekeringen',
  q: 'Ik heb een inboedelverzekering. Welke verzekeringen heeft u? Vertel ook waarom.',
  a: 'Ik *heb* een autoverzekering en een zorgverzekering,|_want_ die *zijn* allebei verplicht in Nederland.|Ik *heb* ook een reisverzekering,|_want_ ik *ga* vaak naar het buitenland.|_Als_ mijn koffer kwijt *is*,|*krijg* ik geld terug.',
  hint: ['Ik heb een …verzekering', 'want …'],
  pics: 0,
  see: ['a man holds one big umbrella over his car, a first aid box and a suitcase, it rains'],
  scenes: [
    (t, p) => flat(0, 0, 860, 620, '#b7c7d3') + flat(0, 470, 860, 150, '#98a58c') + ln('M0 470H860')
      + [...Array(90)].map((_, i) => { const x = (i * 137.5) % 860, y = (i * 211.7 + t * 190) % 660 - 30; return x > 72 && x < 792 && y > 150 ? '' : ln(`M${x.toFixed(1)} ${y.toFixed(1)}l-5 24`, '#5f86a6', 5); }).join('')
      + zet(180, 60, 1.2, cloud('#e3e6ea')) + zet(660, 54, 1.3, cloud('#e3e6ea'))
      + g(21, 7, 0.95, cut(ln('M430 200V440q0 20 20 20t20-18', INK, 14) + path('M80 232Q110 82 430 78Q750 82 780 232q-58-42-116 0q-58-42-117 0q-58-42-117 0q-58-42-117 0q-58-42-117 0q-58-42-116 0z', C.orange) + path('M313 232Q330 110 430 78Q530 110 547 232q-58-42-117 0q-58-42-117 0z', C.yellow) + ln('M430 78V60', INK, 10))
      + zet(196, 556, 0.76, ding.auto(C.blue))
      + zet(622, 558, 1.3, ding.koffer(C.red))
      + zet(738, 558, 1, ln('M-22-96v-20h44v20', INK, 8) + rect(-54, -98, 108, 98, C.paper, 10) + path('M-13-80h26v18h18v26h-18v18h-26v-18h-18v-26h18z', C.green))
      + zet(366, 564, 1.04, mens({ skin: 'a', hair: HAAR.blond, bril: 1, shirt: C.teal, pants: '#57504a', arm: [61, 56 + 0.8 * Math.sin(t * 2)], arm2: [-34, 112], mouth: p(5) > 0 ? 'lach' : 'smile' }))
      + pop(p(5), 628, 316, ding.geld('€ 50'), 1.45, -5)),
  ],
});
