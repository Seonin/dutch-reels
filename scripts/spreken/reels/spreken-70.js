// The one who tells: a woman with a red headscarf and a yellow jumper, the same in every picture.
const ik = { skin: 'c', hair: C.red, style: 'hijab', shirt: C.yellow, pants: C.navy };
const toren = path('M-150 0Q-62-160-28-320L-12-440h24L28-320Q62-160 150 0H88Q70-92 0-92T-88 0z', '#a07b5a') + ln('M-100-70L-52-140M100-70L52-140M-62-150L40-226M62-150L-40-226M-36-240L22-330M36-240L-22-330M-18-340L10-420M18-340L-10-420', INK, 4) + rect(-92, -140, 184, 18, '#8c6239', 3) + rect(-54, -240, 108, 16, '#8c6239', 3) + rect(-22, -400, 44, 12, '#8c6239', 3) + ln('M0-440v-34', INK, 7);
reel({
  title: 'Een weekend in Parijs',
  q: 'Vertel over uw weekend in Parijs. Wat vond u leuk en wat niet?',
  a: 'Mijn weekend in Parijs *was* leuk.|Ik *heb* de Eiffeltoren gezien,|_maar_ de rij *was* veel te lang.|_Daarna_ *heb* ik lekker gegeten|in een Frans restaurant.|Ik *heb* ook met de metro gereisd,|en die *was* snel en schoon.',
  hint: ['Ik heb … gezien', 'Daarna …', 'Ik heb ook …'],
  pics: 3, show: [0, 1, 1, 2, 2, 3, 3],
  see: ['the Eiffel Tower with a long queue, she is the last', 'she eats in a French restaurant', 'she stands in the metro'],
  scenes: [
    (t) => buiten(C.sky, '#8dbb73', 440) + wolk(390, 130, 1, t) + path('M0 620L560 440h130L860 560v60z', '#d9c79a', '') + zet(630, 472, 0.86, toren)
      + [['man2', 586, 486, 0.52], ['vrouw', 536, 496, 0.6], ['opa', 474, 510, 0.7], ['vrouw3', 396, 526, 0.82], ['man', 296, 546, 0.98]].map(([n, x, y, s], i) => zet(x, y, s, wie(n, { step: 3 * Math.sin(t * 1.6 + i) }))).join('')
      + zet(150, 572, 1.22, wie('vrouw4', { ...ik, rugzak: C.blue, mouth: 'flat', brow: 1, arm: 'heup' })),
    (t) => { const e = 0.5 - 0.5 * Math.cos(t * 1.3);
      return muur('#e9d3c4', '#a9764a') + zet(600, 190, 1, rect(-110, -120, 220, 240, '#4a5a86', 4) + g(0, 112, 0.46, toren) + rect(-110, -120, 220, 240, 'none', 4)) + zet(108, 130, 1, rect(-60, -40, 40, 80, C.blue, 0) + rect(-20, -40, 40, 80, C.paper, 0) + rect(20, -40, 40, 80, C.red, 0))
        + zet(250, 580, 1.36, ding.stoel()) + zet(262, 432, 1.5, wie('vrouw4', { ...ik, legs: 'sit', arm: [94 - 22 * e, 54 - 44 * e], vast: g(2, 0, 1, ln('M0 14V-30M-9-46v14q0 6 9 6t9-6v-14M0-46v18', INK, 5), 60 - 60 * e) }))
        + zet(570, 590, 1.36, ding.tafelkleed(330)) + zet(490, 426, 1.1, ding.vis()) + zet(740, 410, 1.4, ding.glas()) + zet(652, 414, 0.9, ding.brood()); },
    (t) => muur('#e6ecec', '#9aa5a8', 470) + zet(430, 210, 1, rect(-390, -110, 780, 230, '#1f2b3a', 20)) + `<svg x="46" y="106" width="768" height="218" viewBox="46 106 768 218">${[0, 1, 2, 3].map((i) => rect(900 - ((t * 420 + i * 260) % 1040), 150 + (i % 2) * 90, 120, 12, C.yellow, 6, '')).join('')}</svg>`
      + cut(rect(410, 92, 40, 246, '#e6ecec', 0)) + zet(610, 58, 1, rect(-120, -34, 240, 64, C.teal, 8) + tekst(0, 15, 'METRO', 46, '#fff'))
      + zet(670, 500, 1.2, rect(-120, -110, 240, 40, C.orange, 10) + rect(-120, -190, 240, 90, C.orange, 14) + ln('M-100-70V0M100-70V0', INK, 12)) + zet(610, 414, 1.2, wie('man2', { legs: 'sit', arm: 'kijk', vast: ding.telefoon(), shirt: C.green }))
      + zet(400, 600, 1, rect(-8, -600, 16, 600, C.grey, 4)) + zet(290, 572, 1.38, wie('vrouw4', { ...ik, rugzak: C.blue, arm: [80 + 2 * Math.sin(t * 2), 10] })),
  ],
});
