reel({
  title: 'Zondag',
  q: 'Waar gaat u op zondag liever naartoe: naar het park of naar de stad? Vertel ook waarom.',
  a: 'Ik ga op zondag liever naar het park,|_want_ daar is het rustiger dan in de stad.|In de stad is het altijd druk met winkels en mensen.|In het park wandel ik met mijn dochters en we geven de eendjes brood.',
  hint: ['Ik ga op zondag liever …', 'want …', 'In de stad …'],
  pics: 2, kies: 1,
  see: ['a quiet park with a pond and ducks', 'a busy shopping street in the city'],
  scenes: [
    later('a quiet park with a pond and ducks'),
    later('a busy shopping street in the city'),
  ],
});
