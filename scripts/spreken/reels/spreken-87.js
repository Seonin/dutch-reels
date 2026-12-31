reel({
  title: 'Het werk is klaar',
  q: 'Het werk is klaar. Vertel uw collega wat hij moet doen.',
  a: '_Eerst_ moet je het geld tellen.|_Daarna_ doe je het licht uit.|_Tot slot_ doe je de deur op slot.',
  hint: ['Eerst …', 'Daarna …', 'Tot slot …'],
  pics: 3, show: [1, 2, 3],
  see: ['counting the money of the till', 'switching off the light', 'locking the door'],
  scenes: [
    later('counting the money of the till'),
    later('switching off the light'),
    later('locking the door'),
  ],
});
