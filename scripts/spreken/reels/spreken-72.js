reel({
  title: 'Bij de garage',
  q: 'De auto van een man is kapot. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ praat de man met de monteur,|_want_ zijn auto doet het niet meer.|_Daarna_ repareert de monteur de auto bij het wiel.|_Tot slot_ betaalt de man met zijn pinpas.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 2, 3],
  see: ['a man talks to the mechanic next to his broken car', 'the mechanic repairs the car at the wheel', 'the man pays with his card'],
  scenes: [
    later('a man talks to the mechanic next to his broken car'),
    later('the mechanic repairs the car at the wheel'),
    later('the man pays with his card'),
  ],
});
