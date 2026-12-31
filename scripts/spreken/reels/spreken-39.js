reel({
  title: 'Samen sporten',
  q: 'Deze mensen sporten. Wat doen ze? Vertel ook welke sport u doet.',
  a: 'De mensen *sporten* samen in een groep.|Een vrouw *is* de trainer|en zij *geeft* les.|Ik *speel* drie keer per week voetbal|met mijn vrienden in het park.|Dat *vind* ik leuk,|_want_ het *is* gezellig en ik *blijf* fit.',
  hint: ['De mensen …', 'Ik speel …', 'Dat vind ik …'],
  pics: 1,
  see: ['a group in a gym does exercises together, a woman is the trainer'],
  scenes: [
    (t) => { const k = 0.5 + 0.5 * Math.sin(t * 2.4), halter = ln('M-22 0h44', INK, 10) + rect(-34, -16, 13, 32, C.blue, 4) + rect(21, -16, 13, 32, C.blue, 4), hup = { arm: [72 - 18 * k, 48 - 62 * k], vast: halter, arm2: [[-16, 24], [-52, 66], [-26, 100]], step: 11 };
      return muur('#dfe7ee', '#d9a866', 430) + ln('M0 500L860 470M0 590L860 560', '#c08d4e', 5)
        + [0, 1].map((n) => zet(470 + n * 220, 424, 1, rect(-90, -350, 180, 350, '#e9c48c', 4) + [0, 1, 2, 3, 4, 5].map((i) => ln(`M-90 ${-310 + i * 54}h180`, INK, 13) + ln(`M-90 ${-310 + i * 54}h180`, C.brown, 6)).join(''))).join('')
        + spiegel(520, 464, 1, wie('man3', { ...hup, shirt: C.navy, pants: '#57504a' })) + spiegel(700, 464, 1, wie('opa', { ...hup, shirt: C.paper, pants: C.teal }))
        + spiegel(440, 536, 1.1, wie('vrouw2', { ...hup, shirt: C.red, pants: '#57504a' })) + spiegel(610, 536, 1.1, wie('man2', { ...hup, shirt: C.green })) + spiegel(772, 536, 1.1, wie('vrouw4', { ...hup, shirt: C.yellow }))
        + zet(150, 540, 1.3, wie('vrouw3', { ...hup, skin: 'a', hair: HAAR.blond, shirt: C.orange, pants: INK, schoen: C.paper, mouth: 'lach' }) + ln('M-14-214q14 60 30 62q8-20 0-62', INK, 4) + circ(14, -150, 9, C.yellow)); },
  ],
});
