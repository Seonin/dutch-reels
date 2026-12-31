reel({
  title: 'Zondag',
  q: 'Waar gaat u op zondag liever naartoe: naar het park of naar de stad? Vertel ook waarom.',
  a: 'Ik *ga* op zondag liever naar het park,|_want_ daar *is* het rustiger dan in de stad.|In de stad *is* het altijd druk|met winkels en mensen.|In het park *wandel* ik met mijn dochters|en we *geven* de eendjes brood.',
  hint: ['Ik ga op zondag liever …', 'want …', 'In de stad …'],
  pics: 2, kies: 1,
  see: ['a father and his two daughters give bread to the ducks in a quiet park', 'a busy shopping street, people with bags walk both ways'],
  scenes: [
    (t) => buiten(C.sky, '#8dbb73', 370) + zon(660, 96, t, 38) + wolk(420, 100, 0.8, t) + cut(boom(70, 392, 1.5) + boom(800, 384, 1.1)) + ov(730, 510, 230, 100, '#8cc1d8') + ln(`M${640 + 8 * Math.sin(t)} 584h80M${700 - 8 * Math.sin(t)} 436h70`, '#fff', 6)
      + [[690, 486, 0.95, 0.6], [790, 530, 0.95, 0.5], [640 , 572, 1.1, 0.7]].map(([x, y, s, v]) => spiegel(x + 7 * Math.sin(t * v + x), y + 3 * Math.sin(t * 1.8 + x), s, ding.eend())).join('')
      + zet(236, 552, 1.24, wie('man3', { arm: [56, 0], vast: g(8, 0, 0.8, ding.brood()) }))
      + zet(372, 566, 1.24, wie('meisje', { skin: 'c', hair: HAAR.zwart, shirt: C.yellow, rok: C.orange, mouth: 'lach', arm: [70, 40] })) + zet(484, 578, 1.24, wie('meisje', { skin: 'c', hair: HAAR.zwart, style: 'long', shirt: C.red, rok: C.blue, mouth: 'lach', arm: [84, 20 + 6 * Math.sin(t * 2.4)] }))
      + [[562, 476], [590, 452], [544, 506]].map(([x, y]) => circ(x, y, 7, '#e2b36a')).join(''),
    (t) => { const x = (k, d) => (((k + d * t * 40) % 1200) + 1200) % 1200 - 170, L = t * 0.33;
      const rij = (y, s, d, l) => l.map(([n, o], i) => (d > 0 ? zet : spiegel)(x(i * 240 + (d > 0 ? 60 : 160), d), y, s, wie(n, { loop: L + i * 0.4, ...o }))).join('');
      const tas = (f) => g(0, 78, 0.72, ding.tas(f));
      return decor.straat(t) + cut([[20, C.red, 'WINKEL'], [300, C.navy, 'MODE'], [580, C.green, 'WINKEL']].map(([a, f, n]) => rect(a, 250, 250, 196, C.paper, 3) + rect(a + 14, 310, 222, 126, '#cfe6ee', 2) + rect(a, 246, 250, 44, f, 3) + tekst(a + 125, 281, n, 36, '#fff') + [0, 1, 2, 3, 4].map((i) => path(`M${a + i * 50} 290h50v20q-25 26-50 0z`, i % 2 ? C.paper : f)).join('')).join(''))
        + rij(500, 0.98, -1, [['vrouw4', { vast2: tas(C.red) }], ['man', {}], ['oma', { vast2: tas('#7a4a2a') }], ['man2', { arm: 'kijk', vast: ding.telefoon() }], ['vrouw', { shirt: C.blue }]])
        + rij(584, 1.16, 1, [['vrouw2', { vast: tas(C.yellow) }], ['opa', {}], ['vrouw3', { shirt: C.red, vast: tas(C.blue) }], ['man3', { jas: C.navy }], ['vrouw', { shirt: C.green, vast: tas(C.orange) }]]); },
  ],
});
