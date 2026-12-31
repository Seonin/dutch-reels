reel({
  title: 'Een weekend in Parijs',
  q: 'Vertel over uw weekend in Parijs. Wat vond u leuk en wat niet?',
  a: 'Mijn weekend in Parijs was leuk.|Ik heb de Eiffeltoren gezien,|_maar_ de rij was veel te lang.|_Daarna_ heb ik lekker gegeten in een Frans restaurant.|Ik heb ook met de metro gereisd,|en die was snel en schoon.',
  hint: ['Ik heb … gezien', 'Daarna …', 'Ik heb ook …'],
  pics: 3, show: [0, 1, 1, 2, 3, 3],
  see: ['the Eiffel Tower with a long queue', 'dinner in a French restaurant', 'the metro'],
  scenes: [
    later('the Eiffel Tower with a long queue'),
    later('dinner in a French restaurant'),
    later('the metro'),
  ],
});
