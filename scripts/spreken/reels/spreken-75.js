const vlam = (t, x, y, i) => g(x, y, 1, path(`M0 0q-17-14-${8 + 3 * Math.sin(t * 5 + i)}-32q4-10 ${8 + 4 * Math.sin(t * 4 + i * 2)}-22q18 22 13 38q-3 12-13 16z`, C.orange) + ov(0, -11, 5, 9, C.yellow, ''));
const VLAG = [C.red, C.yellow, C.blue, C.orange, C.green, '#e58fb0'];
reel({
  title: 'Voor een verjaardag',
  q: 'Wat ziet u? Wat kunt u ermee doen op een verjaardag?',
  a: 'Ik *zie* een cadeau,|slingers|en een taart met kaarsjes.|Ik *geef* het cadeau aan mijn vriend,|_want_ hij *is* jarig.|De slingers *hang* ik op in de woonkamer|en de taart *eten* we samen op.',
  hint: ['Ik zie …', 'De slingers …', 'De taart …'],
  pics: 3, show: [1, 2, 3, 1, 1, 2, 3],
  see: ['a big present with a bow on a table', 'party garlands on the wall of a living room', 'a big cake with burning candles'],
  scenes: [
    (t) => flat(0, 0, 860, 620, '#cfe3df') + circ(430, 300, 250, '#ffffff77', '') + flat(0, 470, 860, 150, '#c98c5c') + ln('M0 470h860')
      + zet(430, 540, 1.3, rect(-140, -190, 280, 190, C.red, 6) + rect(-26, -190, 52, 190, C.yellow, 0) + rect(-158, -236, 316, 58, C.red, 6) + rect(-26, -236, 52, 58, C.yellow, 0)
        + path('M0-238q-120-110-126-34q10 48 126 34zM0-238q120-110 126-34q-10 48-126 34z', C.yellow) + ln('M-20-246q-44-30-70-28M20-246q44-30 70-28', INK, 4) + circ(0, -242, 20, C.yellow)
        + g(66, -178, 1, ln('M0-30q-4 20 0 34', INK, 4) + path('M-26 24l26-22l26 22v54h-52z', C.paper) + circ(0, 20, 5, INK, '') + `<g transform="translate(0 52) scale(.42)">${heart(C.red)}</g>`, 7 * Math.sin(t * 1.8))),
    (t) => muur('#f3e3cf', '#c79a68', 530) + zet(430, 584, 1.3, ding.bank(C.teal, 400))
      + cut(ln('M-10 90Q215 290 430 100Q645 290 870 90', INK, 7) + [...Array(8)].map((_, i) => { const u = 0.17 + (i % 4) * 0.22, [a, b, c] = i > 3 ? [[430, 100], [645, 290], [870, 90]] : [[-10, 90], [215, 290], [430, 100]];
        const at = (j) => (1 - u) ** 2 * a[j] + 2 * u * (1 - u) * b[j] + u * u * c[j], to = (j) => (1 - u) * (b[j] - a[j]) + u * (c[j] - b[j]);
        return g(at(0), at(1), 1, path('M-46 0h92l-46 124z', VLAG[(i * 5) % 6]), Math.atan2(to(1), to(0)) * 57.3 * 0.9 + 4 * Math.sin(t * 2 + i)); }).join('') + circ(430, 98, 12, C.grey)),
    (t) => flat(0, 0, 860, 620, '#c9bfe0') + circ(430, 250, 250, '#ffffff66', '') + cut(path('M-20 470h900v170H-20z', C.paper) + ln('M-20 500h900', C.red, 10))
      + zet(430, 540, 1.35, ov(0, -4, 236, 26, C.grey) + rect(-190, -96, 380, 92, '#8a5230', 12) + path('M-190-70v-20q0-14 14-14h352q14 0 14 14v20q-19 30-38 0q-19 30-38 0q-19 30-38 0q-19 30-38 0q-19 30-38 0q-19 30-38 0q-19 30-38 0q-19 30-38 0q-19 30-38 0q-19 30-38 0z', '#f0a9b6')
        + rect(-130, -180, 260, 78, '#d9984e', 12) + path('M-130-156v-14q0-14 14-14h232q14 0 14 14v14q-16 26-32.500 0q-16 26-32.500 0q-16 26-32.500 0q-16 26-32.500 0q-16 26-32.500 0q-16 26-32.500 0q-16 26-32.500 0q-16 26-32.500 0z', C.paper)
        + [-92, -46, 0, 46, 92].map((x, i) => rect(x - 8, -248, 16, 64, [C.blue, C.yellow, C.green, C.red, C.blue][i], 3) + ln(`M${x}-248v-10`, INK, 4) + vlam(t, x, -256, i)).join('')
        + [-150, -90, -30, 30, 90, 150].map((x) => circ(x, -30, 10, C.red)).join('')),
  ],
});
