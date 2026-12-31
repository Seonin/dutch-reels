const wortel = path('M-9-6h18l-7 52h-4z', C.orange) + ln('M0-6q-10-14-14-20M0-6v-26M0-6q10-14 14-20', C.green, 7);
const sla = circ(-16, 0, 20, C.green) + circ(16, 0, 20, C.green) + circ(0, -14, 22, '#8dbb73') + ln('M0-22v26', '#5d9f49', 4);
const rek = rect(-220, -400, 440, 400, '#8c6239', 6) + [0, 1, 2].map((r) => flat(-206, -386 + r * 126, 412, 108, '#5a4332') + [0, 1, 2, 3].map((i) => g(-152 + i * 101, -302 + r * 126, 0.86, (i + r) % 3 === 2 ? path('M-50 24q-8-40 50-44q58 4 50 44z', '#b9742f') + ln('M-18-8l36 18M18-8l-36 18') : ding.brood())).join('') + rect(-220, -282 + r * 126, 440, 14, C.brown)).join('');
reel({
  title: 'Hana en Roos',
  q: 'Waar zijn Hana en Roos? Wat kopen ze?',
  a: 'Hana en Roos *zijn* in de supermarkt.|Ze *kiezen* samen een vers brood.|In hun winkelwagen *liggen* ook groenten,|_omdat_ ze vanavond *willen* koken.',
  hint: ['Hana en Roos zijn …', 'Ze kopen …', 'omdat …'],
  pics: 1,
  see: ['two women choose bread in a supermarket, vegetables in their trolley'],
  scenes: [
    (t) => muur('#ece4d4', '#c9bfae') + zet(612, 478, 1, rek)
      + zet(146, 556, 1.24, g(-46, -146, 1, sla) + g(-4, -168, 1, wortel, -12) + g(18, -164, 1, wortel, 10) + circ(48, -150, 17, C.red) + circ(66, -146, 15, C.red) + ding.winkelwagen(0))
      + zet(384, 554, 1.2, wie('vrouw4', { hair: '#8f3f33', shirt: C.yellow, arm2: [-74, 36], arm: [88, 14 + 5 * Math.sin(t * 2.4)], mouth: 'lach' }))
      + spiegel(676, 554, 1.2, wie('vrouw', { hair: HAAR.blond, style: 'pony', shirt: C.blue, arm: [84, 40], arm2: [74, 50], vast: g(14, -20 + 2 * Math.sin(t * 2.4), 1.2, ding.brood()) })),
  ],
});
