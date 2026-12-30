import '@fontsource/anton/latin-400.css';
import '@fontsource-variable/archivo/wght.css';
import './style.css';
import ALL from './reels.json';
import { THEMES, DECKS, COVER, themeOf } from './decks.js';
import { store } from './store.js';
import { icon } from './icons.js';
import { GROUPS, EXAM, NONE, isOn, label as filterName, pick, matches } from './filter.js';
import { plan, grade, due, round, size, upcoming } from './review.js';

const $ = (id) => document.getElementById(id);
const feed = $('feed'), scrub = $('scrub'), sheet = $('sheet'), body = $('body');
const V = import.meta.env.VITE_CLIPS || '/v1';
const src = (r) => `${V}/${r.id}.mp4`;
const thumb = (r) => `${V}/${r.id}${r.tile ? '-t' : ''}.jpg`;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const byId = new Map(ALL.map((r) => [r.id, r]));
const esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const SPEEDS = [1, 0.75, 0.5];

let list = ALL;            // the reels in the feed: all of them, or the exam questions that fit the filter
let filter = NONE;
let review = null;         // a round of Herhalen: { step: 'ask' | 'shown' | 'moving', missed, total, back }
let shells = [];
let current = -1;
let soundOn = false;       // browsers only allow sound after a tap
let muteChosen = false;    // the viewer turned the sound off on purpose
let held = calm.matches;   // the viewer paused on purpose
let scrubbing = false;

/* ---------- Reels: empty shells, filled only near the screen ---------- */
const shell = (r, i) => {
  const el = document.createElement('article');
  el.className = `reel t-${r.type}${review ? ' asking' : ''}`;
  el.dataset.i = i;
  el.setAttribute('aria-label', review ? 'Herhalen' : `${r.title}, ${DECKS[r.cat]}`);
  return el;
};
const at = (id) => list.findIndex((r) => r.id === id);

/* Fill the feed with these reels and stand still at one of them. */
function setList(next, f, id, rev = null) {
  list = next; filter = f; review = rev;
  if (!review) store.set('filter', isOn(f) ? f : null);
  feed.classList.toggle('round', !!review);
  for (const v of pool) { v.pause(); v.remove(); v.i = -1; }
  current = -1;
  shells = list.map((r, i) => shell(r, i));
  feed.replaceChildren(...shells);
  const i = Math.max(0, at(id));
  go(i);
  activate(i);
}
/* Go to any reel. One that is not in the filtered feed turns the filter off. */
function show(id) {
  const i = at(id);
  if (i < 0 || review) return setList(ALL, NONE, id);
  go(i);
  activate(i);
}

const rail = (r) => `
  <div class="rail">
    <button type="button" data-do="sound" aria-pressed="${soundOn}">${soundOn ? icon.soundOn : icon.soundOff}<span>Geluid</span></button>
    <button type="button" data-do="save" aria-pressed="${store.isSaved(r.id)}">${icon.bookmark}<span>Bewaar</span></button>
    ${review ? '' : `<button type="button" data-do="auto" aria-pressed="${store.get('auto')}">${icon.auto}<span>Auto</span></button>`}
    <button type="button" data-do="speed" aria-label="Tempo ${label(store.get('speed'))}"><b>${label(store.get('speed'))}</b><span>Tempo</span></button>
  </div>`;
const label = (s) => `${String(s).replace('.', ',')}×`;

function fill(i) {
  const el = shells[i], r = list[i];
  if (!el || el.firstChild) return;
  el.innerHTML = `
    <div class="stage">
      ${r.q ? `<p class="q" hidden>${esc(r.q)}</p>` : ''}
      ${(r.caps || []).map((c) => `<p class="cap" style="--y:${c[3]}%" hidden>${esc(c[2])}</p>`).join('')}
      ${review ? '<div class="cover"><i></i><strong>Weet je het nog?</strong><p>Kijk naar het plaatje. Zeg het woord hardop.</p></div>' : ''}
      <div class="wait" aria-hidden="true"></div>
      <div class="flash" aria-hidden="true">${icon.play}</div>
      <div class="oops" hidden><p>Deze reel laadt niet. Controleer je internet.</p><button type="button" data-do="retry">Opnieuw</button></div>
    </div>${rail(r)}`;
}

