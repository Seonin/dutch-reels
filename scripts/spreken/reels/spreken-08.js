reel({
  title: 'Volgende zomer',
  q: 'Volgende zomer ga ik naar mijn familie. Wat gaat u volgende zomer doen? Vertel ook met wie.',
  a: 'Volgende zomer *ga* ik met mijn gezin naar Zuid-Afrika.|We *bezoeken* mijn familie|en we *gaan* samen barbecueën.|We *blijven* daar drie weken.',
  hint: ['Volgende zomer ga ik …', 'We …'],
  pics: 0,
  say: { 'barbecueën': 'barbekjoewen' },
  see: ['a family at a barbecue in the sun in South Africa, a flat mountain behind them'],
  scenes: [
    (t, p) => {
      const acacia = (x, y, s) => zet(x, y, s, ln('M0 0Q-4-60-30-110M-2-60Q10-90 34-112', INK, 18) + ln('M0 0Q-4-60-30-110M-2-60Q10-90 34-112', '#8c6239', 9) + ov(0, -122, 100, 28, '#7d9a45'));
      return flat(0, 0, 860, 620, '#bfe0ee') + zon(450, 134, t, 44) + path('M170 380L275 200Q300 186 340 190H640Q676 186 700 204L820 380z', '#9c7f86') + path('M340 380L400 270M560 380L520 260M650 380L640 290', 'none', 'stroke="#836870" stroke-width="8" stroke-linecap="round"')
        + flat(0, 372, 860, 250, '#d6b75f') + ln('M0 372H860') + acacia(60, 400, 1) + acacia(800, 396, 0.9)
        + zet(104, 548, 1.2, wie('vrouw2', { shirt: C.yellow, rok: C.teal, mouth: 'lach', arm: 'hou', vast: g(20, -4, 0.45, ding.bord()) }))
        + spiegel(662, 548, 1.2, wie('opa', { skin: 'b', beard: 1, bril: 0, shirt: C.paper, hoed: 'hoed', kleur: C.brown, arm: [50, 34], vast: g(20, -4, 0.5, ding.bord()) }))
        + spiegel(780, 556, 1.24, wie('meisje', { skin: 'b', hair: HAAR.zwart, shirt: C.orange, arm: [56, -60 + 8 * Math.sin(t * 4)] }))
        + zet(465, 556, 1.2, ding.barbecue(t))
        + zet(292, 556, 1.32, wie('man2', { shirt: C.red, schort: C.paper, arm: [92, 20 + 7 * Math.sin(t * 1.8)], vast: ln('M-6 2L52 22M-6 2L50 34', INK, 6) + rect(38, 18, 44, 18, '#a8652f', 9) }));
    },
  ],
});
