reel({
  title: 'Lezen',
  q: 'Ik lees het liefst ’s avonds in bed. Wanneer leest u? Vertel ook wat u leest.',
  a: 'Ik *lees* het liefst ’s ochtends in mijn slaapkamer,|_want_ dan *is* het nog rustig in huis.|Ik *lees* meestal het nieuws op mijn telefoon.|In het weekend *lees* ik ook een spannend boek.',
  hint: ['Ik lees het liefst …', 'want …', 'Ik lees meestal …'],
  pics: 0,
  see: ['a man sits in bed in the morning and reads the news on his phone, a book lies on the night table'],
  scenes: [
    (t, p) => muur('#f4dfc4', '#a9764a', 490) + g(24, 0, 1, raam(700, 170, 190, 170, '#fbe3b0') + zon(700, 172, t, 30) + ln('M700 88V252M608 170H792') + cut(path('M594 74h46q-6 90-32 190h-14zM806 74h-46q6 90 32 190h14z', C.red) + ln('M584 74H816', INK, 10)))
      + g(26, 0, 0.94, zet(92, 566, 1, rect(-62, -150, 124, 150, C.brown, 6) + rect(-70, -162, 140, 18, '#8c6239', 4) + ln('M-62-76H62') + circ(0, -112, 6, INK) + circ(0, -40, 6, INK)) + zet(92, 402, 1, rect(-60, -40, 120, 40, C.orange, 5) + rect(-46, -31, 108, 22, C.paper, 2) + ln('M-30-20h86', '#b9b09a', 3)) + zet(92, 330, 0.62, circ(-34, -44, 18, C.red) + circ(34, -44, 18, C.red) + ding.klok(7, 0))
      + zet(500, 580, 1.14, ding.bed(null, 560)) + zet(236, 396, 1, rect(-40, -92, 84, 160, '#f4efe0', 28), -10)
      + zet(300, 456, 1.3, mens({ skin: 'b', hair: HAAR.grijs, beard: 1, bril: 1, shirt: '#8fb0c9', legs: 'none', arm: [70, 22 + 1.5 * Math.sin(t * 2)], vast: g(6, -20, 1.25, ding.telefoon(C.paper), 8), arm2: [54, 48] }), -6)
      + zet(0, 0, 1, path('M262 500q-10-64 40-66q90-26 170-24q90 0 130 22q90-4 190 8q22 10 18 62z', C.teal) + ln('M330 452q90-20 170-16M610 446q80 4 150 8', '#477a70', 5))
      + pop(p(2), 496, 196, rect(-86, -112, 172, 210, INK, 20) + rect(-72, -94, 144, 174, C.paper, 6, '') + tekst(0, -58, 'NIEUWS', 30, C.red) + rect(-60, -42, 120, 58, C.sky, 3) + path('M-58 14q30-40 56-10q26-26 58 10z', C.green, '') + ln('M-56 36h112M-56 56h78', '#8c8069', 7), 0.92, 3)),
  ],
});
