reel({
  title: 'Een feest: thuis of uit?',
  q: 'Waar viert u liever een feest: thuis of in een restaurant? Vertel ook waarom.',
  a: 'Ik kies plaatje 2.|Ik vier een feest liever in een restaurant,|_want_ daar is veel keuze op de menukaart.|Ik hoef dan ook niet te koken en af te wassen,|_dus_ ik heb meer tijd voor mijn gasten.',
  hint: ['Ik kies plaatje …', 'Ik vier …', 'want …'],
  pics: 2, kies: 2,
  see: ['a party at home', 'a party in a restaurant'],
  scenes: [
    later('a party at home'),
    later('a party in a restaurant'),
  ],
});
