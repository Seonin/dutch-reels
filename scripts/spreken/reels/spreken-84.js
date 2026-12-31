const LUCY = { skin: 'b', hair: HAAR.zwart, style: 'curl', shirt: C.yellow };
reel({
  title: 'Lucy gaat op reis',
  q: 'Lucy gaat op reis. Wat ziet u op de plaatjes? En wat kan ze ermee doen?',
  a: 'Ik *zie* een koffer,|een paspoort|en een instapkaart op een telefoon.|In de koffer *doet* Lucy haar kleren.|Haar paspoort *laat* ze zien bij de controle,|_want_ ze *gaat* naar het buitenland.|Met de instapkaart *kan* ze in het vliegtuig stappen.',
  hint: ['In de koffer …', 'Haar paspoort …', 'Met de …'],
  pics: 3, show: [1, 2, 3, 1, 2, 2, 3],
  see: ['Lucy at an open suitcase with clothes on the bed', 'the passport of Lucy in her hand', 'a boarding pass on the phone of Lucy, a plane behind the window'],
  scenes: [
    (t) => muur('#dbe2ee', '#b98a5a', 520) + raam(700, 130, 170, 130)
      + zet(530, 470, 1, rect(-196, -250, 392, 250, C.orange, 26) + rect(-168, -224, 336, 220, '#f6c9a4', 14) + ln('M-168-120h336', INK, 4))
      + zet(180, 640, 1.42, mens({ ...LUCY, arm: [88, -44 + 7 * Math.sin(t * 1.8)], vast: g(48, 34, 0.86, trui(C.red, '')), arm2: [40, 100] }))
      + zet(530, 470, 1, rect(-170, -116, 150, 60, C.teal, 16) + rect(-30, -132, 180, 70, C.paper, 16) + ln('M-10-112h140M-10-92h140', C.blue, 7) + rect(-150, -84, 160, 60, C.navy, 16) + rect(20, -92, 140, 60, C.green, 16))
      + zet(792, 476, 1, rect(-90, -62, 180, 72, '#f4efe0', 28)) + zet(430, 670, 1, rect(-450, -210, 900, 60, C.paper, 18) + rect(-450, -176, 900, 180, C.teal, 10))
      + zet(530, 482, 1, rect(-210, -76, 420, 86, C.orange, 20) + ln('M-120-74v82M120-74v82') + rect(-46, -48, 92, 30, INK, 14) + rect(-28, -40, 56, 14, C.orange, 6)),
    (t) => flat(0, 0, 860, 620, '#d6e4dc') + circ(430, 310, 280, '#ffffff66', '')
      + zet(410, 300, 1, limb([[420, 356], [160, 172]], SK.b, 84) + circ(166, 176, 58, SK.b) + limb([[560, 455], [340, 299]], C.yellow, 116)
        + rect(-140, -196, 280, 392, '#7a2f38', 18) + ln('M-116-190v380', '#5c2129', 6) + g(0, -24, 1, path('M-46-70h92v52q0 48-46 66q-46-18-46-66z', 'none', `stroke="${C.yellow}" stroke-width="8" stroke-linejoin="round"`) + path('M-40-86l-10-44l26 18l24-30l24 30l26-18l-10 44z', C.yellow, '') + path('M0-52l9 20l22 2l-16 15l4 22l-19-11l-19 11l4-22l-16-15l22-2z', C.yellow, ''))
        + txt(6, 88, 'PASPOORT', 52, C.yellow) + rect(-20, 116, 52, 28, 'none', 5, `stroke="${C.yellow}" stroke-width="5"`) + circ(6, 130, 6, C.yellow, '')
        + limb([[184, 172], [98, 128]], SK.b, 46), -4 + 2.2 * Math.sin(t * 1.3)),
    (t) => decor.vliegveld(t) + `<clipPath id="ruit84"><rect x="60" y="80" width="740" height="260"/></clipPath><g clip-path="url(#ruit84)">${zet(-200 + (t * 30 + 270) % 1250, 262, 0.86, ding.vliegtuig())}</g>` + ln('M300 80v260M560 80v260', C.paper, 14)
      + zet(440, 318, 1, limb([[-400, 322], [-150, 172]], SK.b, 84) + circ(-150, 172, 56, SK.b) + limb([[-600, 442], [-320, 274]], C.yellow, 116) + rect(-124, -230, 248, 456, INK, 34) + rect(-106, -200, 212, 396, C.paper, 12, '')
        + path('M-106-200h212v92h-212z', C.navy, '') + txt(0, -138, 'INSTAPKAART', 40, '#fff') + g(14, -52, 0.42, ding.vliegtuig()) + ln('M-84 4h72M-84 30h46M18 4h66M18 30h40', '#b9b09a', 9) + ln('M-92 54h184', '#b9b09a', 4)
        + g(24, 0, 1, rect(-56, 72, 112, 112, '#fff', 0, '') + [[-54, 74], [22, 74], [-54, 150]].map(([x, y]) => rect(x + 4, y + 4, 24, 24, 'none', 0, `stroke="${INK}" stroke-width="8"`) + flat(x + 12, y + 12, 8, 8, INK)).join('') + [[-14, 78], [2, 92], [-12, 110], [6, 120], [26, 114], [42, 126], [-48, 118], [-30, 128], [-10, 140], [8, 150], [24, 146], [42, 160], [-8, 168], [22, 172]].map(([x, y]) => flat(x, y, 12, 12, INK)).join(''))
        + limb([[-160, 166], [-92, 118]], SK.b, 46), 3 + 1.8 * Math.sin(t * 1.4)),
  ],
});
