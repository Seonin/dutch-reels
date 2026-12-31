reel({
  title: 'Het ontbijt',
  q: 'Wat eet u liever als ontbijt? Vertel ook waarom.',
  a: 'Ik *ontbijt* liever met koffie en een croissant,|_omdat_ ik ’s ochtends niet zoveel honger *heb*.|Het andere ontbijt *vind* ik te zwaar,|_want_ er *zitten* worstjes en eieren bij.',
  hint: ['Ik ontbijt liever met …', 'omdat …', 'Het andere …'],
  say: { croissant: 'krwassant' },
  pics: 2, kies: 1,
  see: ['coffee and a croissant', 'a large breakfast with sausages and eggs'],
  scenes: [
    (t) => {
      const damp = [0, 1, 2].map((i) => ln(`M${482 + i * 38} ${196 + 6 * Math.sin(t * 2 + i)}q-18-24 0-48t0-${40 + 6 * Math.sin(t * 1.5 + i)}`, '#fff', 11)).join('');
      return flat(0, 0, 860, 620, '#f3dfb4') + flat(0, 300, 860, 320, '#c98c5c') + ln('M0 300H860') + [400, 510].map((y) => ln(`M0 ${y}h860`, '#b67c4d', 4)).join('') + damp
        + zet(520, 400, 0.94, ov(0, 0, 150, 50, C.paper) + ov(0, -4, 90, 24, '#e9e2cf', '') + ln('M100-140q62-10 58 44q-6 46-76 48', INK, 30) + ln('M100-140q62-10 58 44q-6 46-76 48', C.blue, 18) + path('M-104-170h208q4 120-54 162q-50 22-100 0q-58-42-54-162z', C.blue) + ov(0, -170, 104, 30, C.paper) + ov(0, -166, 84, 21, '#5b3a22'))
        + zet(326, 478, 0.86, ov(0, 0, 230, 84, C.paper) + ov(0, -6, 170, 54, '#e9e2cf', ''))
        + zet(326, 446, 0.92, path('M-164 34q-14-60 44-104q50-44 120-44t120 44q58 44 44 104q-8 28-38 8q-34-40-66-46q-60-12-120 0q-32 6-66 46q-30 20-38-8z', '#d9984e') + path('M-60-90q28-14 60-14t60 14q-26 6-60 6t-60-6z', '#f0bd74', '') + ln('M-122-68q34 18 40 66M-66-102q24 40 22 94M66-102q-24 40-22 94M122-68q-34 18-40 66', '#8f5522', 7));
    },
    (t) => {
      const damp = [0, 1, 2].map((i) => ln(`M${360 + i * 70} ${166 + 6 * Math.sin(t * 2 + i)}q-18-22 0-44t0-${34 + 6 * Math.sin(t * 1.5 + i)}`, '#fff', 11)).join('');
      const ei = (x, y, r) => g(x, y, 1, path('M-86 4q-6-44 40-46q26-24 62-8q52-6 62 34q18 40-32 50q-34 26-66 6q-58 8-66-36z', '#fffdf6') + ov(0, -6, 33, 25, C.yellow) + ov(-10, -14, 9, 5, '#fbe6a4', ''), r), worst = (x, y, r) => g(x, y, 1, ln('M-70 6q70-26 140 0', INK, 50) + ln('M-70 6q70-26 140 0', '#a8562f', 40) + ln('M-46-10l12 18M-6-16l12 18M34-14l12 18', '#6d3018', 6), r);
      return flat(0, 0, 860, 620, '#7fb0a6') + [0, 1, 2, 3, 4].map((i) => flat(30 + i * 190, 0, 50, 620, '#ffffff3a') + flat(0, 20 + i * 150, 860, 46, '#ffffff3a')).join('')
        + zet(430, 350, 1, ov(0, 0, 310, 200, C.paper) + ov(0, 0, 256, 156, '#ece5d3', ''))
        + cut(g(330, 268, 1.16, ei(0, 0, 0)) + g(524, 262, 1.16, ei(0, 0, 14)) + g(320, 382, 1.16, worst(0, 0, -8)) + g(350, 446, 1.16, worst(0, 0, -4))
          + g(566, 398, 1, [-1, 1].map((k) => path(`M-96 ${k * 25 - 18}q32-20 64 0t64 0t64 0v32q-32 20-64 0t-64 0t-64 0z`, '#c8452f') + ln(`M-90 ${k * 25 - 2}q32-20 64 0t64 0t50 0`, '#f3c8a0', 7)).join(''), 8))
        + zet(74, 350, 1.25, ln('M0 120V-30', INK, 17) + ln('M0 120V-30', '#e3e7e8', 8) + path('M-24-110v56q0 26 24 26t24-26v-56h-10v50h-8v-50h-12v50h-8v-50z', '#e3e7e8')) + zet(790, 350, 1.25, ln('M0 120V0', INK, 17) + ln('M0 120V0', '#e3e7e8', 8) + path('M-12 4v-104q28 10 26 70v34z', '#e3e7e8')) + damp;
    },
  ],
});