/* ---------- Three players that leapfrog, so the next reel is ready ---------- */
const pool = Array.from({ length: 3 }, () => {
  const v = document.createElement('video');
  Object.assign(v, { muted: true, playsInline: true, preload: 'auto', width: 1080, height: 1530, disableRemotePlayback: true });
  v.setAttribute('playsinline', '');
  v.setAttribute('muted', '');
  v.tabIndex = -1;
  v.i = -1;
  v.addEventListener('timeupdate', () => v.i === current && tick(v));
  v.addEventListener('ended', () => v.i === current && ended(v));
  v.addEventListener('waiting', () => state(v, 'busy', true));
  v.addEventListener('playing', () => { state(v, 'busy', false); state(v, 'paused', false); });
  v.addEventListener('canplay', () => state(v, 'busy', false));
  v.addEventListener('error', () => { if (v.i >= 0) { state(v, 'busy', false); oops(v.i, true); } });
  return v;
});
const state = (v, name, on) => shells[v.i]?.classList.toggle(name, on);
const oops = (i, on) => { const o = shells[i]?.querySelector('.oops'); if (o) o.hidden = !on; };
const player = (i = current) => pool.find((v) => v.i === i);

function mount(v, i) {
  const r = list[i];
  v.pause();
  shells[v.i]?.classList.remove('busy', 'paused');
  fill(i);
  v.i = i;
  shells[i].querySelector('.stage').prepend(v);
  v.setAttribute('aria-label', review ? 'Plaatje' : r.title); // the title is the answer
  v.src = src(r);
  v.load();
  v.defaultPlaybackRate = v.playbackRate = store.get('speed');
}

function stagePool() {
  const want = [current, current + 1, current - 1].filter((i) => i >= 0 && i < list.length);
  const free = pool.filter((v) => !want.includes(v.i));
  for (const i of want) if (!player(i)) mount(free.pop(), i);
  for (let i = current - 3; i <= current + 3; i++) if (i >= 0 && i < list.length) fill(i);
  // Keep the page light: clear shells that are far away.
  for (const el of feed.querySelectorAll('.reel:not(:empty)')) if (Math.abs(el.dataset.i - current) > 6) el.replaceChildren();
}

async function play(v = player()) {
  if (!v || held) return state(v ?? {}, 'paused', true);
  v.muted = !soundOn || covered(); // the voice says the word, so the picture moves without sound first
  v.playbackRate = store.get('speed');
  try { await v.play(); }
  catch (e) {
    if (e.name !== 'NotAllowedError' || v.i !== current) return;
    if (soundOn) { setSound(false); return play(v); } // sound was refused: carry on silently and offer the button
    held = true; state(v, 'paused', true);            // autoplay refused (for example in low power mode)
  }
}

function activate(i) {
  if (i === current || !list[i]) return;
  const old = current >= 0 && player();
  if (old) { old.pause(); }
  current = i;
  if (!calm.matches) held = false;
  stagePool();
  const v = player();
  if (v.readyState) v.currentTime = 0;
  oops(i, false);
  shells.forEach((el, n) => { if (Math.abs(n - i) < 5) el.inert = n !== i; });
  const r = list[i], theme = themeOf(r.cat);
  // A round leaves your place in the feed alone.
  if (review) review.step = 'ask';
  else { store.visit(r.id, theme.id); history.replaceState(null, '', `#${r.id}`); }
  footer(r);
  for (const t of $('tabs').children) {
    const on = !review && t.dataset.theme === theme.id;
    if (on && t.getAttribute('aria-current') !== 'true') $('tabs').scrollTo({ left: t.offsetLeft - 60, behavior: calm.matches ? 'auto' : 'smooth' });
    t.setAttribute('aria-current', on);
  }
  paint(0);
  if (v.readyState < 3) state(v, 'busy', true);
  play(v);
}

