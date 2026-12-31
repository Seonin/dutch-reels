const ZIJ = { skin: 'c', hair: '#a8455a', style: 'hijab', shirt: C.yellow, pants: C.navy };
const tasachter = () => ln('M-50-108q0-60 50-60t50 60', INK, 11) + ov(0, -112, 84, 18, INK), tasvoor = () => path('M-84-112q84 36 168 0l14 112h-196z', '#7a4a2a') + rect(-18, -70, 36, 24, C.yellow, 4);
const jas = () => ding.jas(C.teal) + path('M-54 34h44l-8 40q-14 10-28 0z', C.paper) + ln('M-58 34h50', INK, 7);   // with the pocket inside out
const PAS = C.green;
reel({
  title: 'Een pinpas kwijt',
  q: 'Een vrouw is haar pinpas kwijt. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ *zoekt* de vrouw overal naar haar pinpas,|in haar tas en in haar jas.|_Daarna_ *belt* ze de bank|en ze *laat* de pas blokkeren.|_Tot slot_ *krijgt* ze een paar dagen later|een nieuwe pas met de post.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 2, 2, 3, 3],
  see: ['a woman searches in her bag, her coat in the other hand, and thinks of her card', 'she talks on the phone with someone of the bank about the blocked card', 'she takes a new card out of an envelope next to the front door'],
  scenes: [
    (t) => muur('#efe2d3', '#b98a5a') 
      + zet(650, 580, 1.25, ding.tafel(300)) + zet(620, 430, 1.25, tasachter()) + zet(804, 424, 0.85, g(0, -8, 1, ding.sleutels(), 80))
      + zet(424, 582, 1.4, mens({ ...ZIJ, mouth: 'sad', brow: -1, arm: [[14, 24], [66, -4], [114, 24 + 7 * Math.sin(t * 3)]], arm2: [-86, 16], vast2: g(-6, 82, 0.92, jas()) }))
      + g(620, 430, 1.25, tasvoor())
      + denkwolk(9, 650, 136, g(0, 6, 1.5, ding.pas(PAS))),
    (t) => flat(0, 0, 430, 620, '#ead9c9') + flat(0, 470, 430, 150, '#b98a5a') + flat(430, 0, 430, 620, '#cfdcec') + flat(430, 470, 430, 150, '#8f9bb0') + ln('M430 0V620', C.paper, 14)
      + zet(660, 116, 1, rect(-110, -46, 220, 92, C.navy, 8) + tekst(0, 24, 'BANK', 68, '#fff'))
      + zet(190, 580, 1.36, mens({ ...ZIJ, mouth: praat(t), arm: [54, -40], vast: g(0, 0, 1, ding.telefoon(), -8) }))
      + spiegel(700, 580, 1.2, wie('man', { hair: HAAR.blond, shirt: C.navy, das: C.red, arm: [54, -40], vast: g(0, 0, 1, ding.telefoon(), -8) })) + zet(690, 640, 1.2, ding.toonbank(300))
      + zet(436, 320, 2, ding.pas(PAS) + g(0, 4, 0.8, ding.fout())),
    (t) => muur('#efe2d3', '#b98a5a') + ding.deur(716, 500, 1.3, C.red) + g(716, 338, 1.3, rect(-34, -10, 68, 20, C.yellow, 4)) 
      + zet(290, 580, 1.42, mens({ ...ZIJ, mouth: 'lach', arm: [96, 0 + 5 * Math.sin(t * 2.4)], vast: g(34, -18, 1.5, ding.pas(PAS)), arm2: [92, 78], vast2: g(24, 0, 1.2, rect(-56, -36, 112, 76, C.paper, 4) + ln('M-54-34L0 8L54-34')) })),
  ],
});
