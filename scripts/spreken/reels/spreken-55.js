reel({
  title: 'Kleding kopen',
  q: 'Waar koopt u liever kleding? Vertel ook waarom.',
  a: 'Ik kies plaatje 2.|Ik ga liever naar het winkelcentrum,|_want_ daar zijn veel verschillende winkels bij elkaar.|Ik kan alles passen, en _als_ het regent, blijf ik lekker droog.',
  hint: ['Ik kies plaatje …', 'Ik ga liever …', 'want …'],
  pics: 2, kies: 2,
  see: ['a clothes stall on the market in the rain', 'a shopping centre with several shops'],
  scenes: [
    later('a clothes stall on the market in the rain'),
    later('a shopping centre with several shops'),
  ],
});
