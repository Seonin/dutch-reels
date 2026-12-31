reel({
  title: 'Kinderen en de tablet',
  q: 'Mijn kinderen mogen één uur per dag op de tablet. Hoe lang mogen kinderen op een tablet spelen, vindt u? Vertel ook waarom.',
  a: 'Ik *vind* drie uur per week genoeg,|_want_ kinderen *moeten* ook buiten spelen en sporten.|Dat *is* beter voor hun gezondheid en hun ogen.|Mijn dochters *mogen* alleen in het weekend op de tablet.',
  hint: ['Ik vind … genoeg, want …', 'Kinderen moeten …'],
  pics: 0,
  see: ['one girl with a tablet on the sofa inside, her sister plays outside with a ball'],
  scenes: [
    (t) => buiten(C.sky, '#8dbb73', 440) + zon(512, 84, t, 36) + cut(boom(800, 456, 1.45))
      + flat(0, 0, 430, 620, '#eadcc6') + flat(0, 470, 430, 150, '#b98a5a') + ln('M0 470H430') + zet(92, 118, 1, rect(-60, -46, 120, 92, C.paper) + heart(C.red)) + rect(420, -10, 26, 640, '#a9603f', 0)
      + g(12, 7, 0.94, zet(206, 540, 1.24, ding.bank(C.blue, 262))
      + zet(172, 466, 1.62, mens({ kind: 1, skin: 'b', hair: HAAR.zwart, style: 'curl', shirt: C.yellow, pants: '#7a4a6a', legs: 'sit', mouth: 'flat', arm: [74, 56 + 1.5 * Math.sin(t * 7)], vast: g(22, -26, 1.15, ding.tablet(Math.floor(t) % 2 ? C.sky : '#d3e8dc'), 14), arm2: [58, 66] }))
      + zet(596, 560, 1.66, mens({ kind: 1, skin: 'b', hair: HAAR.zwart, style: 'pony', shirt: C.red, pants: C.navy, ren: t * 0.8, mouth: 'lach', arm: [54, 30], arm2: [-46, 52] }))
      + zet(748 + 16 * Math.sin(t * 2), 566, 1.25, g(0, -30, 1, g(0, 30, 1, ding.bal()), 45 * Math.sin(t * 2)))),
  ],
});
