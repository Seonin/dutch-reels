reel({
  title: 'Een fooi geven',
  q: 'Ik geef in een restaurant altijd een fooi. Geeft u een fooi? Vertel ook waarom.',
  a: 'Ja, ik *geef* meestal een fooi|_als_ de bediening goed *is* en het eten lekker *is*.|Ik *geef* ongeveer tien procent,|_want_ de ober *werkt* hard en *verdient* niet veel.|_Als_ de ober onvriendelijk *is*, *geef* ik geen fooi.',
  hint: ['Ja, ik geef …', 'Nee, ik geef …', 'want …'],
  pics: 0,
  see: ['a woman at a restaurant table gives money to a friendly waiter'],
  scenes: [
    (t, p) => decor.restaurant(t)
      + g(30, 16, 0.92, spiegel(572, 556, 1.24, mens({ skin: 'c', hair: HAAR.zwart, shirt: C.paper, pants: INK, das: INK, schort: '#7a2f38', mouth: 'lach', arm: [98, 24], arm2: [-30, 112] }))
      + zet(182, 556, 1.24, ding.stoel('#8c6239'))
      + zet(190, 418, 1.24, mens({ skin: 'a', hair: HAAR.blond, style: 'long', shirt: C.blue, legs: 'sit', arm: [92, 36 + 2 * Math.sin(t * 2.2)], vast: g(56, -2, 1.12, ding.geld('€ 5')), arm2: [40, 90] }))
      + zet(388, 570, 1.5, ding.tafelkleed(186, C.paper)) + zet(416, 380, 0.9, ding.vis()) + zet(318, 362, 0.86, ding.glas('#a8324a'))
      + pop(p(2), 740, 260, circ(0, 0, 62, C.yellow) + tekst(0, 17, '10%', 48), 1, 5)),
  ],
});
