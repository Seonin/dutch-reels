// The same woman goes to work: in her car, or with the train.
const zij = { skin: 'a', hair: HAAR.blond, style: 'bun', jas: C.red, shirt: C.red, pants: '#57504a' };
const spaken = (x, y, a) => [0, 60, 120].map((d) => `<path transform="translate(${x} ${y}) rotate(${a + d})" d="M-17 0H17" stroke="${INK}" stroke-width="4"/>`).join('');
reel({
  title: 'Auto of trein?',
  q: 'U gaat naar uw werk. Hoe gaat u liever: met de auto of met de trein? En hoe laat gaat u van huis?',
  a: 'Ik *kies* plaatje 2.|Ik *ga* liever met de trein naar mijn werk,|_want_ dat *is* goedkoper en sneller dan de auto.|Ik *ga* om half acht van huis,|en om zes uur *ga* ik weer naar huis.',
  hint: ['Ik kies plaatje …', 'Ik ga liever …, want …', 'Ik ga om … van huis'],
  pics: 2, kies: 2,
  see: ['a woman drives her car on the road', 'the same woman walks along the platform, the train is there'],
  scenes: [
    (t) => { const rij = (v, stap) => (i) => ((i * stap - t * v) % (stap * 4) + stap * 4) % (stap * 4) - 140;
      return buiten(C.sky, '#8dbb73', 330) + wolk(250, 110, 1, t) + [0, 1, 2, 3].map((i) => cut(boom(rij(40, 300)(i), 356, 1.15))).join('') + weg(380, 240) + [0, 1, 2, 3].map((i) => flat(rij(150, 280)(i), 556, 130, 12, '#fff')).join('')
        + zet(430, 520 + 1.5 * Math.sin(t * 9), 1.44, auto(C.blue) + path('M22-146h32l40 38H22z', C.sky) + circ(38, -132, 9, zij.hair, `stroke="${INK}" stroke-width="3"`) + circ(48, -122, 13, SK.a, `stroke="${INK}" stroke-width="3"`) + path('M35-120q-2-17 14-16q12 0 12 9q-14 0-17-4q-3 9-9 11z', zij.hair, '') + circ(55, -122, 2, INK, '') + ln('M22-108h72') + spaken(-98, -36, t * 200) + spaken(96, -36, t * 200)); },
    (t) => decor.station(t)
      + zet(-150 - 420 * Math.exp(-t / 1.4), 424, 1.75, train(560))
      + flat(0, 440, 860, 180, '#c9bfae') + flat(0, 440, 860, 14, C.paper)
      + zet(400, 566, 1.24, wie('vrouw', { ...zij, loop: t, arm: [44, 100], vast: g(0, 74, 0.8, ding.tas()) })),
  ],
});
