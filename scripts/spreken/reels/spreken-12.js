reel({
  title: 'Uw lievelingsdier',
  q: 'Ik vind honden heel leuk. Welk dier vindt u leuk? Vertel ook waarom.',
  a: 'Ik *vind* katten leuk,|_want_ ze *zijn* rustig en lief.|Ik *heb* zelf een kat.|_Als_ ik *thuiskom*, *ligt* ze altijd|op de bank te slapen.',
  hint: ['Ik vind … leuk, want …', 'Ik heb …'],
  pics: 0,
  see: ['a cat sleeps on the sofa, her owner comes home'],
  scenes: [
    (t, p) => muur('#f0e0cf', '#c08a55') + ding.deur(118, 478, 1.24, C.teal, 1) + zet(560, 150, 1, rect(-80, -56, 160, 112, C.paper) + path('M-78 54q40-70 80-20q30-40 76 20z', C.teal) + circ(36, -20, 15, C.yellow))
      + zet(590, 530, 1.2, ding.bank(C.blue, 330)) + zet(580, 470, 1.16, ding.katslaapt(t))
      + [0, 1, 2].map((i) => { const u = (t * 0.25 + i / 3) % 1; return `<g opacity="${Math.min(1, 4 * u, 4 * (1 - u)).toFixed(2)}">${tekst(496 - 30 * u, 380 - 120 * u, 'z', 34 + 26 * u, C.navy)}</g>`; }).join('')
      + zet(258, 556, 1.28, wie('vrouw', { jas: C.orange, sjaal: C.teal, arm: 'rust', arm2: [-38, 108], vast2: g(0, 100, 0.9, ding.tas()), mouth: 'lach' }))
      + pop(p(1), 372, 170, heart(), 0.9 + 0.05 * Math.sin(t * 3)),
  ],
});
