reel({
  title: 'Welke huisarts?',
  q: 'Welke huisarts kiest u? Vertel ook waarom.',
  a: 'Ik kies de huisarts op plaatje 2,|_want_ ik kan makkelijker met een man over mijn problemen praten.|Hij ziet er ook vriendelijk uit.',
  hint: ['Ik kies …', 'want …', 'Hij / Zij ziet er … uit'],
  pics: 2, kies: 2,
  see: ['a woman doctor', 'a friendly man doctor'],
  scenes: [
    later('a woman doctor'),
    later('a friendly man doctor'),
  ],
});
