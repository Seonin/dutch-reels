export const THEMES = [
  { id: 'thuis', name: 'Thuis', decks: ['keuken', 'huis', 'verhuizen', 'feest'] },
  { id: 'op-pad', name: 'Op pad', decks: ['supermarkt', 'kledingwinkel', 'restaurant', 'dokter', 'station', 'weer'] },
  { id: 'werk-en-school', name: 'Werk en school', decks: ['werk', 'school', 'taalles'] },
  { id: 'examen', name: 'Examen', decks: ['drie-plaatjes', 'mogelijke-vragen', 'moeilijke-vragen', 'wat-vindt-u'] },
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
};
/* The reel whose picture stands for a deck, where the first one has only words. */
export const COVER = {
  'drie-plaatjes': 'drie-plaatjes-03', 'mogelijke-vragen': 'mogelijke-vragen-07', 'moeilijke-vragen': 'moeilijke-vragen-01',
  'wat-vindt-u': 'wat-vindt-u-05', scheidbaar: 'scheidbaar-05', 'meer-werkwoorden': 'meer-werkwoorden-01',
};
export const themeOf = (deck) => THEMES.find((t) => t.decks.includes(deck));
