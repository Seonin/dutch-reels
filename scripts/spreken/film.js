// frame(t) draws the whole reel for time t. The place and size of everything that depends on the length of the text is measured once, in setup().
let T;
const REELS = {}, RAIL = 890, LOW = 1385, W = 864;      // RAIL: from here down the buttons of the site lie on the right. LOW: the bar starts under this line.
const box = (x, y, w, h) => `left:${x}px;top:${y.toFixed(1)}px;width:${w}px;${h ? `height:${h.toFixed(1)}px;` : ''}`;
const inn = (dt, d = 0.35) => `opacity:${clamp(dt / (d * 0.6)).toFixed(3)};transform:translateY(${(22 * (1 - ease(dt / d))).toFixed(2)}px)`;
const slap = (dt, r) => `transform:rotate(${(r - 5 * (1 - ease(dt / 0.4))).toFixed(3)}deg) scale(${(1 + 0.13 * (1 - ease(dt / 0.4))).toFixed(4)});opacity:${clamp(dt / 0.12).toFixed(3)};`;
/* "’s nachts" and "plaatje 2" stay on one line. */
const mark = (s) => s.replace(/’s /g, '’s\u00a0').replace(/ (?=\d)/g, '\u00a0').replace(/\*(.+?)\*/g, '<span class="v">$1</span>').replace(/_(.+?)_/g, '<span class="u">$1</span>');
const at = (x, y, w, html, css = '') => `<div class="abs" style="${box(x, y, w)}${css}">${html}</div>`;
const svg = (body, z = 0) => `<svg viewBox="0 0 860 620" preserveAspectRatio="xMidYMid slice"><g transform="translate(430 310) scale(${(1 + 0.035 * clamp(z)).toFixed(4)}) translate(-430 -310)">${body}</g></svg>`;
const bar = (name, part, end) => `<div class="bar an"><em>${name}</em><i><b style="width:${(100 * clamp(part)).toFixed(1)}%"></b></i>${end || ''}</div>`;

/* The answer: every sentence is a paragraph. see(i) is how clear part i is; soft(k) is how clear sentence k is while you repeat it. */
const answer = (b, see = () => 1, soft = () => 1, only = () => true) => b.sent.map((parts, k) => { const own = parts.filter(only); return own.length ? `<p style="opacity:${soft(k).toFixed(3)}">${own.map((i) => `<span style="opacity:${see(i).toFixed(3)}">${mark(b.parts[i])}</span>`).join(' ')}</p>` : ''; }).join('');
const big = (size, html) => `<div class="a" style="font-size:${size}px">${html}</div>`;
const keepClear = (y) => `<div class="rail1" style="height:${Math.max(0, RAIL - y)}px"></div><div class="rail2"></div>`;
const chips = (b, dt) => `<div class="chips">${b.hint.map((x, i) => `<div class="chip" style="${inn(dt - 0.15 - i * 0.2)}">${x}</div>`).join('')}</div>`;

