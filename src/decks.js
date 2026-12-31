export const THEMES = [
  { id: 'thuis', name: 'Thuis', decks: ['keuken', 'huis', 'verhuizen', 'feest'] },
  { id: 'op-pad', name: 'Op pad', decks: ['supermarkt', 'kledingwinkel', 'restaurant', 'dokter', 'station', 'weer'] },
  { id: 'werk-en-school', name: 'Werk en school', decks: ['werk', 'school', 'taalles'] },
  { id: 'examen', name: 'Examen', decks: ['drie-plaatjes', 'mogelijke-vragen', 'moeilijke-vragen', 'wat-vindt-u', 'spreken'] },
  { id: 'werkwoorden', name: 'Werkwoorden', decks: ['scheidbaar', 'meer-werkwoorden'] },
];
export const DECKS = {
  keuken: 'In de keuken',
  huis: 'In huis',
  verhuizen: 'Verhuizen',
  feest: 'Verjaardag, feest en op visite',
  supermarkt: 'In de supermarkt',
  kledingwinkel: 'In de kledingwinkel',
  restaurant: 'In het restaurant en café',
  dokter: 'Bij de dokter',
  station: 'Op het station',
  weer: 'Het weer en de seizoenen',
  werk: 'Op het werk',
  school: 'Op school',
  taalles: 'Op school en in de taalles',
  'drie-plaatjes': 'Drie plaatjes',
  'mogelijke-vragen': 'Mogelijke vragen',
  'moeilijke-vragen': 'Moeilijke vragen',
  'wat-vindt-u': 'Wat vindt u? Waarom?',
  scheidbaar: 'Scheidbare werkwoorden',
  'meer-werkwoorden': 'Meer werkwoorden',
  spreken: 'Spreken oefenen',
};
/* The reel whose picture stands for a deck, where the first one has only words. */
export const COVER = {
  'drie-plaatjes': 'drie-plaatjes-03', 'mogelijke-vragen': 'mogelijke-vragen-07', 'moeilijke-vragen': 'moeilijke-vragen-01',
  'wat-vindt-u': 'wat-vindt-u-05', scheidbaar: 'scheidbaar-05', 'meer-werkwoorden': 'meer-werkwoorden-01',
  spreken: 'spreken-10',
};
export const themeOf = (deck) => THEMES.find((t) => t.decks.includes(deck));
/* Every deck is a line with its own number; the theme gives the colour (see [data-line] in style.css). */
export const lineOf = (deck) => Object.keys(DECKS).indexOf(deck) + 1;
/* The stations of a line: reels that follow each other in the same section. */
export function stations(reels) {
  const out = [];
  for (const r of reels) {
    const name = r.section === 'Vraag' ? 'Vragen' : r.section || (r.type === 'einde' ? 'Einde' : 'Begin');
    if (out.at(-1)?.name === name) out.at(-1).reels.push(r); else out.push({ name, reels: [r] });
  }
  return out;
}
