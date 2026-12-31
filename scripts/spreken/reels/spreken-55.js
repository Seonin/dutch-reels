reel({
  title: 'Kleding kopen',
  q: 'Waar koopt u liever kleding? Vertel ook waarom.',
  a: 'Ik *kies* plaatje 2.|Ik *ga* liever naar het winkelcentrum,|_want_ daar *zijn* veel verschillende winkels bij elkaar.|Ik *kan* alles passen,|en _als_ het *regent*, *blijf* ik lekker droog.',
  hint: ['Ik kies plaatje …', 'Ik ga liever …', 'want …'],
  pics: 2, kies: 2,
  see: ['a clothes stall on the market in the rain', 'a shopping centre with several shops, a woman with bags looks at the clothes'],
  scenes: [
    (t) => flat(0, 0, 860, 620, '#a9bac4') + flat(0, 440, 860, 180, '#98968c') + zet(100, 100, 1.1, cloud('#8493a0')) + zet(700, 80, 1.2, cloud('#8493a0')) + path('M600 590q60-24 150 0q-60 22-150 0z', '#bcd3df', '') + path('M60 596q50-16 110 0q-50 16-110 0z', '#bcd3df', '')
      + zet(500, 550, 0.98, wie('man3', { jas: C.green, mouth: 'flat' }))
      + cut(ln('M150 190V560M590 190V560', INK, 18) + ln('M150 190V560M590 190V560', C.brown, 9) + ln('M150 224H590', C.grey, 9))
      + [C.red, C.yellow, C.blue].map((f, i) => zet(212 + i * 92, 288, 0.8, ln('M0-52v-14', INK, 5) + trui(f, ''), 2 * Math.sin(t * 1.6 + i))).join('')
      + cut(path('M160 116H580L626 204H114z', C.red) + [0, 2, 4].map((i) => path(`M${230 + i * 70} 116h70l${(i - 1.5) * 8 + 4} 88h-85.3l${-(i - 2.5) * 8 + 4.7}-88z`, C.paper, '')).join('') + [0, 1, 2, 3, 4, 5].map((i) => path(`M${114 + i * 85.33} 204h85.33q0 34-42.67 34t-42.66-34z`, i % 2 ? C.paper : C.red)).join('') + path('M160 116H580L626 204H114z'))
      + cut(rect(126, 424, 488, 128, C.blue, 5) + rect(112, 404, 516, 26, C.brown, 5) + txt(370, 514, 'MARKT', 62, '#fff')) + [[190, C.orange, C.teal], [310, C.green, C.yellow], [420, C.paper, C.red]].map(([x, a, b]) => zet(x, 406, 1, rect(-42, -20, 84, 20, a, 7) + rect(-38, -38, 76, 20, b, 7))).join('')
      + spiegel(742, 574, 1.18, wie('vrouw', { jas: C.yellow, mouth: 'sad', arm: [56, 32], vast: g(0, 0, 0.84, ding.paraplu(C.navy)) }))
      + [...Array(34)].map((_, i) => { const y = ((i * 151 + t * 330) % 700) - 50, x = ((i * 97) % 940) - y * 0.12; return ln(`M${x} ${y}l-5 32`, '#e4f1f8bb', 5); }).join(''),
    (t) => {
      const pand = (x, f, body, l) => cut(rect(x, 176, 250, 306, f, 4) + rect(x + 18, 246, 214, 236, '#fdf3cf', 3) + (l ? rect(x + 10, 188, 230, 46, INK, 5) + txt(x + 125, 226, l, 40, C.yellow) : [0, 1, 2, 3, 4].map((i) => path(`M${x + i * 50} 190h50v44q-25 26-50 0z`, i % 2 ? C.paper : f)).join('')) + body);
      return flat(0, 0, 860, 620, '#efe2d2') + flat(0, 482, 860, 138, '#dccfbd') + [0, 1, 2, 3, 4].map((i) => ln(`M${-60 + i * 245} 620L${120 + i * 155} 482`, '#c9bba6', 4)).join('') + flat(0, 0, 860, 128, '#a9bac4')
        + [...Array(16)].map((_, i) => { const y = (i * 37 + t * 120) % 128; return ln(`M${(i * 131) % 860} ${y}l-4 18`, '#e4f1f8', 4); }).join('') + cut(rect(-20, 118, 900, 22, C.paper, 0) + ln('M120-10V118M325-10V118M535-10V118M740-10V118', C.paper, 12))
        + pand(40, C.teal, g(128, 346, 0.62, ding.gymp(C.red)) + ln('M66 360h190', C.brown, 10) + ln('M66 450h190', C.brown, 10) + g(128, 434, 0.62, ding.netteschoen()))
        + pand(305, C.orange, ln('M330 276h200', INK, 7) + g(372, 336, 0.84, trui(C.blue, '')) + g(484, 336, 0.84, trui(C.green, '')), 'KLEDING')
        + pand(570, '#a987b3', ln('M596 360h198', C.brown, 10) + g(646, 352, 0.92, ding.tas(C.red)) + g(746, 352, 0.92, ding.tas()) + ln('M596 460h198', C.brown, 10) + g(696, 452, 0.92, ding.tas(C.yellow)))
        + zet(286, 580, 1.3, wie('vrouw', { jas: C.yellow, mouth: 'lach', arm: [94, 0 + 3 * Math.sin(t * 2)], arm2: [-44, 104], vast2: g(0, 0, 1, path('M-30 26h60v72h-60z', C.red) + ln('M-14 26q0-26 14-26t14 26', INK, 6), 4 * Math.sin(t * 1.8)) }));
    },
  ],
});
