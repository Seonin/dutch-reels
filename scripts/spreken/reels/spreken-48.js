reel({
  title: 'Telefoon in bed',
  q: 'Wat doet de man? Wat vindt u daarvan?',
  a: 'De man *ligt* in bed|en *kijkt* op zijn telefoon.|Ik *vind* dat niet goed,|_want_ dan *slaapt* hij slecht|en *krijgt* hij pijn aan zijn ogen.',
  hint: ['De man ligt …', 'Ik vind dat …', 'want …'],
  pics: 1,
  see: ['a man lies in bed at night and looks at his phone'],
  scenes: [
    (t) => {
      const adem = 2.5 * Math.sin(t * 1.6), rol = (t * 14) % 40;
      const scherm = rect(-24, -92, 48, 92, INK, 8) + flat(-18, -84, 36, 72, '#e9f6fd')
        + [0, 1, 2].map((i) => { const y = -80 + ((i * 24 + 72 - rol * 0.6) % 72); return y > -36 ? '' : flat(-14, y, 28, 14, [C.blue, C.orange, C.green][i]); }).join('') + flat(-14, -22, 28, 6, C.grey);
      return muur('#8290ba', '#6f5747') + raam(640, 150, 200, 160, '#2f3d6b') + circ(690, 118, 20, '#f7ecc0', '') + circ(585, 122, 4, '#f7ecc0', '') + circ(610, 190, 4, '#f7ecc0', '')
        + zet(94, 550, 1, rect(-60, -130, 120, 130, C.brown, 6) + ln('M-60-70h120') + circ(0, -100, 5, INK) + circ(0, -36, 5, INK) + rect(-50, -182, 100, 52, INK, 10) + txt(0, -143, '23:45', 36, C.yellow))
        + cut(rect(172, 262, 28, 288, C.brown, 8) + rect(784, 372, 28, 178, C.brown, 8) + rect(196, 480, 592, 40, C.brown, 5) + rect(198, 444, 588, 46, C.paper, 14) + rect(206, 402, 170, 58, '#f4efe0', 24))
        + path('M392 178L262 346L372 372z', '#eaf6ff55', '')
        + lig(724, 400, 1.5, wie('man', { shirt: C.yellow, mouth: 'flat', arm: [96, 0], arm2: [88, -14], vast: g(-4, 4, 0.95, scherm, 68) }))
        + cut(path(`M462 ${344 - adem}q110-18 196-6q56-22 96 2q34 14 34 60v72H470q-22-60-8-128z`, C.teal) + ln(`M462 ${346 - adem}q-14 66 8 126`, C.paper, 16) + ln('M560 380q60 14 120 0M600 430q60 12 120-4', '#467a70', 5));
    },
  ],
});
