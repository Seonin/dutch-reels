reel({
  title: 'Een feest in uw land',
  q: 'Met het Suikerfeest bezoek ik mijn familie. Welk feest is belangrijk in uw land? Vertel ook wat u dan doet.',
  a: 'Diwali *is* een belangrijk feest in mijn land.|Wij *koken* lekker|en *geven* zoete hapjes aan onze buren.|’s Avonds *steken* we kaarsjes aan|en *eten* we samen met de hele familie.',
  hint: ['… is een feest in mijn land.', 'Wij …'],
  pics: 0,
  see: ['Diwali: a family at the table with sweets in the evening, small oil lamps burn'],
  scenes: [
    (t, p) => {
      const lampje = (x, y, s, i) => circ(x, y - 34 * s, 50 * s, '#f7e79a40', '') + zet(x, y, s, g(0, -20, 1 + 0.05 * Math.sin(t * 7 + i * 2), path('M0 2q-22-20 0-54q22 34 0 54z', C.yellow) + path('M0 0q-9-10 0-26q9 16 0 26z', C.orange, ''), 4 * Math.sin(t * 3 + i)) + path('M-46-22Q-40 6-14 6H14Q40 6 46-22Q0-8-46-22z', '#c4673f'));
      const sari = (f) => path('M10-216Q-24-180-31-108L31-108Q24-150 28-206z', f);
      return muur('#4a3f6b', '#7a5140') + raam(430, 170, 170, 130, '#25234a') + circ(465, 142, 15, '#f7ecc0', '')
        + cut(ln('M0 40Q215 130 430 60T860 40', C.green, 6) + [...Array(22)].map((_, i) => { const x = 12 + i * 40, u = (x % 430) / 430, y = x < 430 ? 40 * (1 - u) ** 2 + 260 * u * (1 - u) + 60 * u * u : 60 * (1 - u) ** 2 - 20 * u * (1 - u) + 40 * u * u; return circ(x, y, 14, i % 2 ? C.orange : C.yellow); }).join(''))
        + zet(135, 610, 1.3, wie('man3', { shirt: C.yellow, arm: 'rust' })) + zet(285, 606, 1.26, wie('vrouw3', { style: 'long', shirt: C.red, mouth: 'lach' }) + sari('#e0559a'))
        + zet(432, 562, 1.45, wie('jongen', { mouth: 'lach' }))
        + spiegel(590, 600, 1.2, wie('oma', { skin: 'c', rok: C.orange, shirt: C.orange }) + sari(C.teal)) + spiegel(735, 610, 1.3, wie('man3', { beard: 0, hair: HAAR.zwart, shirt: C.blue }))
        + zet(430, 640, 1.5, ding.tafelkleed(530, '#b8323f'))
        + zet(410, 505, 0.95, ding.bord([[-44, -14], [-15, -14], [15, -14], [44, -14], [-30, -38], [0, -38], [30, -38], [-14, -61], [14, -61]].map(([x, y]) => circ(x, y, 16, C.orange)).join('')))
        + zet(655, 488, 0.95, ding.bord([[-34, -10], [0, -6], [34, -10]].map(([x, y]) => path(`M${x} ${y - 20}l24 14l-24 14l-24-14z`, '#cfe3a0')).join('')))
        + lampje(100, 490, 1, 0) + lampje(225, 505, 1.15, 1) + lampje(530, 520, 1, 2) + lampje(780, 500, 1.1, 3);
    },
  ],
});
