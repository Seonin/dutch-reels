reel({
  title: 'Een sollicitatiegesprek',
  q: 'Ik heb morgen een sollicitatiegesprek. Wat vindt u belangrijk bij een sollicitatiegesprek? Vertel ook waarom.',
  a: 'Ik *vind* het belangrijk om op tijd te komen,|_want_ dan *maak* je een goede indruk.|Ik *vind* het ook belangrijk|om goed te communiceren,|_want_ de werkgever *wil* weten|wie je *bent* en wat je *kunt*.',
  hint: ['Ik vind het belangrijk om …', 'want …'],
  pics: 0,
  see: ['an applicant shakes hands with an employer at a desk, a clock on the wall'],
  scenes: [
    (t, p) => { const h = 24 + 4 * Math.sin(t * 4); return muur('#dfe3ee', '#a9937a') + raam(130, 160, 150, 170) + zet(430, 146, 1, ding.klok(9, 0)) + zet(775, 480, 1, ding.boekenkast())
      + spiegel(568, 560, 1.32, wie('man', { hair: HAAR.grijs, shirt: C.teal, das: C.orange, bril: 1, mouth: p(4) > 0 && p(4) < 3 ? praat(t) : 'smile', arm: [104, h] }))
      + zet(292, 560, 1.32, wie('vrouw2', { skin: 'd', jas: C.navy, mouth: p(3) > 0 && p(3) < 2 ? praat(t) : 'smile', arm: [104, h] }))
      + zet(430, 590, 1.25, ding.tafel(390)) + zet(500, 440, 1.2, ding.laptop()) + zet(376, 440, 1, path('M-44 0L-34-40H46L36 0z', C.paper) + tekst(1, -9, 'CV', 32)); },
  ],
});