/* ---- Measuring ---- */
const height = (html, w) => { const el = document.getElementById('f'); el.innerHTML = `<div style="position:absolute;width:${w}px;display:flow-root">${html}</div>`; return el.firstChild.offsetHeight; };
const largest = (from, to, fits) => { for (let s = from; s >= to; s -= 2) { const x = fits(s); if (x) return { a: s, ...x }; } };
const inRows = (b) => b.show.every((n, i) => n > 0 && (i === 0 || n >= b.show[i - 1])) && new Set(b.show).size === 3;
function measure(b) {
  const bad = (t) => { throw new Error(`${b.id}: ${t}`); };
  if (height(`<div class="topic an" style="position:static;width:max-content"><span class="nr">${b.nr}</span>${b.title}</div>`, 1080) > 75) bad('title');
  const el = document.getElementById('f'); el.innerHTML = `<div class="topic an"><span class="nr">${b.nr}</span>${b.title}</div>`;
  if (el.firstChild.offsetWidth > 660) bad(`the title is too long: "${b.title}"`);
  if (b.pics < 2) {
    const q = largest(52, 44, (s) => 884 + height(`<div class="q" style="font-size:${s}px">${b.q}</div>${chips(b, 9)}`, W) <= LOW && {}) || bad('the question and the hints are too long');
    const a = largest(58, 44, (s) => { const h = LOW - 169 - height(`<div class="q s" style="font-size:40px">${b.q}</div><div class="rule"></div>${big(s, answer(b))}`, W); return h >= 570 && { card: Math.min(715, h) }; }) || bad('the answer is too long');
    return { q: q.a, ...a };
  }
  const q = 46, top = 118 + height(`<div class="q" style="font-size:${q}px">${b.q}</div>`, 992) + 44;
  if (b.pics === 2) {
    const y = top + 358 + 46;
    if (y + height(chips(b, 9), W) > LOW) bad('the hints are too long');
    return { q, top, y, ...(largest(62, 46, (s) => y + height(big(s, answer(b)), W) <= LOW && {}) || bad('the answer is too long')) };
  }
  // Three pictures under each other: the text of each one next to it, or, when a sentence is about more than one, one running text.
  const h = 314, step = Math.min(364, (1500 - top - h) / 2), X = 500, wide = 1040 - X;
  if (!inRows(b)) return { q, top, step, h, flow: 1, ...(largest(52, 40, (s) => top + height(keepClear(top) + big(s, answer(b)), wide) <= 1500 && {}) || bad('the answer is too long')) };
  return { q, top, step, h, ...(largest(54, 40, (s) => { const w = [0, 1, 2].map((k) => { const y = top + k * step, own = (i) => b.show[i] === k + 1, tall = (v) => height(big(s, answer(b, undefined, undefined, own)), v); return y + tall(wide) < RAIL ? (tall(wide) <= step - 16 && wide) : (tall(wide - 132) <= (k === 2 ? 1500 - y : step - 16) && wide - 132); }); return w.every(Boolean) && { w }; }) || bad('the answer is too long')) };
}

/* ---- The four kinds of reels ---- */
const frameTop = (b, t) => `<div class="dots" style="${box(780, 0, 300, 100)}"></div><div class="topic an"><span class="nr">${b.nr}</span>${b.title}</div>`
  + (t < b.tb ? '<div class="badge an o">Luister</div>' : t < b.te ? '<div class="badge an f">Uw beurt</div>' : t < (b.tn ?? 1e9) ? '<div class="badge an o">Modelantwoord</div>' : '<div class="badge an f">Nu u!</div>');
const turn = (b, t) => (t >= b.tb && t < b.te ? bar('Uw beurt', (t - b.tb) / (b.te - b.tb), `<strong>${Math.max(1, Math.ceil(b.te - t - 0.02))}</strong>`) : t >= (b.tn ?? 1e9) ? bar('Zeg het na', (t - b.tn) / (b.tx.at(-1) - b.tn)) : '');
const seen = (b, t) => (i) => clamp((t - b.tp[i] + 0.12) / 0.2);
/* While you repeat the answer, the sentence that is next stands out. */
const soft = (b, t) => (k) => { if (t < (b.tn ?? 1e9)) return 1; const now = b.tx.findIndex((x) => t < x); return now < 0 || now === k ? 1 : 0.34; };
const scene = (b, k, t, base = 0) => REELS[b.id].scenes[k](t - base, (i) => t - (b.tp[i] ?? 1e9));

