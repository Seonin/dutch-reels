reel({
  title: 'Het weerbericht',
  q: 'Ik kijk elke ochtend naar het weerbericht. Kijkt u naar het weerbericht? Vertel ook waarom.',
  a: 'Ja, ik *kijk* elke ochtend op mijn telefoon|naar het weerbericht,|_want_ in Nederland *regent* het vaak.|_Als_ het *regent*, *trek* ik mijn regenjas aan|en *neem* ik een paraplu mee.',
  hint: ['Ja, ik kijk …', 'want …', 'Als het regent, …'],
  pics: 0,
  see: ['a man looks at the weather on his phone, it rains outside, a raincoat and an umbrella are ready'],
  scenes: [
    (t, p) => muur('#dfe6d5', '#b98a5a')
      + zet(490, 210, 1, rect(-108, -118, 216, 236, '#93aab6') + path('M-106 116V60q50-30 106-6t106-8v70z', '#7d9a6a', '')
        + [...Array(18)].map((_, i) => { const x = -92 + ((i * 47) % 188), y = -108 + ((i * 71 + t * 150) % 190); return ln(`M${x} ${y}l-5 24`, '#eef7fa', 6); }).join('') + ln('M0-118v236M-108 0h216', INK, 14) + ln('M0-114v228M-104 0h208', C.paper, 6) + rect(-122, 114, 244, 16, C.paper, 4))
      + zet(712, 170, 1, rect(-100, -14, 200, 26, C.brown, 6) + circ(-46, 4, 8, INK) + circ(56, 4, 8, INK))
      + zet(672, 190, 1, path('M-26-6q26-22 52 0l54 40l16 108l-34 6l-12-52v136h-100V96l-12 52l-34-6l16-108z', C.yellow) + path('M-26-6q26 44 52 0q-6 44-26 44T-26-6z', '#d9a52c') + ln('M0 42V230') + [80, 124, 168].map((y) => circ(12, y, 6, INK, '')).join(''))
      + zet(784, 182, 1, ln('M-14 10q0-20 14-18q12 2 12 20V300', INK, 9) + path('M-10 60h42l-14 200h-14z', C.red) + ln('M12 62V250', INK, 4))
      + zet(672, 545, 1, path('M-60-76h44v50l40 8v18h-84z', C.green) + path('M10-76h44v50l40 8v18H10z', C.green))
      + zet(225, 558, 1.32, wie('man', { hair: HAAR.grijs, bril: 1, shirt: '#8a5a83', pants: '#57504a', arm2: 'rust', arm: [84, 34 + 2 * Math.sin(t * 2)], vast: g(12, -44, 1, rect(-38, -72, 76, 136, INK, 12) + rect(-29, -60, 58, 106, C.sky, 3, '') + g(5, -24, 0.42, cloud(C.paper)) + [0, 1, 2].map((i) => ln(`M${-16 + i * 16} ${4 + ((t * 14 + i * 7) % 18)}l-3 12`, C.blue, 5)).join('')) })),
  ],
});
