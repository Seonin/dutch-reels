import ALL from './reels.json';
import { store } from './store.js';

/* Words come back just before you forget them: first after a day, then after longer and longer gaps.
   A word you did not know starts again at one day. */
const GAPS = [1, 3, 7, 14, 30, 60];
const SIZE = 20; // words in one round: about five minutes
const WORDS = new Map(ALL.filter((r) => r.type === 'woord').map((r) => [r.id, r]));

/* Days are counted on the clock of the phone, so a new day starts at midnight and not in the middle of the evening. */
const today = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const put = (id, level) => store.setCard(id, [level, today() + GAPS[level]]);

/* A word you just watched for the first time comes back tomorrow. */
export const plan = (id) => { if (WORDS.has(id) && !store.card(id)) put(id, 0); };
export const grade = (id, knew) => put(id, knew ? Math.min((store.card(id)?.[0] ?? 0) + 1, GAPS.length - 1) : 0);

/* Every word that is ready, longest waiting first. Words watched before this existed have no day yet: they go last. */
export function due() {
  const now = today(), planned = [], old = [];
  for (const id of WORDS.keys()) {
    const c = store.card(id);
    if (c) { if (c[1] <= now) planned.push([c[1], id]); } else if (store.isSeen(id)) old.push(id);
  }
  return [...planned.sort((a, b) => a[0] - b[0]).map(([, id]) => id), ...old].map((id) => WORDS.get(id));
}
export const size = (n) => Math.min(n, SIZE);
/* One round, in random order: in the order of the video the last word gives the next one away. */
export function round() {
  const w = due().slice(0, SIZE);
  for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; }
  return w;
}
/* The first day that words come back: how many days from now and how many words. Nothing planned: null. */
export function upcoming() {
  const now = today(), days = [...WORDS.keys()].map((id) => store.card(id)?.[1]).filter((d) => d > now);
  if (!days.length) return null;
  const first = Math.min(...days);
  return { days: first - now, n: days.filter((d) => d === first).length };
}
/* The days after today that have words, soonest first: [[days from now, words], ...]. */
export function agenda() {
  const now = today(), days = new Map();
  for (const id of WORDS.keys()) { const d = store.card(id)?.[1] - now; if (d > 0) days.set(d, (days.get(d) || 0) + 1); }
  return [...days].sort((a, b) => a[0] - b[0]);
}
