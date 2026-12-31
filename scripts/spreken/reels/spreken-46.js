const fles = () => path('M-12 0v-44q0-12 7-18v-16h10v16q7 6 7 18V0z', C.green) + rect(-12, -34, 24, 16, C.paper, 0);
const prop = () => path('M-24 0l-6-18l14-16l22 2l16 14l-6 18z', C.paper) + ln('M-12-8l8-10l10 6', INK, 3);
reel({
  title: 'Afval in het park',
  q: 'Wat doen de mensen? Wat vindt u daarvan?',
  a: 'De mensen *ruimen* afval op in het park|en ze *stoppen* het in een vuilniszak.|Ik *vind* het heel belangrijk,|_want_ dat *is* goed voor het milieu|en dan *blijft* het park schoon.',
  hint: ['De mensen ruimen …', 'Ik vind het …', 'want …'],
  pics: 1,
  see: ['two people and a child pick up litter in a park and put it in a bin bag'],
  scenes: [
    (t) => { const k = Math.sin(t * 1.8), zak = path('M-50-140q50-16 100 0q-2 14-10 22q34 24 30 118h-140q-4-94 30-118q-8-8-10-22z', '#3d4a45') + ov(0, -141, 50, 13, INK) + ln('M-30-96q-14 30-12 60M24-90q10 20 10 40', '#5d6c66', 6);
      return decor.park(t)
        + zet(70, 540, 1.1, fles(), 78) + zet(656, 562, 1.1, ding.blikje(), 84)
        + zet(165, 552, 1.24, wie('man', { hair: HAAR.grijs, shirt: C.orange, want: C.yellow, arm: [82, 40], arm2: [-36, 110], vast: ln(`M-10-20L${50 + 6 * k} ${134 - 6 * k}`, INK, 14) + ln(`M-10-20L${50 + 6 * k} ${134 - 6 * k}`, C.grey, 7) + g(52 + 6 * k, 146 - 6 * k, 0.9, prop()) }))
        + zet(458, 560, 1.24, zak)
        + spiegel(592, 552, 1.3, wie('vrouw4', { hair: '#a987b3', shirt: C.yellow, want: C.blue, arm2: [62, 82], arm: [90, 6 + 12 * k], vast: g(4, 26, 1.1, ding.blikje(), 10) }))
        + spiegel(750, 566, 1.24, wie('jongen', { skin: 'b', shirt: C.red, arm: [60, 70 + 6 * k], vast: g(0, 40, 1.1, fles()) })); },
  ],
});
