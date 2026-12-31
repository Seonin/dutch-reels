reel({
  title: 'Kleding voor de winter',
  q: 'Wat ziet u? Wanneer draagt u deze dingen?',
  a: 'Op het eerste plaatje *zie* ik een muts.|Op het tweede plaatje *zie* ik een sjaal,|en op het derde plaatje *zie* ik handschoenen.|Ik *draag* deze drie dingen in de winter,|_want_ dan *is* het koud buiten.',
  hint: ['Op het eerste plaatje …', 'Op het tweede …', 'Op het derde …'],
  pics: 3, show: [1, 2, 3, 0, 0],
  see: ['a red woollen hat with a pompom on a shelf', 'a yellow scarf on a coat hook', 'two blue gloves on a washing line'],
  scenes: [
    (t) => flat(0, 0, 860, 620, '#dbe6ee') + zet(430, 486, 1, rect(-330, 0, 660, 34, C.brown, 5) + path('M-250 34v70l60-70zM250 34v70l-60-70z', C.brown))
      + zet(430, 484, 1, circ(5 * Math.sin(t * 1.8), -322, 54, C.paper) + ln([[-24, -340], [8, -350], [26, -322], [-6, -316], [-28, -306]].map(([x, y]) => `M${x + 5 * Math.sin(t * 1.8)} ${y}l10 8`).join(''), '#cfc7b2', 6)
        + path('M-186-60q-10-226 186-226t186 226z', C.red) + path('M-178-150q90 34 178 34t178-34q8 30 8 62q-90 34-186 34t-186-34q0-32 8-62z', C.yellow) + ln('M-92-250q-34 50-42 112M-34-266q-10 70-8 142M34-266q10 70 8 142M92-250q34 50 42 112', '#a82a21', 7)
        + rect(-208, -92, 416, 92, C.paper, 42) + ln([-150, -100, -50, 0, 50, 100, 150].map((x) => `M${x}-72v52`).join(''), '#cfc7b2', 9)),
    (t) => { const a = 2.2 * Math.sin(t * 1.5), eind = (x, y, l, r) => g(x, y, 1, ln([-32, -11, 11, 32].map((n) => `M${n} ${l - 6}l${2 * Math.sin(t * 2 + n)} 40`).join(''), INK, 14) + ln([-32, -11, 11, 32].map((n) => `M${n} ${l - 6}l${2 * Math.sin(t * 2 + n)} 40`).join(''), C.yellow, 5) + rect(-46, 0, 92, l, C.yellow, 8) + [l - 80, l - 42].map((n) => flat(-43, n, 86, 20, C.orange)).join(''), r);
      return flat(0, 0, 860, 620, '#ead9c9') + zet(430, 84, 1, rect(-300, -26, 600, 52, C.brown, 8) + [-210, 0, 210].map((x) => rect(x - 11, -6, 22, 50, INK, 10)).join(''))
        + zet(430, 118, 1, eind(-34, 176, 250, 7) + eind(38, 172, 190, -9) + path('M0-22C-190-22-176 190 0 206C176 190 190-22 0-22zM0 56C72 54 82 122 0 128C-82 122-72 54 0 56z', C.yellow, `${S} fill-rule="evenodd"`) + ln('M-120 62l34 11M120 62l-34 11M-98 126l32-18M98 126l-32-18', C.orange, 13) + rect(-56, 158, 112, 64, C.yellow, 24), a); },
    (t) => { const vinger = [[[-54, -70], [-66, -196]], [[-14, -80], [-14, -232]], [[26, -76], [36, -214]], [[62, -60], [82, -168]], [[-64, -10], [-128, -82]]];
      const want = vinger.map((v) => ln(`M${v[0]}L${v[1]}`, INK, 62)).join('') + rect(-84, -110, 168, 170, C.blue, 40) + vinger.map((v) => ln(`M${v[0]}L${v[1]}`, C.blue, 50)).join('') + ln('M-34-88v-54M7-92v-62M46-84v-50', INK, 6) + path('M0-60l12 28l30 4l-22 20l6 30l-26-16l-26 16l6-30l-22-20l30-4z', C.paper) + rect(-88, 44, 176, 66, C.paper, 24) + ln('M-48 62v30M-16 62v30M16 62v30M48 62v30', '#cfc7b2', 9), knijper = (x) => rect(x - 13, -276, 26, 72, '#d9b184', 6) + ln(`M${x - 12}-246h24`, INK, 5);
      return flat(0, 0, 860, 620, '#dfe9de') + circ(430, 330, 270, '#ffffff66', '') + ln('M-10 128Q430 176 870 128', INK, 9) + ln('M-10 128Q430 176 870 128', C.paper, 3)
        + `<g transform="rotate(${2.4 * Math.sin(t * 1.6)} 238 150)">${zet(252, 398, 1, want + knijper(-14))}</g><g transform="rotate(${2.4 * Math.sin(t * 1.6 + 0.9)} 622 150)">${spiegel(608, 398, 1, want + knijper(-14))}</g>`; },
  ],
});