/* ---------- Time: scrub bar, captions, seen ---------- */
function paint(t) {
  const r = list[current], el = shells[current];
  if (!scrubbing) { scrub.value = Math.round((t / r.dur) * 1000); }
  scrub.style.setProperty('--p', scrub.value / 1000);
  scrub.setAttribute('aria-valuetext', `${Math.round(t)} van ${Math.round(r.dur)} seconden`);
  const q = el.querySelector('.q');
  if (q) q.hidden = !(t >= r.qt[0] && t <= r.qt[1]);
  el.querySelectorAll('.cap').forEach((c, n) => { c.hidden = !(t >= r.caps[n][0] && t < r.caps[n][1]); });
}
const see = (id) => { if (!store.isSeen(id)) { store.see(id); plan(id); } };
function tick(v) {
  paint(v.currentTime);
  if (v.currentTime > list[current].dur * 0.8) see(list[current].id);
}
function ended(v) {
  see(list[current].id);
  if (store.get('auto') && !review && !sheet.open && current < list.length - 1) return go(current + 1, true);
  v.currentTime = 0;
  play(v);
}
scrub.addEventListener('input', () => {
  scrubbing = true;
  const v = player(), t = (scrub.value / 1000) * list[current].dur;
  if (v?.readyState) v.currentTime = Math.min(t, (v.duration || t) - 0.05);
  paint(t);
});
scrub.addEventListener('change', () => { scrubbing = false; });

/* ---------- Moving through the feed ---------- */
const go = (i, smooth) => feed.scrollTo({ top: i * feed.clientHeight, behavior: smooth && !calm.matches ? 'smooth' : 'instant' });
let raf = 0;
feed.addEventListener('scroll', () => {
  raf ||= requestAnimationFrame(() => { raf = 0; activate(Math.round(feed.scrollTop / feed.clientHeight)); });
}, { passive: true });
new ResizeObserver(() => { if (current >= 0) go(current); }).observe(feed);
document.addEventListener('visibilitychange', () => { document.hidden ? player()?.pause() : !sheet.open && play(); ready(); });

