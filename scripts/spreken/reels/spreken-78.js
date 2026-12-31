reel({
  title: 'Melanie in de supermarkt',
  q: 'Melanie werkt in de supermarkt. Vertel wat Melanie doet. Vertel iets over alle plaatjes.',
  a: '_Eerst_ zet Melanie chocola in het schap.|_Daarna_ zit ze achter de kassa en helpt ze de klanten met betalen.|_Tot slot_ dweilt ze de vloer,|_want_ de winkel moet schoon zijn.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 3, 3],
  see: ['Melanie puts chocolate on the shelf', 'Melanie at the till with a customer', 'Melanie mops the floor'],
  scenes: [
    later('Melanie puts chocolate on the shelf'),
    later('Melanie at the till with a customer'),
    later('Melanie mops the floor'),
  ],
});
