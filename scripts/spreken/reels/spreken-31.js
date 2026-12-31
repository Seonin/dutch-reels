const taartje = (t) => rect(-92, -78, 184, 78, '#8c5a3c', 8) + path('M-92-60v-18q0-14 14-14h156q14 0 14 14v18q-15 18-31 0q-15 18-31 0q-15 18-30 0q-15 18-31 0q-15 18-30 0q-16 18-31 0z', '#f0a9b6') + [-60, -30, 0, 30, 60].map((x, i) => rect(x - 5, -128, 10, 38, [C.blue, C.yellow, C.green, C.paper, C.teal][i], 2) + g(x, -130, 1, path(`M0 0q-13-14 ${3 * Math.sin(t * 5 + i * 2)}-30q13 16 0 30z`, C.yellow))).join('') + rect(-112, -4, 224, 14, C.paper, 6);
const slinger = (t) => ln('M-10 46Q215 120 430 60T870 50', INK, 4) + [...Array(11)].map((_, i) => { const x = 40 + i * 78, y = [66, 80, 88, 87, 78, 63, 50, 44, 42, 42, 45][i]; return g(x, y, 1, path('M-24 0h48l-24 50z', [C.red, C.yellow, C.teal, C.orange, C.blue][i % 5]), 5 * Math.sin(t * 1.6 + i)); }).join('');
reel({
  title: 'Een taart met kaarsjes',
  q: 'Iemand is jarig. Wat ziet u op het plaatje? Vertel ook hoe u uw verjaardag viert.',
  a: 'Ik *zie* een blije vrouw aan tafel.|Ze *krijgt* een taart met kaarsjes van haar vrienden.|Ik *vier* mijn verjaardag meestal|in een restaurant met mijn familie,|_want_ dan *hoef* ik niet te koken.',
  hint: ['Ik zie …', 'Ik vier mijn verjaardag …'],
  pics: 1,
  see: ['a happy woman at a table gets a cake with candles from her friends'],
  scenes: [
    (t) => muur('#d5e3ea', '#a9764a') + cut(slinger(t))
      + spiegel(790, 548, 1.16, wie('man', { hair: HAAR.blond, shirt: C.teal, arm: [52, -20], arm2: [46, -10], mouth: 'lach' }))
      + zet(190, 520, 1.36, wie('vrouw2', { skin: 'd', legs: 'none', shirt: C.red, mouth: 'lach', arm: [72, -34], arm2: [-62, -40 + 4 * Math.sin(t * 3)] }))
      + zet(300, 640, 1, ding.tafelkleed(640, C.paper).replaceAll('-124', '-214').replace('-100', '-190').replace('height="100"', 'height="190"'))
      + zet(442, 420, 1.12, taartje(t))
      + spiegel(660, 566, 1.24, wie('vrouw3', { style: 'long', shirt: C.orange, arm: [80, 92], arm2: [72, 80], mouth: praat(t * 0.6) })),
  ],
});
