reel({
  title: 'Hoeveel uur werkt u?',
  q: 'Werkt u? Hoeveel uur per week?',
  a: 'Ja, ik *werk* veertig uur per week.|Ik *werk* van maandag tot en met vrijdag,|en in het weekend *ben* ik vrij.',
  hint: ['Ja, ik werk … uur per week', 'Nee, ik werk niet, want …'],
  pics: 0,
  see: ['a man works at a desk with a laptop, a week calendar with five working days and a free weekend'],
  scenes: [
    (t, p) => muur('#f0dca6', '#a9764a', 490)
      + zet(560, 180, 1, rect(-258, -96, 516, 176, C.paper, 8) + rect(-258, -96, 516, 60, C.red, 8) + ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'].map((d, i) => tekst(-219 + i * 73, -54, d, 38, '#fff') + rect(-250 + i * 73, -22, 62, 86, i < 5 ? '#d5e3ef' : '#e4dcc6', 5, '')).join(''))
      + [0, 1, 2, 3, 4].map((i) => pop(p(1) - i * 0.3, 341 + i * 73, 201, vink, 0.68)).join('') + [5, 6].map((i) => pop(p(2) - (i - 5) * 0.2, 341 + i * 73, 201, zon(0, 0, 0, 15).replace(/M0 -29v-20/g, 'M0 -22v-7').replace(/stroke-width="9"/g, 'stroke-width="6"'))).join('')
      + zet(184, 566, 1.28, ding.bureaustoel('#4a4a52'))
      + zet(190, 424, 1.28, mens({ skin: 'c', hair: HAAR.zwart, bril: 1, shirt: C.green, das: C.navy, pants: '#4a4a52', legs: 'sit', arm: [90, 68 + 3 * Math.sin(t * 9)], arm2: [80, 70 - 3 * Math.sin(t * 9)] }))
      + zet(480, 568, 1.4, ding.bureau(300)) + zet(366, 378, 1.35, ding.laptopzij()) + zet(520, 366, 1, ding.kopje(C.orange, t)) + zet(630, 384, 0.75, [0, 1, 2].map((i) => rect(-60 + i * 4, -22 - i * 22, 116, 22, [C.blue, C.yellow, C.teal][i], 3)).join(''))
      + plant(780, 570, 1.25),
  ],
});
