reel({
  title: 'Uw pakket',
  q: 'Waar krijgt u uw pakket liever: thuis of bij een afhaalpunt? Vertel ook waarom.',
  a: 'Ik *krijg* mijn pakket liever thuis,|_want_ dan *hoef* ik niet naar het afhaalpunt te gaan.|Vooral grote pakketten *zijn* zwaar,|en ik *heb* geen auto.|Ik *werk* vaak thuis,|_dus_ ik *kan* zelf de deur opendoen voor de bezorger.',
  hint: ['Ik krijg …', 'want …', 'dus …'],
  pics: 2, kies: 1,
  see: ['a woman opens the door of her house, a man brings a big parcel', 'people with a phone wait in a queue at a pick-up point full of parcels'],
  scenes: [
    (t) => flat(0, 0, 860, 620, '#b9694a') + [...Array(12)].map((_, r) => [...Array(7)].map((_, i) => ln(`M${i * 140 + (r % 2) * 70 - 20} ${24 + r * 40}h52`, '#a2573a', 6)).join('')).join('') + flat(0, 480, 860, 140, '#c9bfae') + ln('M0 480H860')
      + cut(rect(612, 130, 200, 190, C.paper, 4) + rect(628, 146, 168, 158, C.sky) + ln('M712 146v158')) + cut(rect(600, 316, 224, 18, C.paper, 4))
      + ding.deur(300, 494, 1.32, C.teal, 1) + zet(424, 160, 1, rect(-26, -24, 52, 48, C.navy, 6) + tekst(0, 13, '12', 34, '#fff'))
      + zet(300, 520, 1.16, wie('vrouw', { arm: [80, 46], arm2: [86, 66], mouth: 'lach' })) + zet(300, 536, 1, rect(-130, -14, 260, 26, '#8d8377', 4))
      + spiegel(608, 566, 1.26, wie('man2', { hoed: 'pet', kleur: C.orange, shirt: C.orange, arm: [88, 66 + 3 * Math.sin(t * 3)], arm2: [92, 10 + 3 * Math.sin(t * 3)], vast: g(5, 28, 1, doos(136, 124)) })),
    (t) => muur('#dfe3ea', '#c9bfae') + zet(620, 330, 1, rect(-210, -190, 420, 190, '#e7ddc8', 4) + [[-150, 90, 60], [-46, 96, 78], [62, 100, 54], [156, 72, 76]].map(([x, w, h]) => g(x, -96, 1, doos(w, h))).join('') + rect(-210, -98, 420, 10, C.brown) + [[-140, 110, 70], [-20, 100, 58], [100, 110, 76]].map(([x, w, h]) => g(x, 0, 1, doos(w, h))).join(''))
      + zet(486, 92, 0.93, rect(-190, -40, 380, 78, C.orange, 8) + tekst(0, 17, 'AFHAALPUNT', 50, '#fff'))
      + spiegel(606, 540, 1.16, wie('man', { shirt: C.orange, arm: [70, 40] })) + zet(660, 590, 1.2, ding.toonbank(300)) + zet(738, 396, 1, doos(110, 76))
      + [['opa', 0], ['vrouw3', 1], ['man3', 2]].map(([n, i]) => zet(96 + i * 160, 570, 1.24, wie(n, { arm: i === 1 ? 'kijk' : 'rust', vast: i === 1 ? ding.telefoon() : '', mouth: 'flat', step: 3 * Math.sin(t * 2 + i) }))).join(''),
  ],
});
