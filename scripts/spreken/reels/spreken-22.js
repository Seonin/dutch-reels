reel({
  title: 'Uw fiets is kapot',
  q: 'Mijn fiets is kapot. Wat doet u als uw fiets kapot is? Vertel ook waarom.',
  a: 'Ik *breng* mijn fiets naar de fietsenmaker,|_want_ ik *kan* hem niet zelf repareren.|Ik *heb* geen gereedschap thuis.|Ik *heb* mijn fiets elke dag nodig,|_dus_ ik *laat* hem snel maken.',
  hint: ['Ik breng …', 'want …', 'dus …'],
  pics: 0,
  see: ['a woman stands with a flat tyre at the bicycle repair shop, the repairer kneels at the wheel'],
  scenes: [
    (t) => muur('#d8cfc0', '#8d8378', 470)
      + g(34, 17, 0.92, zet(470, 114, 1, rect(-206, -40, 412, 80, C.navy, 8) + tekst(0, 17, 'FIETSENMAKER', 48, C.yellow))
      + zet(500, 244, 1, rect(-130, -60, 260, 124, C.brown, 6) + g(-86, 14, 1, ding.sleutel()) + g(-20, 2, 1.1, ding.schaar(), 90) + g(46, 14, 1.1, ding.sleutel()) + ln('M94 44v-50', INK, 11) + rect(72, -34, 44, 28, C.grey, 4))
      + zet(84, 196, 0.95, ding.wiel(0)) + zet(764, 142, 0.85, ding.wiel(3))
      + zet(226, 560, 1.28, wie('vrouw', { jas: C.green, mouth: 'flat', brow: 1, arm: [[14, 24], [52, 56], [98, 50]], arm2: [-32, 112] }))
      + zet(424, 566, 1.32, ding.fiets(0, C.red) + path('M56 4q0-14 26-15q28 8 56 0q26 1 26 15z', '#4a423b'))
      + circ(351.5, 347.5, 16.6, SK.a)
      + spiegel(746, 570, 1.24, mens({ skin: 'd', hair: HAAR.zwart, beard: 1, hoed: 'pet', kleur: C.blue, shirt: C.paper, schort: C.blue, pants: '#57504a', legs: 'hurk', arm: [90, 82], vast: g(4, 0, 1, ding.sleutel(), 82 + 9 * Math.sin(t * 3)), arm2: [60, 96] }))),
  ],
});
