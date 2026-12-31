reel({
  title: 'Vrijwilligerswerk',
  q: 'Ik help elke zaterdag bij de voetbalclub. Wat voor vrijwilligerswerk wilt u doen? Vertel ook waarom.',
  a: 'Ik *wil* graag als vrijwilliger bij de voedselbank helpen,|_want_ sommige gezinnen *hebben* te weinig geld voor eten.|Ik *kan* daar pakketten inpakken|en met mensen praten.|Zo *oefen* ik ook mijn Nederlands.',
  hint: ['Ik wil graag …', 'want …', 'Ik kan …'],
  pics: 0,
  see: ['the food bank: a volunteer packs a box with food, a mother and a child wait'],
  scenes: [
    (t, p) => muur('#e6ead2', '#c9bfae')
      + zet(447, 116, 1, rect(-200, -38, 400, 76, C.green, 8) + tekst(0, 17, 'VOEDSELBANK', 45, '#fff'))
      + zet(185, 545, 1.21, wie('vrouw4', { hair: C.orange, shirt: C.navy, schort: C.green, mouth: p(3) > 0 && p(3) < 3 ? praat(t) : 'smile', arm2: [80, 66], arm: [98, 4 + 7 * Math.sin(t * 2)], vast: g(8, -16, 0.95, ding.brood()) }))
      + zet(330, 566, 1.2, ding.tafel(440))
      + zet(385, 426, 1, rect(-14, -176, 40, 100, C.paper, 4) + path('M-14-176l20-24l20 24z', C.blue) + rect(-14, -146, 40, 30, C.blue, 0) + circ(68, -106, 25, C.red) + path('M42-96q-20-60 4-82q24 20 0 82z', C.green) + path('M-96-104l-34 26M96-104l34 26', 'none', `stroke="${INK}" stroke-width="16" stroke-linecap="round"`) + rect(-96, -104, 192, 104, '#d2a56d', 3) + ln('M-96-104l-34 26M96-104l34 26', '#ead0a4', 9) + g(0, -50, 0.9, heart()))
      + spiegel(655, 552, 1.2, wie('vrouw', { hair: HAAR.blond, shirt: C.red, arm: 'rust', arm2: [-40, 96] })) + spiegel(778, 556, 1.24, wie('jongen', { skin: 'a', hair: HAAR.blond, shirt: C.yellow, arm: [70, -34 + 10 * Math.sin(t * 4)] })),
  ],
});
