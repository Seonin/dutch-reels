reel({
  title: 'Koud in huis',
  q: 'Wat is er aan de hand? Wat moet de vrouw nu doen?',
  a: 'De vrouw *heeft* het heel koud.|Ze *draagt* binnen een muts en een dikke sjaal,|_want_ de verwarming *is* kapot.|Ze *moet* nu de verhuurder bellen,|_want_ hij *moet* een monteur sturen.',
  hint: ['De vrouw heeft …', 'Ze draagt …', 'Ze moet nu …'],
  pics: 1,
  see: ['a woman indoors with a hat and a thick scarf, the heating is broken and leaks, it is 9 degrees'],
  scenes: [
    (t) => { const d = (t * 0.5) % 1, r = 1.5 * Math.sin(t * 16), a = (t * 0.45) % 1;
      return muur('#cfdbe8', '#a98a68', 480) + raam(640, 170, 230, 180, '#dfe9f0') + [...Array(12)].map((_, i) => { const y = (i * 61 + t * 26) % 164; return circ(540 + ((i * i * 37) % 200), 90 + y, 6, '#fff', ''); }).join('') + ln('M640 80v180M525 170h230')
        + zet(110, 190, 1, rect(-56, -44, 112, 88, C.paper, 10) + tekst(0, 16, '9°', 48, C.blue))
        + zet(590, 494, 1.6, ding.radiator(1).replace(/<path[^>]*d="M-60-130[^>]*>/, '') + rect(90, -34, 26, 20, C.grey, 4)) + path('M672 526q0-16 80-16t72 18q-10 18-82 16t-70-18z', '#8fc1d6', S) + path(`M755 ${466 + 36 * d * d}q18 24 0 32q-18-8 0-32z`, '#5f9fc0', S)
        + zet(300 + r, 542, 1.3, wie('vrouw', { hair: HAAR.bruin, shirt: C.orange, sjaal: C.yellow, mouth: 'sad', arm2: [[-16, 24], [-48, 62], [-22, 84]], arm: [[14, 24], [48, 72], [-14, 62]] }) + g(0, -283, 1, HOED.muts(C.red)))
        + `<g opacity="${(1 - a * a).toFixed(2)}">${g(380 + 40 * a, 232 - 14 * a, 0.5 + 0.35 * a, cloud('#fff').replace(/stroke="[^"]*"/, 'stroke="#9fb4c4"'))}</g>`; },
  ],
});
