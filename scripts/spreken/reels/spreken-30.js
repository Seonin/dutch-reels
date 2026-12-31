const open = (w, h) => path(`M${-w / 2} ${-h}l-34-26M${w / 2} ${-h}l34-26`, 'none', `stroke="${INK}" stroke-width="22" stroke-linecap="round"`) + ln(`M${-w / 2} ${-h}l-34-26M${w / 2} ${-h}l34-26`, '#d2a56d', 12) + rect(-w / 2, -h, w, h, '#d2a56d') + rect(-26, -h * 0.55, 52, 26, C.paper, 2);
reel({
  title: 'Een nieuw appartement',
  q: 'Vertel drie dingen over Lotte.',
  a: 'Lotte *is* net verhuisd.|Ze *zit* op de vloer in haar nieuwe appartement|en *drinkt* een kopje koffie.|Er *staan* veel dozen in de kamer.|Ze *lacht*, _want_ ze *is* blij met haar nieuwe huis.',
  hint: ['Lotte is …', 'Ze zit …', 'Er staan …'],
  pics: 1,
  see: ['Lotte sits on the floor between moving boxes with a cup of coffee and laughs'],
  scenes: [
    (t) => muur('#f0dfc6', '#b98a5a', 430) + zet(420, 170, 1, rect(-120, -100, 240, 200, C.sky, 3) + circ(60, -46, 24, C.yellow) + ln('M0-100v200M-120 0h240'))
      + zet(116, 470, 1, doos(190, 150)) + zet(100, 320, 1, doos(150, 110)) + zet(740, 480, 1, doos(200, 170)) + zet(748, 310, 1, doos(150, 120))
      + zet(630, 560, 1, plant(-6, -76, 1.1) + open(170, 120)) + zet(196, 566, 1, doos(150, 96))
      + zet(390, 542, 1.6, limb([[0, -14], [66, -70], [92, -8]], C.blue, 24) + path('M80 0h40v-9q-13-10-25-10h-15z', C.paper) + wie('vrouw', { legs: 'none', hair: HAAR.rood, style: 'bun', shirt: C.yellow, mouth: 'lach', arm: [60, -14], vast: g(6, -8, 0.95, ding.kopje(C.red, t)), arm2: [-46, 108] }) + limb([[4, -12], [80, -62], [112, -4]], C.blue, 24) + path('M100 4h40v-9q-13-10-25-10h-15z', C.paper)),
  ],
});
