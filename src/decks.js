export const THEMES = [
  { id: 'thuis', name: 'Thuis', decks: ['keuken', 'huis'] },
  { id: 'op-pad', name: 'Op pad', decks: ['supermarkt', 'dokter', 'station'] },
  { id: 'werk-en-school', name: 'Werk en school', decks: ['werk', 'school'] },
  { id: 'examen', name: 'Examen', decks: ['drie-plaatjes', 'mogelijke-vragen', 'moeilijke-vragen', 'wat-vindt-u'] },
  { id: 'werkwoorden', name: 'Werkwoorden', decks: ['scheidbaar', 'meer-werkwoorden'] },
];
export const DECKS = {
  keuken: 'In de keuken',
  huis: 'In huis',
  supermarkt: 'In de supermarkt',
  dokter: 'Bij de dokter',
  station: 'Op het station',
  werk: 'Op het werk',
  school: 'Op school',
  'drie-plaatjes': 'Drie plaatjes',
  'mogelijke-vragen': 'Mogelijke vragen',
  'moeilijke-vragen': 'Moeilijke vragen',
  'wat-vindt-u': 'Wat vindt u? Waarom?',
  scheidbaar: 'Scheidbare werkwoorden',
  'meer-werkwoorden': 'Meer werkwoorden',
};
export const themeOf = (deck) => THEMES.find((t) => t.decks.includes(deck));
