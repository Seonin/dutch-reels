reel({
  title: 'Sleutels kwijt',
  q: 'Ik ben vaak mijn sleutels kwijt. Wat doet u als u uw sleutels kwijt bent? Vertel ook waarom.',
  a: '_Als_ ik mijn sleutels kwijt *ben*,|*zoek* ik _eerst_ in mijn tas en in mijn jas.|_Daarna_ *bel* ik een vriendin van mij,|_want_ zij *heeft* mijn reservesleutels.|Zij *woont* dichtbij,|_dus_ ik *kan* snel weer naar binnen.',
  hint: ['Als ik …, zoek ik …', 'Daarna …', 'want …'],
  pics: 0,
  see: ['a woman looks in her bag at the front door, a cloud with keys above her'],
  scenes: [
    (t, p) => flat(0, 0, 860, 620, '#cf9068') + [0, 1, 2, 3, 4, 5, 6, 7].map((r) => ln([0, 1, 2, 3].map((i) => `M${20 + i * 240 + (r % 2) * 120} ${50 + r * 58}h70`).join(''), '#b87550', 7)).join('') + flat(0, 490, 860, 130, '#c4bba9') + ln('M0 490H860')
      + zet(705, 516, 1, rect(-150, -14, 300, 28, '#a9a08f', 4)) + ding.deur(705, 504, 1.26, C.green) + zet(560, 310, 1, rect(-30, -26, 60, 52, C.navy, 6) + tekst(0, 13, '12', 36, '#fff'))
      + denkwolk(1, 468, 170, g(0, -34, 1.2, ding.sleutels(), 5 * Math.sin(t * 2)), 1.04)
      + zet(245, 556, 1.3, ln('M66-122q-4-52 22-62q26 8 24 62', INK, 9) + wie('vrouw2', { jas: C.red, sjaal: C.yellow, mouth: 'flat', brow: -1, arm2: [88, 32], arm: [76 + 5 * Math.sin(t * 4), 98 + 7 * Math.sin(t * 3)] }) + path('M36-126h108l8 84q0 12-12 12H40q-12 0-12-12z', '#7a4a2a') + rect(76, -106, 28, 18, C.yellow, 3)),
  ],
});
