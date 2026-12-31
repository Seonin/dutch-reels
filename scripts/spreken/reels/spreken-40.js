reel({
  title: 'Een man kookt',
  q: 'Deze man kookt in de keuken. Kookt u graag? Vertel ook wat u kookt.',
  a: 'Ja, ik *kook* graag,|_want_ het *is* ontspannend na het werk.|Ik *kook* ongeveer drie keer per week.|Het liefst *maak* ik pasta met kip en pesto,|_want_ dat *is* snel klaar|en iedereen *vindt* het lekker.',
  hint: ['Ja, ik kook graag, want …', 'Nee, …', 'Ik maak …'],
  pics: 1,
  see: ['a man with an apron stirs in a pan on the stove'],
  scenes: [
    (t) => { const x = 7 * Math.sin(t * 2.4);
      return decor.keuken(t) + zet(540, 524, 1.02, ding.fornuis())
        + zet(770, 346, 1, rect(-68, -10, 140, 14, '#d9b184', 5) + circ(-40, -30, 21, C.red) + ln('M-40-50q2-8 8-12', C.green, 7) + circ(4, -28, 19, C.red) + ln('M4-46q2-8 8-12', C.green, 7) + path('M34-12q2-40 30-40q10 24-6 40z', C.green))
        + zet(330, 560, 1.32, wie('man2', { beard: 1, shirt: C.paper, schort: C.orange, arm: [88 + x, -6], vast: ln('M-6-26L44 44', INK, 17) + ln('M-6-26L44 44', '#d9a866', 9) }))
        + zet(540, 338, 1.25, [0, 1, 2].map((i) => ln(`M${-34 + i * 34} ${-58 + 4 * Math.sin(t * 3 + i)}q-10-14 0-28t0-26`, '#fff', 7)).join('') + circ(-34, -38, 13, C.red) + circ(-8, -42, 14, '#e9c48c') + circ(18, -40, 12, C.green) + circ(40, -36, 12, C.red) + ln('M66-28l58-18', INK, 15) + path('M-72-38h144l-12 38h-120z', '#57504a')); },
  ],
});
