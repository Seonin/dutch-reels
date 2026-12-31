reel({
  title: 'Op vakantie met het gezin',
  q: 'Een familie gaat op vakantie. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ pakt de familie de koffer in met kleren, een hoed en een camera.|_Daarna_ vliegen ze met het vliegtuig naar een warm land.|_Tot slot_ liggen ze op het strand in de zon.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 3],
  see: ['the family packs a suitcase with clothes, a hat and a camera', 'a plane in the air', 'the family on the beach in the sun'],
  scenes: [
    later('the family packs a suitcase with clothes, a hat and a camera'),
    later('a plane in the air'),
    later('the family on the beach in the sun'),
  ],
});
