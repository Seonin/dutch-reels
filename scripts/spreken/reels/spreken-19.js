reel({
  title: 'Later',
  q: 'Na mijn cursus wil ik verder studeren. Wat wilt u later doen? Vertel ook waarom.',
  a: 'Na mijn cursus *wil* ik weer werken als manager,|_want_ ik *houd* niet van studeren.|Ik *wil* liever geld verdienen|en met collega’s samenwerken.',
  hint: ['Na mijn cursus wil ik …', 'want …', 'Ik wil liever …'],
  pics: 0,
  say: { manager: 'mennedzjer' },
  see: ['a manager explains a plan on a board to three colleagues at a table'],
  scenes: [
    (t) => muur('#dfe6dc', '#a08a72', 480)
      + zet(404, 204, 1, rect(-126, -120, 252, 220, C.paper, 6) + rect(-126, -120, 252, 20, C.grey, 6) + [0, 1, 2, 3].map((i) => rect(-96 + i * 41, 70 - i * 34, 34, 14 + i * 34, [C.blue, C.yellow, C.orange, C.green][i], 2)).join('') + ln('M-96 26L-34-24L4-20L62-74M36-74h26v26', C.red, 8))
      + spiegel(782, 446, 1.12, wie('man', { hair: HAAR.grijs, bril: 1, shirt: C.orange, legs: 'none', arm: [60, 84], arm2: [40, 90] }))
      + spiegel(666, 446, 1.12, wie('vrouw4', { hair: '#8d5a86', shirt: C.yellow, legs: 'none', arm: [70, 84], arm2: [40, 90], mouth: 'lach' }))
      + spiegel(552, 446, 1.12, mens({ skin: 'a', hair: HAAR.blond, beard: 1, shirt: C.blue, legs: 'none', arm: [62, -50 + 6 * Math.sin(t * 2.4)], arm2: [40, 90] }))
      + zet(656, 560, 1, rect(-168, -130, 336, 124, '#b98a5a', 4) + ln('M-60-120V-8M60-120V-8', '#8c6239', 5) + rect(-188, -146, 376, 26, '#c98c5c', 6)) + zet(616, 400, 0.9, ding.kopje(C.red, t)) + zet(742, 412, 0.95, path('M-44-6h70l18 10h-104z', C.paper))
      + zet(178, 566, 1.32, wie('vrouw2', { jas: C.navy, shirt: C.paper, pants: '#57504a', mouth: praat(t * 0.7), arm: [[14, 24], [60, 30], [104, 2 + 3 * Math.sin(t * 2)]], arm2: [-32, 112] })),
  ],
});
