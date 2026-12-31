// The man with the grey beard, his tie and his brown bag; two colleagues in the last picture.
const heer = (o) => mens({ skin: 'c', hair: HAAR.grijs, beard: 1, bril: 1, shirt: C.paper, das: C.red, pants: C.navy, ...o });
const punt = () => g(0, 0, 0.86, path('M-88 0L-4-38Q6 0-4 38z', C.yellow) + path('M-8-46Q20-50 18 0Q20 50-8 46Q2 0-8-46z', '#d9984e') + [[-54, 0], [-24, -13], [-24, 15]].map(([x, y]) => circ(x, y, 9, C.red, `stroke="${INK}" stroke-width="3"`)).join(''), 22);
reel({
  title: 'Een dag op kantoor',
  q: 'Een man gaat naar zijn werk. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ *zit* de man met zijn tas op een bank|en *werkt* hij op zijn laptop.|_Daarna_ *is* hij op kantoor.|Hij *staat* aan zijn bureau|en *typt* op de computer.|_Tot slot_ *heeft* hij pauze|en *eet* hij pizza met zijn collega’s.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 2, 2, 2, 3, 3],
  say: { laptop: 'leptop' },
  see: ['a man sits on a bench at the station with his laptop, his bag next to him', 'he stands at a high desk and types, his bag on the floor', 'he eats pizza with two colleagues'],
  scenes: [
    (t) => decor.station(t) + [0, 1].map((i) => zet(((t * 24 + 940 + i * 1000) % 2000) - 500, 392, 1.5, ding.trein())).join('')
      + zet(400, 566, 1.5, ding.parkbank()) + zet(276, 424, 1.45, ding.tas())
      + zet(400, 424, 1.42, heer({ legs: 'sit', arm2: [66, 66 + 2 * Math.sin(t * 9)], arm: [74, 66 + 2 * Math.cos(t * 9)] }) + g(74, -36, 1.05, ding.laptopzij())),
    (t) => decor.kantoor(t)
      + zet(590, 0, 1, ln('M-150 392V562M180 392V562', INK, 26) + ln('M-150 392V562M180 392V562', C.grey, 14) + rect(-216, 372, 440, 24, C.brown, 6)) + zet(604, 376, 1.5, ding.scherm() + ln([0, 1, 2, 3].map((i) => `M-48 ${-104 + i * 16}h${i < 3 ? [84, 62, 92][i] : 20 + 60 * ((t * 0.12) % 1)}`).join(''), C.navy, 5))
      + zet(446, 372, 1, rect(-56, -14, 108, 14, '#6d7880', 4)) + zet(116, 566, 1.45, ding.tas())
      + zet(280, 566, 1.38, heer({ arm2: [84, 60 + 2 * Math.sin(t * 9)], arm: [104, 60 + 2 * Math.cos(t * 9)] })),
    (t) => muur('#e3e6ea', '#b9a78c') + raam(430, 130, 220, 120)
      + zet(156, 566, 1.5, heer({ arm: [90, -10 + 3 * Math.sin(t * 1.6)], vast: punt() }))
      + zet(430, 540, 1.36, wie('vrouw3', { shirt: C.orange, mouth: praat(t), arm: [90, -10], vast: punt() }))
      + spiegel(748, 566, 1.42, wie('man', { shirt: C.green, arm: [90, -10 + 3 * Math.sin(t * 1.4 + 2)], vast: punt() }))
      + zet(430, 640, 1, rect(-450, -224, 900, 150, '#d9a56c', 6) + rect(-450, -76, 900, 90, C.brown, 6)) + zet(430, 484, 1.85, ding.pizza()),
  ],
});
