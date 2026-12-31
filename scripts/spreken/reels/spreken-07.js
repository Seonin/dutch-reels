reel({
  title: 'Bellen of appen',
  q: 'Ik app veel met mijn vrienden. Belt of appt u liever? Vertel ook waarom.',
  a: 'Ik *app* liever,|_want_ dan *kan* ik antwoorden|wanneer ik tijd *heb*.|In het Nederlands *vind* ik bellen ook moeilijk,|_want_ mensen *praten* soms te snel.|Mijn familie *bel* ik wel,|_want_ ik *wil* hun stem horen.',
  hint: ['Ik app liever, want …', 'Ik bel liever, want …'],
  pics: 0,
  say: { app: 'ep' },
  see: ['a young man on the sofa sends a message, next to him a large phone with messages'],
  scenes: [
    (t, p) => {
      const ballon = (x, y, w, h, f, body = '', me = 0) => path(me ? `M${x + w - 24} ${y + h}l30 16l-6-34z` : `M${x + 24} ${y + h}l-30 16l6-34z`, f) + rect(x, y, w, h, f, 18) + body;
      return muur('#d5dfec', '#c79a68') + zet(110, 170, 1, rect(-60, -70, 120, 100, C.paper) + circ(-20, -30, 14, C.orange) + path('M-54 24q30-50 60-14q24-24 48 14z', C.teal))
        + zet(235, 506, 1.2, ding.bank(C.orange, 310))
        + zet(225, 440, 1.24, wie('man3', { beard: 0, shirt: C.green, legs: 'sit', arm2: [66, 34], arm: [70, 34 + 2 * Math.sin(t * 6)], vast: g(6, -16, 1.15, ding.telefoon(), 8) }))
        + denkwolk(p(5), 432, 154, g(-8, 54, 0.56, wie('oma', { skin: 'c', legs: 'none', rok: 0, mouth: praat(t), arm: 'bel', arm2: [-14, 60], vast: ding.telefoon() })), 0.84)
        + zet(680, 322, 1.04, ding.grotetelefoon(rect(-94, -200, 188, 44, C.teal, 6, '') + circ(-66, -178, 14, C.yellow, '') + ln('M-38-178h70', '#fff', 8)
          + ballon(-80, -140, 118, 62, '#fff', tekst(-21, -96, 'Hoi!', 40)) + ballon(-46, -56, 124, 62, '#bfe3a8', ln('M-26-34h84M-26-16h54', INK, 6), 1)
          + ballon(-80, 30, 104, 56, '#fff', [0, 1, 2].map((i) => circ(-54 + i * 26, 58 - 5 * Math.max(0, Math.sin(t * 4 - i * 0.8)), 7, INK, '')).join('')) + rect(-82, 108, 128, 30, C.paper, 14, `stroke="${INK}" stroke-width="3"`) + circ(70, 123, 17, C.green)));
    },
  ],
});
