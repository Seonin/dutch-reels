import '@fontsource/anton/latin-400.css';
import '@fontsource-variable/archivo/wght.css';
import './style.css';
import REELS from './reels.json';
import { THEMES, DECKS, themeOf } from './decks.js';
import { store } from './store.js';
import { icon } from './icons.js';

const $ = (id) => document.getElementById(id);
const feed = $('feed'), scrub = $('scrub'), sheet = $('sheet'), body = $('body');
const V = import.meta.env.VITE_CLIPS || '/v1';
const src = (r) => `${V}/${r.id}.mp4`;
const thumb = (r) => `${V}/${r.id}.jpg`;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const indexOf = new Map(REELS.map((r, i) => [r.id, i]));
const esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const SPEEDS = [1, 0.75, 0.5];

let current = -1;
let soundOn = false;       // browsers only allow sound after a tap
let muteChosen = false;    // the viewer turned the sound off on purpose
let held = calm.matches;   // the viewer paused on purpose
let scrubbing = false;

/* ---------- Reels: empty shells, filled only near the screen ---------- */
const shells = REELS.map((r, i) => {
  const el = document.createElement('article');
  el.className = `reel t-${r.type}`;
  el.dataset.i = i;
  el.setAttribute('aria-label', `${r.title}, ${DECKS[r.cat]}`);
  return el;
});
feed.append(...shells);

const rail = (r) => `
  <div class="rail">
    <button type="button" data-do="save" aria-pressed="${store.isSaved(r.id)}">${icon.bookmark}<span>Bewaar</span></button>
    <button type="button" data-do="auto" aria-pressed="${store.get('auto')}">${icon.auto}<span>Auto</span></button>
    <button type="button" data-do="speed" aria-label="Tempo ${label(store.get('speed'))}"><b>${label(store.get('speed'))}</b><span>Tempo</span></button>
    <button type="button" data-do="sound" aria-pressed="${soundOn}">${soundOn ? icon.soundOn : icon.soundOff}<span>Geluid</span></button>
  </div>`;
const label = (s) => `${String(s).replace('.', ',')}×`;

function fill(i) {
  const el = shells[i], r = REELS[i];
  if (!el || el.firstChild) return;
  el.innerHTML = `
    <div class="stage">
      ${r.q ? `<p class="q" hidden>${esc(r.q)}</p>` : ''}
      ${(r.caps || []).map((c) => `<p class="cap" style="--y:${c[3]}%" hidden>${esc(c[2])}</p>`).join('')}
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
  const r = REELS[i];
  v.pause();
  shells[v.i]?.classList.remove('busy', 'paused');
  fill(i);
  v.i = i;
  shells[i].querySelector('.stage').prepend(v);
  v.setAttribute('aria-label', r.title);
  v.src = src(r);
  v.load();
  v.defaultPlaybackRate = v.playbackRate = store.get('speed');
}

function stagePool() {
  const want = [current, current + 1, current - 1].filter((i) => i >= 0 && i < REELS.length);
  const free = pool.filter((v) => !want.includes(v.i));
  for (const i of want) if (!player(i)) mount(free.pop(), i);
  for (let i = current - 3; i <= current + 3; i++) if (i >= 0 && i < REELS.length) fill(i);
  // Keep the page light: clear shells that are far away.
  for (const el of feed.querySelectorAll('.reel:not(:empty)')) if (Math.abs(el.dataset.i - current) > 6) el.replaceChildren();
}

async function play(v = player()) {
  if (!v || held) return state(v ?? {}, 'paused', true);
  v.muted = !soundOn;
  v.playbackRate = store.get('speed');
  try { await v.play(); }
  catch (e) {
    if (e.name !== 'NotAllowedError' || v.i !== current) return;
    if (soundOn) { setSound(false); return play(v); } // sound was refused: carry on silently and offer the button
    held = true; state(v, 'paused', true);            // autoplay refused (for example in low power mode)
  }
}

function activate(i) {
  if (i === current || !REELS[i]) return;
  const old = player();
  if (old) { old.pause(); }
  current = i;
  if (!calm.matches) held = false;
  stagePool();
  const v = player();
  if (v.readyState) v.currentTime = 0;
  oops(i, false);
  shells.forEach((el, n) => { if (Math.abs(n - i) < 5) el.inert = n !== i; });
  const r = REELS[i], theme = themeOf(r.cat);
  store.visit(r.id, theme.id);
  history.replaceState(null, '', `#${r.id}`);
  footer(r);
  for (const t of $('tabs').children) {
    const on = t.dataset.theme === theme.id;
    if (on && t.getAttribute('aria-current') !== 'true') $('tabs').scrollTo({ left: t.offsetLeft - 60, behavior: calm.matches ? 'auto' : 'smooth' });
    t.setAttribute('aria-current', on);
  }
  paint(0);
  if (v.readyState < 3) state(v, 'busy', true);
  play(v);
}

