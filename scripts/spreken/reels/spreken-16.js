reel({
  title: 'Het weekend',
  q: 'In het weekend slaap ik altijd lang. Wat doet u meestal in het weekend? Vertel ook met wie.',
  a: 'In het weekend *ga* ik meestal voetballen in het park.|Ik *doe* dat op zaterdagochtend|met mijn vrienden of met collega’s van mijn werk.|Na het voetballen *drinken* we samen koffie,|_want_ dat *is* gezellig.',
  hint: ['In het weekend ga ik …', 'met …'],
  pics: 0,
  see: ['three friends play football in the park, one of them stands in the goal'],
  scenes: [
    (t, p) => buiten('#cfe6ea', '#7fb465', 330) + cut([[60, 1.05], [190, 0.8], [330, 1], [470, 0.75]].map(([x, s]) => boom(x, 346, s)).join('')) + flat(0, 440, 860, 60, '#8dc072') + flat(0, 560, 860, 60, '#8dc072')
      + g(21, 5, 0.945, g(700, 520, 1, [...Array(8)].map((_, i) => ln(`M${-112 + i * 32}-300V-6`, '#ffffffcc', 3)).join('') + [...Array(9)].map((_, i) => ln(`M-126 ${-290 + i * 34}H126`, '#ffffffcc', 3)).join('') + cut(ln('M-130 0V-306H130V0', INK, 20) + ln('M-130 0V-306H130V0', C.paper, 11)))
      + spiegel(700, 540, 1.02, wie('man', { hair: HAAR.rood, shirt: C.yellow, pants: INK, want: C.green, step: 12, arm: [70, -46 + 6 * Math.sin(t * 2.4)], arm2: [-78, -30 - 6 * Math.sin(t * 2.4)], mouth: 'talk' }))
      + zet(92, 484, 0.88, wie('man3', { shirt: C.blue, pants: C.paper, ren: t * 0.8, arm: [58, -60 + 5 * Math.sin(t * 3)], arm2: [-44, 50], mouth: 'lach' }))
      + zet(272, 566, 1.26, wie('man2', { shirt: C.red, pants: C.paper, ren: t * 0.8, arm: [50, 40], arm2: [-52, 46], mouth: 'lach' }))
      + g(440 + 24 * Math.sin(t * 2), 566, 1.2, cut(g(0, -30, 1, g(0, 30, 1, ding.bal()), 70 * Math.sin(t * 2))))
      + denkwolk(p(3), 480, 172, g(-34, 6, 1.1, ding.kopje(C.orange, t)) + g(34, 6, 1.1, ding.kopje(C.blue, t + 1)))),
  ],
});
