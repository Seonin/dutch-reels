reel({
  title: 'Auto of trein?',
  q: 'U gaat naar uw werk. Hoe gaat u liever: met de auto of met de trein? En hoe laat gaat u van huis?',
  a: 'Ik kies plaatje 2.|Ik ga liever met de trein naar mijn werk,|_want_ dat is goedkoper en sneller dan de auto.|Ik ga om half acht van huis, en om zes uur ga ik weer naar huis.',
  hint: ['Ik kies plaatje …', 'Ik ga liever …', 'Ik ga om …'],
  pics: 2, kies: 2,
  see: ['a car on the road', 'a train at the station'],
  scenes: [
    later('a car on the road'),
    later('a train at the station'),
  ],
});
