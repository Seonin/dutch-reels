const potje = (f, h = 44) => rect(-15, -h, 30, h, f, 5) + rect(-17, -h - 12, 34, 14, C.paper, 3) + rect(-15, -h * 0.68, 30, h * 0.4, C.paper, 0);
reel({
  title: 'In de apotheek',
  q: 'Mira is in de apotheek. Noem drie dingen die zij doet.',
  a: 'Mira *is* in de apotheek en *staat* bij de balie.|Ze *kijkt* naar het potje met medicijnen|en *luistert* goed naar de apotheker.|Ze *stelt* ook een vraag,|_omdat_ ze *wil* weten|hoe vaak ze de pillen *moet* innemen.',
  hint: ['Mira is …', 'Ze kijkt …', 'Ze stelt …'],
  pics: 1,
  see: ['Mira asks something at the counter of a pharmacy, the pharmacist shows a jar of pills'],
  scenes: [
    (t) => muur('#d9ebe3', '#b9c6c4') + zet(650, 330, 1, rect(-184, -262, 368, 262, C.paper, 6) + [0, 1].map((r) => [...Array(7)].map((_, i) => g(-152 + i * 51, -142 + r * 124, 1, (i + r) % 3 === 1 ? rect(-18, -62, 36, 62, [C.sky, '#f4a9a0', C.yellow][i % 3], 3) + ln('M-8-40h16M0-48v16', C.red, 6) : potje([C.orange, C.teal, C.blue, C.green][(i + r * 2) % 4], 46 + (i % 2) * 12))).join('') + rect(-184, -142 + r * 124, 368, 12, C.teal)).join(''))
      + zet(96, 146, 1.1, rect(-46, -46, 92, 92, C.green, 12) + path('M-12-32h24v20h20v24h-20v20h-24v-20h-20v-24h20z', C.paper))
      + spiegel(660, 560, 1.24, wie('vrouw', { hair: HAAR.grijs, style: 'bun', bril: 1, shirt: C.sky, jas: C.paper, arm: [92, 22 + 3 * Math.sin(t * 2)], vast: g(6, -26, 1.25, `<g transform="scale(-1 1)">${ding.pillen()}</g>`), mouth: 'smile' }))
      + zet(640, 572, 1.24, ding.toonbank(370, '#7fb09f'))
      + zet(236, 556, 1.26, wie('vrouw', { skin: 'c', hair: HAAR.zwart, shirt: C.red, arm: [70, 26 + 4 * Math.sin(t * 2.6)], mouth: praat(t * 0.6) }))
      + zet(372, 136, 1, ding.praatwolk(tekst(0, 28, '?', 84, C.orange), 120, 104, -46)),
  ],
});
