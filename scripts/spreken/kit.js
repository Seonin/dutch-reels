// The drawing box of the deck Spreken oefenen: people, rooms, places and things. Every reel draws with this, so all pictures come from one hand.
// It builds on ../wat-vindt-u/art.js and the small helpers at the top of ../meer-werkwoorden/scenes.js. See everything: node scripts/spreken/still.mjs kit
// A scene is a function (t, p) => SVG on a sheet of 860 x 620. t = seconds in the reel, p(i) = seconds since part i of the answer was spoken (below zero: not yet).
// One metre is about 180 units. Things that stand have their 0,0 at the bottom in the middle; things you hold have it where the hand is.

const zet = (x, y, s, body, r = 0) => g(x, y, s, cut(body), r);           // put a paper cut-out somewhere
const spiegel = (x, y, s, body, r = 0) => flip(x, y, s, cut(body), r);     // the same, looking to the left
const ov = (x, y, rx, ry, f, s = S) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${s}/>`;
const tekst = (x, y, t, size, f = INK) => txt(x, y, t, size, f, arch);
const HAAR = { zwart: '#2e2019', bruin: '#5b3a22', rood: '#b5532c', blond: '#c98b2f', grijs: '#a9a6a0', wit: '#e4e0d6' };
const praat = (t) => (Math.floor(t * 6) % 2 ? 'talk' : 'smile');           // mouth of someone who talks

/* ---- People ----
   mens({ ... }) draws person() of art.js with more choices. Feet (or the seat) at 0,0, looking to the right; about 320 high, a child 215.
   skin 'a' 'b' 'c' 'd' | hair, a colour from HAAR | style short long pony curl bun bald hijab | beard, bril: 1
   shirt, pants, rok (skirt), jas (coat), schort (apron), das (tie), sjaal (scarf), want (gloves), rugzak: a colour | knoop: 0 for a coat without buttons
   hoed: 'muts' 'pet' 'hoed' 'kok' 'helm', with kleur
   legs: stand sit hurk none | loop: t (walks) | ren: t (runs) | mouth smile sad flat talk lach | brow -1 0 1
   arm (in front), arm2 (behind): a name from ARM, or where the hand is, [x, y] from the shoulders | vast, vast2: what that hand holds
   kind: 1 is a child | rug: 1 is seen from behind */
const ARM = { rust: [24, 120], wijs: [104, 8], geef: [96, 44], hou: [64, 62], hoog: [56, -72], zwaai: [78, -40], bel: [46, -42], kijk: [66, 18], typ: [82, 62], eet: [44, -26], denk: [32, -20], heup: [30, 96], draag: [86, 60], knuffel: [70, 34] };
const elleboog = (s, h) => { const [A, B] = [50, 54], dx = h[0] - s[0], dy = h[1] - s[1], d = Math.min(Math.hypot(dx, dy) || 1, A + B - 0.5), a = (A * A - B * B + d * d) / (2 * d), k = Math.sqrt(Math.max(0, A * A - a * a)), u = [dx / Math.hypot(dx, dy), dy / Math.hypot(dx, dy)];
  const [p, q] = [1, -1].map((n) => [s[0] + a * u[0] - n * k * u[1], s[1] + a * u[1] + n * k * u[0]]); return p[1] - 0.4 * p[0] > q[1] - 0.4 * q[0] ? p : q; };
const HOED = {
  muts: (f) => path('M-42-12q0-54 42-54t42 54z', f) + circ(0, -70, 13, C.paper) + rect(-46, -22, 92, 18, C.paper, 9),
  pet: (f) => path('M-40-12q0-44 40-44t40 44z', f) + path('M30-14q34-2 44 10h-46z', f),
  hoed: (f) => path('M-32-24v-30q32-18 64 0v30z', f) + ov(0, -22, 62, 11, f),
  kok: () => path('M-36-20q-34-46 12-58q24-26 48 0q46 12 12 58z', C.paper) + rect(-38, -30, 76, 18, C.paper, 4),
  helm: (f) => path('M-46-6q0-54 48-54t46 54q-46-12-94 0z', f) + ln('M-14-54q-10 20-12 40M14-56q12 20 14 40', INK, 4),
};
function mens(o = {}) {
  const { hair = HAAR.bruin, style = 'short', shirt = C.orange, pants = C.navy, mouth = 'smile', brow = 0, step = 0, kleur = C.red, knoop = 1 } = o;
  const skin = SK[o.skin] || o.skin || SK.a, legs = o.loop !== undefined ? 'loop' : o.ren !== undefined ? 'ren' : o.legs || 'stand', sit = legs === 'sit' || legs === 'none';
  const hip = sit ? -14 : legs === 'hurk' ? -58 : -112, sh = hip - 104, hd = sh - 58, sleeve = o.jas || shirt, hand = o.want || skin;
  const arm = (a, s, thing, behind) => { if (a === null) return ''; const h = typeof a === 'string' ? ARM[a] : a, q = (Array.isArray(h[0]) ? h : [s, elleboog(s, h), h]).map(([x, y]) => [x, y + sh]), end = q.at(-1);
    const bare = limb(q, o.jas ? sleeve : skin, 17) + limb([q[0], [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2]], sleeve, 20) + circ(end[0], end[1], 13, hand);
    return behind ? (thing ? g(end[0], end[1], 1, thing) : '') + bare : bare.replace(/<circle[^>]*>$/, '') + (thing ? g(end[0], end[1], 1, thing) : '') + circ(end[0], end[1], 13, hand); };
  const shoe = (x, y, r = 0) => g(x, y, 1, path('M-15 0h40v-9q-13-10-25-10h-15z', o.schoen || INK), r);
  let b = '';
  if (o.rugzak && !o.rug) b += rect(-66, sh + 4, 50, 86, o.rugzak, 16) + rect(-72, sh + 44, 24, 36, o.rugzak, 8);
  if (style === 'long' || style === 'pony') b += '';
  b += arm(o.arm2 ?? [-32, 116], [-16, 24], o.vast2, true);
  if (legs === 'stand') b += limb([[-13, hip], [-15 - step, -8]], pants, 22) + limb([[13, hip], [15 + step, -8]], pants, 22) + shoe(-13 - step, 0) + shoe(17 + step, 0);
  if (legs === 'loop') { const w = 26 * Math.sin(o.loop * 6), u = Math.max(0, Math.cos(o.loop * 6)) * 12, v = Math.max(0, -Math.cos(o.loop * 6)) * 12; b += limb([[-8, hip], [-6 - w, -8 - v]], pants, 22) + shoe(-4 - w, -v) + limb([[8, hip], [6 + w, -8 - u]], pants, 22) + shoe(8 + w, -u); }
  if (legs === 'ren') { const f = Math.floor(o.ren * 5) % 2 ? 1 : 0.55; b += limb([[-6, hip], [-14, hip + 56], [-14 - 48 * f, hip + 72]], pants, 22) + shoe(-16 - 48 * f, hip + 84, 50) + limb([[6, hip], [14 + 38 * f, hip + 46], [8 + 34 * f, -8]], pants, 22) + shoe(10 + 34 * f, 0); }
  if (legs === 'hurk') b += limb([[-4, hip], [16, -14], [-34, -10]], pants, 22) + shoe(-40, 0) + limb([[4, hip], [50, hip - 6], [44, -8]], pants, 22) + shoe(46, 0);
  if (legs === 'sit') b += limb([[0, hip], [66, hip], [70, 82]], o.rok ? skin : pants, 24) + shoe(72, 96);
  b += rect(-9, sh - 32, 18, 40, skin, 4) + rect(-31, sh, 62, 112, shirt, 20);
  if (o.das) b += path(`M-12 ${sh + 2}L0 ${sh + 20}L12 ${sh + 2}`, C.paper) + path(`M-6 ${sh + 14}h12l5 54l-11 12l-11-12z`, o.das);
  if (o.rok) b += legs === 'sit' ? path(`M-30 ${hip - 12}h64q40 0 44 26l2 22h-60q-50 0-50-48z`, o.rok) : path(`M-30 ${hip - 14}h60l24 82h-108z`, o.rok);
  if (o.jas) b += rect(-36, sh, 72, sit ? 116 : 142, o.jas, 18) + ln(`M4 ${sh + 8}V${sh + (sit ? 114 : 140)}`, INK, 4) + (knoop ? [36, 66, 96].map((y) => circ(14, sh + y, 4, INK, '')).join('') : '');
  if (o.schort) b += rect(-24, sh + 34, 50, sit ? 78 : 98, o.schort, 8) + ln(`M-22 ${sh + 36}L-14 ${sh + 2}M24 ${sh + 36}L16 ${sh + 2}`, INK, 4) + rect(-10, sh + 72, 24, 22, o.schort, 4, `stroke="${INK}" stroke-width="3"`);
  if (o.rugzak) b += o.rug ? rect(-38, sh + 6, 76, 100, o.rugzak, 20) + rect(-26, sh + 56, 52, 40, o.rugzak, 10) : ln(`M-12 ${sh + 2}q14 34-2 64`, INK, 16) + ln(`M-12 ${sh + 2}q14 34-2 64`, o.rugzak, 8);
  // the head, drawn around its own middle
  let k = '';
  if (style === 'pony') k += path('M-24-6q-44 6-34 62q22-4 24-40z', hair);
  if (style === 'long') k += path('M-40-8q-10 60-4 88h52v-60z', hair);
  if (style === 'bun') k += circ(-34, -34, 20, hair);
  if (style === 'hijab') k += path('M-46 6q-4-54 48-54q46 0 44 48q0 34-12 50l14 40h-92l8-40q-10-18-10-44z', hair);
  if (style === 'curl') for (const [x, y] of [[-36, 8], [-38, -14], [-24, -34], [0, -42], [22, -34]]) k += circ(x, y, 19, hair);
  if (o.rug) k += circ(0, 0, 38, style === 'bald' ? skin : hair) + (style === 'pony' ? path('M-12-16q-10 60 12 84q22-24 12-84z', hair) : style === 'long' ? path('M-38-4q-6 60 0 88h76q6-28 0-88z', hair) : style === 'curl' ? [[-20, -16], [14, -20], [0, 8], [-22, 14], [22, 12]].map(([x, y]) => circ(x, y, 14, hair, '')).join('') : '');
  else {
    k += style === 'hijab' ? ov(10, 0, 30, 33, skin) : circ(0, 0, 38, skin);
    if (style === 'curl') for (const [x, y] of [[-26, -18], [-8, -30], [14, -30]]) k += circ(x, y, 14, hair, '');
    else if (style === 'bald') k += path('M-37 2q-6 20 8 28q4-14-1-30z', hair);
    else if (style !== 'hijab') k += path('M-38 6q-6-52 38-50q38 0 38 34q-26 4-40-10q-8 22-24 14z', hair);
    if (o.beard) k += path('M-14 8q4 22 26 14q14-2 22-8q0 26-26 26q-24-4-22-32z', hair);
    k += circ(10, -2, 4.5, INK, '') + circ(27, -2, 4.5, INK, '');
    if (o.bril) k += circ(9, -2, 11, 'none', `stroke="${INK}" stroke-width="4"`) + circ(30, -2, 11, 'none', `stroke="${INK}" stroke-width="4"`) + ln('M-2-3L-30-8', INK, 4);
    if (brow) k += ln(`M2-17l12 ${brow * 5}M22 ${-17 + brow * 5}l12 ${-brow * 5}`, INK, 4);
    k += { smile: ln('M8 13q10 11 21 1', INK, 4), sad: ln('M9 20q10-10 20 0', INK, 4), flat: ln('M9 16h19', INK, 4), talk: `<ellipse cx="19" cy="16" rx="8" ry="7" fill="${INK}"/>`, lach: path('M5 9q14 26 28 0z', INK) }[mouth];
  }
  if (o.sjaal) k += ln('M-24 44q24 12 48 0', INK, 30) + ln('M-24 44q24 12 48 0', o.sjaal, 20) + ln('M14 50l8 44', INK, 28) + ln('M14 50l8 44', o.sjaal, 18);
  if (o.hoed) k += HOED[o.hoed](kleur);
  b += g(0, sh - 20, o.kind ? 1.34 : 1, `<g transform="translate(0 ${hd - sh + 20})">${k}</g>`);
  b += arm(o.arm ?? 'rust', [14, 24], o.vast);
  return o.kind ? `<g transform="scale(.66)">${b}</g>` : b;
}
/* People you can give a name: use the same one in every picture of a reel. */
const WIE = {
  man: { skin: 'a', hair: HAAR.bruin, shirt: C.blue }, vrouw: { skin: 'a', hair: HAAR.rood, style: 'long', shirt: C.teal },
  man2: { skin: 'b', hair: HAAR.zwart, shirt: C.yellow }, vrouw2: { skin: 'b', hair: HAAR.zwart, style: 'curl', shirt: C.orange },
  man3: { skin: 'c', hair: HAAR.zwart, beard: 1, shirt: C.teal }, vrouw3: { skin: 'c', hair: HAAR.zwart, style: 'pony', shirt: C.yellow },
  opa: { skin: 'a', hair: HAAR.wit, style: 'bald', bril: 1, shirt: C.brown }, oma: { skin: 'a', hair: HAAR.wit, style: 'bun', bril: 1, shirt: '#a987b3', rok: C.navy },
  vrouw4: { skin: 'c', hair: C.navy, style: 'hijab', shirt: C.teal }, jongen: { kind: 1, skin: 'c', hair: HAAR.zwart, shirt: C.green }, meisje: { kind: 1, skin: 'a', hair: HAAR.blond, style: 'pony', shirt: C.red },
};
const wie = (name, o = {}) => mens({ ...WIE[name], ...o });
/* Someone lying on the back, head to the left: the feet are at x, y. */
const lig = (x, y, s, body) => cut(`<g transform="translate(${x} ${y}) rotate(-90) scale(${s})">${body}</g>`);

/* ---- Rooms and places: backgrounds of the whole sheet ---- */
const muur = (wall, floor, y = 460) => flat(0, 0, 860, 620, wall) + flat(0, y, 860, 620 - y, floor) + ln(`M0 ${y}H860`);
const buiten = (sky = C.sky, grass = '#8dbb73', y = 430) => flat(0, 0, 860, 620, sky) + flat(0, y, 860, 620 - y, grass);
const wolk = (x, y, s, t = 0, f = C.paper) => zet(x + 10 * Math.sin(t * 0.5 + x), y, s, cloud(f));
const weg = (y, h) => flat(0, y, 860, h, '#8f9395') + flat(0, y, 860, 10, '#e8e4da');
const huis = (x, y, s, f = '#a9603f', deur = C.teal) => zet(x, y, s, path('M-100 0v-190L0-280L100-190V0z', f) + path('M-122-176L0-290L122-176', 'none', `stroke="${INK}" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"`) + ln('M-122-176L0-290L122-176', C.red, 16) + rect(-72, -120, 62, 120, deur, 4) + circ(-22, -58, 5, C.yellow) + rect(16, -124, 64, 62, C.sky) + ln('M48-124v62M16-93h64') + circ(0, -196, 22, C.sky));
const decor = {
  kamer: (t) => muur('#ead9c9', '#c79a68') + raam(150, 150, 170, 150),
  woonkamer: (t) => muur('#dfe9de', '#c79a68') + raam(130, 150, 150, 140) + cut(rect(330, 70, 130, 100, C.paper) + circ(372, 108, 16, C.yellow) + path('M332 168q34-46 62-12q28-34 64 12z', C.green)) + plant(800, 470, 1.1),
  keuken: (t) => muur('#f3e6cf', '#c98c5c') + raam(430, 150, 170, 130) + cut(rect(30, 60, 210, 130, C.teal, 6) + ln('M135 60v130') + circ(122, 130, 5, INK) + circ(148, 130, 5, INK) + rect(620, 60, 210, 130, C.teal, 6) + ln('M725 60v130') + circ(712, 130, 5, INK) + circ(738, 130, 5, INK)) + cut(rect(-20, 350, 900, 24, C.brown, 4) + rect(-10, 374, 880, 110, '#6fa499') + ln('M210 374v110M430 374v110M650 374v110') + [190, 230, 410, 630].map((x) => circ(x, 400, 5, INK)).join('')),
  slaapkamer: (t) => muur('#dbe2ee', '#b98a5a') + raam(150, 140, 160, 140, '#4a5a86') + circ(180, 112, 17, '#f7ecc0', ''),
  kantoor: (t) => muur('#e3e6ea', '#b9a78c') + raam(140, 150, 180, 150) + cut(rect(600, 70, 200, 130, C.paper) + [0, 1, 2, 3].map((i) => rect(624 + i * 42, 170 - i * 22, 28, 14 + i * 22, [C.blue, C.yellow, C.orange, C.green][i])).join('')),
  klas: (t) => muur('#efe6d2', '#c79a68') + cut(rect(180, 50, 500, 230, C.brown, 6) + rect(196, 66, 468, 198, '#3f6b5e', 2) + rect(380, 282, 120, 10, C.paper, 3)),
  winkel: (t) => muur('#ece4d4', '#c9bfae') + decor.schap(215, 460, 1) + decor.schap(645, 460, 1, [C.green, C.orange, C.yellow, C.teal, C.paper]),
  kledingwinkel: (t) => muur('#ebe3ee', '#c9bfae') + cut(ln('M60 130h330M90 130v330M360 130v330', C.grey, 12) + [120, 180, 240, 300].map((x, i) => ln(`M${x} 130v14`, INK, 5) + g(x, 210, 0.84, trui([C.red, C.blue, C.yellow, C.teal][i], ''))).join('')),
  restaurant: (t) => muur('#e9d3c4', '#a9764a') + cut(ln('M230 0v90M630 0v90', INK, 5) + path('M180 130q8-46 50-46t50 46z', C.orange) + path('M580 130q8-46 50-46t50 46z', C.orange)) + cut(rect(355, 60, 150, 110, INK, 6) + tekst(430, 106, 'MENU', 34, C.yellow) + ln('M380 126h100M380 146h76', C.paper, 5)),
  praktijk: (t) => muur('#dcebe8', '#b9c6c4') + cut(rect(56, 60, 96, 96, C.paper, 10) + path('M92 78h24v18h18v24h-18v18h-24v-18H74V96h18z', C.green)) + raam(730, 150, 150, 150),
  badkamer: (t) => muur('#dcebe8', '#b9c6c4') + [0, 1, 2, 3, 4].map((i) => ln(`M0 ${80 + i * 80}h860`, '#c9dcd8', 3)).join(''),
  gang: (t) => muur('#efe2d3', '#b98a5a') + ding.deur(640, 470, 1.15),
  station: (t) => flat(0, 0, 860, 620, '#cddbe2') + rect(-10, 24, 880, 26, C.navy, 0) + ln('M90 50v330M770 50v330', INK, 12) + flat(0, 380, 860, 60, '#b8a992') + flat(0, 394, 860, 7, INK) + flat(0, 440, 860, 180, '#c9bfae') + flat(0, 440, 860, 14, C.paper),
  vliegveld: (t) => muur('#dbe5ec', '#c9bfae') + cut(rect(40, 60, 780, 300, C.paper, 6) + rect(58, 78, 744, 264, C.sky, 2)) + flat(60, 290, 740, 50, '#a9b0a4') + ln('M300 80v260M560 80v260', C.paper, 14),
  straat: (t) => flat(0, 0, 860, 620, C.sky) + cut([[-30, 170, 270, '#a9603f', 0], [140, 150, 310, '#6d4a36', 1], [290, 160, 270, '#c98456', 2], [450, 150, 320, C.teal, 0], [600, 150, 280, '#8f3f33', 1], [750, 160, 300, '#d8b27a', 0]].map((h) => house(...h)).join('')) + flat(0, 0, 860, 440, '#eae1ca4d') + flat(0, 440, 860, 180, '#c4bba9') + flat(0, 440, 860, 10, '#e8e4da'),
  weg: (t) => buiten(C.sky, '#8dbb73', 330) + cut(boom(110, 350, 0.9) + boom(760, 350, 1.05)) + weg(380, 240) + [0, 1, 2, 3].map((i) => flat(30 + i * 230, 494, 120, 10, '#fff')).join(''),
  park: (t) => buiten() + zon(740, 96, t, 40) + wolk(210, 90, 0.9, t) + cut(boom(90, 446, 1.35) + boom(790, 440, 1.05)) + path('M0 560q300-60 520-10t340-20v90H0z', '#d9c79a', ''),
  bos: (t) => buiten('#b9d5dc', '#6f9a5c', 420) + cut([[60, 1.5], [220, 1.1], [660, 1.2], [810, 1.6]].map(([x, s]) => boom(x, 440, s)).join('')),
  strand: (t) => flat(0, 0, 860, 620, C.sky) + zon(720, 96, t) + flat(0, 270, 860, 110, '#5f9fc0') + [0, 1, 2].map((i) => ln(`M${100 + i * 280 + 14 * Math.sin(t + i)} ${300 + i * 22}h90`, '#fff')).join('') + path(`M0 ${372 + 4 * Math.sin(t * 1.4)}q110-20 215 0t215 0t215 0t215 0V620H0z`, '#fff', '') + path('M0 384q110-20 215 0t215 0t215 0t215 0V620H0z', '#ecd6a2', ''),
  tuin: (t) => buiten() + zon(90, 90, t, 38) + cut([...Array(10)].map((_, i) => path(`M${i * 90 - 4} 440v-130l30-28l30 28v130z`, C.paper)).join('') + rect(-10, 350, 880, 14, C.paper)),
  tafelblad: (t) => flat(0, 0, 860, 620, '#d9b184') + [130, 270, 410, 550].map((y) => ln(`M0 ${y}h860`, '#c79a68', 4)).join(''),   // a table seen from above, for one big thing
  vel: (f = '#dfe9de') => flat(0, 0, 860, 620, f) + circ(430, 310, 250, '#ffffff66', ''),                                     // plain paper with a light circle, for one big thing
  schap: (x, y, s, f = [C.red, C.yellow, C.blue, C.green, C.orange]) => zet(x, y, s, rect(-195, -370, 390, 370, '#e7ddc8', 4) + [0, 1, 2].map((r) => [...Array(7)].map((_, i) => ((r + i) % 3 ? rect(-180 + i * 52, -290 + r * 120, 42, 56, f[(i + r * 2) % f.length], 5) : rect(-176 + i * 52, -302 + r * 120, 32, 68, f[(i + r) % f.length], 12))).join('') + rect(-195, -234 + r * 120, 390, 12, C.brown)).join('')),
};

