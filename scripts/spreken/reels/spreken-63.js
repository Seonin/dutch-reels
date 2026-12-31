reel({
  title: 'Uw pakket',
  q: 'Waar krijgt u uw pakket liever: thuis of bij een afhaalpunt? Vertel ook waarom.',
  a: 'Ik *krijg* mijn pakket liever thuis,|_want_ dan *hoef* ik niet naar het afhaalpunt te gaan.|Vooral grote pakketten *zijn* zwaar,|en ik *heb* geen auto.|Ik *werk* vaak thuis,|_dus_ ik *kan* zelf de deur opendoen voor de bezorger.',
  hint: ['Ik krijg …', 'want …', 'dus …'],
  pics: 2, kies: 1,
  see: ['a parcel is delivered at home', 'people in a queue at a pick-up point'],
  scenes: [
    (t) => muur('#efe2d3', '#b98a5a') + zet(700, 190, 1, rect(-80, -60, 160, 120, C.paper) + circ(-30, -20, 15, C.yellow) + path('M-70 50q40-60 80-20q30-30 60 20z', C.green)) + ding.deur(300, 478, 1.24, C.teal, 1)
      + zet(330, 540, 1.1, wie('vrouw', { arm: 'geef', mouth: 'lach' }))
      + spiegel(560, 552, 1.14, wie('man2', { hoed: 'pet', kleur: C.orange, shirt: C.orange, arm: 'geef', arm2: 'geef', vast: g(6, -6 + 3 * Math.sin(t * 3), 1.1, ding.pakje()) })),
    (t) => decor.winkel(t)
      + zet(640, 520, 1, ding.toonbank(300)) + zet(700, 356, 0.8, ding.pakje()) + zet(590, 362, 0.62, ding.pakje())
      + [['man3', 0], ['vrouw2', 1], ['opa', 2], ['vrouw3', 3]].map(([n, i]) => zet(90 + i * 122, 560, 0.98, wie(n, { arm: i === 1 ? 'kijk' : 'rust', vast: i === 1 ? ding.telefoon() : '', mouth: 'flat', brow: i % 2, step: 3 * Math.sin(t * 2 + i) }))).join('')
      + zet(430, 66, 0.8, ding.klok(17, 30)),
  ],
});
