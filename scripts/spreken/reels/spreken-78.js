// Melanie of the supermarket, a bar of chocolate, and the shelf it belongs in.
const melanie = (o) => mens({ skin: 'a', hair: HAAR.blond, style: 'pony', shirt: C.green, schort: C.navy, pants: '#6b5a50', ...o });
const reep = (f = C.red) => rect(-24, -46, 48, 60, '#6b3f22', 4) + ln('M0-44v36M-22-26h44', '#3f2413', 4) + path('M-27-10l9-8l9 8l9-8l9 8l9-8l9 8v54h-54z', f) + rect(-14, 12, 28, 14, C.paper, 2, '');
const winkelmuur = () => muur('#ece4d4', '#c9bfae');
reel({
  title: 'Melanie in de supermarkt',
  q: 'Melanie werkt in de supermarkt. Vertel wat Melanie doet. Vertel iets over alle plaatjes.',
  a: '_Eerst_ *zet* Melanie chocola in het schap.|_Daarna_ *zit* ze achter de kassa|en *helpt* ze de klanten met betalen.|_Tot slot_ *dweilt* ze de vloer,|_want_ de winkel *moet* schoon zijn.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 2, 3, 3],
  see: ['Melanie puts bars of chocolate on the shelf, a box with more stands behind her', 'Melanie sits at the till, a customer pays with a card, another one waits', 'Melanie mops the floor of the shop, a bucket next to her'],
  scenes: [
    (t) => winkelmuur()
      + zet(620, 520, 1, rect(-210, -450, 420, 450, '#e7ddc8', 4) + [0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((i) => (r === 1 && i === 0 ? '' : g(-164 + i * 82, -354 + r * 140, 1.32, reep([C.red, '#7b4f94', C.yellow][r])))).join('') + rect(-210, -296 + r * 140, 420, 16, C.brown)).join(''))
      + zet(96, 566, 1, [-34, 0, 34].map((x) => g(x, -112, 1, reep('#7b4f94'))).join('') + rect(-70, -100, 140, 100, '#d9b184', 3) + ln('M-70-66h140', INK, 4))
      + zet(262, 566, 1.32, melanie({ arm: [98 + 4 * Math.sin(t * 2), 24], vast: g(16, -8, 1, reep('#7b4f94')) })),
    (t) => winkelmuur() + zet(400, 150, 1, ln('M-40-60v-120M40-60v-120', INK, 5) + rect(-66, -62, 132, 100, C.green, 10) + txt(0, 16, '2', 80, '#fff'))
      + zet(334, 412, 1.05, ding.kassa()) + zet(130, 572, 1.25, ding.bureaustoel()) + zet(142, 432, 1.32, melanie({ legs: 'sit', arm: [103, 52 + 3 * Math.sin(t * 3)], mouth: 'lach' }))
      + spiegel(768, 560, 1.18, wie('man2', { arm: [40, 96], vast: g(0, 62, 0.9, ding.mandje()), mouth: 'flat' }))
      + zet(406, 592, 1.12, ding.toonbank(300)) + zet(480, 394, 1.35, ding.pinapparaat())
      + spiegel(636, 576, 1.3, wie('oma', { arm: [98 + 4 * Math.sin(t * 2), 4], vast: g(20, 2, 0.8, ding.pas(C.orange)) })),
    (t) => { const x = 160 + 34 * Math.sin(t * 1.8), hx = 66, hy = 62, dx = x - hx, dy = 222 - hy;
      return winkelmuur() + decor.schap(210, 457, 0.95) + decor.schap(650, 457, 0.95, [C.green, C.orange, C.yellow, C.teal, C.paper]) + flat(0, 0, 860, 457, '#ece4d4a8') + flat(0, 462, 860, 158, '#c9bfae')
        + ov(520, 548, 270, 40, '#dcebf0', '') + ln('M330 540h60M600 566h90M650 532h50', '#fff', 7)
        + zet(710, 556, 1.45, ding.emmer() + ov(0, -64, 40, 9, '#dcebf0'))
        + zet(330, 556, 1.32, melanie({ arm2: [hx - 0.24 * dx, hy - 0.24 * dy], arm: [hx, hy], vast: ln(`M${-0.42 * dx} ${-0.42 * dy}L${dx} ${dy - 18}`, INK, 16) + ln(`M${-0.42 * dx} ${-0.42 * dy}L${dx} ${dy - 18}`, C.brown, 8) + g(dx, dy, 1, path('M-50 0q6-32 50-32t50 32q-12 8-25 0q-12 8-25 0q-12 8-25 0q-12 8-25 0z', C.paper) + ln('M-26-4v-12M0-4v-16M26-4v-12', INK, 3)) })); },
  ],
});
