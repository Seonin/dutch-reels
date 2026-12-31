const zij62 = (o) => wie('vrouw2', { shirt: C.red, ...o }), feesthoed = (f, x = 0, y = -302) => g(x, y, 1, hoed(f));
reel({
  title: 'Een feest: thuis of uit?',
  q: 'Waar viert u liever een feest: thuis of in een restaurant? Vertel ook waarom.',
  a: 'Ik *kies* plaatje 2.|Ik *vier* een feest liever in een restaurant,|_want_ daar *is* veel keuze op de menukaart.|Ik *hoef* dan ook niet te koken en af te wassen,|_dus_ ik *heb* meer tijd voor mijn gasten.',
  hint: ['Ik kies plaatje …', 'Ik vier …', 'want …'],
  pics: 2, kies: 2,
  see: ['a party at home: a woman brings a cake to two guests with party hats', 'a party in a restaurant: the same people at a table, the woman holds the menu, a waiter brings food'],
  scenes: [
    (t) => muur('#dfe9de', '#c79a68') + slinger(30 + 2 * Math.sin(t * 1.2)) + raam(90, 230, 110, 130)
      + zet(566, 500, 1.12, wie('vrouw3', { mouth: 'lach', arm: 'rust' }) + feesthoed(C.teal))
      + spiegel(728, 566, 1.2, ding.stoel()) + spiegel(728, 446, 1.2, wie('opa', { legs: 'sit', arm: [66, 36 + 5 * Math.sin(t * 3)], mouth: 'lach', shirt: C.blue }) + feesthoed(C.yellow, 0, -202))
      + zet(560, 572, 1.2, ding.tafelkleed(250, C.paper)) + [470, 572, 660].map((x) => zet(x, 420, 0.42, ding.bord())).join('') + zet(520, 398, 0.95, ding.glas(C.orange)) + zet(622, 398, 0.95, ding.glas(C.orange))
      + zet(228, 566, 1.32, zij62({ schort: C.paper, loop: 0.18 + 0.02 * Math.sin(t * 2), mouth: 'lach', arm: [84, 48], arm2: [98, 48], vast: g(34, -14, 1, ding.taart()) })),
    (t) => { const v = Math.sin(t * 5);
      return muur('#e9d3c4', '#a9764a') + cut([290, 480].map((x) => ln(`M${x} 0v66`, INK, 5) + path(`M${x - 50} 106q8-46 50-46t50 46z`, C.orange)).join(''))
        + spiegel(752, 540, 1.16, mens({ skin: 'a', hair: HAAR.blond, shirt: C.paper, das: INK, pants: INK, schort: INK, arm: [66, 36 + 2 * Math.sin(t * 2)], vast: g(8, -14, 0.8, ding.pizza()) }))
        + zet(388, 520, 1.16, wie('vrouw3', { mouth: praat(t), arm: 'rust' }))
        + zet(200, 570, 1.25, ding.stoel()) + zet(200, 446, 1.25, zij62({ legs: 'sit', mouth: 'lach', arm: [76, 44], vast: g(10, -20, 0.92, ding.kaart('MENU')) }))
        + spiegel(588, 570, 1.25, ding.stoel()) + spiegel(588, 446, 1.25, wie('opa', { legs: 'sit', mouth: 'lach', shirt: C.blue, arm: [62, 26], vast: ding.glas(C.orange) }))
        + zet(396, 576, 1.2, ding.tafelkleed(230, C.paper)) + [325, 480].map((x) => zet(x, 423, 0.42, ding.bord())).join('') + zet(402, 402, 0.95, rect(-9, -20, 18, 46, C.paper) + path(`M0-22q-${13 + v}-14 0-${32 + 2 * v}q13 18 0 ${32 + 2 * v}z`, C.orange)); },
  ],
});
