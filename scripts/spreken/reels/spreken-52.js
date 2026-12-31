reel({
  title: 'Oma en haar kleinkind',
  q: 'Wat doet de oma? Wat vindt u daarvan?',
  a: 'De oma *leest* een boek voor aan haar kleinkind.|Het kindje *zit* op haar schoot|en *kijkt* naar de plaatjes.|Ik *vind* dat gezellig,|_want_ ze *zijn* samen.|Het *is* ook goed voor het kind,|_want_ zo *leert* het nieuwe woorden.',
  hint: ['De oma …', 'Het kindje …', 'Ik vind dat …, want …'],
  pics: 1,
  see: ['a grandmother reads a book, her grandchild sits on her lap'],
  scenes: [
    (t) => {
      const wijs = 3 * Math.sin(t * 2), paars = '#a987b3';
      const boek = path('M-66-36Q-32-52 0-34Q32-52 66-36V40Q32 24 0 42Q-32 24-66 40z', C.red) + path('M-58-40Q-28-54 0-37Q28-54 58-40V30Q28 16 0 34Q-28 16-58 30z', C.paper) + ln('M0-37v70', INK, 4)
        + circ(-40, -24, 8, C.yellow, `stroke="${INK}" stroke-width="3"`) + path('M-50 18q10-28 22-12q10-14 18 10q-18-4-40 2z', C.green, `stroke="${INK}" stroke-width="3"`) + g(30, 14, 0.3, ding.eend());
      const klein = (b) => g(76, -22, 0.84, b), punt = [[14, 24], [14, 25], [14, 26]];
      return muur('#e7cfc4', '#a9764a') + path('M676 204L560 480H880V360L784 204z', '#fbe9ad99', '') + zet(505, 150, 1, rect(-80, -70, 160, 140, C.paper) + g(-34, 6, 0.8, bloem(C.orange)) + g(34, -8, 0.8, bloem('#e58fb0')) + ln('M-34 32v24M34 18v38', C.green, 6))
        + zet(730, 540, 1.32, ln('M0 0v-250M-40 0h80', INK, 9) + path('M-34-310h68l28 66h-124z', C.yellow)) + cut(ov(390, 566, 330, 30, '#c4673f'))
        + zet(280, 566, 1.42, ln('M-80 0v-10M34 0v-10', INK, 14) + path('M-96-14v-196q0-34 34-34h24q26 0 26 30v110h60q12 0 12 12v78z', C.teal)
          + g(0, -100, 1, wie('oma', { legs: 'sit', shirt: paars, rok: C.navy, mouth: praat(t), arm: punt, arm2: [100, 48] })
            + klein(wie('jongen', { legs: 'sit', style: 'curl', shirt: C.yellow, pants: C.green, schoen: C.paper, mouth: 'lach', arm: punt, arm2: [30, 60] }))
            + g(154, -60, 0.96, boek, -5)
            + klein(g(0, 0, 0.66, limb([[14, -94], [46, -62], [88 + wijs, -58]], SK.c, 17) + limb([[14, -94], [30, -78]], C.yellow, 20) + circ(88 + wijs, -58, 13, SK.c)))
            + limb([[14, -94], [36, -36], [104, -30]], SK.a, 17) + limb([[14, -94], [26, -62]], paars, 20) + circ(104, -30, 13, SK.a))
          + path('M-54-84h70q16 0 16 18v52h-86z', '#4c7d73'));
    },
  ],
});
