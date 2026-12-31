reel({
  title: 'Kleding voor de winter',
  q: 'Wat ziet u? Wanneer draagt u deze dingen?',
  a: 'Op het eerste plaatje zie ik een muts.|Op het tweede plaatje zie ik een sjaal,|en op het derde plaatje zie ik handschoenen.|Ik draag deze drie dingen in de winter,|_want_ dan is het koud buiten.',
  hint: ['Op het eerste plaatje …', 'Op het tweede …', 'Op het derde …'],
  pics: 3, show: [1, 2, 3, 0, 0],
  see: ['a hat', 'a scarf', 'gloves'],
  scenes: [
    later('a hat'),
    later('a scarf'),
    later('gloves'),
  ],
});
