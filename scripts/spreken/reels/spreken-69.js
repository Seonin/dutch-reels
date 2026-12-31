// The Jansen family: father, mother and son, the same three in every picture.
const pa = { skin: 'c', hair: HAAR.zwart, beard: 1, shirt: C.blue, pants: '#57504a' }, ma = { skin: 'a', hair: HAAR.blond, style: 'long', shirt: C.red }, zoon = { skin: 'c', hair: HAAR.zwart, shirt: C.yellow, pants: C.teal };
const nacht = flat(0, 0, 860, 620, '#26345a') + flat(0, 430, 860, 190, '#2f4a3c');
const ster = (x, y) => circ(x, y, 4, '#f7ecc0', '');
const slaapt = (x, h, f, s, wat, t) => { const u = 5 * Math.sin(t * 1.5 + x);
  const kop = (wat.style === 'long' ? path('M-40-8q-14 60-8 84h96q6-30-8-84z', wat.hair) : '') + circ(0, 0, 38, SK[wat.skin]) + path('M-38 4q-6-50 38-48q44-2 38 48q-14-24-34-24t-42 24z', wat.hair) + (wat.beard ? path('M-34 10q10 16 34 6q24 10 34-6q-2 34-34 34t-34-34z', wat.hair) : '') + ln('M-20 0q7 7 14 0M6 0q7 7 14 0', INK, 4) + ln('M-6 21q6 5 12 0', wat.beard ? '#f3c8a0' : INK, 4);
  return zet(x, 0, 1, rect(-84, 262, 168, 96, C.paper, 26) + g(0, 318, s, kop) + rect(-96, 366 - u, 192, h + u, f, 40) + rect(-96, 366 - u, 192, 40, C.paper, 18) + ln(`M0 ${412 - u}V${344 + h}`, C.yellow, 7)); };
reel({
  title: 'De familie Jansen',
  q: 'De familie Jansen gaat kamperen. Wat nemen zij mee? En waarom?',
  a: 'De familie Jansen *neemt* een tent mee,|_want_ ze *willen* in het bos overnachten.|Ze *nemen* ook slaapzakken mee,|_want_ ’s nachts *kan* het koud zijn.|_Tot slot_ *hebben* ze een zaklamp nodig,|_want_ in het bos *is* het erg donker.',
  hint: ['Een tent …', 'Slaapzakken …', 'Tot slot …'],
  pics: 3, show: [1, 1, 2, 2, 3, 3],
  see: ['the family puts up a tent in the wood', 'the three of them sleep in sleeping bags in the tent, at night', 'father and son with a torch in the dark wood'],
  scenes: [
    (t) => decor.bos(t)
      + zet(530, 520, 1.35, ding.tent() + rect(-207, 2, 10, 38, C.brown, 2))
      + zet(100, 572, 1.25, wie('man', { ...pa, legs: 'hurk', arm: [74, 100], vast: g(0, 0, 1, rect(-6, -52, 12, 62, C.brown, 3) + rect(-26, -66, 52, 26, C.grey, 4), 72 + 24 * Math.sin(t * 2.6)) }))
      + spiegel(770, 556, 1.24, wie('vrouw', { ...ma, arm: 'heup' })) + spiegel(650, 578, 1.24, wie('jongen', { ...zoon, mouth: 'lach', arm: 'zwaai' })),
    (t) => flat(0, 0, 860, 620, '#a34a20') + flat(0, 300, 860, 320, '#5a4332') + ln('M430 0L-60 330M430 0L920 330', '#7d3514', 12) + zet(430, 0, 1, path('M0 40L-150 236H150z', '#26345a')) + circ(446, 150, 28, '#f7ecc0', '') + circ(458, 142, 24, '#26345a', '') + ster(380, 196) + ster(420, 108) + ster(500, 206)
      + slaapt(150, 210, C.blue, 1.36, pa, t) + slaapt(430, 160, C.green, 1.24, zoon, t) + slaapt(710, 200, C.red, 1.3, ma, t),
    (t) => { const a = 34 + 5 * Math.sin(t * 1.3), y = 570 + (-216 + a) * 1.4;
      return nacht + circ(500, 122, 34, '#f7ecc0', '') + circ(516, 112, 29, '#26345a', '') + ster(120, 100) + ster(210, 150) + ster(610, 96) + ster(430, 190)
        + `<g opacity=".45">${boom(60, 470, 1.7)}${boom(330, 450, 1.3)}</g>` + cut(boom(720, 500, 1.9))
        + path(`M452 ${y - 16}L880 ${y - 170}V${y + 190}L452 ${y + 16}z`, '#f7e79a88', '')
        + zet(290, 570, 1.4, wie('man', { ...pa, arm: [96, a], vast: g(0, 0, 1.3, rect(-34, -10, 46, 20, C.red, 5) + path('M12-12l22-10v44l-22-10z', C.yellow)), arm2: [-56, 84] })) + zet(130, 574, 1.35, wie('jongen', { ...zoon, arm: [96, 20], mouth: 'flat' })); },
  ],
});