/* ---------- Taps ---------- */
function setSound(on) {
  soundOn = on;
  const v = player();
  if (v) v.muted = !on;
  $('sound').hidden = on || muteChosen || !!review;
  document.querySelectorAll('[data-do=sound]').forEach((b) => {
    b.setAttribute('aria-pressed', on);
    b.querySelector('svg').outerHTML = on ? icon.soundOn : icon.soundOff;
  });
}
function unlockSound() {
  muteChosen = false;
  // iPhone gives permission per player, and only during a tap: ask for all three now.
  for (const v of pool) if (v.i !== current && v.i >= 0) { v.muted = false; v.load(); }
  held = false;
  setSound(true);
  play();
}
function toggle() {
  const v = player();
  if (!v) return;
  if (!soundOn && !muteChosen) return unlockSound();
  held = !v.paused;
  if (held) { v.pause(); state(v, 'paused', true); } else play(v);
}
function save() {
  const r = list[current], on = store.toggleSaved(r.id);
  shells[current].querySelector('[data-do=save]').setAttribute('aria-pressed', on);
  toast(on ? 'Bewaard. Je vindt hem in het menu.' : 'Niet meer bewaard.');
}
const actions = {
  save,
  auto() {
    const on = !store.get('auto');
    store.set('auto', on);
    document.querySelectorAll('[data-do=auto]').forEach((b) => b.setAttribute('aria-pressed', on));
    toast(on ? 'Auto aan: de volgende reel start vanzelf.' : 'Auto uit: de reel wordt herhaald.');
  },
  speed() {
    const s = SPEEDS[(SPEEDS.indexOf(store.get('speed')) + 1) % SPEEDS.length];
    store.set('speed', s);
    for (const v of pool) v.defaultPlaybackRate = v.playbackRate = s;
    document.querySelectorAll('[data-do=speed]').forEach((b) => { b.querySelector('b').textContent = label(s); b.setAttribute('aria-label', `Tempo ${label(s)}`); });
  },
  sound() { if (soundOn) { muteChosen = true; setSound(false); } else unlockSound(); },
  retry() { const v = player(); oops(current, false); mount(v, current); state(v, 'busy', true); held = false; play(v); },
};
let tapTimer = 0;
feed.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) return actions[b.dataset.do]?.();
  if (!e.target.closest('.stage')) return;
  if (covered()) return reveal();
  // The first tap turns the sound on, right away: the phone only allows it during the tap itself.
  if (!soundOn && !muteChosen) return unlockSound();
  if (tapTimer) { // double tap saves, like on Instagram
    clearTimeout(tapTimer); tapTimer = 0;
    if (!store.isSaved(list[current].id)) save();
    return;
  }
  if (held) return toggle();
  tapTimer = setTimeout(() => { tapTimer = 0; toggle(); }, 230);
});
$('sound').innerHTML = `${icon.soundOff}<span>Geluid aan</span>`;
$('sound').addEventListener('click', unlockSound);
document.addEventListener('keydown', (e) => {
  if (sheet.open || e.target.closest('button,input')) return;
  if (e.key === ' ') { e.preventDefault(); covered() ? reveal() : toggle(); }
  if (review) return; // a round only moves on with an answer
  if (e.key === 'ArrowDown') { e.preventDefault(); go(Math.min(current + 1, list.length - 1), true); }
  if (e.key === 'ArrowUp') { e.preventDefault(); go(Math.max(current - 1, 0), true); }
});
document.addEventListener('touchstart', () => {}, { passive: true }); // lets iPhones show pressed buttons
let toastTimer = 0;
function toast(t) {
  const el = $('toast');
  el.textContent = t; el.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
}

/* ---------- Herhalen: see the picture, say the word, then check ---------- */
const words = (n) => `${n} ${n === 1 ? 'woord' : 'woorden'}`;
const covered = () => !!review && review.step !== 'shown';
function startReview() {
  const next = round();
  if (next.length) setList(next, NONE, next[0].id, { step: 'ask', missed: new Set(), total: next.length, back: { list, filter, id: list[current].id } });
}
/* Back to the feed as it was before the round. */
function stopReview() {
  const { back } = review;
  setList(back.list, back.filter, back.id);
}
function reveal() {
  if (review?.step !== 'ask') return;
  review.step = 'shown';
  shells[current].classList.remove('asking');
  const v = player();
  if (v.readyState) v.currentTime = 0;
  held = false;
  footer(list[current]);
  $('knew').focus({ preventScroll: true });
  if (!soundOn && !muteChosen) unlockSound(); else play();
}
function answer(knew) {
  if (review?.step !== 'shown') return;
  review.step = 'moving';
  player()?.pause();
  const r = list[current];
  // Only the first answer counts. A word you missed also comes back at the end of this round.
  if (!review.missed.has(r.id)) grade(r.id, knew);
  if (!knew) {
    review.missed.add(r.id);
    list.push(r);
    shells.push(shell(r, list.length - 1));
    feed.append(shells.at(-1));
  }
  if (current < list.length - 1) { go(current + 1, true); return $('reveal').focus({ preventScroll: true }); }
  const { missed, total } = review;
  stopReview();
  openSheet('klaar', { missed: [...missed], total });
}
$('reveal').addEventListener('click', reveal);
$('knew').addEventListener('click', () => answer(true));
$('missed').addEventListener('click', () => answer(false));

