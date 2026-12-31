reel({
  title: 'Een man met een camera',
  q: 'Wat doet de man? Waarom doet hij dat, denkt u?',
  a: 'De man *rent* over straat|en *filmt* een vrouw op een skateboard.|Ik *denk* dat hij een video voor YouTube *maakt*,|_want_ hij *heeft* een goede camera bij zich.',
  hint: ['De man …', 'Ik denk dat …', 'want …'],
  say: { skateboard: 'skeetbord', YouTube: 'joetjoep' },
  pics: 1,
  see: ['a man runs with a camera and films a woman on a skateboard'],
  scenes: [
    (t) => {
      const huizen = (x) => g(x, 0, 1, [[-30, 170, 270, '#a9603f', 0], [140, 150, 310, '#6d4a36', 1], [290, 160, 270, '#c98456', 2], [450, 150, 320, C.teal, 0], [600, 150, 280, '#8f3f33', 1], [750, 160, 300, '#d8b27a', 0]].map((h) => house(...h)).join(''));
      const s = (t * 80) % 940, w = 3 * Math.sin(t * 2.4);
      const camera = rect(-30, -34, 74, 50, INK, 8) + rect(44, -26, 24, 34, C.grey, 4) + rect(68, -31, 12, 44, INK, 3) + rect(-18, -26, 34, 24, '#6d7880', 3) + ln('M-14-34v-20h44v20', INK, 8) + rect(24, -66, 40, 15, '#57504a', 7) + circ(30, -14, 5, C.red, '');
      const plank = path('M-92-34q14 12 26 12h132q12 0 26-12', 'none', `stroke="${INK}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"`) + ln('M-92-34q14 12 26 12h132q12 0 26-12', C.red, 10) + [-46, 46].map((x) => circ(x, -9, 11, C.yellow) + ln(`M${x} -9l${7 * Math.cos(t * 9)} ${7 * Math.sin(t * 9)}`, INK, 4)).join('');
      return flat(0, 0, 860, 620, C.sky) + huizen(-s) + huizen(940 - s) + flat(0, 0, 860, 440, '#eae1ca66') + flat(0, 440, 860, 180, '#b9b2a4') + flat(0, 440, 860, 12, '#e8e4da') + [0, 1, 2, 3].map((i) => flat(((i * 290 - t * 170) % 1160 + 1160) % 1160 - 160, 584, 130, 10, '#fff')).join('')
        + zet(630, 556, 1.2, plank + g(0, -28, 1, wie('vrouw3', { shirt: C.orange, pants: C.teal, step: 20, mouth: 'lach', arm: [84, 30 + w], arm2: [-90, 26 - w] })))
        + [0, 1].map((i) => ln(`M${505 - i * 18} ${470 + i * 34}h${-42 - 12 * Math.sin(t * 5 + i)}`, '#ffffffcc', 8)).join('')
        + zet(220, 556 + 2 * Math.sin(t * 12), 1.28, wie('man2', { ren: t, shirt: C.blue, pants: '#57504a', arm2: [84, 0], arm: [90, 12], vast: g(12, 0, 1.12, camera) }));
    },
  ],
});
