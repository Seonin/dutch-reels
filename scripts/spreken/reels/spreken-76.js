reel({
  title: 'Nederlands leren',
  q: 'Wat ziet u? Wat kunt u ermee doen?',
  a: 'Ik zie boeken,|een schrift|en een pen.|Ik lees de boeken,|_want_ ik wil Nederlands leren.|Met de pen schrijf ik|nieuwe woorden in het schrift.|_Zo_ bereid ik me voor op mijn examen.',
  hint: ['De boeken …', 'Het schrift …', 'De pen …'],
  pics: 3, show: [1, 2, 3, 1, 1, 3, 2, 0],
  see: ['books', 'a notebook', 'a pen'],
  scenes: [
    later('books'),
    later('a notebook'),
    later('a pen'),
  ],
});
