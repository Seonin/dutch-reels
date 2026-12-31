// The ill colleague: a blood test at the doctor's, or paracetamol in bed.
const zij = { skin: 'c', hair: HAAR.zwart, style: 'curl', pants: '#7a5f8f', shirt: '#a987b3' };
const doosje = rect(-165, -128, 330, 128, C.paper, 6) + rect(-165, -128, 330, 32, C.orange, 6) + rect(-165, -28, 330, 28, C.orange, 6) + tekst(0, -48, 'PARACETAMOL', 38);
const strip = rect(-62, -26, 124, 30, C.grey, 5) + [-42, -14, 14, 42].map((x) => circ(x, -11, 9, C.paper, `stroke="${INK}" stroke-width="3"`)).join('');
reel({
  title: 'Een zieke collega',
  q: 'Uw collega is één dag ziek. Wat adviseert u haar: een bloedtest of paracetamol? Vertel ook waarom.',
  a: 'Ik *kies* plaatje 2.|Ik *adviseer* haar paracetamol,|_want_ ze *is* maar één dagje ziek.|Een bloedtest *is* niet nodig.',
  hint: ['Ik kies plaatje …', 'Ik adviseer …', 'want …'],
  pics: 2, kies: 2,
  see: ['a nurse takes blood from the arm of the colleague', 'the colleague is ill in bed, a box of paracetamol next to her'],
  scenes: [
    (t) => decor.praktijk(t)
      + zet(240, 566, 1.12, ding.stoel(C.blue))
      + zet(250, 443, 1.2, wie('vrouw', { ...zij, legs: 'sit', mouth: 'flat', arm: [[14, 24], [58, 52], [112, 50]] }))
      + spiegel(549, 570, 1.42, wie('vrouw', { hair: HAAR.rood, style: 'pony', shirt: C.paper, pants: C.teal, want: C.blue, arm: [70, 5], vast: g(0, 0, 1.2, ln('M-10 0h-22M-32-12v24', INK, 6) + rect(-10, -11, 66, 22, C.paper, 4) + flat(-6 + 58 * (1 - (0.35 + 0.6 * clamp(t / 25))), -8, 58 * (0.35 + 0.6 * clamp(t / 25)), 16, C.red) + ln('M56 0h26', INK, 4), 35) })),
    (t) => muur('#dbe2ee', '#a97c50') + raam(610, 160, 180, 150)
      + zet(400, 580, 1.5, ding.bed('', 560))
      + zet(284, 430, 1.36, wie('vrouw', { ...zij, legs: 'none', mouth: 'sad', sjaal: C.yellow, arm: [50, 26 - 5 * Math.sin(t * 1.6)], vast: ding.glas() }))
      + zet(400, 580, 1.5, path('M-150-120q180-26 420 0q16 6 14 60H-150q-12-34 0-60z', C.teal))
      + zet(580, 640, 1.2, rect(-170, -150, 340, 150, C.brown, 6) + rect(-184, -166, 368, 22, '#8c6239', 5)) + zet(520, 448, 0.86, doosje) + zet(724, 448, 0.8, strip),
  ],
});