/* ---------- Header and footer ---------- */
/* A dot on the menu button: there are words to review. */
function ready() {
  const n = due().length;
  $('open').classList.toggle('due', n > 0);
  $('open').setAttribute('aria-label', n ? `Alle thema's, ${words(n)} om te herhalen` : 'Alle thema\'s');
}
$('open').innerHTML = icon.grid;
$('back').innerHTML = icon.back;
$('close').innerHTML = icon.close;
$('tabs').innerHTML = THEMES.map((t) => `<button type="button" data-theme="${t.id}">${t.name}</button>`).join('');
$('tabs').addEventListener('click', (e) => {
  const id = e.target.closest('button')?.dataset.theme;
  if (!id) return;
  const theme = THEMES.find((t) => t.id === id);
  // Already in this theme: go to its start. Otherwise pick up where you left off.
  const start = ALL.find((r) => r.cat === theme.decks[0]).id;
  const here = themeOf(list[current].cat).id === id, last = store.get('at')[id];
  // A theme is always the whole theme, so this also turns the filter off.
  if (list !== ALL) return setList(ALL, NONE, here || !byId.has(last) ? start : last);
  go(at(here || !byId.has(last) ? start : last));
});
function footer(r) {
  ready();
  $('reveal').hidden = !covered();
  $('knew').hidden = $('missed').hidden = !review || covered();
  $('sound').hidden = soundOn || muteChosen || !!review;
  if (review) {
    $('filter').hidden = true;
    $('now').innerHTML = `<span><strong>Herhalen</strong><small>${current + 1} van ${list.length}</small></span>`;
    return;
  }
  const where = r.nr ? `${r.section}: ${r.nr} van ${r.of}`
    : { intro: 'Begin', einde: 'Einde', oefenen: `${r.section}: oefenen` }[r.type] || r.section || r.title;
  const on = isOn(filter);
  $('now').innerHTML = `<span><strong>${on ? filterName(filter) : DECKS[r.cat]}</strong><small>${on ? `Vraag ${current + 1} van ${list.length}` : esc(where)}</small></span>${icon.up}`;
  $('filter').hidden = themeOf(r.cat).id !== 'examen';
  $('filter').classList.toggle('on', on);
  $('filter').setAttribute('aria-label', on ? `Filter: ${filterName(filter)}` : 'Filter');
}

/* ---------- Themes sheet ---------- */
const inDeck = (d) => ALL.filter((r) => r.cat === d);
const LIST = new Set(['woord', 'oefenen', 'verhaal', 'vraag', 'uitleg']);
const img = (r) => `<img src="${thumb(r)}" alt="" width="240" height="340" loading="lazy" decoding="async" class="${r.tile ? 'whole' : r.type}">`;
const card = (r, withDeck) => `<li><button type="button" class="tile t-${r.type}" data-go="${r.id}"${r.id === list[current]?.id ? ' aria-current="true"' : ''}>
  ${img(r)}<span>${esc(r.title)}</span>${withDeck ? `<small>${DECKS[r.cat]}</small>` : ''}${store.isSeen(r.id) ? `<i>${icon.check}<b class="sr">bekeken</b></i>` : ''}</button></li>`;
const seenIn = (all) => all.filter((r) => store.isSeen(r.id)).length;
const progress = (n, of) => (n ? `<span class="progress" style="--p:${n / of}"></span>` : '');
function deckRow(d) {
  const all = inDeck(d), n = seenIn(all);
  return `<li><button type="button" data-deck="${d}">${img(byId.get(COVER[d]) || all[0])}
    <span><strong>${DECKS[d]}</strong><small>${n === all.length ? `${icon.check}Alles bekeken` : n ? `${n} van ${all.length} bekeken` : `${all.length} reels`}</small>${progress(n, all.length)}</span>${icon.right}</button></li>`;
}

