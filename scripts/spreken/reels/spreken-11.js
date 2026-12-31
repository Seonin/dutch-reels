reel({
  title: 'Sinterklaas',
  q: 'Wij vieren Sinterklaas met de kinderen. Viert u Sinterklaas? Vertel ook waarom.',
  a: 'Nee, ik *vier* Sinterklaas niet,|_want_ ik *heb* geen kinderen|en het *is* geen traditie in mijn land.|_Maar_ op mijn werk *doen* we wel een spelletje|met kleine cadeautjes en gedichten.|Dat *vind* ik gezellig.',
  hint: ['Ja, ik vier …', 'Nee, ik vier … niet', 'want …'],
  pics: 0,
  see: ['colleagues at work at a table with small presents, one reads a poem'],
  scenes: [
    (t, p) => muur('#f0dfbf', '#a9937a') + cut(slinger(34)) + zet(622, 156, 0.86, rect(-76, -46, 152, 100, C.paper) + [0, 1, 2, 3].map((i) => rect(-56 + i * 30, 30 - i * 16, 20, 14 + i * 16, [C.blue, C.yellow, C.orange, C.green][i], 0, `stroke="${INK}" stroke-width="3"`)).join(''))
      + spiegel(510, 590, 1.24, wie('man2', { shirt: C.teal, mouth: 'lach' }))
      + spiegel(728, 590, 1.3, wie('vrouw4', { hair: C.red, shirt: C.navy, mouth: 'lach', arm: [62, 52], arm2: [58, 60], vast: g(8, -34 + 3 * Math.sin(t * 3), 0.9, ding.cadeau(C.blue, C.paper)) }))
      + zet(190, 590, 1.32, wie('man', { hair: HAAR.rood, beard: 1, shirt: C.paper, mouth: praat(t * 0.7), arm2: [104, 24], arm: [84, 26], vast: g(24, -42, 1.2, ding.papier() + g(18, 32, 0.3, heart()), 3 * Math.sin(t * 1.5)) }))
      + zet(430, 600, 1.36, ding.tafel(520)) + zet(455, 400, 0.95, ding.cadeau(C.red)) + zet(550, 408, 0.75, ding.cadeau(C.green, C.yellow))
      + zet(330, 414, 1, rect(-22, -22, 44, 44, C.paper, 8) + [[-10, -10], [10, 10], [0, 0], [10, -10], [-10, 10]].map(([x, y]) => circ(x, y, 4, INK, '')).join('')),
  ],
});
