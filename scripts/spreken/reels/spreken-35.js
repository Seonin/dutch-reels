const dikboek = rect(-40, -52, 80, 104, '#7a2f38', 5) + path('M40-46h24v92h-24z', C.paper) + ln('M48-38v76M56-38v76', INK, 2) + rect(-24, -32, 48, 26, C.yellow, 2) + ln('M-28 26h56', C.yellow, 5);
// The coat of the drawing box, made short: a jacket with a shirt and a tie under it.
const jasje = (kees) => kees.replace(/<rect x="-36" y="-216"[^>]*>/, rect(-34, -216, 68, 122, C.navy, 18) + path('M-14-216L4-150L22-216z', C.paper) + path('M-2-208h12l5 40l-11 16l-11-16z', C.red) + path('M-16-216L4-146L-10-164l-6 4zM24-216L4-146L18-164l6 4z', '#4a5f8f') + circ(5, -124, 4.5, C.yellow, '')).replace(/<path d="M4 -208V-76"[^>]*>/, '');
reel({
  title: 'Kees gaat naar zijn werk',
  q: 'Kees gaat naar zijn werk. Wat heeft hij bij zich? En wat voor werk doet hij volgens u?',
  a: 'Kees *heeft* een dik boek|en een leren tas bij zich.|Volgens mij *is* hij advocaat,|_want_ hij *draagt* een net jasje|en hij *moet* veel lezen.',
  hint: ['Kees heeft … bij zich', 'Volgens mij is hij …', 'want …'],
  pics: 1,
  see: ['Kees walks through the street in a neat jacket and tie, with a thick book and a leather bag'],
  scenes: [
    (t) => decor.straat(t)
      + zet(420, 556, 1.42, jasje(wie('man', { hair: HAAR.grijs, bril: 1, jas: C.navy, knoop: 0, pants: '#57504a', loop: t * 0.55, arm: [66, 48], vast: g(12, -14, 1, dikboek), arm2: [-62, 78], vast2: g(0, 106, 1.05, ding.tas('#9a5a2c')) }))),
  ],
});
