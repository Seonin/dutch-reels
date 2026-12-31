reel({
  title: 'Hoe vaak naar de tandarts?',
  q: 'Ik ga twee keer per jaar naar de tandarts. Hoe vaak gaat u naar de tandarts? Vertel ook waarom.',
  a: 'Ik *ga* één keer per jaar naar de tandarts,|_want_ de tandarts *is* erg duur.|Ik *moet* het zelf betalen,|_want_ het *zit* niet in mijn basisverzekering.',
  hint: ['Ik ga … keer per jaar …', 'want …'],
  pics: 0,
  see: ['a man in the dentist\'s chair, the dentist looks at his teeth, a bill with a lot of euros'],
  scenes: [
    (t, p) => muur('#d5e3ef', '#a9b8c4', 480)
      + g(22, 6, 0.95, zet(700, 556, 1, rect(-110, -170, 220, 170, C.paper, 6) + rect(-120, -186, 240, 22, C.teal, 5) + ln('M-110-112H110M-110-56H110') + [-140, -84, -28].map((y) => rect(-22, y, 44, 10, INK, 4)).join('')) + zet(650, 372, 1, rect(-50, -8, 100, 10, C.grey, 4) + ln('M-30-12h50M-24-20h44', INK, 5))
      + spiegel(408, 552, 1.22, mens({ skin: 'a', hair: HAAR.bruin, style: 'bun', bril: 1, jas: C.paper, shirt: C.teal, want: '#8fc7d6', arm: [[14, 24], [54, 32], [102, 1 + 2 * Math.sin(t * 3)]], vast: ln('M0 0l34 12', INK, 9) + ln('M0 0l34 12', C.grey, 5) + circ(38, 14, 9, C.sky), arm2: [-32, 112] }))
      + zet(340, 566, 1.28, ln('M10-34v28M-60-4H90', INK, 15) + path('M-182-196l34-18l128 116h134l58 56l-22 22l-52-42H-30z', C.orange)
        + limb([[-14, -104], [58, -122], [104, -98]], C.navy, 22) + limb([[104, -98], [150, -58]], C.navy, 22) + g(154, -50, 1, path('M-15 0h40v-9q-13-10-25-10h-15z', INK), -50)
        + g(-18, -96, 0.94, mens({ skin: 'd', hair: HAAR.zwart, shirt: C.yellow, legs: 'none', mouth: 'talk', arm: [40, 92], arm2: null }), -46))
      + zet(120, 0, 1, ln('M0 0V70L74 130', INK, 11) + path('M52 118l60 30l-20 34l-60-30z', C.yellow))
      + pop(p(1), 672, 212, rect(-96, -122, 192, 244, C.paper, 4) + tekst(0, -78, 'REKENING', 31) + ln('M-66-44h84M-66-18h110M-66 8h70', '#b9b09a', 7) + txt(0, 92, '€ 180', 68, C.red), 1, 4)),
  ],
});
