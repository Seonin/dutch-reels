reel({
  title: 'Een prik',
  q: 'Wat gebeurt er? Hoe voelt het kind zich?',
  a: 'Het meisje *zit* bij haar vader op schoot.|De verpleegkundige *geeft* haar een prik in haar arm.|Ze *voelt* zich een beetje bang,|_want_ de prik *doet* pijn.|_Maar_ haar vader *houdt* haar vast.',
  hint: ['Het kind krijgt …', 'Het voelt zich …', 'want …'],
  pics: 1,
  see: ['a girl on her father\'s lap gets an injection in the arm from a nurse'],
  scenes: [
    (t) => decor.praktijk(t)
      + zet(200, 562, 1.3, ding.stoel(C.brown))
      + zet(200, 418, 1.36, wie('man3', { legs: 'sit', arm: [[14, 24], [14, 24.1], [14, 24.2]] })
        + g(76, -25, 1.06, wie('meisje', { skin: 'c', hair: HAAR.zwart, legs: 'sit', shirt: C.yellow, pants: C.red, mouth: 'sad', brow: -1, arm: [[14, 24], [44, 60], [84, 72]] }))
        + limb([[14, -94], [36, -44], [86, -42 + Math.sin(t * 2)]], SK.c, 17) + limb([[14, -94], [25, -69]], C.teal, 20) + circ(86, -42 + Math.sin(t * 2), 13, SK.c))
      + spiegel(572, 556, 1.24, wie('vrouw', { style: 'bun', shirt: C.paper, pants: C.sky, want: C.sky, arm: [99, -14], vast: g(4, 0, 1.15, ding.spuit(), 26) })),
  ],
});
