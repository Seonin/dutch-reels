// The same man in the supermarket: a basket with three things, or a trolley that is full.
const hij = { skin: 'b', hair: HAAR.grijs, style: 'short', beard: 1, bril: 1, shirt: C.blue, pants: '#57504a' };
const melk = rect(-18, -74, 36, 74, C.paper, 3) + path('M-18-74l8-18h20l8 18z', C.sky) + rect(-18, -50, 36, 20, C.blue, 0);
const fles = (f) => rect(-13, -58, 26, 58, f, 7) + rect(-6, -80, 12, 24, f, 3) + rect(-13, -42, 26, 20, C.paper, 0);
const licht = flat(0, 0, 860, 458, '#ece4d4a0');
reel({
  title: 'Mandje of winkelwagen?',
  q: 'Wat neemt u in de supermarkt: een mandje of een winkelwagen? Vertel ook waarom.',
  a: 'Ik *neem* een mandje,|_want_ ik *koop* meestal maar een paar dingen.|Ik *doe* vaak boodschappen na mijn werk,|en een mandje *is* makkelijk.',
  hint: ['Ik neem …', 'want …', 'Ik doe …'],
  pics: 2, kies: 1,
  see: ['a man with a shopping basket with a few things', 'the same man with a full shopping trolley'],
  scenes: [
    (t) => decor.winkel(t) + licht
      + zet(330, 570, 1.4, wie('man', { ...hij, arm: [88, 30], vast: g(0, 0, 1, g(0, 112, 1.36, g(38, -24, 0.86, melk) + g(-34, -40, 0.95, ding.appel()) + g(0, -38, 0.62, ding.brood(), -14) + ding.mandje()), 3 * Math.sin(t * 1.8)) })),
    (t) => decor.winkel(t) + licht
      + zet(350, 566, 1.5, g(-62, -120, 1, fles(C.green)) + g(-34, -124, 1, melk) + g(-2, -128, 1, fles(C.orange)) + g(48, -122, 1, melk) + circ(-56, -146, 21, C.red) + g(-8, -152, 0.8, ding.brood()) + circ(42, -146, 20, C.yellow) + circ(10, -146, 17, C.green) + ding.winkelwagen(0))
      + spiegel(612, 570, 1.34, wie('man', { ...hij, loop: t * 0.8, arm: [82, 20], arm2: [70, 26] })),
  ],
});
