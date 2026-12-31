reel({
  title: 'Lucy gaat op reis',
  q: 'Lucy gaat op reis. Wat ziet u op de plaatjes? En wat kan ze ermee doen?',
  a: 'Ik zie een koffer,|een paspoort|en een instapkaart op een telefoon.|In de koffer doet Lucy haar kleren.|Haar paspoort laat ze zien bij de controle,|_want_ ze gaat naar het buitenland.|Met de instapkaart kan ze in het vliegtuig stappen.',
  hint: ['In de koffer …', 'Haar paspoort …', 'Met de …'],
  pics: 3, show: [1, 2, 3, 1, 2, 2, 3],
  see: ['a suitcase with clothes', 'a passport', 'a boarding pass on a phone'],
  scenes: [
    later('a suitcase with clothes'),
    later('a passport'),
    later('a boarding pass on a phone'),
  ],
});
