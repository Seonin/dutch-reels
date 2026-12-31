const wuif = (body, was, now) => body.replace(was, now);      // give a still part of an animal another shape
const ei = (x, y, r, f = '#f3dcc0') => g(x, y, 1, path('M0-36c17 0 28 26 28 40c0 17-12 26-28 26s-28-9-28-26c0-14 11-40 28-40z', f), r);
reel({
  title: 'Op de boerderij',
  q: 'Dit zijn dieren op een boerderij. Welke dieren ziet u? En wat vindt u van deze dieren?',
  a: 'Ik *zie* een koe,|een kip|en een varken.|Ik *vind* het nuttige dieren,|_want_ de koe *geeft* melk|en de kip *legt* eieren.|Het varken *vind* ik grappig,|_want_ het *staat* in de modder.',
  hint: ['Ik zie …', 'De kip …', 'Het varken …'],
  pics: 3, show: [1, 2, 3, 0, 1, 2, 3, 3],
  see: ['a cow in the meadow, a farmhouse far away, a bucket of milk', 'a white chicken next to a nest with eggs', 'a pig in the mud behind a fence'],
  scenes: [
    (t) => buiten(C.sky, '#8dbb73', 380) + wolk(190, 100, 1, t) + zet(130, 384, 1, path('M-110 0v-90h220V0z', '#a9603f') + path('M-130-84l50-70h160l50 70z', '#6d4a36') + rect(-24, -56, 48, 56, C.paper))
      + zet(400, 546, 1.85, wuif(ding.koe(), 'M-108-140q-30 20-22 70', `M-108-140q-34 14 ${-26 + 14 * Math.sin(t * 2.4)} 78`) + [[-88, -8], [68, -8], [-60, -8], [40, -8]].map(([x, y]) => circ(x, y, 13.5, INK)).join(''))
      + zet(744, 556, 1.35, ding.emmer() + ov(0, -63, 38, 9, '#fff'))
      + [60, 250, 480, 640].map((x, i) => ln(`M${x} ${590 - (i % 2) * 14}l-8-24M${x} ${590 - (i % 2) * 14}l2-30M${x} ${590 - (i % 2) * 14}l12-22`, '#5d9f49', 6)).join(''),
    (t) => flat(0, 0, 860, 620, '#c98c5c') + [0, 1, 2, 3, 4, 5].map((i) => ln(`M${72 + i * 144} 0v440`, '#a76d40', 6)).join('') + flat(0, 440, 860, 180, '#e8c768')
      + [40, 160, 360, 520, 690, 800].map((x, i) => ln(`M${x} ${590 - (i % 3) * 40}l34-14M${x + 10} ${596 - (i % 3) * 40}l30 6`, '#c79a35', 6)).join('')
      + zet(560, 552, 2.3, g(0, 0, 1, ding.kip(), 2.4 * Math.sin(t * 2)))
      + zet(200, 540, 1.35, ei(-46, -58, -8) + ei(44, -56, 9, C.paper) + ei(0, -66, 0) + path('M-120-44q120 40 240 0q-6 60-60 62h-120q-54-2-60-62z', '#b98a3c') + ln('M-126-34l-16-16M-104-34l-26 14M126-34l18-14M104-34l26 16M-60-26l-14-20M66-26l12-22M-96-14l50 14M-40-16l50 20M20-14l54-4M-70 8l60-4M40 10l46-14', '#7d5a20', 5)),
    (t) => buiten('#d6e6ea', '#8dbb73', 330) + cut([90, 330, 570, 800].map((x) => rect(x - 14, 190, 28, 190, C.brown, 4)).join('') + rect(-10, 220, 880, 26, C.brown) + rect(-10, 296, 880, 26, C.brown))
      + path('M-10 470q120-60 300-46q200-34 360 6q140-10 220 40v150H-10z', '#8a5f3c')
      + zet(410, 548 + 3 * Math.sin(t * 2), 2.1, wuif(ding.varken(), 'M-112-90q-26-4-18-22t-14-14', `M-112-90q-26-4-18-22t${-14 + 6 * Math.sin(t * 5)}-14`) + ln('M78-86q10 15 26 9', INK, 5) + path('M-84-104q14-22 40-12q22 10 6 26q-10 6-14 20q-10 6-12-10q-24-4-20-24z', '#7a5232', '') + path('M6-68q18-14 36 0q4 16-14 18q-26 2-22-18z', '#7a5232', '') + circ(-2, -118, 8, '#7a5232', ''))
      + path('M110 560q-10-46 60-44q30-26 90-8q60-22 120 2q70-20 130 4q60-10 90 18q60 26-10 50q-240 40-420 8q-50-6-60-30z', '#6f4a2c')
      + ln(`M190 556q30-10 60 0M420 566q40-12 80 0M540 546q20-8 40 0`, '#94683f', 7),
  ],
});
