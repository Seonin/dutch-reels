reel({
  title: 'Een groot, druk station',
  q: 'Wat ziet u? Wat vindt u daarvan?',
  a: 'Ik *zie* een vrouw op een groot, druk station.|Ze *heeft* een rugzak en een kopje koffie,|en ze *kijkt* naar het bord met de vertrektijden.|Ik *vind* dat slim,|_want_ dan *weet* ze hoe laat haar trein *gaat*|en *mist* ze hem niet.',
  hint: ['Ik zie …', 'Ze heeft …', 'Ik vind dat …, want …'],
  pics: 1,
  see: ['a woman with a backpack and coffee looks at the board with departure times'],
  scenes: [
    (t) => decor.station(t)
      + cut(g(1300 - ((t * 60) % 1700), 372, 0.9, ding.trein()))
      + zet(560, 196, 0.86, ding.vertrek(t))
      + zet(110, 520, 0.84, wie('man2', { loop: t, vast2: g(0, 78, 0.6, ding.koffer(C.blue)) }))
      + spiegel(770, 524, 0.84, wie('vrouw4', { loop: t + 0.3 })) + spiegel(660, 508, 0.76, wie('man3', { arm: 'bel', vast: ding.telefoon() }))
      + zet(270, 540, 1.04, wie('vrouw', { rug: 1, rugzak: C.orange, arm: [66, 40], vast: ding.kopje(C.paper, t) })),
  ],
});
