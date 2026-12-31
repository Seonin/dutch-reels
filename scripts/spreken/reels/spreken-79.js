// The brown dog is in every picture, the thing you can use is the biggest.
const bot = (f = C.paper) => path('M-34-9q-10-20-24-10q-12 10 0 19q-12 9 0 19q14 10 24-10h68q10 20 24 10q12-10 0-19q12-9 0-19q-14-10-24 10z', f);
const brokjes = (w, n, h = 12) => [...Array(n)].map((_, i) => circ(-w + (2 * w * i) / (n - 1), -h * Math.sin((Math.PI * i) / (n - 1)) + (i % 2) * 7, 12, i % 3 ? '#a8652f' : '#8c4f22', `stroke="${INK}" stroke-width="4"`)).join('');
const band = (d, w = 22, f = C.red) => ln(d, INK, w + 10) + ln(d, f, w);
reel({
  title: 'Spullen voor de hond',
  q: 'Wat ziet u? Wat kunt u ermee doen?',
  a: 'Ik *zie* een riem,|hondenvoer|en een mand.|Met de riem *kan* ik de hond uitlaten in het park.|Het voer *geef* ik hem twee keer per dag.|In de mand *kan* de hond slapen,|_want_ hij *is* moe na het wandelen.',
  hint: ['Met de riem …', 'Het voer …', 'In de mand …'],
  pics: 3, show: [1, 2, 3, 1, 2, 3, 3],
  see: ['a red lead with a collar hangs on a hook, the dog looks at it', 'a bag of dog food and a full bowl', 'a big dog bed with a cushion, the dog stands next to it'],
  scenes: [
    (t) => muur('#dbe2ee', '#b98a5a', 480) + zet(330, 104, 1, rect(-230, -20, 460, 40, C.brown, 6) + [-150, 150].map((x) => ln(`M${x} 4v30q0 14 16 12`, INK, 10)).join(''))
      + zet(330, 122, 1, band('M0 0C-84 80-56 140 0 160C56 140 84 80 0 0M0 160C4 250-150 230-150 318S-10 420 70 330', 17) + rect(-17, 140, 34, 34, C.navy, 5)
        + g(70, 330, 1, circ(4, -4, 15, 'none', `stroke="${INK}" stroke-width="15"`) + circ(4, -4, 15, 'none', `stroke="${C.grey}" stroke-width="6"`) + rect(-5, 10, 22, 26, C.grey, 5) + path('M6 36c-34 14-28 62 4 62c30 0 34-34 20-48', 'none', `stroke="${INK}" stroke-width="18" stroke-linecap="round"`) + path('M6 36c-34 14-28 62 4 62c30 0 34-34 20-48', 'none', `stroke="${C.grey}" stroke-width="9" stroke-linecap="round"`)), 2.2 * Math.sin(t * 1.7)) + ln('M330 104v18q0 18 20 14', INK, 11)
      + spiegel(680, 566, 1.25, ding.hond(t)),
    (t) => muur('#f3e6cf', '#c98c5c', 430)
      + spiegel(680, 520, 1.16, ding.hond(t))
      + zet(250, 556, 1, path('M-140-6q-16-180 4-330h272q20 150 4 330q-140 16-280 0z', C.blue) + path('M-140-336l10-54h260l10 54z', '#2f6890') + ln('M-124-362h248', C.paper, 5) + circ(0, -196, 92, C.paper)
        + path('M-54-250q-44 6-34 78q32 4 40-42zM54-250q44 6 34 78q-32 4-40-42z', '#6d4224') + circ(0, -204, 54, '#b4764a') + ov(0, -178, 32, 25, '#d9a878') + ov(0, -190, 12, 9, INK) + ln('M0-180v8q-8 12-16 4M0-172q8 12 16 4', INK, 4) + circ(-20, -220, 6, INK, '') + circ(20, -220, 6, INK, '') + g(0, -56, 1.3, bot()))
      + zet(530, 568, 1, g(0, -92, 1, brokjes(84, 9, 34) + brokjes(98, 11, 10)) + path('M-120-90h240l26 90h-292z', C.red) + g(0, -42, 0.9, bot())),
    (t) => muur('#dfe9de', '#c79a68', 440) + raam(640, 170, 190, 150, '#4a5a86') + circ(676, 146, 17, '#f7ecc0', '')
      + zet(210, 500, 1.3, ding.hond(t))
      + zet(530, 566, 1, path('M-262-126q-4-84 262-84t262 84l-30 60h-464z', '#8c6239') + path('M-216-60q-24-86 60-92q150-24 312 0q84 6 60 92z', C.red) + [[-140, -116, -14], [0, -124, 6], [140, -114, 16]].map(([x, y, r]) => g(x, y, 0.72, bot(), r)).join('')
        + path('M-264-136q60 8 100 50q14 14 44 14h240q30 0 44-14q40-42 100-50l-22 116q-4 20-30 20h-424q-26 0-30-20z', C.brown)
        + ln('M-246-86h40M206-86h40M-240-52h480M-234-24h468', '#8c6239', 5) + [0, 1].map((r) => ln([...Array(9)].map((_, i) => `M${-208 + i * 48 + r * 24} ${-46 + r * 28}v16`).join(''), '#8c6239', 5)).join('')),
  ],
});
