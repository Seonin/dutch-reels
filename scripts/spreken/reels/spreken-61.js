const hij61 = (o) => mens({ hair: HAAR.grijs, beard: 1, shirt: C.red, ...o });
const dicht61 = (s) => s.replace(circ(10, -2, 4.5, INK, '') + circ(27, -2, 4.5, INK, ''), ln('M5-1q5 5 10 0M22-1q5 5 10 0', INK, 4));      // eyes closed
reel({
  title: 'Hotel of camping?',
  q: 'U ziet hier twee manieren om op vakantie te gaan. Hoe gaat u liever op vakantie? Vertel ook waarom.',
  a: 'Ik *kies* plaatje 2.|Ik *ga* liever op vakantie in een hotel,|_want_ daar *slaap* ik in een comfortabel bed|en *heb* ik een eigen douche.|Kamperen *vind* ik niet zo leuk,|_omdat_ het ’s nachts vaak koud *is*.',
  hint: ['Ik kies plaatje …', 'Ik ga liever …', 'want …'],
  pics: 2, kies: 2,
  see: ['camping: a man with a cup sits in front of his tent in the wood', 'the same man sleeps in a big hotel bed, behind the door is his own shower'],
  scenes: [
    (t) => decor.bos(t) + zet(300, 520, 1.55, ding.tent(C.orange)) + zet(752, 556, 1, g(0, 0, 0.95, ding.rugtas(C.blue)))
      + zet(584, 566, 1, rect(-56, -88, 112, 14, C.teal, 5) + ln('M-44-78L44-4M44-78L-44-4', INK, 9)) + spiegel(584, 482, 1.18, hij61({ legs: 'sit', arm: [58, 34 + 4 * Math.sin(t * 1.3)], vast: g(8, 0, 1.15, ding.kopje(C.paper, t)) })),
    (t) => { const b = 5 * Math.sin(t * 1.6);
      return muur('#e6dcea', '#a9764a') + cut(rect(612, 70, 190, 400, C.paper, 3) + rect(628, 86, 158, 384, '#bfe0dc', 2)) + [0, 1, 2, 3, 4].map((i) => ln(`M630 ${130 + i * 60}h154`, '#9cc8c3', 3)).join('') + ln('M764 420V130q0-24-28-24h-20v18', INK, 14) + ln('M764 420V130q0-24-28-24h-20v18', C.grey, 7) + path('M676 146q6-24 38-24t38 24z', C.grey)
        + cut(rect(290, 84, 230, 176, '#3a4878') + tekst(405, 152, 'HOTEL', 54, C.yellow) + circ(336, 218, 5, '#f7ecc0', '') + circ(460, 206, 5, '#f7ecc0', '') + circ(410, 232, 5, '#f7ecc0', '') + ln('M290 180h230'))
        + zet(490, 556, 1.3, ding.bed(0, 480)) + lig(590, 366, 1.16, dicht61(hij61({ shirt: C.paper })))
        + g(42, 0, 1, cut(path(`M352 ${322 - b}q90-${26 + b} 190-14q40-34 70-8q90 0 134 20L758 438H346q-20-60 6-${116 + b}z`, C.blue) + path(`M352 ${322 - b}q-26 54-6 ${116 + b}h52q-20-60 0-${122 + b}z`, C.paper))); },
  ],
});
