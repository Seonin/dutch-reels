reel({
  title: 'Bellen of videobellen',
  q: 'Hoe praat u liever met uw familie: bellen of videobellen? Vertel ook waarom.',
  a: 'Ik bel mijn familie liever,|_want_ dan kan ik tegelijk koken of wandelen.|Bij videobellen moet ik stilzitten en is de verbinding vaak slecht.|Ik bel mijn moeder elke zondag.',
  hint: ['Ik bel …', 'want …', 'Bij videobellen …'],
  pics: 2, kies: 1,
  see: ['someone calls and walks', 'someone makes a video call with family'],
  scenes: [
    later('someone calls and walks'),
    later('someone makes a video call with family'),
  ],
});