function one(b, t) {                                                            // no picture or one picture with the question
  const f = b.fit, ans = t >= b.te, k = ease((t - b.te) / 0.4), h = 715 + (f.card - 715) * k;
  const card = (body, z, css, prog) => `<div class="card${prog === undefined ? '' : ' tv'}" style="${box(44, 126, 992, ans ? h : 715)}${css}">${svg(body, z)}${prog === undefined ? '<div class="tape"></div>' : `<i><b style="width:${(100 * clamp(prog)).toFixed(1)}%"></b></i>`}</div>`;
  let o = `<div class="dots k" style="${box(0, ans ? 126 + h + 4 : 846, 420, 34)}"></div>`;
  if (!b.pics && t < b.te + 0.4) o += card(asker(t, b.nr - 1, t >= b.tq && t < b.tb - 0.4), t / b.te, 'transform:rotate(-.6deg);', (t - b.tq) / (b.tb - 0.4 - b.tq));
  if (b.pics) o += card(scene(b, 0, t), t / b.dur, 'transform:rotate(.6deg);'); else if (ans) o += card(scene(b, 0, t, b.te), (t - b.te) / (b.dur - b.te), slap(t - b.te, 0.7));
  return o + (ans ? at(44, 126 + h + 43, W, `<div class="q s" style="font-size:40px">${b.q}</div><div class="rule"></div>${big(f.a, answer(b, seen(b, t), soft(b, t)))}`)
    : at(44, 884, W, `<div class="q" style="font-size:${f.q}px">${b.q}</div>${t < b.tb ? '' : chips(b, t - b.tb)}`));
}
/* The picture the voice is talking about: 1, 2 or 3, or 0 for all of them. */
const about = (b, t) => (t < b.te ? 0 : t >= b.last ? (b.pics === 2 ? b.kies : 0) : b.show[Math.max(0, b.tp.findLastIndex((x) => t >= x - 0.1))]);
const small = (b, k, t, x, y, w, h) => { const on = about(b, t), css = t < b.te ? '' : on === k + 1 ? ' on' : on ? ' off' : ''; return `<div class="card s${css}" style="${box(x, y, w, h)}${slap(k ? t - k * 0.3 : 9, [-0.7, 0.8, -0.5][k])}">${svg(scene(b, k, t), t / b.dur)}<div class="tape"></div><div class="dot">${k + 1}</div></div>`; };
const above = (b, t) => at(44, 118, 992, `<div class="q" style="font-size:${b.fit.q}px;${t < b.te ? '' : 'color:#6f6455;font-weight:650'}">${b.q}</div>`);
function two(b, t) {                                                            // choose one of two pictures
  const f = b.fit;
  return `<div class="dots k" style="${box(0, f.top + 352, 420, 34)}"></div>` + above(b, t) + small(b, 0, t, 44, f.top, 486, 358) + small(b, 1, t, 550, f.top, 486, 358)
    + at(44, f.y, W, t < b.tb ? '' : t < b.te ? chips(b, t - b.tb) : big(f.a, answer(b, seen(b, t), soft(b, t))));
}
function three(b, t) {                                                          // three pictures under each other
  const f = b.fit, X = 500, y = (k) => f.top + k * f.step;
  let o = above(b, t) + [0, 1, 2].map((k) => small(b, k, t, 44, y(k), 430, f.h)).join('');
  if (t >= b.tb && t < b.te) o += b.hint.map((x, k) => at(X, y(k) + f.h / 2 - 44, 420, `<div class="an start">${x}</div>`, inn(t - b.tb - 0.15 - k * 0.2))).join('');
  if (t >= b.te) o += f.flow ? at(X, f.top, 1040 - X, keepClear(f.top) + big(f.a, answer(b, seen(b, t)))) : [0, 1, 2].map((k) => at(X, y(k), f.w[k], big(f.a, answer(b, seen(b, t), undefined, (i) => b.show[i] === k + 1)))).join('');
  return o;
}
/* One scene on the whole width: for the pictures in the lists and to look at a drawing. In the first 50 seconds nothing of the answer is said, after that everything. */
const alone = (b, t) => `<div class="abs" style="${box(0, 0, 1080, 1080 * 620 / 860)}">${svg(REELS[b.id].scenes[b.scene](t, (i) => (t < 50 ? -1 : t - 50 - i * 1.5)))}</div>`.replace('<svg', '<svg width="100%" height="100%"');

