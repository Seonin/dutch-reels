reel({
  title: 'Bellen met de huisarts',
  q: 'U belt de huisarts. Maak een afspraak en vertel wat uw klachten zijn.',
  a: 'Goedemiddag, ik *wil* graag een afspraak maken.|Ik *was* gisteren aan het tennissen|en ik *ben* gevallen.|Nu *doet* mijn enkel veel pijn|en hij *is* dik.',
  hint: ['Goedemiddag, ik wil …', 'Ik ben …', 'Nu doet … pijn'],
  pics: 1,
  see: ['a man on the sofa calls the doctor, his thick sore ankle lies on a stool, next to him a tennis racket and a ball'],
  scenes: [
    (t) => {
      const u = 0.5 + 0.5 * Math.sin(t * 2.6), huid = SK.c;
      const been = limb([[0, -14], [66, -14], [152, -14]], '#57504a', 24) + limb([[122, -14], [160, -14]], huid, 22) + path('M160-30q24-10 32-42q10-22 24-18q14 6 8 34q-6 26-4 52q-4 18-32 12z', huid) + path('M134-28q10-6 18-16q14-14 34-10q22 6 20 32q-2 26-28 28q-24 2-32-8q-6-6-12-6z', '#dd8163') + ov(176, -24, 17, 15, '#d6452f', '');
      const racket = ln('M0 0V-92', INK, 22) + ln('M0 0V-84', C.orange, 12) + ln('M0-92l-20-34M0-92l20-34', INK, 9) + ov(0, -178, 50, 62, '#ffffff99', `stroke="${INK}" stroke-width="17"`) + [-24, 0, 24].map((x) => ln(`M${x}-228v100`, INK, 2.5)).join('') + [-204, -178, -152].map((y) => ln(`M-42 ${y}h84`, INK, 2.5)).join('') + ov(0, -178, 50, 62, 'none', `stroke="${C.blue}" stroke-width="8"`);
      const toestel = g(0, 4, 1, rect(-13, -46, 26, 56, C.blue, 7) + circ(-4, -36, 4, INK, ''), -8);
      return muur('#d7e4ea', '#c79a68') + raam(120, 150, 150, 140)
        + zet(300, 566, 1.32, ding.bank(C.orange, 330))
        + zet(560, 566, 1.35, rect(-62, -92, 124, 40, C.teal, 12) + ln('M-42-52V0M42-52V0', INK, 14))
        + zet(300, 470, 1.4, limb([[0, -14], [60, -14], [64, 56]], '#57504a', 24) + g(66, 68, 1, path('M-15 0h40v-9q-13-10-25-10h-15z', INK)) + been + wie('man3', { legs: 'none', shirt: C.paper, mouth: praat(t), brow: -1, arm: [[14, 24], [48, 2], [-10, -34]], vast: toestel }))
        + [[-54, 16], [-10, -14], [84, -4]].map(([x, y], i) => zet(566 + x, 352 + y - 5 * u, 0.9, path('M4-34l-20 32h16l-6 28l24-36h-17l9-24z', C.yellow), (i - 1) * 24)).join('')
        + zet(712, 556, 1.12, g(0, 0, 1, racket, 14) + circ(76, -12, 19, '#d9e04a') + ln('M62-20q13 8 4 25', '#fff', 5))
        + zet(700, 160, 1, circ(0, 0, 96, C.paper) + `<clipPath id="arts54"><circle r="86"/></clipPath><g clip-path="url(#arts54)">${flat(-90, -90, 180, 180, '#dcebe8') + path('M-66-52h18v-18h18v18h18v18h-18v18h-18v-18h-18z', C.green) + flip(26, 262, 1, wie('vrouw', { jas: C.paper, arm: [[14, 24], [48, 2], [-10, -34]], vast: toestel }))}</g>` + circ(0, 0, 90, 'none'));
    },
  ],
});
