reel({
  title: 'Een jongen met een viool',
  q: 'Kijk naar het plaatje. Wat doet deze jongen? En wat vindt u daarvan?',
  a: 'De jongen *staat* buiten|en hij *speelt* viool.|Ik *vind* dat heel knap,|_want_ viool spelen *is* moeilijk|en hij *is* nog jong.|Ik *denk* dat hij elke dag *oefent*.',
  hint: ['De jongen …', 'Ik vind dat …', 'want …'],
  pics: 1,
  see: ['a boy plays the violin outside'],
  scenes: [
    (t) => {
      const huid = SK.b, k = 15 * Math.sin(t * 2.6), h = [60 + k * 0.2, -126 + k];
      const noot = (i) => { const u = (t * 0.22 + i / 3) % 1, x = 560 + i * 64 + 12 * Math.sin(t * 1.4 + i * 2); return `<g opacity="${Math.min(1, 5 * u, 5 * (1 - u))}">${zet(x, 250 - 130 * u, 1.15, ln('M12 0V-58', INK, 7) + path('M12-58q28 8 24 34q-8-16-24-16z', INK) + g(0, 0, 1, ov(0, 0, 15, 11, INK), -18))}</g>`; };
      return buiten('#cfe6ee', '#9cc37c', 420) + wolk(150, 110, 1, t) + huis(730, 430, 0.72, '#c98456', C.teal) + cut(boom(90, 440, 1.6) + boom(560, 432, 0.8)) + flat(0, 500, 860, 120, '#d8ccb4') + flat(0, 500, 860, 8, '#efe7d6')
        + zet(330, 552, 1.9, wie('jongen', { skin: 'b', bril: 1, shirt: C.red, pants: '#57504a', mouth: 'smile', arm: [[14, 24], [14, 25], [14, 26]], arm2: [86, -2] })
          + g(0, 0, 0.66, g(50, -204, 0.86, ding.viool(), -7) + circ(106, -211, 13, huid)
            + ln(`M${h[0] - 2} ${h[1] + 10}l38-190`, INK, 13) + ln(`M${h[0] - 2} ${h[1] + 10}l38-190`, C.paper, 5)
            + limb([[14, -192], [6, -140], h], huid, 17) + limb([[14, -192], [10, -164]], C.red, 20) + circ(...h, 13, huid)))
        + [0, 1, 2].map(noot).join('');
    },
  ],
});
