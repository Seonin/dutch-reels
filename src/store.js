// Everything the site remembers lives in this browser. No account, no database.
const KEY = 'nl-reels-v1';
let s = { seen: [], saved: [], last: '', at: {}, speed: 1, auto: false, filter: null, cards: {} };
try { s = { ...s, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* private mode or broken data: start fresh */ }
const seen = new Set(s.seen), saved = new Set(s.saved);
const write = () => {
  try { localStorage.setItem(KEY, JSON.stringify({ ...s, seen: [...seen], saved: [...saved] })); } catch { /* storage full or blocked */ }
};
export const store = {
  isSeen: (id) => seen.has(id),
  see(id) { if (!seen.has(id)) { seen.add(id); write(); } },
  card: (id) => s.cards[id], // [level, day it comes back], see review.js
  setCard(id, c) { s.cards[id] = c; write(); },
  isSaved: (id) => saved.has(id),
  toggleSaved(id) { saved.has(id) ? saved.delete(id) : saved.add(id); write(); return saved.has(id); },
  saved: () => [...saved],
  get: (k) => s[k],
  set(k, v) { s[k] = v; write(); },
  visit(id, theme) { s.last = id; s.at[theme] = id; write(); },
};
