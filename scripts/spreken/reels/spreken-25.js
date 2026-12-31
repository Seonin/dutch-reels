const tafeltje = rect(44, -60, 128, 14, C.brown, 4) + ln('M152-46V98', INK, 15) + ln('M152-46V98', C.brown, 7);
const cursist = (x, t, name, o, f) => zet(x, 546, 1, ding.stoel('#8c6239')) + zet(x, 436, 1.06, tafeltje + wie(name, { legs: 'sit', arm: [78, 40], arm2: [70, 44], vast: g(22, -12, 0.74, ding.openboek(f)), ...o }));
reel({
  title: 'Drie dingen in de les',
  q: 'Noem drie dingen die de cursisten doen.',
  a: 'De cursisten *zitten* in het klaslokaal|en *luisteren* naar de docent.|Ze *kijken* naar het bord,|_want_ de docent *legt* de grammatica uit.|Ze *lezen* ook een tekst in hun boek.',
  hint: ['De cursisten zitten …', 'Ze kijken …', 'Ze lezen …'],
  pics: 1,
  see: ['three students at tables with open books, the teacher explains grammar at the board'],
  scenes: [
    (t) => decor.klas(t) + tekst(400, 150, 'ik <tspan fill="#f2c03c">werk</tspan>', 74, '#fff') + ln('M354 172h170', C.yellow, 7)
      + spiegel(764, 522, 1.2, wie('vrouw', { bril: 1, shirt: C.navy, rok: C.red, pants: SK.a, arm: [96, -52 + 5 * Math.sin(t * 2)], arm2: [40, 84], vast: g(10, -8, 1, rect(-6, -5, 32, 10, '#fff', 3), -35), mouth: praat(t * 0.6) }))
      + cursist(90, t, 'vrouw4', { shirt: C.orange }, C.blue) + cursist(290, t, 'man2', { shirt: C.green }, C.red) + cursist(490, t, 'vrouw', { style: 'bun', hair: HAAR.blond, shirt: '#a987b3' }, C.yellow),
  ],
});
