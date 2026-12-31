const BUUR = { skin: 'c', hair: C.blue, style: 'hijab', shirt: C.yellow, rok: C.navy }, OMA85 = { skin: 'a', hair: HAAR.wit, style: 'bun', bril: 1, shirt: C.red, rok: '#6d7880' };
const taart85 = (n = 5) => rect(-88, -6, 176, 14, C.paper, 7) + rect(-70, -70, n * 28, 64, '#f3d9a0', n < 5 ? 2 : 8) + ln(`M-67-36h${n * 28 - 6}`, C.red, 9) + path(`M-70-54v-14q0-14 14-14h${n * 28 - 28}q14 0 14 14v14` + 'q-14 18-28 0'.repeat(n) + 'z', '#8a4a2a') + [-46, 0, 46].slice(0, n < 5 ? 2 : 3).map((x) => circ(x - (n < 5 ? 4 : 0), -92, 13, C.red)).join('');   // n = how many of the five parts are left
const muur85 = flat(0, 0, 860, 620, '#c4785a') + [...Array(8)].map((_, r) => ln(`M0 ${40 + r * 64}h860` + [...Array(6)].map((_, i) => `M${(r % 2) * 80 + i * 160 + 40} ${40 + r * 64}v64`).join(''), '#ad6449', 4)).join('') + flat(0, 536, 860, 90, '#c4bba9') + ln('M0 536h860');
reel({
  title: 'De nieuwe buurvrouw',
  q: 'Een nieuwe buurvrouw komt kennismaken. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ *belt* de nieuwe buurvrouw aan.|_Daarna_ *stelt* ze zich voor en *geeft* ze een taart.|_Tot slot_ *drinken* ze samen koffie,|_want_ ze *willen* elkaar beter leren kennen.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 3, 3],
  see: ['the new neighbour, with a cake, rings the bell of a closed door', 'the door is open, she greets an old woman and gives her the cake', 'the two women drink coffee at the table, the cake is cut'],
  scenes: [
    (t) => muur85 + ding.deur(620, 552, 1.4, C.teal) + zet(424, 238, 1.3, ding.bel())
      + zet(240, 568, 1.36, mens({ ...BUUR, arm: [102 + 3 * Math.sin(t * 2.4), -24], arm2: [62, 100], vast2: g(50, -6, 0.74, taart85()) })),
    (t) => muur85 + zet(640, 552, 1.4, rect(-92, -330, 184, 330, C.paper, 3) + rect(-74, -312, 148, 312, '#f3d9a0', 2) + flat(-71, -34, 142, 32, '#a9764a'))
      + spiegel(640, 556, 1.28, mens({ ...OMA85, arm: [92, 58], arm2: [82, 66] }))
      + zet(230, 568, 1.36, mens({ ...BUUR, arm: [100, 56 + 3 * Math.sin(t * 2)], vast: g(58, -4, 0.86, taart85()), arm2: [86, 64], mouth: praat(t) }))
      + zet(410, 132, 1, ding.praatwolk(tekst(0, 17, 'Hallo!', 48), 200, 96, -92)),
    (t) => muur('#e6e0ee', '#c79a68', 500) + raam(430, 160, 190, 150) + zet(170, 584, 1.18, ding.stoel()) + spiegel(690, 584, 1.18, ding.stoel())
      + zet(176, 454, 1.36, mens({ ...BUUR, legs: 'sit', arm: [64, -4 + 5 * Math.sin(t * 1.3)], vast: g(2, 2, 1, ding.kopje(C.blue, t)), mouth: 'smile' }))
      + spiegel(684, 454, 1.36, mens({ ...OMA85, legs: 'sit', arm: [66, 4 + 5 * Math.sin(t * 1.3 + 2)], vast: g(2, 2, 1, ding.kopje(C.blue, t + 1)), mouth: 'smile' }))
      + zet(430, 590, 1.3, ding.tafel(250)) + zet(430, 432, 0.98, taart85(3)),
  ],
});
