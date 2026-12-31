const KLANT = { skin: 'd', hair: HAAR.grijs, beard: 1, bril: 1, shirt: C.green, pants: '#57504a' };
const MONTEUR = { skin: 'a', hair: HAAR.blond, style: 'pony', shirt: C.blue, pants: C.blue, hoed: 'pet', kleur: C.yellow };
const rook = (t, x, y) => [0, 1, 2, 3].map((i) => { const u = (t * 0.22 + i / 4) % 1; return circ(x - 34 * u + 12 * Math.sin(u * 5 + i), y - 190 * u, 4 + 40 * Math.sin(Math.PI * u ** 0.7), '#8d9092'); }).join('');
const draai = (t) => -4 + 9 * Math.sin(t * 2), greep = (t, l) => { const a = draai(t) * Math.PI / 180; return [(690 - 447 - l * Math.cos(a)) / 1.42, (462 + l * Math.sin(a) - 566) / 1.42 + 162]; };   // both hands stay on the wrench
reel({
  title: 'Bij de garage',
  q: 'De auto van een man is kapot. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ *praat* de man met de monteur,|_want_ zijn auto *doet* het niet meer.|_Daarna_ *repareert* de monteur de auto bij het wiel.|_Tot slot_ *betaalt* de man met zijn pinpas.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 2, 3],
  see: ['a man points at his smoking car and talks to the mechanic', 'the mechanic kneels at the wheel with a wrench', 'the man pays the mechanic with his card'],
  scenes: [
    (t) => muur('#dfe6e6', '#a3a7a8') + cut(rect(60, 60, 440, 400, '#c3cdd0', 4) + [0, 1, 2, 3, 4].map((i) => ln(`M60 ${126 + i * 66}h440`, '#8f9b9f', 5)).join(''))
      + cut(rook(t, 440, 310))
      + zet(262, 520, 1.5, path('M96-104l34-86l22 8l-30 84z', '#a82a22') + auto(C.red) + path('M100-103q44 4 58 34l-60-8z', INK))
      + spiegel(762, 556, 1.24, mens({ ...MONTEUR, arm: [54, 64], mouth: 'flat', vast: g(0, 0, 1.2, ding.sleutel()) }))
      + zet(556, 564, 1.24, mens({ ...KLANT, mouth: Math.floor(t * 5) % 2 ? 'talk' : 'flat', arm: [70, 30 + 6 * Math.sin(t * 3)], arm2: [-92, 40] })),
    (t) => muur('#dfe6e6', '#a3a7a8') + zet(676, 100, 1, rect(-130, -64, 260, 124, C.brown, 6) + [-76, 0, 76].map((x, i) => g(x - 4, 16, 0.9 - i * 0.1, ding.sleutel())).join(''))
      + zet(250, 536, 2.05, ln('M0-6V-32M-26-4h52', INK, 12) + auto(C.red))
      + cut(g(447, 462, 1, rect(0, -10, 150, 20, C.grey, 6) + circ(0, 0, 25, C.grey) + circ(0, 0, 9, INK), draai(t)))
      + spiegel(690, 566, 1.42, mens({ ...MONTEUR, legs: 'hurk', arm: greep(t, 130), arm2: greep(t, 92) })),
    (t) => muur('#f0e4cc', '#a3a7a8') + zet(424, 116, 1, tekst(0, 16, 'GARAGE', 64, C.red))
      + zet(210, 560, 1.28, mens({ ...MONTEUR, arm: [100, 44], vast: g(8, 6, 1.35, ding.pinapparaat()) }))
      + zet(200, 620, 1.2, ding.toonbank(440)) + zet(110, 408, 1.1, g(0, -10, 1, ding.sleutels(), 86))
      + spiegel(640, 576, 1.42, mens({ ...KLANT, mouth: 'smile', arm: [112 + 6 * Math.sin(t * 3), 14], vast: g(22, -12, 1.1, ding.pas(C.orange)) })),
  ],
});
