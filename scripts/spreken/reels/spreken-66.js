reel({
  title: 'Mandje of winkelwagen?',
  q: 'Wat neemt u in de supermarkt: een mandje of een winkelwagen? Vertel ook waarom.',
  a: 'Ik neem een mandje,|_want_ ik koop meestal maar een paar dingen.|Ik doe vaak boodschappen na mijn werk, en een mandje is makkelijk.',
  hint: ['Ik neem …', 'want …', 'Ik doe …'],
  pics: 2, kies: 1,
  see: ['a shopping basket with a few things', 'a full shopping trolley'],
  scenes: [
    later('a shopping basket with a few things'),
    later('a full shopping trolley'),
  ],
});
