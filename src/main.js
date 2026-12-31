import '@fontsource/anton/latin-400.css';
import '@fontsource-variable/archivo/wght.css';
import '@fontsource/barlow-semi-condensed/latin-600.css';
import './style.css';
import ALL from './reels.json';
import { THEMES, DECKS, COVER, themeOf, lineOf, stations } from './decks.js';
import { store } from './store.js';
import { icon } from './icons.js';
import { GROUPS, EXAM, NONE, isOn, label as filterName, pick, matches } from './filter.js';
import { plan, grade, due, round, size, agenda } from './review.js';

const $ = (id) => document.getElementById(id);
const feed = $('feed'), scrub = $('scrub'), sheet = $('sheet'), body = $('body'), top = $('top');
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
  feed.classList.toggle('review', !!review);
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
    <button type="button" data-do="save" aria-pressed="${store.isSaved(r.id)}">${icon.bookmark}<span>Bewaar</span></button>
    ${review ? '' : `<button type="button" data-do="auto" aria-pressed="${store.get('auto')}">${icon.auto}<span>Auto</span></button>`}
    <button type="button" data-do="speed" aria-label="Tempo ${label(store.get('speed'))}"><b>${label(store.get('speed'))}</b><span>Tempo</span></button>
    ${soundButton()}
  </div>`;
/* The only sound button. Until you choose, it is a dark sign that asks for a tap. */
const soundButton = () => `<button type="button" data-do="sound" aria-pressed="${soundOn}"${soundOn || muteChosen ? '' : ' class="ask"'}>${soundOn ? icon.soundOn : icon.soundOff}<span>${soundOn || muteChosen ? 'Geluid' : 'Geluid aan'}</span></button>`;
const label = (s) => `${String(s).replace('.', ',')}×`;

function fill(i) {
  const el = shells[i], r = list[i];
  if (!el || el.firstChild) return;
  el.innerHTML = `
    <div class="stage">
      ${r.q ? `<p class="q" hidden>${esc(r.q)}</p>` : ''}
      ${(r.caps || []).map((c) => `<p class="cap" style="--y:${c[3]}%" hidden>${esc(c[2])}</p>`).join('')}
      ${review ? '<div class="cover"><i>?</i><strong>Weet je het nog?</strong><p>Kijk naar het plaatje. Zeg het woord hardop.</p></div>' : ''}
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
const see = (id) => { if (!store.isSeen(id)) { store.see(id); plan(id); paintStrip(); } };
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
  document.querySelectorAll('[data-do=sound]').forEach((b) => {
    const focus = b === document.activeElement;
    b.outerHTML = soundButton();
    if (focus) shells[current]?.querySelector('[data-do=sound]')?.focus({ preventScroll: true });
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
  paintSaved();
  toast(on ? 'De reel staat nu bij Bewaard.' : 'Niet meer bewaard.');
}
const paintSaved = () => feed.querySelectorAll('[data-do=save]').forEach((b) => b.setAttribute('aria-pressed', store.isSaved(list[b.closest('.reel').dataset.i].id)));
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
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheet.open) return leave();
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
/* The answer buttons come where your thumb just was, so a quick second tap must not count as an answer. */
const tooSoon = () => performance.now() - (review.tapped ?? -1e3) < 450;
function reveal() {
  if (review?.step !== 'ask' || tooSoon()) return;
  review.step = 'shown';
  review.tapped = performance.now();
  shells[current].classList.remove('asking');
  const v = player();
  if (v.readyState) v.currentTime = 0;
  held = false;
  footer(list[current]);
  $('knew').focus({ preventScroll: true });
  if (!soundOn && !muteChosen) unlockSound(); else play();
}
function answer(knew) {
  if (review?.step !== 'shown' || tooSoon()) return;
  review.step = 'moving';
  review.tapped = performance.now();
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

$('stop').addEventListener('click', () => { held = false; stopReview(); play(); });

/* ---------- The line: numbers, stops and stations ---------- */
const inDeck = (d) => ALL.filter((r) => r.cat === d);
const nr = (d) => `<b class="nr" data-line="${themeOf(d).id}"><span class="sr">Lijn </span>${lineOf(d)}</b>`;
/* A line on its side. Up to 24 stops each get their own dot; on a longer line only the stations do. The first and last stop are a bar. */
const track = (reels, heads = new Set()) => `<span class="track${reels.length > 24 ? '' : ' dots'}" style="--n:${reels.length}">${reels.map((r) =>
  `<i class="${r.type === 'intro' || r.type === 'einde' ? 'end' : heads.has(r.id) ? 'st' : ''}${store.isSeen(r.id) ? ' seen' : ''}"></i>`).join('')}</span>`;
const deckTrack = (d) => { const rs = inDeck(d); return track(rs, new Set(stations(rs).map((s) => s.reels[0].id))); };

/* The slim line under the name in the feed. It is only drawn again on another line; else the marker moves. */
let drawn = null;
function paintStrip() {
  const whole = !review && !isOn(filter), r = list[current];
  const reels = whole ? inDeck(r.cat) : list, key = whole ? r.cat : `${isOn(filter)}${list.length}${list[0].id}`;
  if (key !== drawn) { $('strip').innerHTML = `${whole ? deckTrack(r.cat) : track(reels)}<b class="here"></b>`; $('strip').style.setProperty('--n', reels.length); drawn = key; }
  const i = whole ? reels.indexOf(r) : current;
  $('strip').style.setProperty('--at', i);
  const gap = $('strip').clientWidth / reels.length;
  $('strip').querySelectorAll('i').forEach((el, n) => {
    el.classList.toggle('seen', review ? n < i : store.isSeen(reels[n].id));
    el.classList.toggle('near', n !== i && Math.abs(n - i) * gap < 15); // no room for its stop next to the marker
  });
}

/* ---------- Header and navigation ---------- */
const PLACES = { feed: ['Kijken', icon.play], themas: ['Thema\'s', icon.route], herhalen: ['Herhalen', icon.again], bewaard: ['Bewaard', icon.bookmark] };
for (const b of $('nav').children) { const [name, svg] = PLACES[b.dataset.place]; b.innerHTML = `${svg}<span>${name}</span>`; }
$('again').insertAdjacentHTML('beforeend', '<em hidden></em>');
$('back').innerHTML = icon.back;
/* The number on Herhalen: words that are ready. */
function ready() {
  const n = due().length, em = $('again').querySelector('em');
  em.hidden = !n;
  em.innerHTML = `${n}<span class="sr"> ${n === 1 ? 'woord' : 'woorden'} klaar</span>`;
}
function footer(r) {
  ready();
  $('nav').hidden = !!review; // a round has one way forward: answer. Stop is at the top.
  $('stop').hidden = !review;
  $('now').disabled = !!review;
  $('reveal').hidden = !covered();
  $('knew').hidden = $('missed').hidden = !review || covered();
  top.dataset.line = review ? 'herhalen' : themeOf(r.cat).id;
  paintStrip();
  if (review) {
    $('filter').hidden = true;
    $('now').innerHTML = `<b class="nr" data-line="herhalen">${icon.again}</b><span><strong>Herhalen</strong><small>${current + 1} van ${list.length}</small></span>`;
    return;
  }
  const where = r.nr ? `${r.nr} van ${r.of} \u00b7 ${r.section}`
    : { intro: 'Begin', einde: 'Einde', oefenen: `${r.section}: oefenen` }[r.type] || r.section || r.title;
  const on = isOn(filter);
  $('now').innerHTML = `${nr(r.cat)}<span><strong>${on ? filterName(filter) : DECKS[r.cat]}</strong><small>${on ? `Vraag ${current + 1} van ${list.length}` : esc(where)}</small><span class="sr">. Bekijk de hele lijn</span></span>${icon.down}`;
  $('filter').hidden = themeOf(r.cat).id !== 'examen';
  $('filter').classList.toggle('on', on);
  $('filter').setAttribute('aria-label', on ? `Filter: ${filterName(filter)}` : 'Filter');
}

/* ---------- Places: Thema's, a line, Herhalen, Bewaard ---------- */
const isHere = (r) => r.id === list[current]?.id;
const pic = (r) => `<img class="${r.tile ? 'whole' : r.type}" src="${thumb(r)}" alt="" width="240" height="340" loading="lazy" decoding="async">`;
/* One stop on a line that goes down the page. */
const stop = (r, extra = '', seen = store.isSeen(r.id), deck = '') => `<li class="stop${seen ? ' seen' : ''}${isHere(r) ? ' at' : ''}"><button type="button" data-go="${r.id}"${isHere(r) ? ' aria-current="true"' : ''}>
  ${pic(r)}
  <span>${esc(r.title)}${deck && `<em>${deck}</em>`}${isHere(r) ? '<small>Je bent hier</small>' : ''}</span>${seen ? '<b class="sr">bekeken</b>' : ''}</button><i>${icon.check}</i>${extra}</li>`;
const title = (html, back = '') => {
  $('sheet-title').innerHTML = html;
  $('back').hidden = !back;
  $('back').dataset.to = back;
  $('find').hidden = $('jump').hidden = true;
  $('back').setAttribute('aria-label', back === 'feed' ? 'Terug naar de reel' : 'Terug naar thema\'s');
  body.scrollTop = 0;
};

const deckRow = (d) => {
  const all = inDeck(d), seen = all.filter((r) => store.isSeen(r.id)).length, here = d === list[current].cat;
  if (!all.length) return ''; // its clips are not made yet
  return `<li data-line="${themeOf(d).id}"><button type="button" data-deck="${d}"${here ? ' aria-current="true"' : ''}>${nr(d)}
    <strong>${DECKS[d]}</strong><small>${seen === all.length ? 'Alles bekeken' : seen ? `${seen} van ${all.length} bekeken` : `${all.length} reels`}${here ? '<em>Je bent hier</em>' : ''}</small>
    ${deckTrack(d)}
    ${pic(byId.get(COVER[d]) || all[0])}</button></li>`;
};
function showThemes(from) {
  title('Thema\'s');
  $('find').hidden = false;
  if (from === undefined) $('search').value = ''; // Terug keeps what you were looking for
  paintThemes();
  if (!plain($('search').value)) body.querySelector(`[data-deck="${from || list[current].cat}"]`).scrollIntoView({ block: 'center' });
}
function paintThemes() {
  const query = plain($('search').value);
  $('jump').hidden = !!query;
  if (query) return paintSearch(query);
  const n = due().length, at = store.get('at');
  body.innerHTML = `${n ? `<button type="button" class="ready" data-review>${icon.again}<span>Herhaal ${words(size(n))}</span>${icon.right}</button>` : ''}
  ${THEMES.map((t) => `<section id="t-${t.id}" data-line="${t.id}"><div class="head"><h3>${t.name}</h3>
    ${t.id === 'examen' ? `<button type="button" data-filter>${icon.filter}Filter</button>` : ''}
    ${byId.has(at[t.id]) ? `<button type="button" data-go="${at[t.id]}">Verder<span class="sr"> met ${t.name}</span>${icon.right}</button>` : ''}</div>
    <ul class="lines">${t.decks.map(deckRow).join('')}</ul></section>`).join('')}`;
}
$('find').insertAdjacentHTML('afterbegin', icon.search);
$('jump').innerHTML = THEMES.map((t) => `<button type="button" data-line="${t.id}" data-to="t-${t.id}">${t.name}</button>`).join('');
$('jump').addEventListener('click', (e) => {
  const to = e.target.closest('button')?.dataset.to;
  if (to) body.scrollTo({ top: $(to).offsetTop, behavior: calm.matches ? 'auto' : 'smooth' });
});

/* Search in the titles. Accents and capitals do not matter; words that start with what you type come first. */
const plain = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const LIST = new Set(['woord', 'oefenen', 'verhaal', 'vraag', 'uitleg']);
const TITLES = ALL.filter((r) => LIST.has(r.type)).map((r) => [plain(r.title), r]);
function paintSearch(query) {
  const parts = query.split(/\s+/), all = (t) => parts.every((p) => t.includes(p));
  const starts = (t) => t.split(/[^a-z0-9]+/).some((w) => w.startsWith(parts[0]));
  const decks = Object.keys(DECKS).filter((d) => inDeck(d).length && all(plain(DECKS[d])));
  const hits = TITLES.filter(([t]) => all(t)).sort((a, b) => starts(b[0]) - starts(a[0])).map(([, r]) => r);
  const n = hits.length;
  body.innerHTML = `${decks.length ? `<ul class="lines">${decks.map(deckRow).join('')}</ul>` : ''}
    <p class="empty" role="status">${n ? `${n} ${n === 1 ? 'reel' : 'reels'}` : decks.length ? '' : `Niets gevonden voor \u2018${esc($('search').value.trim())}\u2019. Probeer een korter woord.`}</p>
    <ul class="hits">${hits.slice(0, 60).map((r) => stop(r, '', undefined, DECKS[r.cat])).join('')}</ul>`;
  body.scrollTop = 0;
}
$('search').addEventListener('input', paintThemes);
$('search').addEventListener('keydown', (e) => { if (e.key === 'Enter') e.target.blur(); }); // puts the keyboard away

const SIGN = new Set(['kaart', 'intro', 'einde', 'verhaal']); // reels that are the station itself
function showDeck(d) {
  const all = inDeck(d), seen = all.filter((r) => store.isSeen(r.id)).length;
  // Go on after the last reel you watched here; skipped reels come after that.
  const next = seen ? all[all.findLastIndex((r) => store.isSeen(r.id)) + 1] || all.find((r) => !store.isSeen(r.id)) : null;
  title(`${nr(d)}<span>${DECKS[d]}</span>`, 'themas');
  body.innerHTML = `<div class="starts">${next ? `<button type="button" class="start" data-go="${next.id}">${icon.play}<span>Verder: ${esc(next.title)}</span></button>` : ''}
    <button type="button" class="start${next ? ' alt' : ''}" data-go="${all[0].id}">${next ? 'Vanaf het begin' : `${icon.play}${seen ? 'Bekijk opnieuw' : 'Begin'}`}</button>
    ${themeOf(d).id === 'examen' ? `<button type="button" class="start alt" data-filter>${icon.filter}Filter</button>` : ''}</div>
    <p class="count">${seen === all.length ? 'Alles bekeken' : `${seen} van ${all.length} bekeken`}</p>
    <div class="line" data-line="${themeOf(d).id}">${stations(all).map(({ name, reels }) => {
    const r = reels[0], own = SIGN.has(r.type);
    return `<section><h3 class="station${own && store.isSeen(r.id) ? ' seen' : ''}${own && isHere(r) ? ' at' : ''}">${own
      ? `<button type="button" data-go="${r.id}"${isHere(r) ? ' aria-current="true"' : ''}>${esc(name)}${isHere(r) ? '<small>Je bent hier</small>' : ''}</button>`
      : `<span>${esc(name)}</span>`}<i></i></h3><ul>${(own ? reels.slice(1) : reels).map((x) => stop(x)).join('')}</ul></section>`;
  }).join('')}</div>`;
  body.querySelector('.line [aria-current]')?.scrollIntoView({ block: 'center' });
}

const day = (n) => (n === 1 ? 'Morgen' : `Over ${n} dagen`);
/* The words that come back later, as stops on a line. */
const agendaLine = () => {
  const a = agenda().slice(0, 6);
  return a.length ? `<h3 class="sub">Deze woorden komen terug</h3><ul class="line days" data-line="herhalen">${a.map(([d, n]) => `<li><strong>${day(d)}</strong><span>${words(n)}</span><i></i></li>`).join('')}</ul>` : '';
};
function showReview() {
  title('Herhalen');
  const n = due().length, more = agenda().length;
  body.innerHTML = `<section class="board">${n
    ? `<p><span>Er ${n === 1 ? 'staat' : 'staan'}</span><b>${n}</b><span>${n === 1 ? 'woord' : 'woorden'} klaar</span></p><button type="button" data-review>${icon.again}Herhaal ${words(size(n))}</button>`
    : `<p>${more ? 'Klaar voor vandaag' : 'Nog geen woorden'}</p><button type="button" data-close>${icon.play}Kijken</button>`}</section>
    <p class="how">${n ? 'Je ziet het plaatje. Zeg zelf het woord en kijk of het goed is.'
    : more ? 'Er staan nu geen woorden klaar.' : 'Bekijk eerst een paar woorden. Morgen kun je ze hier herhalen.'}</p>${agendaLine()}`;
}
function showDone({ missed, total }) {
  title('Klaar');
  const n = due().length;
  body.innerHTML = `<section class="board"><p><span>Je wist</span><b>${total - missed.length}</b><span>van de ${words(total)}</span></p>
    <button type="button" data-close>${icon.play}Verder kijken</button>
    ${n ? `<button type="button" class="alt" data-review>${icon.again}Herhaal nog ${words(size(n))}</button>` : ''}</section>
    ${missed.length ? `<h3 class="sub">Deze komen morgen terug</h3><ul class="line" data-line="herhalen">${missed.map((id) => stop(byId.get(id), '', false)).join('')}</ul>` : ''}`;
}
/* Saved reels, sorted by line. A bookmark you tap off stays in view, so a mistake is easy to undo. */
function showSaved() {
  title('Bewaard');
  const saved = store.saved().map((id) => byId.get(id)).filter(Boolean).reverse(); // newest first
  body.innerHTML = saved.length ? Object.keys(DECKS).filter((d) => saved.some((r) => r.cat === d)).map((d) => `<section class="line saved" data-line="${themeOf(d).id}">
    <h3 class="station"><button type="button" data-deck="${d}">${nr(d)}${DECKS[d]}${icon.right}</button></h3><ul>${saved.filter((r) => r.cat === d).map((r) =>
    stop(r, `<button type="button" class="keep" data-keep="${r.id}" aria-pressed="true" aria-label="Bewaard: ${esc(r.title)}">${icon.bookmark}</button>`)).join('')}</ul></section>`).join('')
    : `<div class="none">${icon.bookmark}<p>Nog niets bewaard. Tik twee keer op een reel, dan staat hij hier.</p><button type="button" class="start" data-close>Kijken</button></div>`;
}

/* ---------- Filter for the exam questions ---------- */
let draft = NONE;
function showFilter(fromFeed) {
  title('Filter vragen', fromFeed ? 'feed' : 'themas');
  body.innerHTML = `<div class="picks">${GROUPS.map((g) => `<div role="group" aria-labelledby="g-${g.key}"><h3 id="g-${g.key}">${g.name}</h3><div class="chips">${g.options.map(([value, name]) =>
    `<button type="button" data-pick="${g.key}" data-value="${value}">${name}</button>`).join('')}</div></div>`).join('')}</div>
    <p class="empty" role="status"></p><ul class="line found" data-line="examen"></ul>
    <div class="starts under"><button type="button" class="start" data-apply></button><button type="button" class="start alt" data-clear>Wis filter</button></div>`;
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
  body.querySelector('.found').innerHTML = found.map((r) => stop(r)).join('');
}
/* Without a filter the feed is simply the whole site again. */
const apply = (id) => (isOn(draft) ? setList(matches(draft), draft, id) : show(id));

const draw = { themas: showThemes, herhalen: showReview, bewaard: showSaved, klaar: showDone, filter(arg, was) { draft = filter; showFilter(!was); } };
let shown = ''; // the line you looked at last, so Terug brings you back to it
/* Go to a place: one of `draw`, or the name of a deck. */
function openSheet(place, arg) {
  if (place === 'feed') return leave();
  const was = sheet.open;
  $('toast').classList.remove('on');
  if (!was) { player()?.pause(); sheet.show(); }
  if (draw[place]) draw[place](arg, was); else showDeck(shown = place);
  top.inert = feed.inert = true;
  document.body.classList.add('away');
  mark({ klaar: 'herhalen' }[place] || (draw[place] && place !== 'filter' ? place : 'themas'));
  ready();
  $('sheet-title').focus({ preventScroll: true });
}
/* Back to the reel. */
function leave() {
  if (!sheet.open) return;
  top.inert = feed.inert = false; // before closing, so the focus can go back to where it was
  document.body.classList.remove('away');
  sheet.close();
  mark('feed');
}
const mark = (place) => { for (const b of $('nav').children) b.dataset.place === place ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); };
mark('feed');
$('nav').addEventListener('click', (e) => {
  const to = e.target.closest('button')?.dataset.place;
  if (to) openSheet(to);
});
$('now').addEventListener('click', () => openSheet(isOn(filter) ? 'filter' : list[current].cat));
$('filter').innerHTML = `${icon.filter}<span>Filter</span>`;
$('filter').addEventListener('click', () => openSheet('filter'));
$('back').addEventListener('click', () => openSheet($('back').dataset.to, shown));
body.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b?.dataset.close !== undefined) return leave();
  if (b?.dataset.review !== undefined) { leave(); held = false; return startReview(); }
  if (b?.dataset.keep) { b.setAttribute('aria-pressed', store.toggleSaved(b.dataset.keep)); return paintSaved(); }
  if (b?.dataset.deck) return openSheet(b.dataset.deck);
  if (b?.dataset.filter !== undefined) return openSheet('filter');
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
    leave();
    held = false;
    if (filtering) apply(id);
    else if (list !== ALL) setList(ALL, NONE, id);
    else show(id);
    play();
  }
});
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