/* ---------- Time: scrub bar, captions, seen ---------- */
function paint(t) {
  const r = REELS[current], el = shells[current];
  if (!scrubbing) { scrub.value = Math.round((t / r.dur) * 1000); }
  scrub.style.setProperty('--p', scrub.value / 1000);
  scrub.setAttribute('aria-valuetext', `${Math.round(t)} van ${Math.round(r.dur)} seconden`);
  const q = el.querySelector('.q');
  if (q) q.hidden = !(t >= r.qt[0] && t <= r.qt[1]);
  el.querySelectorAll('.cap').forEach((c, n) => { c.hidden = !(t >= r.caps[n][0] && t < r.caps[n][1]); });
}
function tick(v) {
  paint(v.currentTime);
  if (v.currentTime > REELS[current].dur * 0.8) store.see(REELS[current].id);
}
function ended(v) {
  store.see(REELS[current].id);
  if (store.get('auto') && !sheet.open && current < REELS.length - 1) return go(current + 1, true);
  v.currentTime = 0;
  play(v);
}
scrub.addEventListener('input', () => {
  scrubbing = true;
  const v = player(), t = (scrub.value / 1000) * REELS[current].dur;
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
document.addEventListener('visibilitychange', () => { document.hidden ? player()?.pause() : !sheet.open && play(); });

/* ---------- Taps ---------- */
function setSound(on) {
  soundOn = on;
  const v = player();
  if (v) v.muted = !on;
  $('sound').hidden = on || muteChosen;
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
  const r = REELS[current], on = store.toggleSaved(r.id);
  shells[current].querySelector('[data-do=save]').setAttribute('aria-pressed', on);
  toast(on ? 'Bewaard. Je vindt hem bij Thema\'s.' : 'Niet meer bewaard.');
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
  // The first tap turns the sound on, right away: the phone only allows it during the tap itself.
  if (!soundOn && !muteChosen) return unlockSound();
  if (tapTimer) { // double tap saves, like on Instagram
    clearTimeout(tapTimer); tapTimer = 0;
    if (!store.isSaved(REELS[current].id)) save();
    return;
  }
  if (held) return toggle();
  tapTimer = setTimeout(() => { tapTimer = 0; toggle(); }, 230);
});
$('sound').innerHTML = `${icon.soundOff}<span>Geluid aan</span>`;
$('sound').addEventListener('click', unlockSound);
document.addEventListener('keydown', (e) => {
  if (sheet.open || e.target.closest('button,input')) return;
  if (e.key === ' ') { e.preventDefault(); toggle(); }
  if (e.key === 'ArrowDown') { e.preventDefault(); go(Math.min(current + 1, REELS.length - 1), true); }
  if (e.key === 'ArrowUp') { e.preventDefault(); go(Math.max(current - 1, 0), true); }
});
document.addEventListener('touchstart', () => {}, { passive: true }); // lets iPhones show pressed buttons
let toastTimer = 0;
function toast(t) {
  const el = $('toast');
  el.textContent = t; el.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
}

/* ---------- Header and footer ---------- */
$('open').innerHTML = icon.grid;
$('back').innerHTML = icon.back;
$('close').innerHTML = icon.close;
$('tabs').innerHTML = THEMES.map((t) => `<button type="button" data-theme="${t.id}">${t.name}</button>`).join('');
$('tabs').addEventListener('click', (e) => {
  const id = e.target.closest('button')?.dataset.theme;
  if (!id) return;
  const theme = THEMES.find((t) => t.id === id);
  // Already in this theme: go to its start. Otherwise pick up where you left off.
  const start = REELS.findIndex((r) => r.cat === theme.decks[0]);
  const here = themeOf(REELS[current].cat).id === id;
  go(here ? start : indexOf.get(store.get('at')[id]) ?? start);
});
function footer(r) {
  const where = r.nr ? `${r.section}: ${r.nr} van ${r.of}`
    : { intro: 'Begin', einde: 'Einde', oefenen: `${r.section}: oefenen` }[r.type] || r.section || r.title;
  $('now').innerHTML = `<span><strong>${DECKS[r.cat]}</strong><small>${esc(where)}</small></span>${icon.up}`;
}

/* ---------- Themes sheet ---------- */
const inDeck = (d) => REELS.filter((r) => r.cat === d);
const LIST = new Set(['woord', 'oefenen', 'verhaal', 'vraag', 'uitleg']);
const card = (r) => `<li><button type="button" class="tile t-${r.type}" data-go="${r.id}"${r.id === REELS[current]?.id ? ' aria-current="true"' : ''}>
  <img src="${thumb(r)}" alt="" width="240" height="340" loading="lazy" decoding="async">
  <span>${esc(r.title)}</span>${store.isSeen(r.id) ? `<i>${icon.check}<b class="sr">bekeken</b></i>` : ''}</button></li>`;

function showThemes() {
  $('sheet-title').textContent = 'Thema\'s';
  $('back').hidden = true;
  const saved = store.saved().filter((id) => indexOf.has(id));
  body.innerHTML = `${THEMES.map((t) => `<section><h3>${t.name}</h3><ul class="decks">${t.decks.map((d) => {
    const all = inDeck(d), n = all.filter((r) => store.isSeen(r.id)).length;
    return `<li><button type="button" data-deck="${d}">
      <img src="${thumb(all[0])}" alt="" width="240" height="340" decoding="async" class="${t.id === 'thuis' || t.id === 'op-pad' || t.id === 'werk-en-school' ? '' : 'mid'}">
      <span><strong>${DECKS[d]}</strong><small>${n ? `${n} van ${all.length} bekeken` : `${all.length} reels`}</small></span>${icon.right}</button></li>`;
  }).join('')}</ul></section>`).join('')}
  <section><h3>Bewaard</h3>${saved.length
    ? `<ul class="grid">${saved.map((id) => card(REELS[indexOf.get(id)])).join('')}</ul>`
    : '<p class="empty">Nog niets bewaard. Tik twee keer op een reel om hem hier te bewaren.</p>'}</section>`;
  body.scrollTop = 0;
}
function showDeck(d) {
  $('sheet-title').textContent = DECKS[d];
  $('back').hidden = false;
  const groups = new Map();
  for (const r of inDeck(d)) {
    if (!LIST.has(r.type)) continue;
    const g = r.section === 'Vraag' ? 'Vragen' : r.section;
    groups.set(g, [...(groups.get(g) || []), r]);
  }
  body.innerHTML = `<button type="button" class="start" data-go="${inDeck(d)[0].id}">${icon.play}Begin bij het begin</button>`
    + [...groups].map(([g, rs]) => `<section><h3>${esc(g)}</h3><ul class="grid">${rs.map(card).join('')}</ul></section>`).join('');
  body.scrollTop = 0;
  body.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });
}
function openSheet(deck) {
  deck ? showDeck(deck) : showThemes();
  player()?.pause();
  sheet.showModal();
  if (deck) body.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });
}
$('open').addEventListener('click', () => openSheet());
$('now').addEventListener('click', () => openSheet(REELS[current].cat));
$('back').addEventListener('click', () => { showThemes(); $('sheet-title').focus(); });
body.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b?.dataset.deck) { showDeck(b.dataset.deck); $('sheet-title').focus(); }
  if (b?.dataset.go) { const i = indexOf.get(b.dataset.go); sheet.close(); held = false; go(i); if (i === current) play(); }
});
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
sheet.addEventListener('close', () => play());

/* ---------- Start where you left off ---------- */
const first = indexOf.get(location.hash.slice(1)) ?? indexOf.get(store.get('last')) ?? 0;
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => { const i = indexOf.get(location.hash.slice(1)); if (i !== undefined) go(i); });
setSound(false);
go(first);
activate(first);
