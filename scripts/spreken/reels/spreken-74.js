const PA = { skin: 'b', hair: HAAR.zwart, beard: 1, shirt: C.orange }, MA = { skin: 'c', hair: HAAR.bruin, style: 'long', shirt: C.teal }, KIND = { kind: 1, skin: 'c', hair: HAAR.zwart, style: 'pony', shirt: C.yellow };
const strohoed = () => path('M-36-4q-4-52 36-52t36 52z', '#ecd08a') + path('M-37-16h74l1 14h-76z', C.red) + ov(0, 0, 74, 13, '#ecd08a');
const palm = (t, x, y, s) => zet(x, y, s, path('M-14 0q6-90 34-170l18 6q-22 80-22 164z', C.brown) + [-160, -115, -65, -20, 20].map((a) => `<g transform="translate(28 -170) rotate(${a + 2 * Math.sin(t * 1.5 + a)})">${path('M0 0q50-34 112 6q-56 0-112-6z', C.green)}</g>`).join(''));
/* Someone who lies on a beach bed, the head to the left and up. 0,0 is where the bed stands on the sand. */
const ligt = (x, y, s, o, f, voet = 0) => { const k = o.kind ? 0.66 : 1, huid = SK[o.skin], teen = (a, b, r) => g(a, b, 1, path('M-10 8v-34q12-14 20-4q4 18 0 38z', huid), r);
  return zet(x, y, s, ln('M-60-34V0M96-34V0M-118-90L-96 0', INK, 11) + g(0, 0, 1, rect(-14, -46, 190 * k + 6, 16, f, 7)) + g(-4, -40, 1, rect(-8, -212 * k - 8, 16, 212 * k + 8, f, 7), -58)
    + g(4, -58, k, limb([[0, -4], [66, -20], [128, 0]], huid, 21) + teen(142, -2, 8 + voet) + limb([[0, 0], [70, -8], [134, 2]], huid, 21) + teen(150, 0, 14 - voet) + limb([[0, -2], [54, -8]], C.navy, 32))
    + g(2, -50, 1, mens({ ...o, legs: 'none' }), -58)); };
reel({
  title: 'Op vakantie met het gezin',
  q: 'Een familie gaat op vakantie. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ *pakt* de familie de koffer in|met kleren, een hoed en een camera.|_Daarna_ *vliegen* ze met het vliegtuig|naar een warm land.|_Tot slot_ *liggen* ze op het strand|in de zon.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 2, 2, 3, 3],
  see: ['father, mother and child put clothes, a hat and a camera in a big suitcase', 'the three of them behind the windows of a plane above a sunny island', 'the three of them lie on beach beds by the sea in the sun'],
  scenes: [
    (t) => muur('#e9dfee', '#b98a5a', 440)
      + zet(430, 500, 1.6, mens({ ...KIND, mouth: 'lach', arm: 'rust' }))
      + zet(140, 580, 1.36, mens({ ...MA, arm: [92, 10 + 7 * Math.sin(t * 2.2)], vast: g(26, 12, 0.92, strohoed()) }))
      + spiegel(724, 588, 1.36, mens({ ...PA, arm: [92, 16 + 7 * Math.sin(t * 2.2 + 2)], vast: g(24, 6, 1.1, ding.camera()) }))
      + cut(rect(-20, 520, 900, 130, C.teal, 20) + ln('M-10 552h880', C.paper, 8))
      + zet(430, 540, 1, rect(-196, -160, 392, 90, '#c9762f', 16) + rect(-178, -146, 356, 70, '#f0d9b0', 8) + g(-104, -78, 0.9, trui(C.red, '')) + rect(-40, -112, 100, 26, C.blue, 8) + rect(-34, -92, 100, 26, C.paper, 8) + g(116, -66, 0.66, ding.broek(C.green)) + rect(-206, -72, 412, 82, C.orange, 16) + rect(-34, -40, 68, 20, 'none', 8) + rect(-150, -72, 26, 26, C.yellow, 3) + rect(124, -72, 26, 26, C.yellow, 3)),
    (t) => flat(0, 0, 860, 620, C.sky) + zon(740, 100, t, 44) + wolk(330, 96, 1, t) + flat(0, 470, 860, 150, '#5f9fc0')
      + path('M470 540q150-84 330 0q20 30-40 32h-250q-60-2-40-32z', '#ecd6a2') + palm(t, 610, 546, 0.62) + palm(t, 710, 546, 0.56)
      + [0, 1, 2].map((i) => ln(`M${60 + i * 150 + 12 * Math.sin(t + i)} ${510 + (i % 2) * 34}h80`, '#fff', 6)).join('')
      + zet(410, 290 + 8 * Math.sin(t * 1.3), 1.08, path('M-300-66l-54-130h78l110 118z', C.blue) + path('M-352-60q80-36 190-36h330q130 6 186 96q-50 62-190 64h-290q-170-6-226-124z', C.paper) + path('M206-84q76 12 110 58h-110z', C.sky)
        + [[MA, -134, 274], [KIND, 0, 189], [PA, 134, 274]].map(([o, x, h], i) => `<clipPath id="r74w${i}"><circle cx="${x}" cy="-14" r="54"/></clipPath>` + circ(x, -14, 54, '#e6f2f6') + `<g clip-path="url(#r74w${i})">${g(x - 2, -18 + h * 1.02, 1.02, mens({ ...o, mouth: 'lach' }))}</g>` + circ(x, -14, 54, 'none')).join('')
        + path('M-10 48l-150 110h90l200-110z', C.blue), -4),
    (t) => flat(0, 0, 860, 620, C.sky) + zon(700, 100, t, 46) + flat(0, 176, 860, 130, '#5f9fc0') + [0, 1, 2].map((i) => ln(`M${90 + i * 290 + 14 * Math.sin(t + i)} ${204 + i * 18}h90`, '#fff')).join('')
      + path(`M0 ${284 + 4 * Math.sin(t * 1.4)}q110-18 215 0t215 0t215 0t215 0V620H0z`, '#fff', '') + path('M0 296q110-18 215 0t215 0t215 0t215 0V620H0z', '#ecd6a2', '')
      + zet(150, 360, 1.05, ding.parasol(C.red))
      + ligt(470, 366, 1.34, { ...KIND, mouth: 'lach', arm: [40, 96] }, C.green, 6 * Math.sin(t * 2.4))
      + ligt(216, 560, 1.28, { ...MA, arm: [38, 104] }, C.red, 5 * Math.sin(t * 1.6))
      + ligt(636, 560, 1.28, { ...PA, arm: [38, 104] }, C.blue, 5 * Math.sin(t * 1.6 + 2)),
  ],
});
