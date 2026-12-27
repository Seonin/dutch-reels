import ALL from './reels.json';
import { themeOf } from './decks.js';
import { store } from './store.js';

/* The questions of every Examen deck. Within a group any choice may fit; the groups work together. */
export const EXAM = ALL.filter((r) => r.type === 'vraag' && themeOf(r.cat).id === 'examen');
export const GROUPS = [
  { key: 'level', name: 'Niveau', options: [['hard', 'Moeilijk'], ['normal', 'Gewoon']] },
  { key: 'pics', name: 'Plaatjes bij de vraag', options: [['0', 'Geen'], ['1', '1'], ['2', '2'], ['3', '3']] },
  { key: 'mine', name: 'Voor jou', options: [['new', 'Niet bekeken'], ['saved', 'Bewaard']] },
];
export const NONE = { level: [], pics: [], mine: [] };
export const isOn = (f) => GROUPS.some((g) => f[g.key].length);

export const pick = (f, key, value) => ({
  ...f, [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
});

const any = (chosen, test) => !chosen.length || chosen.some(test);
/* `keep` stays in the list even if it was just watched, so a reload does not throw you out of it. */
export const matches = (f, keep) => EXAM.filter((r) =>
  any(f.level, (v) => (v === 'hard') === !!r.hard)
  && any(f.pics, (v) => +v === r.pics)
  && (r.id === keep || any(f.mine, (v) => (v === 'new' ? !store.isSeen(r.id) : store.isSaved(r.id)))));

/* A short name for the bar at the bottom, for example "Moeilijk, 1 of 3 plaatjes". */
export function label(f) {
  const n = [...f.pics].sort();
  const pics = n.length === 0 ? [] : n.join() === '0' ? ['geen plaatje'] : [`${n.join(' of ')} ${n.at(-1) === '1' ? 'plaatje' : 'plaatjes'}`];
  const names = (key) => GROUPS.find((g) => g.key === key).options.filter(([v]) => f[key].includes(v)).map(([, name]) => name.toLowerCase());
  const t = [...names('level'), ...pics, ...names('mine')].join(', ');
  return t[0].toUpperCase() + t.slice(1);
}