function reviewBlock() {
  if (review) return '<p>Je bent aan het herhalen.</p><div class="starts"><button type="button" class="start alt" data-stop>Stop met herhalen</button></div>';
  const n = due().length, next = upcoming();
  if (n) return `<p>Je ziet het plaatje en zegt zelf het woord. Er ${n === 1 ? 'staat' : 'staan'} ${words(n)} klaar.</p>
    <div class="starts"><button type="button" class="start" data-review>${icon.again}Herhaal ${words(size(n))}</button></div>`;
  if (next) return `<p>Klaar voor vandaag. ${next.days === 1 ? 'Morgen' : `Over ${next.days} dagen`} ${next.n === 1 ? 'komt' : 'komen'} er ${words(next.n)} terug.</p>`;
  return '<p>Bekijk eerst een paar woorden. Morgen kun je ze hier herhalen.</p>';
}
function showDone({ missed, total }) {
  $('sheet-title').textContent = 'Klaar';
  $('back').hidden = false;
  const n = due().length;
  body.innerHTML = `<section class="review"><p>Je wist ${total - missed.length} van de ${words(total)}.</p>
    <div class="starts">${n ? `<button type="button" class="start" data-review>${icon.again}Herhaal nog ${words(size(n))}</button>` : ''}
    <button type="button" class="start${n ? ' alt' : ''}" data-close>Verder kijken</button></div></section>
    ${missed.length ? `<section><h3>Deze komen morgen terug</h3><ul class="grid">${missed.map((id) => card(byId.get(id))).join('')}</ul></section>` : ''}`;
  body.scrollTop = 0;
}
let query = '', themesTop = 0; // so Back brings you to the place you came from
function showThemes(back) {
  $('sheet-title').textContent = 'Thema\'s';
  $('back').hidden = true;
  if (!back) { query = ''; themesTop = 0; }
  body.innerHTML = `<label class="search">${icon.search}<span class="sr">Zoek een woord</span><input type="search" id="search" placeholder="Zoek een woord" value="${esc(query)}" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><div id="found"></div>`;
  paintThemes();
  body.scrollTop = themesTop;
}
function paintThemes() {
  if (plain(query)) return paintSearch();
  const saved = store.saved().filter((id) => byId.has(id)).length;
  $('found').innerHTML = `<section class="review"><h3>Herhalen</h3>${reviewBlock()}</section>
    <button type="button" class="row" data-saved>${icon.bookmark}<strong>Bewaard</strong><small>${saved || 'Nog niets'}</small>${icon.right}</button>
    ${THEMES.map((t) => `<section><div class="head"><h3>${t.name}</h3>${t.id === 'examen' ? `<button type="button" class="small" data-filter>${icon.filter}Filter</button>` : ''}</div><ul class="decks">${t.decks.map(deckRow).join('')}</ul></section>`).join('')}`;
}

