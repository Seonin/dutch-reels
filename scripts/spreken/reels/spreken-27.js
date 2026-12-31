const HIJ = { skin: 'a', hair: HAAR.bruin, beard: 1, bril: 1, shirt: C.green };
const kaartje = (t) => g(-27, -282, 1, ln('M0 0q-8 8-6 18', INK, 3) + g(-6, 16, 1, path('M-13 10L0 0l13 10v30h-26z', C.yellow) + circ(0, 11, 2.5, INK, '') + ln('M-6 22h12M-6 30h12', INK, 3), 9 * Math.sin(t * 2.2)));
reel({
  title: 'Een nieuwe bril',
  q: 'Wat doet de man? Waarom doet hij dat?',
  a: 'De man *is* in een brillenwinkel.|Hij *past* een nieuwe bril|en *kijkt* in de spiegel,|_want_ hij *wil* weten of de bril mooi *is*.|Hij *heeft* een bril nodig,|_omdat_ hij niet goed *kan* zien.',
  hint: ['De man past …', 'want …', 'omdat …'],
  pics: 1,
  see: ['a man tries on glasses with a price tag and looks at himself in a mirror in an optician\'s shop'],
  scenes: [
    (t) => muur('#e8e3f0', '#b9a78c') + zet(150, 90, 1, rect(-110, 0, 220, 330, C.paper, 6) + [0, 1, 2, 3].map((r) => [-52, 52].map((x, i) => g(x, 36 + r * 78, 0.92, ding.bril().replaceAll('#eef6f888', [[C.sky, '#f4a9a0'], [C.yellow, C.sky], ['#cfe3cf', C.orange], [C.sky, C.teal]][r][i]))).join('') + rect(-110, 62 + r * 78, 220, 10, C.brown)).join(''))
      + zet(640, 580, 1.2, ding.toonbank(330, '#a987b3'))
      + zet(620, 384, 1, rect(-14, -60, 28, 56, C.brown) + rect(-80, -12, 160, 16, C.brown, 6) + ov(0, -190, 142, 158, C.brown) + ov(0, -190, 122, 138, '#dcebf1') + `<clipPath id="r27"><ellipse cx="0" cy="-190" rx="119" ry="135"/></clipPath><g clip-path="url(#r27)">${flip(10, 330, 1.72, mens({ ...HIJ, arm: 'rust' }) + kaartje(t))}</g>` + ln('M-92-240l44-48M-88-206l26-28', '#fff', 8))
      + zet(356, 572, 1.36, mens({ ...HIJ, arm: [48, -43 + 1.5 * Math.sin(t * 2.2)] }) + kaartje(t)),
  ],
});
