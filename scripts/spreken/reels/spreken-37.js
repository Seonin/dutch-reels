const scherf = (x, y, s, r) => g(x, y, s, path('M-24 8L-4-16L26 2L6 14z', '#e6f4f9'), r);
reel({
  title: 'De bushalte',
  q: 'Kijk naar het plaatje. Wat is er gebeurd? En wat vindt u daarvan?',
  a: 'Iemand *heeft* het glas van de bushalte kapotgemaakt.|Er *ligt* nu overal glas op de stoep.|Ik *vind* dat gevaarlijk,|_want_ kinderen *kunnen* zich snijden.|De gemeente *moet* het snel opruimen.',
  hint: ['Iemand heeft …', 'Er ligt …', 'Ik vind dat …, want …'],
  pics: 1,
  see: ['a bus stop with broken glass, pieces on the pavement, an old woman is shocked'],
  scenes: [
    (t) => flat(0, 0, 860, 620, C.sky) + wolk(130, 110, 0.8, t) + path('M-10 440V236q50-44 110-12q60-40 120 0q70-40 130 4q60-46 120-4q70-36 130 0q60-40 120 4q70-34 150 8v204z', '#55874a') + flat(0, 430, 860, 190, '#c4bba9') + ln('M0 430h860')
      + zet(410, 500, 1.24, ln('M-86-72V-2M66-72V-2', INK, 12) + ding.bushokje(1))
      + cut([[180, 530, 1.5, 0], [256, 546, 1.2, 60], [330, 526, 1.7, 150], [412, 544, 1.4, 20], [484, 524, 1.3, 200], [552, 544, 1.5, 100], [616, 526, 1, 0]].map(([x, y, s, r]) => scherf(x, y, s, r)).join(''))
      + [[336, 520, 0], [552, 538, 2], [186, 524, 4]].map(([x, y, k]) => g(x, y, 0.5 + 0.5 * Math.sin(t * 1.6 + k) ** 2, path('M0-26L6-6L26 0L6 6L0 26L-6 6L-26 0L-6-6z', '#fff', ''))).join('')
      + spiegel(740, 548, 1.16, wie('oma', { arm: [34 + 2 * Math.sin(t * 3), -14], mouth: 'talk', brow: -1, arm2: [-40, 112], vast2: g(0, 50, 0.7, ding.tas(C.red)) })),
  ],
});
