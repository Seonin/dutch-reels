reel({
  title: 'Een dag op kantoor',
  q: 'Een man gaat naar zijn werk. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ zit de man met zijn tas op een bank en werkt hij op zijn laptop.|_Daarna_ is hij op kantoor.|Hij staat aan zijn bureau en typt op de computer.|_Tot slot_ heeft hij pauze en eet hij pizza met zijn collega’s.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 2, 3],
  see: ['a man with his bag on a bench works on his laptop', 'he stands at his desk and types', 'he eats pizza with colleagues'],
  scenes: [
    later('a man with his bag on a bench works on his laptop'),
    later('he stands at his desk and types'),
    later('he eats pizza with colleagues'),
  ],
});
