reel({
  title: 'Het ontbijt',
  q: 'Wat eet u liever als ontbijt? Vertel ook waarom.',
  a: 'Ik ontbijt liever met koffie en een croissant,|_omdat_ ik ’s ochtends niet zoveel honger heb.|Het andere ontbijt vind ik te zwaar,|_want_ er zitten worstjes en eieren bij.',
  hint: ['Ik ontbijt liever met …', 'omdat …', 'Het andere …'],
  pics: 2, kies: 1,
  see: ['coffee and a croissant', 'a large breakfast with sausages and eggs'],
  scenes: [
    later('coffee and a croissant'),
    later('a large breakfast with sausages and eggs'),
  ],
});
