const stoelen = (n, f) => ln(`M-60-100H${(n - 1) * 150 + 60}`, INK, 14) + [...Array(n)].map((_, i) => rect(i * 150 - 58, -226, 20, 128, f, 8) + rect(i * 150 - 56, -116, 118, 20, f, 8)).join('') + ln(`M-30-92V0M${(n - 1) * 150 + 40}-92V0`, INK, 12);
reel({
  title: 'Op het vliegveld',
  q: 'Waar zijn deze mensen? Wat gaan ze doen?',
  a: 'Deze mensen *zijn* op het vliegveld.|Ze *zitten* bij het raam|en *wachten* op hun vlucht.|_Straks_ *stappen* ze in het vliegtuig,|_want_ ze *gaan* op vakantie.|Ze *hebben* hun koffers al ingepakt.',
  hint: ['Deze mensen zijn …', 'Ze wachten …', 'Straks …'],
  pics: 1,
  see: ['a man, a woman and a boy sit with their suitcases at the window of an airport, a plane takes off outside'],
  scenes: [
    (t) => decor.vliegveld(t)
      + `<clipPath id="r24"><rect x="60" y="80" width="740" height="260"/></clipPath><g clip-path="url(#r24)">${zet(500 + 110 * (1 - Math.exp(-t / 40)), 190 - 30 * (1 - Math.exp(-t / 40)), 0.92, ding.vliegtuig(), -9)}</g>` + ln('M300 80v260M560 80v260', C.paper, 14)
      + zet(150, 546, 1.12, stoelen(2, C.blue)) + spiegel(716, 546, 1.12, stoelen(1, C.blue))
      + zet(150, 420, 1.16, wie('man2', { legs: 'sit', shirt: C.orange, arm: 'hou', vast: g(4, -12, 1, ding.telefoon()) }))
      + zet(322, 420, 1.16, wie('vrouw2', { legs: 'sit', shirt: C.yellow, pants: C.teal, mouth: 'lach', arm: 'geef' }))
      + spiegel(716, 420, 1.24, wie('jongen', { legs: 'sit', skin: 'b', arm: [84, -30 + 5 * Math.sin(t * 2.4)], mouth: 'lach' }))
      + zet(500, 566, 1.16, ding.koffer(C.red)) + zet(596, 560, 0.86, ding.koffer(C.teal)),
  ],
});
