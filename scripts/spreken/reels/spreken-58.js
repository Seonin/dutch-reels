const zij58 = (o) => wie('vrouw4', { hair: '#8f3f5e', shirt: C.yellow, ...o });
reel({
  title: 'In de klas of online',
  q: 'Hoe leert u liever: in de klas of online? Vertel ook waarom.',
  a: 'Ik *leer* liever in de klas,|_want_ daar *kan* ik de leraar vragen stellen.|Ik *oefen* ook met de andere cursisten,|en dat *is* gezellig.|Online *ben* ik sneller afgeleid|door mijn telefoon.',
  hint: ['Ik leer liever …', 'want …', 'Online …'],
  pics: 2, kies: 1,
  see: ['a class: a woman puts up her hand, the teacher stands at the blackboard', 'the same woman alone at home, the teacher is on her laptop'],
  scenes: [
    (t) => muur('#efe6d2', '#c79a68') + cut(rect(205, 40, 510, 250, C.brown, 6) + rect(221, 56, 478, 218, '#3f6b5e', 2)) + raam(792, 165, 92, 150) + tekst(482, 146, 'de les', 50, C.paper) + ln('M412 176h138M412 208h100', '#ffffffaa', 6)
      + zet(72, 562, 1.15, ding.stoel()) + zet(72, 448, 1.15, wie('man2', { legs: 'sit', arm: [80, 60], shirt: C.green, bril: 1 })) + zet(158, 562, 1.1, ding.tafel(120)) + zet(158, 436, 0.88, ding.openboek(C.blue))
      + zet(290, 566, 1.25, ding.stoel()) + zet(290, 442, 1.25, zij58({ legs: 'sit', mouth: praat(t), arm: [[14, 24], [68, 6], [76 + 3 * Math.sin(t * 2.4), -88]], arm2: [70, 62] })) + zet(405, 566, 1.15, ding.tafel(170)) + zet(412, 434, 1.05, ding.openboek(C.red))
      + spiegel(610, 562, 1.28, wie('man', { hair: HAAR.grijs, shirt: C.paper, das: C.orange, pants: '#57504a', arm: [84, 40 + 4 * Math.sin(t * 1.6)] })),
    (t) => muur('#d9dfe9', '#a9764a') + raam(110, 170, 130, 170) + zet(780, 470, 1.05, ding.boekenkast())
      + zet(252, 570, 1.3, ding.stoel(C.teal)) + zet(252, 442, 1.3, zij58({ legs: 'sit', mouth: 'flat', arm: [98, 80 + 3 * Math.sin(t * 7)], arm2: [84, 84 + 3 * Math.cos(t * 7)] }))
      + zet(562, 572, 1.25, ding.tafel(410)) + zet(752, 418, 1, g(0, 0, 1.05, rect(-44, -12, 88, 13, INK, 6) + rect(-34, -16, 68, 6, C.sky, 2, '')))
      + cut('<g transform="translate(540 424) scale(.94) translate(-522 -424)">' + `<g transform="translate(522 424) skewY(-4)">` + rect(-140, -226, 280, 200, INK, 12) + `<clipPath id="les58"><rect x="-126" y="-212" width="252" height="172"/></clipPath><g clip-path="url(#les58)">` + flat(-126, -212, 252, 172, '#efe6d2') + rect(-116, -204, 130, 80, '#3f6b5e', 3) + tekst(-52, -152, 'de les', 34, C.paper)
        + flip(64, 40, 1, wie('man', { legs: 'none', hair: HAAR.grijs, shirt: C.paper, das: C.orange, mouth: praat(t), arm: [78, -20 + 6 * Math.sin(t * 2)] })) + '</g></g>' + path('M350 422l24-14l292-20l22 20l-14 14z', '#6d7880') + '</g>'),
  ],
});
