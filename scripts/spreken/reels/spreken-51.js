reel({
  title: 'Een oude typemachine',
  q: 'Wat doet de vrouw? Wat vindt u daarvan?',
  a: 'De vrouw *zit* aan een bureau in de bibliotheek.|Ze *typt* een brief op een oude typemachine.|Ik *vind* dat bijzonder,|_want_ de meeste mensen *gebruiken* nu een laptop.',
  hint: ['De vrouw …', 'Ze …', 'Ik vind dat …, want …'],
  say: { laptop: 'leptop' },
  pics: 1,
  see: ['a woman types a letter on an old typewriter in the library'],
  scenes: [
    (t) => {
      const k = 8 * Math.sin(t * 0.8), tik = (n) => 4 * Math.max(0, Math.sin(t * 8 + n));
      const machine = g(k, 0, 1, rect(8, -214, 82, 112, C.paper, 3) + ln('M22-194h54M22-178h44M22-162h54M22-146h36', INK, 4) + rect(-14, -116, 126, 24, INK, 10) + circ(-20, -104, 11, C.grey) + circ(118, -104, 11, C.grey))
        + path('M-96 0v-16L-14-58L4-96H96q12 0 12 14V0z', C.teal) + rect(22, -78, 66, 26, '#467a70', 4) + ln('M34-65h42', C.yellow, 5)
        + [0, 1, 2, 3].map((i) => ln(`M${-82 + i * 22} ${-22 - i * 11}v-10`, INK, 4) + ov(-82 + i * 22, -35 - i * 11, 9, 5, C.paper)).join('');
      return muur('#ead9c0', '#a9764a', 470) + [120, 372, 624, 876].map((x) => zet(x, 474, 1.13, ding.boekenkast())).join('') + flat(0, 0, 860, 470, '#ead9c070')
        + zet(222, 566, 1.2, ding.stoel('#8c6239')) + zet(226, 432, 1.38, wie('vrouw4', { legs: 'sit', bril: 1, hair: C.red, shirt: C.paper, pants: C.navy, arm: [100, 58 - tik(0)], arm2: [88, 60 - tik(3)] }))
        + zet(590, 566, 1, rect(-228, -174, 456, 24, '#c98c5c', 5) + rect(96, -150, 116, 150, '#c98c5c', 4) + ln('M96-76h116') + circ(154, -112, 6, INK) + circ(154, -38, 6, INK) + ln('M-208-148V0', INK, 20) + ln('M-208-148V0', '#c98c5c', 11))
        + zet(748, 392, 1, rect(-34, -10, 68, 12, C.yellow, 5) + ln('M0-10v-78', INK, 13) + ln('M0-10v-78', C.yellow, 5) + path('M-62-84q0-46 62-46t62 46z', C.green))
        + zet(482, 392, 1.2, machine);
    },
  ],
});
