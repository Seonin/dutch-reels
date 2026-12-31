const DAG = { skin: 'a', hair: HAAR.blond, bril: 1, shirt: C.green, pants: '#6d5a48' };
const meeuw = (v = 0) => path('M-40 0q24 30 66 2q14-4 14-20q-8-14-22-6q-6 12-20 12q-22-2-38 12z', C.paper) + path(`M-14-2q-10-${30 + v} -44-${40 + v}q34-6 60 34z`, C.grey) + circ(28, -20, 3, INK, '') + path('M38-20l18 6l-18 5z', C.orange);
reel({
  title: 'Een dag in Scheveningen',
  q: 'U ging een dag naar Scheveningen. Vertel wat u deed en wat u ervan vond.',
  a: '_Eerst_ *ging* ik met de tram.|Dat *vond* ik niet leuk,|_want_ het *was* heel druk.|_Daarna_ *heb* ik op het strand gewandeld.|Dat *vond* ik heel leuk.|_Tot slot_ *heb* ik haring gegeten.|Dat *was* lekker,|_want_ ik *houd* van haring.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 1, 2, 2, 3, 3, 3],
  see: ['a man with glasses squeezed in a crowded tram', 'he walks on the beach, the pier with a big wheel behind him', 'he eats a herring at a stall'],
  scenes: [
    (t) => { const y = 1.6 * Math.sin(t * 3), vak = (id, x, w, y1, y2, body) => rect(x, y1, w, y2 - y1, '#dcebf1', 14) + `<clipPath id="${id}"><rect x="${x}" y="${y1}" width="${w}" height="${y2 - y1}" rx="14"/></clipPath><g clip-path="url(#${id})">${body}</g>` + rect(x, y1, w, y2 - y1, 'none', 14, `stroke="${INK}" stroke-width="8"`), m = (n, x, s, o = {}) => g(x, 566 + 2 * Math.sin(t * 3 + x), s, wie(n, { mouth: 'flat', ...o }));
      return flat(0, 0, 860, 620, C.sky) + flat(0, 500, 860, 120, '#b9b3a6') + ln('M0 566h860M0 590h860', INK, 7) + g(0, y, 1, zet(0, 0, 1, circ(150, 540, 34, '#4a423b') + circ(710, 540, 34, '#4a423b') + rect(-40, 66, 940, 474, C.paper, 30) + flat(-40, 428, 940, 62, C.red) + ln('M-40 428h940M-40 490h940')
        + rect(210, 80, 440, 56, INK, 8) + tekst(430, 123, 'SCHEVENINGEN', 44, C.yellow)
        + vak('tr86a', 24, 264, 156, 410, m('vrouw3', 66, 1.2) + m('opa', 150, 1.16) + m('vrouw', 236, 1.22)) + vak('tr86c', 572, 264, 156, 410, m('man2', 800, 1.2) + m('vrouw4', 712, 1.16) + m('man3', 622, 1.24))
        + vak('tr86b', 312, 236, 156, 530, m('vrouw2', 336, 1.2) + flip(530, 566, 1.2, wie('man3', { mouth: 'flat', shirt: C.blue })) + ln('M494 156v380', INK, 14) + ln('M494 156v380', C.yellow, 6) + g(428, 530, 1.1, mens({ ...DAG, mouth: 'sad', brow: 1, arm: [60, -10] }))))); },
    (t) => { const v = 78, stap = (i) => 430 - ((t * v + i * 78) % 546);
      return flat(0, 0, 860, 620, C.sky) + zon(740, 110, t, 44) + flat(0, 250, 860, 120, '#5f9fc0') + ln([0, 1, 2].map((i) => `M${60 + i * 300 + 14 * Math.sin(t + i)} ${318 + (i % 2) * 20}h80`).join(''), '#fff', 5)
        + cut(ln([40, 100, 160, 220, 280].map((x) => `M${x} 236v62`).join(''), INK, 9) + rect(-20, 216, 330, 22, C.paper, 3) + ln('M190 216l-34-90M190 126l34 90M124 216l66-90l0 0', INK, 6) + circ(190, 128, 70, 'none', `stroke="${INK}" stroke-width="7"`) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * 0.785 + t * 0.15, x = 190 + 70 * Math.cos(a), y = 128 + 70 * Math.sin(a); return ln(`M190 128L${x} ${y}`, INK, 3) + circ(x, y + 6, 9, [C.red, C.yellow, C.blue, C.orange][i % 4], `stroke="${INK}" stroke-width="3"`); }).join('') + rect(30, 176, 70, 40, C.red, 3))
        + path(`M0 ${366 + 4 * Math.sin(t * 1.4)}q110-20 215 0t215 0t215 0t215 0V620H0z`, '#fff', '') + path('M0 380q110-20 215 0t215 0t215 0t215 0V620H0z', '#ecd6a2', '')
        + [0, 1, 2, 3, 4, 5, 6].map((i) => ov(stap(i) + 6, 560 + (i % 2) * 12, 19, 7, '#cfb377', '')).join('') + zet(610 + 24 * Math.sin(t * 0.4), 214, 0.9, meeuw(10 * Math.sin(t * 3)))
        + zet(450, 566, 1.38, mens({ ...DAG, loop: t * 0.6, arm: [30 + 22 * Math.sin(t * 3.6), 112], arm2: [-14 - 26 * Math.sin(t * 3.6), 112] })); },
    (t) => { const h = 4 * Math.sin(t * 1.6);
      return flat(0, 0, 860, 620, C.sky) + flat(0, 330, 860, 90, '#5f9fc0') + flat(0, 410, 860, 210, '#ecd6a2') + ln('M0 410h860', '#fff', 8)
        + zet(652, 560, 1, rect(-150, -420, 300, 250, '#f3e6cf') + rect(-170, -190, 340, 190, C.blue, 6) + rect(-190, -206, 380, 26, C.paper, 6) + path('M-190-420h380l-20-60h-340z', C.navy) + [0, 1, 2, 3, 4, 5].map((i) => path(`M${-190 + i * 63.3}-420h63.3v30q-31 30-63.3 0z`, i % 2 ? C.paper : C.red)).join('') + tekst(0, -84, 'HARING', 70, '#fff'))
        + zet(692, 344, 1.1, rect(-90, -4, 180, 14, C.paper, 5) + g(-34, -18, 0.62, ding.haring()) + g(42, -18, 0.62, ding.haring()))
        + zet(226, 574, 1.42, mens({ ...DAG, mouth: 'talk', arm: [[14, 24], [80, 16], [100, -60 + h]], vast: '' }))
        + zet(226, 574, 1.42, g(80, -267 + h, 0.92, ding.haring(), -13) + circ(100, -276 + h, 13, SK.a)); },
  ],
});
