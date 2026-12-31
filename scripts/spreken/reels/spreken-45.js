reel({
  title: 'Een rode winterjas',
  q: 'Wat doet de vrouw? Wat vindt u daarvan?',
  a: 'De vrouw *past* een rode winterjas|voor de spiegel.|Ik *vind* dat goed,|_want_ dan *kan* ze zien|of de jas mooi *is*|en of ze de goede maat *heeft*.',
  hint: ['De vrouw past …', 'Ik vind dat …', 'want …'],
  pics: 1,
  see: ['a woman tries on a red winter coat in front of the mirror in a shop'],
  scenes: [
    (t) => { const s = Math.sin(t * 1.4), zij = wie('vrouw3', { style: 'bun', jas: C.red, pants: '#57504a', mouth: 'smile', arm: [[14, 24], [48, 62], [20 + 3 * s, 30 + 2 * s]], arm2: [-58 - 6 * s, 88 - 3 * s], step: 3 }) + rect(-34, -214, 68, 24, '#8c6239', 12);
      return decor.kledingwinkel(t)
        + zet(640, 540, 1.24, ding.spiegel(g(0, 0, 1, flip(4, -24, 0.98, zij)), 'sp45'))
        + zet(330, 570, 1.38, zij); },
  ],
});
