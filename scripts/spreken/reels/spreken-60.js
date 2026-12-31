/* The same school, the same boy, the same clock: at twelve and at six. */
const school60 = (t, uur, dag) => flat(0, 0, 860, 620, dag ? C.sky : '#33406b') + (dag ? zon(88, 130, t, 42) : '')
  + flat(0, 440, 860, 180, dag ? '#8dbb73' : '#4a6a55') + cut(boom(86, 456, 1.15)) + (dag ? '' : flat(0, 0, 860, 470, '#1d254466') + path('M104 88a40 40 0 1 0 28 58a34 34 0 0 1-28-58z', '#f7ecc0') + [[44, 60], [146, 40], [30, 206], [300, 28], [560, 34]].map(([x, y], i) => circ(x, y, 4 + Math.sin(t * 1.5 + i), '#f7ecc0', '')).join('')) + cut(rect(180, 70, 720, 390, dag ? '#c98456' : '#8a5a48') + rect(170, 56, 740, 26, dag ? C.red : '#8f2d28', 4)) + flat(0, 466, 860, 154, dag ? '#cdc3b1' : '#7f7b80')
  + cut(rect(600, 170, 190, 290, C.paper, 4) + rect(616, 186, 158, 274, dag ? '#5a4332' : '#f3cf6a', 2)) + zet(562, 118, 0.84, rect(-104, -32, 208, 62, C.navy, 6) + tekst(0, 15, 'SCHOOL', 42, '#fff'))
  + zet(332, 262, 0.98, circ(0, 0, 136, C.paper) + circ(0, 0, 122, dag ? '#fff' : '#fdf3cf', '') + [[12, 0, -80], [3, 98, 16], [6, 0, 112], [9, -98, 16]].map(([n, x, y]) => tekst(x, y, n, 46)).join('') + [1, 2, 4, 5, 7, 8, 10, 11].map((i) => `<path transform="rotate(${i * 30})" d="M0-112v14" ${S}/>`).join('')
    + g(0, 0, 1, ln('M0 0V-56', INK, 16), uur * 30) + ln('M0 0V-68', C.orange, 10) + circ(0, 0, 11, INK));
reel({
  title: 'Uw les stopt',
  q: 'Uw les stopt om twaalf uur of om zes uur. Hoe laat stopt u het liefst? Vertel ook waarom.',
  a: 'Ik *stop* het liefst om twaalf uur,|_want_ dan *heb* ik de hele middag vrij.|Ik *kan* dan sporten of boodschappen doen.|Om zes uur *ben* ik te moe|en *moet* ik nog koken.',
  hint: ['Ik stop het liefst …', 'want …', 'Om … uur …'],
  pics: 2, kies: 1,
  see: ['a school with a big clock at twelve, the sun shines, a young man walks out', 'the same school at six, it is dark, the young man walks out'],
  scenes: [
    (t) => school60(t, 12, 1) + spiegel(556, 566, 1.18, mens({ hair: HAAR.rood, shirt: C.yellow, rugzak: C.teal, loop: t * 0.45 + 0.41, mouth: 'lach', arm2: [-32, 112] })),
    (t) => school60(t, 6, 0) + spiegel(556, 566, 1.18, mens({ hair: HAAR.rood, shirt: C.yellow, rugzak: C.teal, loop: t * 0.45 + 0.41, mouth: 'flat', arm2: [-32, 112] })),
  ],
});
