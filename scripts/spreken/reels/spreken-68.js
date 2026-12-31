reel({
  title: 'Een zieke collega',
  q: 'Uw collega is één dag ziek. Wat adviseert u haar: een bloedtest of paracetamol? Vertel ook waarom.',
  a: 'Ik kies plaatje 2.|Ik adviseer haar paracetamol,|_want_ ze is maar één dagje ziek.|Een bloedtest is niet nodig.',
  hint: ['Ik kies plaatje …', 'Ik adviseer …', 'want …'],
  pics: 2, kies: 2,
  see: ['a blood test', 'a box of paracetamol'],
  scenes: [
    later('a blood test'),
    later('a box of paracetamol'),
  ],
});
