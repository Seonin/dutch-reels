reel({
  title: 'Een pakketje',
  q: 'Wat doet de man? Wat vindt u daarvan?',
  a: 'De bezorger *brengt* een pakketje naar een vrouw.|Ik *vind* dat handig,|_want_ ik *hoef* niet naar de winkel te gaan.|Ik *bestel* vaak kleding online,|_omdat_ ik overdag *moet* werken.',
  hint: ['De bezorger …', 'Ik vind dat …', 'want …'],
  pics: 1,
  see: ['a delivery man gives a parcel to a woman at her front door, his van stands in the street'],
  scenes: [
    (t) => buiten(C.sky, '#8dbb73', 330) + wolk(150, 100, 0.8, t) + cut(boom(60, 350, 0.9)) + flat(0, 380, 860, 240, '#c4bba9') + flat(0, 380, 860, 60, '#8f9395')
      + zet(176, 430, 1, path('M-170-30v-150q0-16 16-16h196v166z', C.yellow) + path('M42-150h52l44 60q22 4 22 24v36H42z', C.yellow) + path('M58-134h30l32 44H58z', C.sky) + rect(-140, -148, 120, 70, C.paper, 5) + g(-80, -102, 0.62, doos(70, 40)) + band(-100, -24, 0.8) + band(92, -24, 0.8))
      + zet(690, 470, 1, rect(-170, -480, 360, 480, '#a9603f', 0) + [...Array(9)].map((_, r) => [...Array(5)].map((_, i) => ln(`M${-150 + i * 76 + (r % 2) * 34} ${-450 + r * 52}h34`, '#8a4a2f', 5)).join('')).join('') + rect(-92, -396, 196, 396, C.paper, 3) + rect(-74, -378, 160, 378, '#f0d9a8', 2) + path('M86-378l62 20v372l-62-14z', C.blue) + circ(134, -170, 8, C.yellow) + rect(-146, -300, 36, 40, C.paper, 4) + tekst(-128, -270, '8', 30))
      + zet(690, 492, 1, rect(-130, -16, 260, 24, '#d9d9d5', 3))
      + spiegel(700, 486, 1.18, wie('vrouw2', { shirt: '#a987b3', rok: C.navy, pants: SK.b, arm: 'geef', arm2: 'geef', mouth: 'lach' }))
      + zet(404, 552, 1.3, wie('man3', { hoed: 'pet', kleur: C.red, shirt: C.red, pants: '#57504a', arm: [96, 20], arm2: [86, 26], vast: g(8, -10 + 3 * Math.sin(t * 2.4), 1.05, ding.pakje()) })),
  ],
});
