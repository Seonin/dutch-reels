reel({
  title: 'Het wiel repareren',
  q: 'Wat doet de man? Wat vindt u daarvan?',
  a: 'De man *repareert* het wiel van zijn fiets.|Ik *vind* dat handig,|_want_ dan *hoeft* hij niet naar de fietsenmaker.|Zo *bespaart* hij geld.',
  hint: ['De man repareert …', 'Ik vind dat …', 'want …'],
  pics: 1,
  see: ['a man kneels at his bike, which stands upside down, and repairs the wheel with a spanner'],
  scenes: [
    (t) => decor.tuin(t)
      + cut(`<g transform="translate(340 266) scale(1.5 -1.5)">${ding.fiets(0.05 * Math.sin(t * 2), C.orange)}</g>`)
      + zet(110, 546, 1.1, rect(-70, -62, 140, 62, C.red, 6) + ln('M-30-62v-26h60v26', INK, 9) + ln('M-70-34h140') + rect(-12, -44, 24, 18, C.yellow, 3))
      + spiegel(655, 546, 1.36, wie('man', { hair: HAAR.rood, beard: 1, legs: 'hurk', arm2: [60, 2], arm: [48, 63], vast: g(0, 0, 1.05, ding.sleutel(), 32 + 7 * Math.sin(t * 2)) })),
  ],
});