function frame(t) {
  const b = T.beats.findLast((x) => t >= x.at - 1e-6), u = t - b.at;
  if (b.sheet) return b.sheet;
  return b.scene === undefined ? frameTop(b, u) + (b.pics < 2 ? one : b.pics === 2 ? two : three)(b, u) + turn(b, u) : alone(b, u);
}
window.show = (t) => { const h = frame(t), el = document.getElementById('f'); if (h === window.was) return false; el.innerHTML = window.was = h; return true; };
window.setup = async (timeline) => {
  T = timeline; window.was = '';
  await Promise.all(['400 20px Anton', '600 20px "Archivo Variable"', '700 20px "Archivo Variable"', '750 20px "Archivo Variable"'].map((f) => document.fonts.load(f)));
  for (const [id, code] of Object.entries(T.code || {})) new Function('reel', `${code}\n//# sourceURL=${id}.js`)((r) => { REELS[id] = r; });
  const wrong = [];
  for (const b of T.beats) if (b.parts) try { b.fit = measure(b); } catch (e) { wrong.push(e.message); }
  if (wrong.length) throw new Error(wrong.join('\n'));
  if (T.kit) T.beats = sheets();
};

/* The drawing box on a few sheets, every piece with its name: node scripts/spreken/still.mjs kit */
function sheets() {
  const el = document.getElementById('f'), special = { deur: () => ding.deur(0, 0, 1), fietser: () => ding.fietser(0, WIE.vrouw), bord2: () => ding.bord2('BALIE'), praatwolk: () => ding.praatwolk(tekst(0, 14, 'Hallo!', 44)) };
  const fit = (body) => { el.innerHTML = `<svg width="800" height="800" viewBox="-400 -400 800 800"><g>${body}</g></svg>`; const r = el.querySelector('g').getBBox(); return [r.x, r.y, r.width, r.height].map((v) => +v.toFixed(1)); };
  const cell = (name, body, x, y, w, h, view) => { const [a, b, c, d] = view || fit(body), m = view ? 0 : 14 + Math.max(c, d) * 0.06; return `<div class="abs" style="${box(x, y, w, h)}"><svg width="${w}" height="${h - 34}" style="display:block" viewBox="${a - m} ${b - m} ${c + 2 * m} ${d + 2 * m}">${view ? body : cut(body)}</svg><div style="font-size:22px;line-height:30px;text-align:center">${name}</div></div>`; };
  const page = (list, cols, w, h, view) => { const out = [], per = cols * Math.floor(1520 / h); for (let i = 0; i < list.length; i += per) out.push(list.slice(i, i + per).map(([n, b], k) => cell(n, b, 10 + (k % cols) * w, 6 + Math.floor(k / cols) * h, w - 8, h - 6, view)).join('')); return out; };
  const people = [...Object.keys(WIE).map((k) => [k, wie(k)]), ...Object.keys(ARM).map((a) => [`arm: ${a}`, wie('man3', { arm: a })]), ['legs: sit', wie('vrouw3', { legs: 'sit', arm: 'hou' })], ['legs: hurk', wie('man2', { legs: 'hurk', arm: 'hou' })], ['loop: t', wie('vrouw', { loop: 0.25 })], ['ren: t', wie('man', { ren: 0, arm: 'hou' })], ['rug: 1', wie('vrouw', { rug: 1, rugzak: C.red })], ['jas sjaal muts want', wie('vrouw2', { jas: C.red, sjaal: C.yellow, hoed: 'muts', kleur: C.blue, want: C.blue })], ['schort kok', wie('man', { schort: C.paper, hoed: 'kok' })], ['das bril', wie('man2', { das: C.red, bril: 1, shirt: C.navy })], ['witte jas', wie('vrouw3', { jas: '#fff' })], ['rok lach', wie('vrouw', { rok: C.navy, mouth: 'lach' })], ['sad brow: 1', wie('jongen', { mouth: 'sad', brow: 1 })], ['pet rugzak vast', wie('man3', { hoed: 'pet', rugzak: C.red, arm: 'geef', vast: ding.pakje() })]];
  const things = Object.keys(ding).filter((k) => !['pijl'].includes(k)).map((k) => [k, (special[k] || ding[k])()]);
  const places = Object.keys(decor).filter((k) => k !== 'schap').map((k) => [k, decor[k](k === 'vel' ? undefined : 0)]);
  return [...page(people, 7, 152, 250), ...page(things, 7, 152, 150), ...page(places, 3, 354, 294, [0, 0, 860, 620])].map((sheet, i) => ({ sheet, at: i }));
}
