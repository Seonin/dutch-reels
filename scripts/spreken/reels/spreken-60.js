reel({
  title: 'Uw les stopt',
  q: 'Uw les stopt om twaalf uur of om zes uur. Hoe laat stopt u het liefst? Vertel ook waarom.',
  a: 'Ik stop het liefst om twaalf uur,|_want_ dan heb ik de hele middag vrij.|Ik kan dan sporten of boodschappen doen.|Om zes uur ben ik te moe en moet ik nog koken.',
  hint: ['Ik stop het liefst …', 'want …', 'Om … uur …'],
  pics: 2, kies: 1,
  see: ['a clock at twelve, the sun', 'a clock at six, evening'],
  scenes: [
    later('a clock at twelve, the sun'),
    later('a clock at six, evening'),
  ],
});
