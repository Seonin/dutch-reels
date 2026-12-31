reel({
  title: 'Een spalk',
  q: 'Wat is er gebeurd? Wat vindt u daarvan?',
  a: 'Het meisje *heeft* iets aan haar been.|_Misschien_ *heeft* ze haar been gebroken,|_daarom_ *draagt* ze een spalk.|Ik *vind* dat vervelend voor haar,|_want_ ze *kan* nu niet goed lopen of sporten.',
  hint: ['Het meisje heeft …', 'Misschien …', 'Ik vind dat …, want …'],
  pics: 1,
  see: ['a girl with a blue brace on her leg, she leans on two crutches in the corridor of her school'],
  scenes: [
    (t) => {
      const huid = SK.a, w = 2 * Math.sin(t * 1.8), kruk = (r) => g(0, 0, 1, ln('M0 144V-58', INK, 19) + ln('M0 144V-58', C.grey, 10) + ln('M-14-60h28', INK, 15) + ln('M-20 0h34', INK, 14) + rect(-10, 136, 20, 14, INK, 4), r);
      const schoen = (f) => path('M-17 0h46v-10q-14-12-28-12h-18z', f);
      const benen = limb([[-13, -112], [-15, -20]], huid, 24) + g(-15, 0, 1, schoen(C.red))
        + g(16, -108, 1, limb([[0, 0], [0, 84]], huid, 24) + g(0, 104, 1, schoen(C.red), 6)
          + rect(-27, 8, 54, 78, C.blue, 9) + circ(4, 46, 12, huid) + [20, 73].map((y) => rect(-30, y - 6, 60, 12, C.paper, 4)).join('') + ln('M-19 32V60', '#2b5f87', 6), -14)
        + path('M-32-128h64l10 32h-36l-6-6l-6 6h-28z', C.navy);
      return muur('#f1e4c8', '#a9b7a4') + zet(430, 176, 1, rect(-400, -14, 800, 26, C.brown, 5) + [-320, -200, 200, 320].map((x) => ln(`M${x} 8v18q0 12 14 10`, INK, 7)).join(''))
        + zet(118, 288, 0.94, ding.jas(C.teal)) + zet(630, 288, 0.94, ding.jas(C.yellow)) + zet(752, 300, 1.05, ding.rugtas(C.orange))
        + zet(680, 520, 1.1, rect(-130, -76, 260, 20, C.brown, 5) + ln('M-104-56V0M104-56V0', INK, 15) + g(-52, -84, 0.6, ding.gymp(C.blue)) + g(62, -78, 1, ding.bal()))
        + zet(320, 560, 2.08, g(0, 0, 0.66, benen) + g(0, -98 * 0.66, 1, wie('meisje', { shirt: C.paper, legs: 'none', mouth: 'sad', brow: -1, arm: [86 + w * 0.4, 58], vast: kruk(-9), arm2: [-62, 58], vast2: kruk(6) })));
    },
  ],
});
