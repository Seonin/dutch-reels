/* Two legs very close, from the knee down. A foot has 0,0 on the ground, under the middle of the shoe. */
const been57 = (x, y, r, shoe, sock, broek, heup) => { const s = 1.75, a = r * Math.PI / 180, ax = x + s * (-56 * Math.cos(a) + 92 * Math.sin(a)), ay = y + s * (-56 * Math.sin(a) - 92 * Math.cos(a)), kx = (ax + heup) / 2 + 26, ky = (ay - 60) / 2;
  return cut(g(x, y, s, g(0, -16, 1, rect(-80, -90, 48, 46, sock) + shoe), r) + path(`M${heup - 86}-60L${kx - 76} ${ky}L${ax - 66} ${ay}H${ax + 66}L${kx + 76} ${ky}L${heup + 86}-60z`, broek)); };
reel({
  title: 'Welke schoenen?',
  q: 'Welke schoenen kiest u: sportschoenen of nette schoenen? Vertel ook waarom.',
  a: 'Ik *kies* de sportschoenen,|_want_ ze *zitten* lekker|en ik *loop* elke dag veel.|Ik *draag* ze naar mijn werk en in het weekend.|Nette schoenen *draag* ik alleen|op een bruiloft of een feest.',
  hint: ['Ik kies …', 'want …', 'Nette schoenen …'],
  pics: 2, kies: 1,
  see: ['two legs in jeans walk in the street on red sports shoes', 'two legs in a neat suit on a red carpet, black shiny shoes'],
  scenes: [
    (t) => { const P = 3.2, A = 135, v = 4 * A / P;
      const foot = (d) => { const f = (((t + 1.26) / P + d) % 1 + 1) % 1; if (f < 0.5) return [470 + A - 4 * A * f, 540, 0]; const k = (f - 0.5) * 2, e = k * k * (3 - 2 * k); return [470 - A + 2 * A * e, 540 - 50 * Math.sin(Math.PI * k), 20 * Math.sin(Math.PI * Math.min(1, k * 1.6)) - 9 * Math.sin(Math.PI * k) * k]; };
      const [a, b] = [foot(0), foot(0.5)], x = (k, w, u) => (((k - t * u) % w) + w) % w - 160;
      return flat(0, 0, 860, 620, C.sky) + cut([0, 1, 2].map((i) => boom(x(i * 400, 1200, 26), 372, 1.25)).join('')) + flat(0, 360, 860, 60, '#8dbb73') + flat(0, 412, 860, 208, '#cdc3b1') + flat(0, 412, 860, 12, '#efe9dc')
        + [0, 1, 2, 3, 4, 5].map((i) => ln(`M${x(i * 200, 1200, v)} 426l-60 200`, '#b3a894', 5)).join('') + ln('M0 500H860', '#b3a894', 5)
        + been57(b[0] + 26, b[1] - 34, b[2], ding.gymp('#b52a21'), '#ddd8ca', '#36649a', 420) + been57(...a, ding.gymp(C.red), C.paper, '#4a82b8', 400); },
    (t) => { const tik = -5 * Math.max(0, Math.sin(t * 2.6)), nette = (f) => ding.netteschoen(f) + ln('M-16-42l20-9M-6-28l20-9', '#8f857c', 5) + ln('M44-6q22 2 34 9', '#fff', 6);
      return muur('#f1dfc6', '#b98a5a', 400) + slinger(70) + path('M-10 440H870V600H-10z', C.red) + ln('M0 456H860M0 584H860', C.yellow, 7) + zet(742, 428, 1.25, ding.cadeau(C.blue, C.yellow)) + zet(90, 420, 1.1, ding.cadeau(C.teal, C.paper))
        + been57(330, 520, 0, nette('#2f2722'), '#22304f', '#2b3a5c', 262) + been57(540 - 2 * tik, 560 + 2.6 * tik, tik, nette('#3d332d'), '#22304f', C.navy, 450); },
  ],
});