/* ---- Things ---- */
const boekje = (f, w = 60, h = 78) => rect(-w / 2, -h / 2, w, h, f, 4) + ln(`M${-w / 2 + 10} ${-h / 2}v${h}`, INK, 4);
const ding = {
  // in the hand
  telefoon: (f = C.sky) => rect(-17, -34, 34, 62, INK, 7) + rect(-12, -26, 24, 44, f, 2, ''),
  grotetelefoon: (body = '', f = C.paper) => rect(-110, -230, 220, 420, INK, 30) + rect(-94, -200, 188, 350, f, 8, '') + circ(0, 170, 10, '#57504a', '') + body,
  tablet: (f = C.sky) => rect(-52, -38, 104, 76, INK, 9) + rect(-42, -29, 84, 58, f, 2, ''),
  boek: (f = C.red) => boekje(f), schrift: (f = C.yellow) => boekje(f, 56, 74) + rect(-10, -22, 30, 18, C.paper, 2),
  openboek: (f = C.red) => path('M-62-30Q-30-44 0-26Q30-44 62-30V30Q30 16 0 32Q-30 16-62 30z', f) + path('M-54-34Q-26-46 0-30Q26-46 54-34V22Q26 10 0 26Q-26 10-54 22z', C.paper) + ln('M0-30v56M-44-22q18-6 32 0M-44-8q18-6 32 0M12-22q18-6 32 0M12-8q18-6 32 0', INK, 3),
  pen: (f = C.blue) => g(0, 0, 1, rect(-5, -48, 10, 56, f, 3) + path('M-5 8h10l-5 14z', C.paper), 24),
  papier: () => rect(-34, -46, 68, 92, C.paper, 3) + ln('M-20-28h40M-20-12h40M-20 4h40M-20 20h22', INK, 4),
  kopje: (f = C.paper, t = 0) => path('M-20-20h40v24q0 18-18 18h-4q-18 0-18-18z', f) + ln('M20-12q16 0 14 12q-2 10-16 8') + [0, 1].map((i) => ln(`M${-8 + i * 16} ${-30 + 2 * Math.sin(t * 3 + i)}q-8-10 0-20t0-14`, '#fff', 4)).join(''),
  glas: (f = C.sky) => path('M-16-30h32l-5 56h-22z', '#eef6f8') + path('M-13-8h26l-3 32h-20z', f, ''),
  sleutels: () => ln('M0 0v14', INK, 4) + circ(0, 0, 15, 'none', `stroke="${INK}" stroke-width="6"`) + g(-4, 14, 1, circ(0, 14, 14, C.yellow) + circ(0, 10, 4, INK, '') + rect(-5, 26, 10, 38, C.yellow, 2) + rect(3, 46, 12, 7, C.yellow, 1) + rect(3, 56, 9, 6, C.yellow, 1), 16) + g(6, 14, 0.8, circ(0, 14, 14, C.grey) + rect(-5, 26, 10, 38, C.grey, 2) + rect(3, 48, 11, 7, C.grey, 1), -22),
  pas: (f = C.blue) => rect(-34, -22, 68, 44, f, 6) + flat(-34, -10, 68, 10, INK) + rect(-24, 6, 18, 9, C.yellow, 2, ''),
  geld: (n = '€ 20') => rect(-46, -24, 92, 48, '#9cc3a0', 3) + circ(-26, 0, 12, '#cfe3cf', `stroke="${INK}" stroke-width="3"`) + txt(16, 11, n, 27),
  paspoort: () => rect(-32, -44, 64, 88, '#7a2f38', 5) + circ(0, -6, 17, 'none', `stroke="${C.yellow}" stroke-width="5"`) + txt(0, 34, 'PASPOORT', 14, C.yellow),
  cadeau: (f = C.red, l = C.yellow) => rect(-42, -36, 84, 72, f, 4) + rect(-9, -36, 18, 72, l, 0) + rect(-42, -9, 84, 16, l, 0) + path('M0-36q-34-34-36-8q4 14 36 8zM0-36q34-34 36-8q-4 14-36 8z', l),
  bloemen: () => ln('M-10 40L-4-4M4 42V-10M16 40L12-2', C.green, 7) + g(-14, -16, 0.72, bloem(C.red)) + g(8, -30, 0.72, bloem('#e58fb0')) + g(30, -12, 0.72, bloem(C.orange)) + path('M-22 6h52l-14 44h-22z', C.paper),
  paraplu: (f = C.orange) => ln('M0 20V-170', INK, 8) + path('M-122-130q22-92 122-92t122 92q-20-20-40 0q-20-20-41 0q-21-20-41 0q-20-20-41 0q-20-20-40 0q-21-20-41 0z', f),
  spuit: () => rect(-10, -9, 62, 18, C.paper, 4) + flat(12, -6, 36, 12, C.sky) + ln('M52 0h30', INK, 4) + ln('M-10 0h-26M-36-12v24', INK, 6),
  pillen: (l = 'PILLEN') => rect(-28, -34, 56, 68, C.orange, 8) + rect(-32, -48, 64, 20, C.paper, 5) + rect(-28, -14, 56, 34, C.paper, 0) + txt(0, 10, l, 17),
  bril: () => circ(-22, 0, 19, '#eef6f888') + circ(22, 0, 19, '#eef6f888') + ln('M-4-2q4-6 8 0M-41-4l-10-6M41-4l10-6'),
  schaar: () => ln('M-6 0l50-14M-6 0l50 14', C.grey, 9) + circ(-20, 11, 11, 'none', `stroke="${C.red}" stroke-width="7"`) + circ(-20, -11, 11, 'none', `stroke="${C.red}" stroke-width="7"`),
  sleutel: () => g(0, 0, 1, rect(-7, -56, 14, 76, C.grey, 4) + path('M-20-84l6 24h28l6-24q14 18 2 36h-44q-12-18 2-36z', C.grey), 20),
  camera: () => rect(-34, -22, 68, 46, INK, 7) + rect(-16, -34, 28, 14, INK, 4) + circ(2, 1, 17, C.grey) + circ(2, 1, 9, C.sky),
  zaklamp: () => rect(-34, -10, 46, 20, C.red, 5) + path('M12-12l22-10v44l-22-10z', C.grey) + path('M36-20L150-70V70L36 20z', '#f7e79a99', ''),
  viool: () => g(0, 0, 1, path('M-26-8q-6-28 22-28q16 0 22 8h2q8-8 24-6q24 6 22 34q2 28-22 34q-16 2-24-6h-2q-6 8-22 8q-28 0-22-28q8-8 0-16z', '#a8652f') + rect(20, -6, 108, 12, INK, 3) + circ(130, 0, 10, '#6d3d18') + ln('M-20 0h120', C.paper, 3), 0),
  brood: () => path('M-52 24q-14-54 14-60h76q28 6 14 60z', '#d9984e') + ln('M-26-26l12 20M2-28l12 20M28-26l10 18'),
  croissant: () => path('M-50 20q-6-48 50-52q56 4 50 52q-14 2-20-12q-8-14-30-14t-30 14q-6 14-20 12z', '#d9984e') + ln('M-22-22l8 18M22-22l-8 18'),
  appel: () => circ(0, 0, 24, C.red) + ln('M0-22q2-12 12-16') + path('M4-28q10-12 22-6q-6 12-22 6z', C.green),
  haring: () => path('M-64 0q50-34 100-4l34-20l-6 26l10 24l-38-14q-50 30-100-12z', '#a9b9c2') + path('M-40 6q40 16 80-2', 'none', `stroke="#c96f5a" stroke-width="7" stroke-linecap="round"`) + circ(-46, -4, 4, INK, ''),
  tas: (f = '#7a4a2a') => ln('M-26-64q0-40 26-40t26 40', INK, 8) + rect(-50, -66, 100, 70, f, 10) + rect(-12, -44, 24, 16, C.yellow, 3),
  boodschappentas: () => ln('M-18-84q0-30 18-30t18 30', INK, 7) + [-22, 0, 20].map((x, i) => circ(x, -92 - (i % 2) * 8, 18, [C.green, C.red, C.yellow][i])).join('') + path('M-42-86h84l-6 86h-72z', C.paper) + rect(-30, -60, 60, 26, C.orange, 3),
  pakje: () => g(0, 34, 1, doos(96, 70)), mandje: () => ln('M-40-30q0-52 40-52t40 52', INK, 9) + path('M-60-34h120l-14 58h-92z', C.red) + ln('M-48-16h96M-44 2h88M-20-34l4 58M20-34l-4 58', INK, 3),
  gitaar: () => circ(-20, 14, 34, '#d9984e') + circ(20, 4, 26, '#d9984e') + circ(6, 6, 11, INK) + rect(34, -10, 96, 14, '#6d3d18', 3) + rect(126, -16, 26, 24, '#6d3d18', 4),
  // food on a table
  bord: (body = '') => ov(0, 0, 96, 28, C.paper) + ov(0, -3, 66, 17, '#efe9d8', '') + body,
  taart: () => rect(-62, -58, 124, 58, '#f0a9b6', 8) + path('M-62-44v-14q0-12 12-12h100q12 0 12 12v14q-12 16-25 0q-12 16-25 0q-12 16-24 0q-12 16-25 0q-12 16-25 0z', C.paper) + [-38, 0, 38].map((x) => rect(x - 5, -104, 10, 34, [C.blue, C.yellow, C.green][(x + 38) / 38], 2) + path(`M${x}-106q-13-14 0-30q13 16 0 30z`, C.orange)).join('') + rect(-80, -4, 160, 12, C.grey, 6),
  vis: () => ding.bord(path('M-50-6q30-28 66-4l22-14l-4 20l6 14l-26-6q-34 18-64-10z', '#d98f5a') + circ(-34, -8, 3, INK, '') + circ(52, 4, 9, C.green) + circ(42, 12, 8, C.green)),
  kom: (f = C.yellow) => path('M-60-46h120q-2 44-42 46h-36q-40-2-42-46z', C.paper) + ov(0, -46, 60, 12, f),
  pan: (t = 0) => [0, 1, 2].map((i) => ln(`M${-26 + i * 26} ${-84 + 5 * Math.sin(t * 3 + i)}q-10-14 0-28t0-24`, '#fff', 6)).join('') + rect(-56, -62, 112, 62, C.red, 10) + rect(-62, -72, 124, 14, C.red, 6) + ln('M-62-40h-20M62-40h20', INK, 12),
  koekje: () => circ(0, 0, 18, '#d9984e') + [[-7, -5], [6, -7], [7, 6], [-5, 7]].map(([x, y]) => circ(x, y, 3, '#6d3d18', '')).join(''),
  pizza: () => ov(0, 0, 92, 34, '#d9984e') + ov(0, -3, 76, 26, C.yellow, '') + [[-40, -6], [-8, -16], [30, -10], [-14, 8], [36, 8]].map(([x, y]) => ov(x, y, 13, 6, C.red, '')).join('') + ln('M-86-6L86 6M-40-28L36 28M40-28L-36 28', '#b9742f', 4),
  // furniture
  tafel: (w = 320, f = C.brown) => rect(-w / 2, -120, w, 22, f, 5) + ln(`M${-w / 2 + 24} -98V0M${w / 2 - 24}-98V0`, INK, 18) + ln(`M${-w / 2 + 24} -98V0M${w / 2 - 24}-98V0`, f, 9),
  tafelkleed: (w = 320, f = C.paper) => rect(-w / 2 + 12, -100, w - 24, 100, '#8c6239') + path(`M${-w / 2} -124h${w}v60q${-w / 8} 16 ${-w / 4} 0q${-w / 8} 16 ${-w / 4} 0q${-w / 8} 16 ${-w / 4} 0q${-w / 8} 16 ${-w / 4} 0z`, f),
  rondetafel: () => rect(-10, -110, 20, 106, C.brown) + rect(-50, -10, 100, 12, C.brown, 5) + ov(0, -112, 130, 20, C.brown),
  stoel: (f = C.brown) => rect(-46, -214, 16, 118, f, 5) + rect(-46, -110, 96, 16, f, 5) + ln('M-38-94V0M42-94V0', INK, 16) + ln('M-38-94V0M42-94V0', f, 7),
  bureaustoel: (f = INK) => rect(-54, -210, 20, 100, f, 8) + rect(-50, -112, 104, 18, f, 8) + ln('M0-94v64M-42-8q42-40 84 0', INK, 10) + circ(-42, -6, 8, INK) + circ(42, -6, 8, INK),
  bank: (f = C.teal, w = 340) => bank(w, f), parkbank: () => rect(-110, -96, 220, 16, C.brown) + rect(-110, -150, 220, 16, C.brown) + rect(-110, -124, 220, 14, C.brown) + ln('M-90-150V0M90-150V0M-100-88h200', INK, 8),
  bed: (deken = C.teal, w = 560) => rect(-w / 2 - 14, -230, 26, 230, C.brown, 8) + rect(w / 2 - 12, -150, 26, 150, C.brown, 8) + rect(-w / 2, -76, w, 46, C.brown, 6) + rect(-w / 2 + 6, -118, w - 12, 48, C.paper, 16) + rect(-w / 2 + 16, -152, 130, 46, '#f4efe0', 20) + (deken ? path(`M${-w / 2 + 170}-128h${w - 190}q16 4 14 60H${-w / 2 + 176}q-14-30-6-60z`, deken) : ''),
  kast: (f = C.brown) => rect(-90, -330, 180, 330, f, 8) + ln('M0-330V0') + circ(-14, -160, 6, INK) + circ(14, -160, 6, INK),
  boekenkast: () => rect(-110, -330, 220, 330, C.brown, 4) + [0, 1, 2].map((r) => flat(-98, -318 + r * 106, 196, 92, '#6d4a2c') + [...Array(8)].map((_, i) => rect(-94 + i * 23, -302 + r * 106 + (i % 3) * 8, 20, 76 - (i % 3) * 8, [C.red, C.blue, C.yellow, C.teal, C.orange][(i + r) % 5], 2, `stroke="${INK}" stroke-width="3"`)).join('')).join(''),
  bureau: (w = 330, f = '#c98c5c') => rect(-w / 2, -130, w, 22, f, 5) + rect(w / 2 - 100, -108, 90, 108, f, 4) + ln(`M${w / 2 - 100}-56h90`) + circ(w / 2 - 55, -82, 5, INK) + circ(w / 2 - 55, -28, 5, INK) + ln(`M${-w / 2 + 16}-108V0`, INK, 16) + ln(`M${-w / 2 + 16}-108V0`, f, 8),
  toonbank: (w = 380, f = C.brown) => rect(-w / 2, -150, w, 150, f, 6) + rect(-w / 2 - 14, -166, w + 28, 22, '#8c6239', 5) + ln(`M${-w / 6}-144V0M${w / 6}-144V0`, INK, 4),
  lamp: (aan = 1) => (aan ? path('M-60-250L-130-60H130L60-250z', '#f7e79a66', '') : '') + ln('M0 0v-250M-40 0h80', INK, 9) + path('M-34-310h68l28 66h-124z', aan ? C.yellow : C.grey),
  spiegel: (body = '', id = 'sp') => rect(-110, -400, 220, 400, C.brown, 14) + rect(-92, -382, 184, 364, '#dcebf1', 6) + `<clipPath id="${id}"><rect x="-90" y="-380" width="180" height="360"/></clipPath><g clip-path="url(#${id})">${body}</g>` + ln('M-74-330l36-34M-74-290l64-62', '#fff', 7),
  radiator: (kapot = 0) => [0, 1, 2, 3, 4].map((i) => rect(-90 + i * 36, -110, 30, 100, kapot ? '#cfd6d8' : '#f1efe6', 8)).join('') + ln('M-100-24h200', INK, 6) + (kapot ? ln('M-60-130L60-6M60-130L-60-6', C.red, 12) : ''),
  fornuis: () => rect(-90, -170, 180, 170, '#d9d9d5', 6) + rect(-70, -110, 140, 84, INK, 6) + [-54, -18, 18, 54].map((x) => circ(x, -138, 8, INK)).join('') + rect(-90, -182, 180, 14, INK, 3),
  deur: (x, y, s, f = C.teal, open = 0) => zet(x, y, s, rect(-82, -320, 164, 320, C.paper, 3) + rect(-66, -304, 132, 304, open ? '#5a4332' : f, 2) + (open ? path('M-66-304l-70 26v304l70-26z', f) + circ(-120, -140, 7, C.yellow) : rect(-46, -280, 92, 100, f, 4) + rect(-46, -156, 92, 120, f, 4) + circ(50, -164, 9, C.yellow))),
  bel: () => rect(-20, -34, 40, 68, C.paper, 8) + circ(0, 4, 11, C.red), kassa: () => rect(-60, -60, 120, 60, '#6d7880', 6) + rect(-46, -108, 84, 46, INK, 5) + rect(-38, -100, 68, 30, '#bfe0c8', 2) + txt(-4, -78, '€ 12', 24),
  pinapparaat: () => rect(-24, -66, 48, 76, INK, 7) + rect(-17, -58, 34, 22, '#bfe0c8', 2) + [0, 1, 2].map((r) => [0, 1, 2].map((c) => rect(-16 + c * 12, -28 + r * 11, 8, 7, C.paper, 1, '')).join('')).join(''),
  behandelstoel: () => path('M-130-150l40-12l70 82h120l40 40v14H-30z', C.blue) + ln('M20-34v26M-36-4h112', INK, 14) + ln('M90-60V-260l-70-24', INK, 9) + path('M-16-306l52 10l-12 30l-52-12z', C.yellow), onderzoekbank: (w = 260) => rect(-w / 2, -104, w, 26, C.teal, 8) + rect(-w / 2 + 10, -78, w - 20, 78, C.paper, 4),
  // computers, paper, signs
  laptop: () => path('M-46-62h92v58h-92z', INK) + rect(-39, -56, 78, 46, C.sky, 2, '') + path('M-62-6h124l-8 12h-108z', '#6d7880'), laptopzij: () => ln('M-38 0h72', INK, 11) + ln('M34 0l26-62', INK, 11), scherm: (f = C.sky) => rect(-70, -128, 140, 94, INK, 8) + rect(-60, -118, 120, 74, f, 2, '') + ln('M0-34v28M-32-2h64', INK, 10),
  typemachine: () => rect(-30, -110, 60, 52, C.paper, 2) + ln('M-18-96h36M-18-82h28', INK, 3) + rect(-58, -72, 116, 18, INK, 8) + path('M-52-56h104l16 56h-136z', C.teal) + [0, 1].map((r) => [0, 1, 2, 3, 4].map((i) => circ(-34 + i * 17, -38 + r * 18, 6, C.paper, `stroke="${INK}" stroke-width="3"`)).join('')).join(''),
  kalender: (l = 'JUNI', n = 0) => rect(-90, -96, 180, 190, C.paper, 6) + rect(-90, -96, 180, 44, C.red, 6) + txt(0, -62, l, 34, '#fff') + [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => (r * 5 + c + 1 === n ? circ(-64 + c * 32, -30 + r * 32, 15, C.yellow) : rect(-74 + c * 32, -40 + r * 32, 20, 20, '#e4dcc6', 2, ''))).join('')).join(''),
  agenda: () => rect(-120, -84, 240, 168, C.blue, 8) + rect(-110, -76, 108, 152, C.paper, 3) + rect(2, -76, 108, 152, C.paper, 3) + ln('M-96-46h80M-96-18h80M-96 10h80M-96 38h80M16-46h80M16-18h80M16 10h80M16 38h80', '#b9b09a', 3), bord2: (l, f = C.navy, size = 46) => { const w = l.length * size * 0.5 + 50; return ln(`M0 0v-170`, INK, 12) + rect(-w / 2, -240, w, 84, f, 8) + txt(0, -182, l, size, '#fff'); },
  vertrek: (t = 0) => rect(-250, -90, 500, 190, C.navy, 8) + [['Utrecht', '9:14', '2'], ['Leiden', '9:21', '5'], ['Zwolle', '9:30', '7']].map(([a, b, c], i) => tekst(-140, -40 + i * 54, a, 38, '#fff') + tekst(70, -40 + i * 54, b, 38, C.yellow) + rect(170, -72 + i * 54, 46, 42, C.paper, 4) + tekst(193, -39 + i * 54, c, 34)).join('') + ln('M-190-90v-60M190-90v-60', INK, 9),
  kaart: (l = 'MENU') => rect(-46, -64, 92, 128, C.paper, 4) + txt(0, -28, l, 30, C.orange) + ln('M-28-4h56M-28 14h56M-28 32h40', INK, 4), pijl: (f = C.orange) => ln('M-60 0H50M18-30l34 30l-34 30', f, 15), fout: () => ln('M-26-26L26 26M26-26L-26 26', C.red, 15), vink: () => vink, vraag: (f = C.orange) => tag('?', f, '#fff', 64), praatwolk: (body, w = 200, h = 110, tail = -40) => bubble(w, h, tail, body),
  // on the way
  fiets: (t = 0, f = C.teal, plat = 0) => { const a = t * 230; return wheel(-110, -54, 52, a) + wheel(110, -54, 52, a) + (plat ? ln('M78-6h64', INK, 10) : '') + ln('M-110-54L-46-142L62-142L0-54zM-46-142L0-54M62-142L110-54M-54-166l8 24M50-178l12 36', INK, 16) + ln('M-110-54L-46-142L62-142L0-54zM-46-142L0-54M62-142L110-54M-54-166l8 24M50-178l12 36', f, 9) + ln('M-80-170h44M36-182h36', INK, 11) + circ(0, -54, 11, INK); },
  fietser: (t, o = {}, f = C.teal) => { const a = t * 230, v = [18 * Math.cos(a / 57), -48 + 20 * Math.sin(a / 57)]; return ding.fiets(t, f) + limb([[-50, -178], [8 + 0.8 * v[0], -124], v], o.pants || C.navy, 24) + g(-52, -172, 1, mens({ legs: 'none', arm: [[12, 26], [56, 54], [112, 88]], ...o }), 9); },
  wiel: (t = 0) => wheel(0, 0, 70, t * 60), auto: (f = C.blue, o) => auto(f, o), bus: (f = C.orange) => bus(f), trein: (w = 520) => train(w),
  tram: () => ln('M-60-230l40 38l40-38', INK, 6) + rect(-230, -196, 460, 166, C.paper, 18) + flat(-227, -92, 454, 34, C.red) + [-206, -122, 20, 104].map((x) => rect(x, -176, 70, 66, C.sky, 6)).join('') + rect(-42, -176, 52, 142, '#e6f2f6', 4) + ln('M-16-176v142') + path('M184-176h26q12 4 14 66h-40z', C.sky) + [-140, 130].map((x) => circ(x, -22, 20, '#4a423b')).join(''),
  vliegtuig: (f = C.paper) => path('M-190-6q-40-10-60-64h30l44 34h210q74 4 92 34q-20 30-96 30h-160z', f) + path('M-10 12l-70 74h38l98-74z', C.blue) + path('M-20-36l-50-52h30l86 52z', C.blue) + [-90, -56, -22, 12, 46].map((x) => circ(x, -12, 8, C.sky, `stroke="${INK}" stroke-width="3"`)).join('') + path('M86-22q26 2 34 16h-40z', C.sky),
  koffer: (f = C.orange) => ln('M-20-120v-34h40v34', INK, 9) + rect(-52, -122, 104, 116, f, 12) + ln('M-24-122V-6M24-122V-6') + circ(-34, -2, 8, INK) + circ(34, -2, 8, INK), rugtas: (f = C.red) => ln('M-14-112q14-24 28 0', INK, 8) + rect(-46, -112, 92, 112, f, 26) + rect(-34, -56, 68, 44, f, 10) + ln('M-20-78h40'), winkelwagen: (vol = 1) => (vol ? circ(-50, -148, 22, C.green) + rect(-22, -178, 32, 60, C.paper, 4) + g(34, -140, 0.7, ding.brood()) : '') + path('M-92-140h176l-22 80h-132z', '#dfe5e6') + ln('M-60-140l10 80M-20-140l4 80M20-140l-4 80M58-140l-10 80M-86-114h162M-80-88h148', INK, 3) + ln('M84-140l30-34h22M-70-60l-6 32h130', INK, 8) + circ(-64, -14, 13, INK) + circ(46, -14, 13, INK),
  bushokje: (kapot = 0) => rect(-190, -300, 380, 22, C.navy, 5) + ln('M-176-278V0M176-278V0M0-278v8', INK, 12) + (kapot ? path('M-168-270h330v90l-40 26l-30-36l-34 50l-50-40l-36 54l-60-50l-46 34l-34-30z', '#cfe6ee') + path('M-168-6v-40l40 22l30-34l34 52z', '#cfe6ee') + path('M168-6v-60l-34 34l-20-16l-24 42z', '#cfe6ee') : rect(-168, -270, 336, 250, '#cfe6ee88')) + rect(-110, -84, 200, 14, C.brown, 4) + rect(200, -330, 60, 60, C.blue, 6) + txt(230, -286, 'BUS', 28, '#fff') + ln('M230-270V0', INK, 9),
  // animals
  hond: (t = 0, f = '#b4764a') => { const w = 16 * Math.sin(t * 9); return ln(`M-82-92q-44-${30 + w} -30-70`, INK, 20) + ln(`M-82-92q-44-${30 + w} -30-70`, f, 11) + limb([[-68, -58], [-72, -8]], f, 18) + limb([[52, -58], [56, -8]], f, 18) + rect(-94, -122, 172, 72, f, 34) + limb([[-46, -56], [-44, -8]], f, 18) + limb([[34, -56], [34, -8]], f, 18) + circ(86, -150, 42, f) + path('M66-188q-34-4-34 44q22 8 36-14z', '#6d4224') + path('M108-160h40q14 16-4 30h-46z', '#d9a878') + circ(148, -156, 8, INK) + circ(98, -160, 5, INK, '') + rect(56, -122, 40, 13, C.red, 6); },
  kat: (t = 0, f = '#e0954a') => ln(`M56-30q60 0 ${50 + 8 * Math.sin(t * 2)}-70`, INK, 20) + ln(`M56-30q60 0 ${50 + 8 * Math.sin(t * 2)}-70`, f, 11) + path('M-44 0q-14-96 34-104q66 4 74 104z', f) + path('M-60-160l6 46h72l6-46l-30 20h-24z', f) + circ(-18, -118, 38, f) + circ(-32, -120, 5, INK, '') + circ(-6, -120, 5, INK, '') + path('M-24-108h12l-6 7z', C.red) + ln('M-60-108h20M-60-98l20-4M4-108h20M4-102l20 4', INK, 3),
  katslaapt: (t = 0, f = '#e0954a') => path(`M-86 0q-24-${66 + 2 * Math.sin(t * 2)} 50-74q92-10 112 40q10 34-24 34z`, f) + circ(-52, -30, 34, f) + path('M-82-46l-2-26l22 12zM-40-60l20-14l2 26z', f) + ln('M-70-28q7 7 14 0M-48-28q7 7 14 0', INK, 4) + ln('M40-8q-40 14-84 2', INK, 5) + ln('M-20-70l8 14M10-70l6 14', '#a8652f', 6),
  koe: () => limb([[-86, -66], [-88, -8]], C.paper, 22) + limb([[64, -66], [68, -8]], C.paper, 22) + rect(-110, -160, 200, 104, C.paper, 38) + path('M-70-158q40-4 34 40q-30 18-50-8zM10-160q44-2 40 34q-34 16-48-6z', INK, '') + path('M-20-58q18 26 38 0z', '#f0a9b6') + limb([[-60, -60], [-60, -8]], C.paper, 22) + limb([[40, -60], [40, -8]], C.paper, 22) + ln('M-108-140q-30 20-22 70', INK, 7) + path('M92-216q-12-18-2-28q14 4 16 22zM140-216q12-18 2-28q-14 4-16 22z', '#e6d9b8') + rect(82, -222, 68, 78, C.paper, 26) + rect(78, -168, 78, 42, '#f0a9b6', 20) + circ(104, -148, 5, INK, '') + circ(132, -148, 5, INK, '') + circ(102, -192, 5, INK, '') + circ(132, -192, 5, INK, '') + path('M80-206l-28-6q4 22 28 22zM152-206l28-6q-4 22-28 22z', INK),
  kip: () => ln('M-8-30V0M14-30V0M-18 0h20M4 0h22', C.orange, 7) + path('M-86-96q0 74 74 74q66 0 66-70q4-40-4-62q-22 4-26 40q-40 16-62-2q-10-18-48-14z', C.paper) + path('M-44-74q30 36 62 0q-4 30-34 30q-24-2-28-30z', '#efe3c4') + circ(44, -150, 26, C.paper) + path('M28-172q-2-22 12-18q6-14 16 0q14-2 8 20z', C.red) + path('M68-154l24 8l-24 8z', C.yellow) + path('M60-134q8 18-4 22q-12-6-4-22z', C.red) + circ(52, -154, 4.5, INK, ''),
  varken: () => ln('M-112-90q-26-4-18-22t-14-14', INK, 6) + limb([[-74, -50], [-76, -8]], '#f0a9b6', 22) + limb([[56, -50], [58, -8]], '#f0a9b6', 22) + ov(-14, -84, 104, 58, '#f0a9b6') + limb([[-44, -46], [-44, -8]], '#f0a9b6', 22) + limb([[30, -46], [30, -8]], '#f0a9b6', 22) + circ(84, -108, 46, '#f0a9b6') + path('M54-146l-2-34l30 18zM98-154l24-24l6 34z', '#e58fa2') + ov(118, -98, 18, 22, '#e58fa2') + circ(114, -102, 4, INK, '') + circ(124, -94, 4, INK, '') + circ(86, -122, 5, INK, ''),
  eend: () => path('M-46 0q44 40 86-6q14-20 12-44q-22-20-34 4q0 24-22 24q-26-2-42-14z', C.paper) + circ(34, -44, 4, INK, '') + path('M50-44l22 6l-20 8z', C.orange), hondenmand: () => path('M-110-60h220l-20 60h-180z', C.brown) + ov(0, -60, 110, 26, '#8c6239') + ov(0, -58, 88, 18, C.red),
  // outside, work and clean-up
  bal: (r = 0) => g(0, -30, 1, circ(0, 0, 30, C.paper) + path('M0-13l13 9l-5 15h-16l-5-15z', INK, '') + [0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0-13V-29" ${S.replace('6', '4')}/>`).join(''), r),
  klok: (h = 9, m = 0) => clock(((h % 12) + m / 60) * 30, m * 6),                          // on the wall; klok(18, 30) is half past six
  tent: (f = C.orange) => path('M-170 0L0-210L170 0z', f) + path('M-46 0L0-150L46 0z', '#5a4332') + path('M0-150L46 0h30z', C.paper) + ln('M-170 0l-30 14M170 0l30 14M0-210v-18', INK, 6), slaapzak: (f = C.blue) => rect(-150, -58, 300, 58, f, 28) + rect(-150, -58, 90, 58, C.paper, 28) + ln('M-40-30h170', C.yellow, 6), barbecue: (t = 0) => [0, 1, 2].map((i) => ln(`M${-34 + i * 34} ${-164 - 6 * Math.sin(t * 2 + i)}q-14-18 0-34t0-30`, '#fff', 7)).join('') + ln('M-50-70L-70 0M50-70L70 0M0-60V0', INK, 9) + path('M-92-124h184q-8 66-92 66t-92-66z', INK) + rect(-100, -136, 200, 14, C.grey, 4) + [-54, 0, 54].map((x) => rect(x - 22, -152, 44, 18, '#a8652f', 9)).join(''), parasol: (f = C.red) => ln('M0 0V-300', INK, 9) + path('M-150-240Q0-400 150-240z', f) + path('M-50-240Q0-380 50-240z', C.paper), handdoek: (f = C.blue) => path('M-120-30h240l30 40h-300z', f) + ln('M-90-30l-24 40M90-30l24 40', C.paper, 9),
  vuilniszak: () => path('M-14-112q14-20 28 0l-4 16q52 14 44 96h-108q-8-82 44-96z', '#3d4a45') + ln('M-16-96h32', C.yellow, 7), blikje: () => rect(-14, -40, 28, 40, C.red, 5) + ln('M-12-26h24', C.paper, 7), dweil: () => ln('M0-20V-250', INK, 14) + ln('M0-20V-250', C.brown, 7) + path('M-52 0q6-30 52-30t52 30z', C.paper) + ln('M-30-4v-14M-10-4v-18M10-4v-18M30-4v-14', INK, 3), emmer: () => ln('M-34-62q34-46 68 0', INK, 6) + path('M-40-64h80l-10 64h-60z', C.blue), pomp: (k = 0) => ln('M-24 0h48', INK, 10) + rect(-11, -100, 22, 98, C.blue, 5) + ln(`M0-100v${-24 - 40 * k}M-28 ${-124 - 40 * k}h56`, INK, 9) + ln('M10-12q60 8 80-20', INK, 7), krukken: () => ln('M-24 0L-14-180M24 0L36-180M-34-182h40M16-182h40M-28-110h24M22-110h24', INK, 16) + ln('M-24 0L-14-180M24 0L36-180M-34-182h40M16-182h40M-28-110h24M22-110h24', C.brown, 8),
  slot: (dicht = 1) => ln(dicht ? 'M-24-56v-26q0-26 24-26t24 26v26' : 'M-24-56v-40q0-26 24-26t24 26', INK, 13) + rect(-42, -60, 84, 66, C.yellow, 8) + circ(0, -32, 9, INK) + ln('M0-30v18', INK, 7), lampje: (aan = 1) => (aan ? [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path transform="rotate(${a}) translate(0 -62)" d="M0 0v-22" stroke="${C.yellow}" stroke-width="9" stroke-linecap="round"/>`).join('') : '') + circ(0, 0, 44, aan ? C.yellow : '#d8d3c4') + rect(-18, 38, 36, 28, C.grey, 5) + ln('M-14 14l14-20l14 20'), schakelaar: (aan = 1) => rect(-34, -46, 68, 92, C.paper, 8) + rect(-16, aan ? -28 : 2, 32, 26, aan ? C.yellow : C.grey, 4),
  // shoes and clothes
  gymp: (f = C.red) => path('M-84-70q30 14 56-4l26 34q26 12 74 18q20 8 18 26H-88z', f) + rect(-92, 0, 186, 16, C.paper, 7) + ln('M-22-62l18-14M-8-46l18-14M8-32l16-14', C.paper, 7), netteschoen: (f = INK) => path('M-80-64q30 12 54-2l22 30q30 10 74 16q22 6 22 24H-84z', f) + rect(-88, 4, 184, 10, '#6d3d18', 3) + rect(-88, 10, 50, 14, '#6d3d18', 2), trui: (f = C.blue, l = '') => trui(f, l), jas: (f = C.red) => path('M-34-96L-92-60l22 84l26-8V96h88V16l26 8l22-84L34-96q-34 24-68 0z', f) + ln('M0-78V96') + [-40, 0, 40].map((y) => circ(12, y, 5, INK, '')).join('') + path('M-34-96q34 40 68 0', 'none', S), broek: (f = C.navy) => path('M-44-80h88l12 170h-42L0-30l-14 120h-42z', f), muts: (f = C.red) => g(0, 40, 1.5, HOED.muts(f)), sjaal: (f = C.yellow) => ln('M-60-40q60 50 120 0M30-24l16 96', INK, 50) + ln('M-60-40q60 50 120 0M30-24l16 96', f, 38) + ln('M36 40l24-6M40 58l24-6', INK, 5), handschoen: (f = C.blue) => path('M-32 56v-52q-30-22-18-36q12-8 24 12v-36q2-13 13-13t12 13v-6q2-13 13-13t12 13v8q2-11 12-11t11 12v18q2-9 10-9t9 11v62q0 14-8 27z', f) + ln('M-1-18v26M24-12v22M47-2v16', INK, 4) + rect(-40, 44, 96, 26, C.paper, 6),
};
/* A phone or a clock as a picture on its own; a small cloud with what someone thinks. */
const denkwolk = (dt, x, y, body, s = 1) => pop(dt, x + 32 * s, y + 8 * s, cloud(C.paper), 1.7 * s) + pop(dt - 0.15, x, y, body, s) + (dt < 0 ? '' : cut(circ(x - 96 * s, y + 74 * s, 12, C.paper) + circ(x - 122 * s, y + 104 * s, 8, C.paper)));
/* The sheet of a scene that is not drawn yet. check.mjs refuses a reel that still has one. */
const later = (what) => () => decor.vel('#e4dcc6') + txt(430, 300, 'NOG TEKENEN', 70, '#b9ad92') + tekst(430, 360, what.slice(0, 44), 26, '#8c8069');
