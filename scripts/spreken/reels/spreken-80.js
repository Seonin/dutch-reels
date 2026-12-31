reel({
  title: 'Op visite bij vrienden',
  q: 'Een vrouw gaat op visite bij vrienden. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ schrijft de vrouw de afspraak in haar agenda.|_Daarna_ gaat ze naar haar vrienden en belt ze aan.|_Tot slot_ drinken ze samen koffie met een koekje,|_want_ dat is gezellig.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 3, 3],
  see: ['a woman writes in her diary', 'she rings the bell at her friends\' door', 'they drink coffee with a biscuit'],
  scenes: [
    later('a woman writes in her diary'),
    later('she rings the bell at her friends\' door'),
    later('they drink coffee with a biscuit'),
  ],
});
