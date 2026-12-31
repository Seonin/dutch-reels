reel({
  title: 'Een jongen bij de tandarts',
  q: 'Wat doet de tandarts? Wat vindt u daarvan?',
  a: 'De tandarts *controleert* de tanden en kiezen|van een jongen.|Ik *vind* dat goed,|_want_ zo *vindt* ze problemen op tijd.|Kinderen *moeten* twee keer per jaar|naar de tandarts gaan.',
  hint: ['De tandarts controleert …', 'Ik vind dat …', 'want …'],
  pics: 1,
  see: ['a dentist with a small mirror checks the teeth of a boy who lies in the chair'],
  scenes: [
    (t) => { const w = 3 * Math.sin(t * 2), arm = [[502, 307], [462, 346], [406 + w, 282]];
      return muur('#d7e8ee', '#b9c6c4', 480) + zet(120, 150, 1, rect(-70, -70, 140, 140, C.paper, 8) + path('M-40-30q14-22 40-8q26-14 40 8q10 24-10 48q-6 40-16 38q-8-4-14-34q-6 30-14 34q-10 2-16-38q-20-24-10-48z', '#fff'))
        + zet(690, 200, 1, rect(-80, -90, 160, 16, C.brown, 3) + rect(-60, -140, 34, 50, C.orange, 4) + rect(-14, -130, 34, 40, C.blue, 4) + rect(32, -146, 30, 56, C.green, 10))
        + spiegel(520, 560, 1.32, wie('vrouw', { skin: 'b', hair: HAAR.zwart, style: 'bun', bril: 1, jas: '#fff', arm: [[14, 24], [14, 25]], arm2: [-30, 112] }))
        + zet(400, 566, 1, rect(-26, -100, 52, 90, C.grey, 4) + rect(-110, -16, 220, 18, INK, 8) + `<g transform="translate(20 -130)">${path('M-196-150q-20-14-4-34q16-16 36 0L-18-20h110q18 0 26 14l66 96q8 20-12 26q-14 2-22-8L88 34H-30q-22 0-36-16z', C.teal)}</g>`)
        + cut(`<g transform="translate(398 420) rotate(-42) scale(1.36)">${wie('jongen', { hair: HAAR.blond, skin: 'a', shirt: C.red, legs: 'sit', mouth: 'lach', arm: [40, 88] })}</g>`)
        + cut(ln(`M${406 + w} 282L${340 + w} 291`, INK, 9) + circ(334 + w, 292, 10, '#dcebf1') + limb(arm, '#fff', 26) + circ(406 + w, 282, 17, '#8fc1d6')); },
  ],
});
