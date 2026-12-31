// Two doctors behind their desk, both large and with a stethoscope.
const stetho = ln('M-19-212q-2 34 14 38q18-2 16-38M-5-174v24', INK, 11) + ln('M-19-212q-2 34 14 38q18-2 16-38M-5-174v24', C.sky, 5) + circ(-5, -146, 10, C.grey) + circ(-5, -146, 4, C.paper);
const blad = (f) => zet(430, 786, 1.7, ding.toonbank(620, f));
reel({
  title: 'Welke huisarts?',
  q: 'Welke huisarts kiest u? Vertel ook waarom.',
  a: 'Ik *kies* de huisarts op plaatje 2,|_want_ ik *kan* makkelijker met een man|over mijn problemen praten.|Hij *ziet* er ook vriendelijk uit.',
  hint: ['Ik kies …', 'want …', 'Hij / Zij ziet er … uit'],
  pics: 2, kies: 2,
  see: ['a woman doctor with a clipboard at her desk', 'a friendly man doctor waves'],
  scenes: [
    (t) => decor.praktijk(t)
      + zet(370, 780, 2.1, wie('vrouw', { hair: HAAR.bruin, style: 'bun', shirt: C.teal, jas: C.paper, knoop: 0, arm: [70, 34 + 3 * Math.sin(t * 1.8)], vast: g(6, -30, 1, rect(-32, -44, 64, 86, C.brown, 5) + rect(-25, -34, 50, 70, C.paper, 2) + rect(-12, -50, 24, 14, C.grey, 3) + ln('M-15-16h30M-15-2h30M-15 12h18', INK, 4), 8) }) + stetho)
      + blad('#c98c5c') + zet(640, 520, 1.15, ding.scherm()),
    (t) => muur('#efe6d2', '#c9a98a') + raam(150, 170, 150, 170) + zet(700, 190, 1, rect(-60, -80, 120, 160, C.paper, 4) + txt(0, -34, 'E', 44) + txt(0, 6, 'F P', 34) + txt(0, 38, 'T O Z', 25) + txt(0, 62, 'L P E D', 17))
      + zet(400, 780, 2.1, wie('man', { skin: 'b', hair: HAAR.zwart, shirt: C.yellow, das: C.red, jas: C.paper, knoop: 0, mouth: 'lach', arm: [84 + 7 * Math.sin(t * 3), -34], arm2: [-40, 100] }) + path('M10-263h18q-2 6-5 8h-8q-4-2-5-8z', C.paper, '') + stetho)
      + blad(C.teal) + zet(610, 522, 1.3, ding.laptop()),
  ],
});
