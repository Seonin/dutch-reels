const COL = { skin: 'b', hair: HAAR.zwart, beard: 1, shirt: C.paper, schort: C.orange };
reel({
  title: 'Het werk is klaar',
  q: 'Het werk is klaar. Vertel uw collega wat hij moet doen.',
  a: '_Eerst_ *moet* je het geld tellen.|_Daarna_ *doe* je het licht uit.|_Tot slot_ *doe* je de deur op slot.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 3],
  see: ['a man in an apron counts the money of the till', 'he has his finger on the light switch of the shop', 'he locks the door of the shop from outside'],
  scenes: [
    (t) => { const k = 0.5 + 0.5 * Math.sin(t * 1.6);
      return decor.winkel(t) + flat(0, 0, 860, 460, '#ece4d499')
        + zet(230, 650, 1.56, mens({ ...COL, arm: [92 + 10 * k, 66 - 12 * k], vast: g(26, 2, 0.8, ding.geld('€ 20'), 6), arm2: [70, 40], vast2: g(20, -14, 0.8, ding.geld('€ 20'), -34) + g(28, -4, 0.8, ding.geld('€ 20'), -16) }))
        + zet(430, 640, 1.25, ding.toonbank(700)) + zet(690, 434, 1.95, ding.kassa())
        + zet(488, 432, 1.2, [0, 1, 2].map((i) => g(i % 2 ? 3 : -2, -24 - i * 9, 1, ding.geld('€ 20'))).join('')) + zet(96, 432, 1, [0, 1, 2, 3, 4].map((i) => ov(0, -8 - i * 12, 30, 9, C.yellow)).join('') + [0, 1, 2].map((i) => ov(56, -8 - i * 12, 24, 8, C.grey)).join('')); },
    (t, p) => { const uit = p(1) > 1.1, k = 3 * Math.sin(t * 2);
      return muur('#efe2c4', '#b98a5a', 500) + (uit ? '' : path('M560 170L400 620H860V560L720 170z', '#fff3b0aa', '')) + zet(640, 180, 1, ln('M0-200v110', INK, 7) + circ(0, 0, 30, uit ? '#d8d3c4' : '#fff3b0') + path('M-92 6q8-96 92-96t92 96z', C.teal))
        + zet(640, 500, 1, rect(-150, -130, 300, 130, C.brown, 6) + rect(-164, -146, 328, 24, '#8c6239', 5)) + zet(690, 356, 1.1, ding.kassa()) + zet(452, 286, 1.25, ding.schakelaar(uit ? 0 : 1))
        + zet(262, 566, 1.4, mens({ ...COL, arm: [106 + k * 0.6, 14 + (uit ? 6 : 0)] })) + (uit ? flat(0, 0, 860, 620, '#18244a70') : ''); },
    (t) => { const a = 26 * Math.sin(t * 1.5);
      return flat(0, 0, 860, 620, '#6f7fa6') + flat(0, 536, 860, 90, '#565d74') + ln('M0 536h860')
        + zet(110, 420, 1, rect(-150, -270, 260, 270, C.paper, 4) + rect(-134, -254, 228, 238, '#33446b')) + zet(600, 552, 1.4, rect(-100, -336, 200, 336, C.paper, 3) + rect(-82, -318, 164, 318, C.red, 2) + rect(-54, -290, 108, 150, '#33446b', 4) + rect(-46, -246, 92, 48, C.paper, 5) + tekst(0, -213, 'DICHT', 25, C.red) + rect(-74, -172, 26, 66, C.yellow, 7) + ln('M-61-152h40', INK, 14) + ln('M-61-152h40', C.yellow, 6) + circ(-61, -122, 4, INK))
        + zet(276, 566, 1.4, mens({ ...COL, arm: [98, 82], vast: g(4, 0, 1, circ(4, 0, 16, C.yellow) + g(20, 0, 1, rect(0, -5, 44, 10, C.yellow, 2) + path('M26 5h14v10h-14z', C.yellow)), 0) + g(6, 12, 0.9, ding.sleutels(), a * 0.6) })); },
  ],
});