/* Search in the titles. Accents and capitals do not matter; words that start with what you type come first. */
const plain = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const TITLES = ALL.filter((r) => LIST.has(r.type)).map((r) => [plain(r.title), r]);
function paintSearch() {
  const parts = plain(query).split(/\s+/), all = (t) => parts.every((p) => t.includes(p));
  const starts = (t) => t.split(/[^a-z0-9]+/).some((w) => w.startsWith(parts[0]));
  const decks = Object.keys(DECKS).filter((d) => all(plain(DECKS[d])));
  const hits = TITLES.filter(([t]) => all(t)).sort((a, b) => starts(b[0]) - starts(a[0])).map(([, r]) => r);
  const n = hits.length;
  $('found').innerHTML = `${decks.length ? `<ul class="decks">${decks.map(deckRow).join('')}</ul>` : ''}
    <p class="empty" role="status">${n ? `${n} ${n === 1 ? 'reel' : 'reels'}` : decks.length ? '' : `Niets gevonden voor \u2018${esc(query.trim())}\u2019. Probeer een korter woord.`}</p>
    <ul class="grid">${hits.slice(0, 60).map((r) => card(r, true)).join('')}</ul>`;
}
function showSaved() {
  $('sheet-title').textContent = 'Bewaard';
  $('back').hidden = false;
  const saved = store.saved().filter((id) => byId.has(id)).reverse(); // newest first
  body.innerHTML = saved.length ? `<ul class="grid alone">${saved.map((id) => card(byId.get(id), true)).join('')}</ul>`
    : '<p class="empty alone">Nog niets bewaard. Tik twee keer op een reel om hem hier te bewaren.</p>';
  body.scrollTop = 0;
}
function showDeck(d) {
  $('sheet-title').textContent = DECKS[d];
  $('back').hidden = false;
  const all = inDeck(d), n = seenIn(all), exam = themeOf(d).id === 'examen';
  // Go on after the last reel you watched here; skipped reels come after that.
  const next = all.slice(all.findLastIndex((r) => store.isSeen(r.id)) + 1)[0] || all.find((r) => !store.isSeen(r.id));
  const half = n && next;
  const groups = new Map();
  for (const r of inDeck(d)) {
    if (!LIST.has(r.type)) continue;
    const g = r.section === 'Vraag' ? 'Vragen' : r.section;
    groups.set(g, [...(groups.get(g) || []), r]);
  }
  body.innerHTML = `${n ? `<p class="meta">${n === all.length ? 'Alles bekeken' : `${n} van ${all.length} bekeken`}${progress(n, all.length)}</p>` : ''}
    <div class="starts"><button type="button" class="start" data-go="${(half ? next : all[0]).id}">${icon.play}${half ? 'Ga verder' : n ? 'Bekijk opnieuw' : 'Begin'}</button>
    ${half ? `<button type="button" class="start alt" data-go="${all[0].id}">Vanaf het begin</button>` : ''}
    ${exam ? `<button type="button" class="start alt" data-filter${half ? ' aria-label="Filter"' : ''}>${icon.filter}${half ? '' : 'Filter'}</button>` : ''}</div>`
    + [...groups].map(([g, rs]) => `<section class="part"><h3>${esc(g)}</h3><ul class="grid">${rs.map((r) => card(r)).join('')}</ul></section>`).join('');
  body.scrollTop = 0;
  body.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });
}

/* ---------- Filter for the exam questions ---------- */
let draft = NONE;
function showFilter() {
  $('sheet-title').textContent = 'Filter vragen';
  $('back').hidden = false;
  body.innerHTML = `<div class="picks">${GROUPS.map((g) => `<div role="group" aria-labelledby="g-${g.key}"><h3 id="g-${g.key}">${g.name}</h3><div class="chips">${g.options.map(([value, name]) =>
    `<button type="button" data-pick="${g.key}" data-value="${value}">${name}</button>`).join('')}</div></div>`).join('')}</div>
    <div class="starts"><button type="button" class="start" data-apply></button><button type="button" class="start alt" data-clear>Wis</button></div>
    <p class="empty" role="status"></p><ul class="grid found"></ul>`;
  body.scrollTop = 0;
  paintFilter();
}
function paintFilter() {
  const found = matches(draft), n = found.length, on = isOn(draft);
  for (const b of body.querySelectorAll('[data-pick]')) b.setAttribute('aria-pressed', draft[b.dataset.pick].includes(b.dataset.value));
  const start = body.querySelector('[data-apply]');
  start.disabled = !n;
  start.innerHTML = `${icon.play}${on ? `Bekijk ${n} ${n === 1 ? 'vraag' : 'vragen'}` : `Bekijk alle ${n} vragen`}`;
  body.querySelector('[data-clear]').hidden = !on;
  body.querySelector('.empty').textContent = n ? '' : 'Geen vragen gevonden. Zet een filter uit.';
  body.querySelector('.found').innerHTML = found.map((r) => card(r)).join('');
}
/* Without a filter the feed is simply the whole site again. */
const apply = (id) => (isOn(draft) ? setList(matches(draft), draft, id) : show(id));

