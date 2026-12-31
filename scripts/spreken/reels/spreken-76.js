const rug = (x, y, w, h, f, r = 0) => g(x, y, 1, rect(-w / 2, -h, w, h, f, 8) + path(`M${w / 2 - 14} ${-h + 10}h-${w - 60}v${h - 20}h${w - 60}`, C.paper) + ln(`M${w / 2 - 20} ${-h / 2 - 6}h-${w - 90}M${w / 2 - 20} ${-h / 2 + 7}h-${w - 90}`, '#c9bfae', 3) + rect(-w / 2 + 12, -h, 12, h, C.yellow, 0), r);
const krul = (x, y, s, n) => `M${x} ${y}` + Array(n).fill(`q${8 * s}-${26 * s} ${16 * s} 0t${16 * s} 0`).join('');
reel({
  title: 'Nederlands leren',
  q: 'Wat ziet u? Wat kunt u ermee doen?',
  a: 'Ik *zie* boeken,|een schrift|en een pen.|Ik *lees* de boeken,|_want_ ik *wil* Nederlands leren.|Met de pen *schrijf* ik|nieuwe woorden in het schrift.|Zo *bereid* ik me voor op mijn examen.',
  hint: ['De boeken …', 'Het schrift …', 'De pen …'],
  pics: 3, show: [1, 2, 3, 1, 1, 3, 2, 0],
  see: ['a pile of books, one with the word NEDERLANDS, and a cup of tea', 'an open notebook with lines', 'a hand writes with a big blue pen'],
  scenes: [
    (t) => muur('#dfe9de', '#c98c5c', 440)
      + zet(560, 540, 1, rug(0, 0, 400, 76, C.red) + rug(-14, -76, 360, 64, C.teal) + rug(16, -140, 380, 70, C.orange))
      + zet(620, 288, 1.7, ding.kopje(C.paper, t))
      + zet(250, 542, 1, rect(-142, -400, 296, 400, C.paper, 6) + rect(-150, -410, 296, 408, C.blue, 8) + ln('M-122-408V-4', INK, 5) + tekst(12, -318, 'NEDER-', 58, '#fff') + tekst(12, -262, 'LANDS', 58, '#fff') + g(12, -124, 1, circ(0, 0, 76, C.yellow) + tekst(0, 25, 'A2', 72)), -2),
    (t, p) => decor.tafelblad(t)
      + zet(430, 310, 1.24, path('M-276-186h552v372h-552z', C.red) + rect(-262, -174, 262, 348, C.paper, 2) + rect(0, -174, 262, 348, C.paper, 2)
        + [0, 1, 2, 3, 4, 5, 6].map((i) => ln(`M-250 ${-118 + i * 44}h238M12 ${-118 + i * 44}h238`, '#a9c6d8', 4)).join('') + ln('M-206-172v344M56-172v344', '#e09a92', 4) + ln('M0-120v44M0 76v44', INK, 7)
        + (p(6) < 0 ? '' : ['fiets', 'huis', 'brood'].slice(0, 1 + Math.floor(p(6) / 0.5)).map((w, i) => `<text x="-190" y="${-82 + i * 88}" font-family="Archivo Variable" font-size="54" font-style="italic" font-weight="600" fill="${C.blue}">${w}</text>`).join(''))
        + path(`M262 174v-70q-20 ${10 + 6 * Math.sin(t * 2)}-${52 + 10 * Math.sin(t * 2)} 14q-6 34-26 56z`, '#e4dcc6')),
    (t) => { const x = 236 + 7 * Math.sin(t * 5), y = 452 + 5 * Math.sin(t * 7), huid = SK.c;
      return flat(0, 0, 860, 620, '#7fa8bd') + zet(400, 330, 1, rect(-340, -270, 660, 560, C.paper, 4) + [0, 1, 2, 3, 4].map((i) => ln(`M-310 ${-150 + i * 96}h600`, '#cfdbe0', 4)).join(''))
        + ln('M100 452q14-50 28 0t28 0t28 0t28 0q8-20 16-10', C.blue, 9)
        + zet(x, y, 1, limb([[150, -40], [330, 60]], huid, 62) + limb([[300, 44], [640, 236]], C.orange, 84) + circ(136, -56, 50, huid)
          + g(0, 0, 1, path('M0 0l-9-26h18z', C.yellow) + path('M-9-26L-22-66h44L9-26z', C.grey) + rect(-24, -410, 48, 344, C.blue, 8) + rect(-24, -150, 48, 84, INK, 4) + rect(-20, -432, 40, 26, C.grey, 6) + rect(14, -400, 16, 130, C.grey, 6), 42)
          + limb([[140, -76], [104, -118], [74, -96]], huid, 27) + limb([[134, -42], [100, -46], [70, -66]], huid, 27)); },
  ],
});
