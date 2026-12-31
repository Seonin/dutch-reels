reel({
  title: 'Een pinpas kwijt',
  q: 'Een vrouw is haar pinpas kwijt. Wat gebeurt er? Vertel in de goede volgorde.',
  a: '_Eerst_ zoekt de vrouw overal naar haar pinpas, in haar tas en in haar jas.|_Daarna_ belt ze de bank en ze laat de pas blokkeren.|_Tot slot_ krijgt ze een paar dagen later een nieuwe pas met de post.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 3],
  see: ['a woman looks in her bag and coat', 'she calls the bank', 'she gets a new card in the post'],
  scenes: [
    later('a woman looks in her bag and coat'),
    later('she calls the bank'),
    later('she gets a new card in the post'),
  ],
});
