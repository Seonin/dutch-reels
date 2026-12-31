reel({
  title: 'Een belangrijke afspraak',
  q: 'U heeft morgen een belangrijke afspraak. Wat doet u?',
  a: 'Vanavond *leg* ik mijn nette kleren klaar|en *zoek* ik het adres op.|Morgen *sta* ik vroeg op,|_omdat_ ik op tijd *wil* komen.|Ik *neem* ook mijn paspoort mee.',
  hint: ['Vanavond …', 'Morgen …', 'Ik neem … mee'],
  pics: 0,
  see: ['a woman in the bedroom in the evening holds a neat jacket, on the table an alarm clock, the address on a phone and a passport'],
  scenes: [
    (t, p) => decor.slaapkamer(t)
      + zet(215, 505, 0.95, ding.bed(C.red, 420))
      + zet(712, 545, 1, rect(-106, -165, 212, 165, C.brown, 6) + ln('M-106-84h212') + circ(0, -124, 7, INK) + circ(0, -42, 7, INK))
      + zet(648, 338, 1, ln('M-22 34l-8 12M22 34l8 12', INK, 9) + circ(-24, -36, 15, C.red) + circ(24, -36, 15, C.red) + circ(0, 0, 42, C.paper) + ln('M0 0V22M0 0V-30', INK, 6) + circ(0, 0, 5, INK, ''))
      + pop(p(1), 726, 338, g(0, 0, 1, rect(-26, -46, 52, 90, INK, 9) + rect(-19, -36, 38, 68, '#cfe3cf', 2, '') + ln('M-16 10l32-20M-4-32v60', '#fff', 6) + path('M0 14q-16-20-16-30a16 16 0 0 1 32 0q0 10-16 30z', C.red) + circ(0, -16, 5, C.paper, '')))
      + pop(p(4), 789, 338, ding.paspoort(), 0.9)
      + zet(330, 560, 1.28, wie('vrouw', { hair: HAAR.bruin, style: 'bun', shirt: C.yellow, pants: '#7d8fb3', arm: [94, -22], vast: g(0, 0, 0.92, ln('M0 6v-14q0-14 14-12', INK, 6) + ln('M-66 34L0 4L66 34', INK, 9)
        + path('M-30 16L-84 44l12 128l28-4V196H44V168l28 4L84 44L30 16z', C.navy) + path('M-26 14h52L0 92z', C.paper) + path('M-7 22h14l5 44L0 80l-12-14z', C.red) + ln('M-30 16L0 96L30 16M0 96V194', INK, 5) + circ(10, 122, 5, C.yellow, '') + circ(10, 152, 5, C.yellow, ''), 2.5 * Math.sin(t * 1.6)) })),
  ],
});
