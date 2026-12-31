reel({
  title: 'Spullen voor de hond',
  q: 'Wat ziet u? Wat kunt u ermee doen?',
  a: 'Ik zie een riem,|hondenvoer|en een mand.|Met de riem kan ik de hond uitlaten in het park.|Het voer geef ik hem twee keer per dag.|In de mand kan de hond slapen,|_want_ hij is moe na het wandelen.',
  hint: ['Met de riem …', 'Het voer …', 'In de mand …'],
  pics: 3, show: [1, 2, 3, 1, 2, 3, 3],
  see: ['a lead', 'dog food', 'a dog bed'],
  scenes: [
    later('a lead'),
    later('dog food'),
    later('a dog bed'),
  ],
});
