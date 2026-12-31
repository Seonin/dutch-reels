reel({
  title: 'Hoe vaak fietst u?',
  q: 'Ik fiets elke dag naar mijn werk. Hoe vaak fietst u? Vertel ook waarom.',
  a: 'Ik *fiets* drie keer per week,|_want_ ik *ga* met de fiets naar de sportschool.|Dat *is* gezond en goedkoop,|en de sportschool *is* maar tien minuten van mijn huis.',
  hint: ['Ik fiets … keer per …', 'want …'],
  pics: 0,
  see: ['a woman cycles to the gym on a red cycle path, a sports bag on the back of the bicycle'],
  scenes: [
    (t, p) => { const a = t * 230 / 57, [vx, vy] = [18 * Math.cos(a), 20 * Math.sin(a)], shoe = (x, y) => g(x, y + 10, 1, path('M-15 0h40v-9q-13-10-25-10h-15z', '#f7f3e6')); return buiten(C.sky, '#8dbb73', 370) + wolk(120, 96, 0.9, t) + cut(boom(70, 400, 1.2))
      + zet(660, 440, 1, rect(-170, -270, 340, 270, '#e8d3b0', 4) + rect(-186, -290, 372, 78, C.navy, 6) + tekst(0, -238, 'SPORTSCHOOL', 40, '#fff') + rect(-146, -184, 130, 100, C.sky, 4) + ln('M-122-134h82', INK, 9) + ln('M-122-158v48M-108-166v64M-40-158v48M-54-166v64', INK, 11) + rect(30, -180, 100, 180, C.teal, 3) + ln('M80-180V0') + circ(68, -88, 5, C.yellow) + circ(92, -88, 5, C.yellow))
      + flat(0, 452, 860, 168, '#b4654c') + flat(0, 452, 860, 9, '#e8e4da') + [0, 1, 2, 3, 4].map((i) => flat(((i * 230 - t * 90) % 1150 + 1150) % 1150 - 150, 582, 110, 9, '#f3e3d4')).join('')
      + pop(p(3), 662, 106, rect(-92, -34, 184, 68, C.yellow, 12) + tekst(0, 15, '10 min', 42), 1, -2)
      + zet(330, 542, 1.15, limb([[-50, -178], [8 - 0.8 * vx, -124], [-vx, -48 - vy]], '#3a3a41', 22) + shoe(-vx, -48 - vy) + ln('M-160-116H-66M-150-116L-112-58', INK, 9) + rect(-178, -172, 106, 54, C.red, 20) + ln('M-150-172q24-34 50 0', INK, 7) + ln('M-152-168v46M-98-168v46', C.paper, 7)
        + ding.fietser(t, { ...WIE.vrouw3, shirt: C.orange, pants: '#4a4a52', arm2: [[-12, 26], [50, 58], [108, 88]] }, C.blue) + shoe(vx, -48 + vy)); },
  ],
});