function openSheet(deck, result) {
  if (result) showDone(result); else if (deck === 'filter') { draft = filter; showFilter(); } else if (deck) showDeck(deck); else showThemes();
  player()?.pause();
  sheet.showModal();
  if (deck && deck !== 'filter' && !result) body.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });
}
$('open').addEventListener('click', () => openSheet());
$('now').addEventListener('click', () => openSheet(review ? undefined : isOn(filter) ? 'filter' : list[current].cat));
$('filter').innerHTML = `${icon.filter}<span>Filter</span>`;
$('filter').addEventListener('click', () => openSheet('filter'));
$('back').addEventListener('click', () => { showThemes(true); $('sheet-title').focus(); });
body.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if ($('found') && b && !b.dataset.go) themesTop = body.scrollTop;
  if (b?.dataset.saved !== undefined) { showSaved(); return $('sheet-title').focus(); }
  if (b?.dataset.close !== undefined) return sheet.close();
  if (b?.dataset.review !== undefined || b?.dataset.stop !== undefined) {
    sheet.close();
    held = false;
    return review ? stopReview() : startReview();
  }
  if (b?.dataset.deck) { showDeck(b.dataset.deck); $('sheet-title').focus(); }
  if (b?.dataset.filter !== undefined) { draft = filter; showFilter(); $('sheet-title').focus(); }
  if (b?.dataset.pick) { draft = pick(draft, b.dataset.pick, b.dataset.value); paintFilter(); }
  if (b?.dataset.clear !== undefined) {
    draft = NONE;
    if (isOn(filter)) setList(ALL, NONE, list[current].id);
    player()?.pause();
    paintFilter();
    $('sheet-title').focus();
  }
  const id = b?.dataset.go || (b?.dataset.apply !== undefined && matches(draft)[0].id);
  if (id) {
    const filtering = b.closest('.found') || b.dataset.apply !== undefined;
    sheet.close();
    held = false;
    if (filtering) apply(id);
    else if (list !== ALL) setList(ALL, NONE, id);
    else show(id);
    play();
  }
});
body.addEventListener('input', (e) => { if (e.target.id === 'search') { query = e.target.value; paintThemes(); } });
body.addEventListener('keydown', (e) => { if (e.target.id === 'search' && e.key === 'Enter') e.target.blur(); }); // puts the keyboard away

/* Pull the sheet down to close it: from the title bar, or from the list when it is at the top. */
let pull = null;
sheet.addEventListener('touchstart', (e) => {
  const t = e.touches[0];
  pull = e.touches.length === 1 && (!body.contains(e.target) || body.scrollTop <= 0) && e.target.id !== 'search'
    ? { x: t.clientX, y: t.clientY, at: e.timeStamp, dy: 0, on: false } : null;
}, { passive: true });
sheet.addEventListener('touchmove', (e) => {
  if (!pull) return;
  const dy = e.touches[0].clientY - pull.y;
  if (!pull.on && (dy <= Math.abs(e.touches[0].clientX - pull.x) || !e.cancelable)) { pull = null; return; }
  pull.on = true; pull.dy = Math.max(0, dy);
  e.preventDefault();
  sheet.style.transition = 'none';
  sheet.style.translate = `0 ${pull.dy}px`;
}, { passive: false });
const letGo = (e) => {
  if (pull?.on) {
    const close = e.type === 'touchend' && (pull.dy > 120 || (pull.dy > 30 && pull.dy / (e.timeStamp - pull.at) > 0.5));
    sheet.getBoundingClientRect(); // from here it slides on, down or back up
    sheet.style.transition = sheet.style.translate = '';
    if (close) sheet.close();
  }
  pull = null;
};
sheet.addEventListener('touchend', letGo);
sheet.addEventListener('touchcancel', letGo);
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
sheet.addEventListener('close', () => play());

/* ---------- Start where you left off ---------- */
const hashId = () => location.hash.slice(1);
const first = [hashId(), store.get('last')].find((id) => byId.has(id)) ?? ALL[0].id;
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => { if (byId.has(hashId())) show(hashId()); });
setSound(false);
const kept = store.get('filter');
const again = kept ? matches({ ...NONE, ...kept }, first) : [];
if (again.some((r) => r.id === first)) setList(again, { ...NONE, ...kept }, first);
else setList(ALL, NONE, first);
