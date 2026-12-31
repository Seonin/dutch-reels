reel({
  title: 'Naar de kapper',
  q: 'Gaat u naar de kapper? Vertel hoe vaak en hoe u dat vindt.',
  a: 'Ja, ik *ga* twee keer per maand naar de kapper,|_want_ ik *heb* lang haar.|Ik *vind* het heel fijn,|_omdat_ ik daar rustig *kan* zitten|en de kapper altijd vriendelijk *is*.|_Maar_ het *is* wel een beetje duur.',
  hint: ['Ik ga … keer per …', 'Ik vind …', 'omdat …'],
  pics: 0,
  see: ['a woman with long hair sits in the chair at the hairdresser, a friendly hairdresser with scissors stands behind her'],
  scenes: [
    (t, p) => {
      const klant = wie('vrouw3', { legs: 'sit', style: 'short', pants: '#57504a', arm: [30, 60], arm2: [10, 60] })
        + path('M-14-122Q-54-70-46 6L96 10Q92-40 22-122z', '#a9cfe0') + path('M-36-186Q-62-110-50-26q20 12 40 0Q-4-90-12-150z', HAAR.zwart);
      return muur('#f4dcdc', '#c9bfae')
        + zet(712, 470, 0.96, ding.spiegel(flip(20, -90, 0.96, klant), 'sp03')) + zet(712, 500, 1, rect(-110, -40, 220, 20, C.brown, 4) + rect(-70, -96, 28, 56, C.orange, 6) + rect(-34, -84, 26, 44, C.teal, 6))
        + pop(p(5), 520, 112, tag('€ 45', C.navy, '#fff', 46), 1, -4)
        + zet(470, 452, 1.16, rect(-10, 0, 20, 88, C.grey) + rect(-52, 84, 104, 14, INK, 7) + rect(-62, -96, 26, 100, C.red, 10) + rect(-60, -8, 116, 26, C.red, 10) + klant)
        + zet(258, 552, 1.32, wie('man', { hair: HAAR.blond, beard: 1, shirt: INK, schort: C.teal, mouth: p(4) > 0 && p(4) < 3 ? praat(t) : 'smile', arm2: [97, 0], vast2: rect(-4, -10, 44, 12, C.yellow, 2) + ln('M4 2v12M13 2v12M22 2v12M31 2v12', INK, 3),
          arm: [82, 74 + 3 * Math.sin(t * 2.4)], vast: g(8, -2, 1, ln('M0 0L52-14', C.grey, 9) + ln('M0 0L52 14', C.grey, 9) + circ(-14, 11, 11, 'none', `stroke="${C.red}" stroke-width="7"`) + circ(-14, -11, 11, 'none', `stroke="${C.red}" stroke-width="7"`), 4 * Math.sin(t * 5)) }));
    },
  ],
});
