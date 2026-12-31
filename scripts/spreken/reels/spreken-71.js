reel({
  title: 'Bij de bakker',
  q: 'Een man is bij de bakker. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ *trekt* de man een nummertje,|_want_ het *is* druk.|_Daarna_ *bestelt* hij een brood|en de bakker *doet* het in een zak.|_Tot slot_ *betaalt* hij met zijn pinpas.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 2, 2, 3],
  see: ['a man takes a number, other people wait', 'the baker puts bread in a bag', 'the man pays with his card'],
  scenes: [
    (t) => muur('#f3e6cf', '#c79a68') + zet(660, 480, 1.15, ding.toonbank(330)) + zet(600, 268, 0.9, ding.brood()) + zet(720, 268, 0.9, ding.brood()) + zet(660, 110, 0.95, tekst(0, 16, 'BAKKER', 62, C.orange))
      + spiegel(90, 548, 0.96, wie('opa', { mouth: 'flat' })) + zet(210, 552, 0.98, wie('vrouw3', { arm: 'heup', mouth: 'flat', step: 3 * Math.sin(t * 2) }))
      + zet(520, 330, 1, rect(-34, -60, 68, 100, C.red, 10) + rect(-20, -34, 40, 12, INK, 3) + rect(-8, 40, 16, 190, C.grey, 3))
      + zet(390, 560, 1.12, wie('man', { arm: [88, 30], vast: g(14, -20 - 5 * Math.sin(t * 2), 1, rect(-24, -34, 52, 48, C.paper, 3) + tekst(2, 0, '34', 30, C.red)) })),
    (t) => muur('#f3e6cf', '#c79a68') + zet(200, 250, 1, rect(-150, -10, 300, 16, C.brown, 3) + g(-80, -34, 0.9, ding.brood()) + g(60, -34, 0.9, ding.brood()))
      + spiegel(560, 520, 1.16, wie('vrouw2', { shirt: C.paper, schort: C.orange, hoed: 'kok', arm: [92, 44], vast: g(6, 10, 1.15, path('M-40-50h80v106h-80z', '#d9b184') + ln('M-40-50l10 10l10-10l10 10l10-10l10 10l10-10l10 10l10-10', INK, 4)) + g(4, -62 + 10 * Math.sin(t * 2.5), 1, ding.brood()), arm2: [78, 0] }))
      + zet(430, 610, 1.4, ding.toonbank(640)) + zet(150, 560, 1.12, wie('man', { arm: 'geef' })),
    (t) => muur('#f3e6cf', '#c79a68') + zet(640, 610, 1.3, ding.toonbank(420)) + zet(700, 396, 1.15, ding.kassa()) + zet(500, 396, 1.5, ding.pinapparaat())
      + zet(250, 580, 1.42, wie('man', { arm: [126 + 5 * Math.sin(t * 3), 10], vast: g(20, -14, 1, ding.pas(C.blue)), arm2: [-30, 116], vast2: g(0, 44, 1, path('M-30-44h60v84h-60z', '#d9b184') + g(0, -52, 0.6, ding.brood())) })),
  ],
});
