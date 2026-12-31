reel({
  title: 'Welke schoenen?',
  q: 'Welke schoenen kiest u: sportschoenen of nette schoenen? Vertel ook waarom.',
  a: 'Ik kies de sportschoenen,|_want_ ze zitten lekker en ik loop elke dag veel.|Ik draag ze naar mijn werk en in het weekend.|Nette schoenen draag ik alleen op een bruiloft of een feest.',
  hint: ['Ik kies …', 'want …', 'Nette schoenen …'],
  pics: 2, kies: 1,
  see: ['sports shoes', 'neat shoes'],
  scenes: [
    later('sports shoes'),
    later('neat shoes'),
  ],
});
