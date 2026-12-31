reel({
  title: 'Stress',
  q: 'Heeft u vaak stress? Wat doet u dan?',
  a: 'Ja, ik *heb* vaak stress,|_omdat_ ik het druk *heb* op mijn werk.|_Dan_ *ga* ik een half uur hardlopen in het park.|_Daarna_ *rust* ik thuis uit op de bank en *luister* ik naar rustige muziek.',
  hint: ['Ja, ik heb …', 'Dan …', 'Daarna …'],
  pics: 0,
  see: ['a tired person jogs in a park, a worry cloud with work above the head'],
  scenes: [
    (t, p) => decor.park(t)
      + denkwolk(p(1), 610, 170, tekst(0, -14, 'WERK', 40, C.red) + g(-46, 28, 0.5, ding.laptop()) + g(48, 26, 0.42, ding.papier()))
      + zet(400, 560, 1.12, wie('man', { ren: t, shirt: C.orange, pants: '#57504a', arm: [44 + 16 * Math.sin(t * 15), 44], arm2: [-36 - 16 * Math.sin(t * 15), 60], mouth: p(2) > 0 ? 'smile' : 'flat', brow: p(2) > 0 ? 0 : 1 }))
      + [0, 1, 2].map((i) => ln(`M${250 - i * 14} ${330 + i * 62}h${-50 - 22 * Math.sin(t * 9 + i)}`, '#ffffffcc', 8)).join(''),
  ],
});
