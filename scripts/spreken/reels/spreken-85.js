reel({
  title: 'De nieuwe buurvrouw',
  q: 'Een nieuwe buurvrouw komt kennismaken. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ belt de nieuwe buurvrouw aan.|_Daarna_ stelt ze zich voor en geeft ze een taart.|_Tot slot_ drinken ze samen koffie,|_want_ ze willen elkaar beter leren kennen.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 3, 3],
  see: ['the new neighbour rings the bell', 'she introduces herself and gives a cake', 'they drink coffee together'],
  scenes: [
    later('the new neighbour rings the bell'),
    later('she introduces herself and gives a cake'),
    later('they drink coffee together'),
  ],
});
