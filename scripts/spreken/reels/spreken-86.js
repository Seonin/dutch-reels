reel({
  title: 'Een dag in Scheveningen',
  q: 'U ging een dag naar Scheveningen. Vertel wat u deed en wat u ervan vond.',
  a: '_Eerst_ ging ik met de tram.|Dat vond ik niet leuk,|_want_ het was heel druk.|_Daarna_ heb ik op het strand gewandeld.|Dat vond ik heel leuk.|_Tot slot_ heb ik haring gegeten.|Dat was lekker,|_want_ ik houd van haring.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 1, 1, 2, 2, 3, 3, 3],
  see: ['a crowded tram', 'a walk on the beach', 'eating herring'],
  scenes: [
    later('a crowded tram'),
    later('a walk on the beach'),
    later('eating herring'),
  ],
});
