const hij59 = (o) => wie('man2', { shirt: C.orange, ...o });
reel({
  title: 'Bellen of videobellen',
  q: 'Hoe praat u liever met uw familie: bellen of videobellen? Vertel ook waarom.',
  a: 'Ik *bel* mijn familie liever,|_want_ dan *kan* ik tegelijk koken of wandelen.|Bij videobellen *moet* ik stilzitten|en *is* de verbinding vaak slecht.|Ik *bel* mijn moeder elke zondag.',
  hint: ['Ik bel …', 'want …', 'Bij videobellen …'],
  pics: 2, kies: 1,
  see: ['a man walks outside with his phone at his ear', 'two hands hold a phone: a video call with his mother and a child, he is in the small picture'],
  scenes: [
    (t) => { const x = (k, w, u) => (((k - t * u) % w) + w) % w - 200;
      return buiten('#d5e6ea', '#a9b96a', 400) + wolk(190, 100, 0.9, t) + wolk(690, 130, 0.7, t)
        + cut([0, 1, 2, 3].map((i) => g(x(i * 340 + 120, 1360, 22), 404, 0.62, huis(0, 0, 1, ['#a9603f', '#c98456', '#d8b27a', '#8f3f33'][i], [C.teal, C.navy, C.red, C.green][i]).replace(/ filter="url\(#cut\)"/, ''))).join(''))
        + flat(0, 440, 860, 130, '#dccca6') + ln('M0 440H860M0 570H860', '#b9a67c', 5) + [0, 1, 2, 3, 4, 5].map((i) => ov(x(i * 210, 1260, 92), 470 + (i % 3) * 36, 13, 5, '#b9a67c', '')).join('')
        + zet(420, 548, 1.36, hij59({ loop: t * 0.5 + 0.31, mouth: praat(t), jas: C.blue, arm: [[14, 24], [54, 50], [-6, -30]], vast: g(-6, -14, 1, rect(-15, -34, 30, 62, C.paper, 7) + circ(-5, -24, 4, INK, ''), -10), arm2: [-34 - 12 * Math.sin(t * 3), 110] })); },
    (t) => { const w = 9 * Math.sin(t * 5);
      return muur('#dfe9de', '#c79a68', 520) + cut(g(430, 640, 1.9, ding.bank(C.teal, 420))) + limb([[60, 700], [120, 520], [176, 380]], '#8a5230', 54) + limb([[800, 700], [740, 520], [684, 380]], '#8a5230', 54)
        + cut(rect(150, 120, 560, 350, INK, 34) + rect(176, 142, 508, 306, '#f3dcc6', 8)) + '<clipPath id="bel59"><rect x="178" y="144" width="504" height="302" rx="8"/></clipPath><g clip-path="url(#bel59)">' + flat(178, 144, 504, 302, '#ead9c9')
        + g(320, 580, 1.65, wie('oma', { skin: 'b', legs: 'none', mouth: praat(t), arm: [[14, 24], [62, 26], [74 + w, -40]] })) + g(566, 604, 1.3, mens({ legs: 'none', skin: 'b', hair: HAAR.zwart, style: 'curl', shirt: C.yellow, mouth: 'lach' })) + '</g>'
        + cut(rect(572, 150, 104, 108, C.sky, 10)) + '<clipPath id="ik59"><rect x="575" y="153" width="98" height="102" rx="8"/></clipPath><g clip-path="url(#ik59)">' + g(618, 340, 0.8, hij59({ legs: 'none' })) + '</g>'
        + cut(circ(444, 418, 25, C.red) + ln('M431 421q13-11 26 0', '#fff', 9))
        + [0, 1, 2].map((i) => limb([[130, 330 + i * 38], [160, 330 + i * 38]], '#8a5230', 26) + limb([[730, 330 + i * 38], [700, 330 + i * 38]], '#8a5230', 26)).join(''); },
  ],
});
