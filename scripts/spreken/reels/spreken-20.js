reel({
  title: 'Hoe vaak naar de huisarts?',
  q: 'Ik ga bijna nooit naar de huisarts. Hoe vaak gaat u naar de huisarts? Vertel ook waarom.',
  a: 'Ik *ga* ongeveer twee keer per jaar|naar de huisarts,|_want_ ik *ben* meestal gezond.',
  hint: ['Ik ga … keer per jaar …', 'want …'],
  pics: 0,
  see: ['the family doctor listens to the heart of a healthy man'],
  scenes: [
    (t, p) => decor.praktijk(t)
      + zet(270, 566, 1.36, ding.onderzoekbank(250))
      + zet(262, 426, 1.2, mens({ skin: 'a', hair: HAAR.rood, beard: 1, shirt: C.yellow, legs: 'sit', arm: [36, 98], arm2: [-40, 100], mouth: p(2) > 0 ? 'lach' : 'smile' }))
      + spiegel(446, 566, 1.3, wie('vrouw4', { hair: C.teal, shirt: C.paper, jas: C.paper, pants: C.navy, arm: [92, 34 + 1.5 * Math.sin(t * 2)], arm2: [-32, 112] }) + ln('M-24-200Q2-182 26-204', INK, 7) + ln('M-24-200C-26-110 70-90 104-172', INK, 7) + circ(105, -182 + 1.5 * Math.sin(t * 2), 11, C.grey))
      + zet(706, 566, 1.15, ding.bureau(214)) + zet(704, 420, 1.05, ding.scherm())
      + pop(p(2), 548, 130, g(0, 0, 1.5 + 0.06 * Math.sin(t * 5), heart(C.red)) + g(44, 26, 0.72, vink), 1.1),
  ],
});
