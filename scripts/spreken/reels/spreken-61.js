reel({
  title: 'Hotel of camping?',
  q: 'U ziet hier twee manieren om op vakantie te gaan. Hoe gaat u liever op vakantie? Vertel ook waarom.',
  a: 'Ik kies plaatje 2.|Ik ga liever op vakantie in een hotel,|_want_ daar slaap ik in een comfortabel bed en heb ik een eigen douche.|Kamperen vind ik niet zo leuk,|_omdat_ het ’s nachts vaak koud is.',
  hint: ['Ik kies plaatje …', 'Ik ga liever …', 'want …'],
  pics: 2, kies: 2,
  see: ['camping: a tent in the wood', 'a hotel room with a comfortable bed'],
  scenes: [
    later('camping: a tent in the wood'),
    later('a hotel room with a comfortable bed'),
  ],
});
