const RUIT = 'M-150-168l58-110h42v110zM-20-168v-110h102q12 0 20 12l62 98z';
const JAFAR = (t) => mens({ ...WIE.man3, beard: 0, legs: 'none', shirt: C.orange, mouth: 'sad', brow: -1, arm: [70, -14 + 2 * Math.sin(t * 3)], arm2: [70, 10] });
reel({
  title: 'Te laat op het werk',
  q: 'Jafar komt te laat op zijn werk. Wat is er gebeurd? En wat moet hij doen?',
  a: 'Jafar *heeft* lang in de file gestaan,|_want_ er *is* een ongeluk gebeurd.|Hij *moet* zijn manager bellen|en zeggen dat hij een half uur later *komt*.|Morgen *moet* hij eerder vertrekken.',
  hint: ['Jafar heeft …', 'Hij moet …'],
  pics: 1,
  say: { manager: 'mennedzjer' },
  see: ['Jafar in his car in a traffic jam, thinks of the time, an accident further on'],
  scenes: [
    (t) => buiten(C.sky, '#8dbb73', 152) + weg(180, 440) + [0, 1, 2, 3].map((i) => flat(20 + i * 230, 308, 120, 10, '#fff')).join('')
      + [[60, C.teal], [210, C.yellow], [360, C.green]].map(([x, f], i) => zet(x + 2 * Math.sin(t * 0.8 + i), 264, 0.46, auto(f))).join('')
      + [0, 1, 2].map((i) => { const k = (t * 0.2 + i / 3) % 1; return `<g opacity="${(0.9 * Math.sin(Math.PI * k)).toFixed(3)}">${circ(694 + 10 * Math.sin(i * 3), 212 - 90 * k, 12 + 20 * k, '#f1efe6', '')}</g>`; }).join('')
      + zet(612, 270, 0.56, auto(C.grey), -5) + spiegel(770, 266, 0.56, auto(C.red), -7) + zet(496, 282, 0.8, path('M0-66L40 0h-80z', C.red) + path('M0-44L20-11h-40z', C.paper))
      + zet(330, 556, 1, path('M-262-40q-14-118 74-128l76-124q8-12 24-12h176q20 0 30 14l78 122q80 6 88 98v30z', C.blue) + path(RUIT, '#e3f0f6') + `<clipPath id="r34"><path d="${RUIT}"/></clipPath><g clip-path="url(#r34)">${g(44, -12, 1.24, JAFAR(t))}${ln('M122-204l20 50', INK, 11)}</g>` + path(RUIT, 'none') + ln('M-35-160v122M-120-130h30M0-130h30') + band(-160, -36, 1.15) + band(168, -36, 1.15) + rect(260, -110, 20, 26, C.yellow, 5))
      + denkwolk(9, 530, 124, ding.klok(9, 20), 0.74),
  ],
});
