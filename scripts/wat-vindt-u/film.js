// frame(t) draws the whole picture for time t. L picks the layout: 'port' for the reels (1080x1530), 'land' for the film (1920x1080).
let T, L;
const box = (x, y, w, h) => `left:${x}px;top:${y}px;width:${w}px;${h ? `height:${h}px;` : ''}`;
const LAY = {
  port: { w: 1080, h: 1530, card: [44, 126, 992, 715], topic: [44, 28], badge: 'right:44px;top:28px', col: [44, 884, 864], q: 52, qs: 40, a: 60, title: 140, bar: [44, 1410, 800], cap: [44, 1300, 850], capSize: 46, dots: [[780, 0, 300, 100, ''], [0, 846, 420, 34, 'k']] },
  land: { w: 1920, h: 1080, card: [90, 168, 1010, 728], topic: [90, 56], badge: 'right:90px;top:56px', col: [1160, 178, 680], q: 54, qs: 40, a: 58, title: 168, bar: [90, 958, 1010], cap: [90, 946, 1740], capSize: 48, dots: [[1600, 0, 320, 150, ''], [0, 902, 460, 40, 'k']] },
};
const inn = (dt, d = 0.35) => `opacity:${clamp(dt / (d * 0.6)).toFixed(3)};transform:translateY(${(22 * (1 - ease(dt / d))).toFixed(2)}px)`;
const slap = (dt, r) => `transform:rotate(${(r - 5 * (1 - ease(dt / 0.4))).toFixed(3)}deg) scale(${(1 + 0.13 * (1 - ease(dt / 0.4))).toFixed(4)});opacity:${clamp(dt / 0.12).toFixed(3)}`;
const mark = (s) => s.replace(/\*(.+?)\*/g, '<span class="v">$1</span>').replace(/_(.+?)_/g, '<span class="u">$1</span>');
const badge = (t, full) => `<div class="badge an ${full ? 'f' : 'o'}" style="${LAY[L].badge}">${t}</div>`;
const svg = (body, z = 0) => `<svg viewBox="0 0 860 620" preserveAspectRatio="xMidYMid slice"><g transform="translate(430 310) scale(${(1 + 0.035 * clamp(z)).toFixed(4)}) translate(-430 -310)">${body}</g></svg>`;
const card = (body, z, style, prog) => `<div class="card${prog === undefined ? '' : ' tv'}" style="${box(...LAY[L].card)}${style}">${svg(body, z)}${prog === undefined ? '<div class="tape"></div>' : `<i><b style="width:${(100 * clamp(prog)).toFixed(1)}%"></b></i>`}</div>`;
const col = (html) => `<div class="col" style="${box(...LAY[L].col)}">${html}</div>`;
const dots = () => LAY[L].dots.map(([x, y, w, h, k]) => `<div class="dots ${k}" style="${box(x, y, w, h)}"></div>`).join('');
const caption = (b, t) => { const c = LAY[L], k = b.ts.findLastIndex((x) => t >= x[0] - 0.1); return k < 0 ? '' : `<div class="cap" style="${box(...c.cap)}font-size:${c.capSize}px;${L === 'land' ? 'text-align:center' : ''}">${b.say[k]}</div>`; };
const topic = (html) => `<div class="topic an" style="left:${LAY[L].topic[0]}px;top:${LAY[L].topic[1]}px">${html}</div>`;

function vraag(b, t) {
  const c = LAY[L], n = b.nr - 1, ans = t >= b.te;
  let o = topic(`<span class="nr">${b.nr}</span>${b.title}`);
  o += badge(t < b.tb ? 'Luister' : t < b.te ? 'Uw beurt' : t < b.tn ? 'Modelantwoord' : 'Nu u!', (t >= b.tb && !ans) || t >= b.tn);
  if (t < b.te + 0.4) o += card(asker(t, n, t >= b.tq && t < b.tb - 0.4), t / b.te, 'transform:rotate(-.6deg);', (t - b.tq) / (b.tb - 0.4 - b.tq));
  if (ans) o += card(SCENES[b.scene](t - b.te, (i) => t - (b.tp[i] ?? 1e9)), (t - b.te) / (b.dur - b.te), slap(t - b.te, 0.7));
  if (!ans) {
    const chips = b.hint || ['Ik vind …', 'want …'];
    o += col(`<div class="q" style="font-size:${c.q}px">${b.q}</div>` + (t < b.tb ? '' : chips.map((x, i) => `<div class="chip" style="${inn(t - b.tb - 0.15 - i * 0.2)}">${x}</div>`).join('')));
    if (t >= b.tb) o += `<div class="bar an" style="${box(...c.bar)}"><em>Uw beurt</em><i><b style="width:${(100 * (t - b.tb) / (b.te - b.tb)).toFixed(1)}%"></b></i><strong>${Math.max(1, Math.ceil(b.te - t - 0.02))}</strong></div>`;
  } else {
    const parts = b.a.split('|');
    o += col(`<div class="q s" style="font-size:${c.qs}px">${b.q}</div><div class="rule"></div><div class="a" style="font-size:${c.a}px">${parts.map((x, i) => `<span style="opacity:${clamp((t - b.tp[i] + 0.12) / 0.2).toFixed(3)}">${mark(x)}</span>`).join(' ')}</div>`);
    if (t >= b.tn) o += `<div class="bar an" style="${box(...c.bar)}"><em>Zeg het na</em><i><b style="width:${(100 * clamp((t - b.tn) / (b.tx - b.tn))).toFixed(1)}%"></b></i></div>`;
  }
  return o;
}

const big = (a, b2, c, dt) => `<div class="an" style="font-size:${LAY[L].title}px;line-height:1.1">${a}</div>` + (b2 ? `<div class="an" style="font-size:${LAY[L].title}px;line-height:1.1;color:#e55317;${inn(dt)}">${b2}</div>` : '') + (c ? `<div class="lab an" style="font-size:46px;margin-top:16px">${c}</div>` : '');
function intro(b, t) {
  const s = b.ts.map((x) => t - x[0]), k = b.ts.findLastIndex((x) => t >= x[0]);
  const talk = k === 0 || k === 3 ? t < b.ts[k][1] : false;
  let art = asker(t, 1, talk, talk && k === 0);
  art += pop(s[1], 660, 130, bubble(300, 110, -30, txt(0, 20, 'Niet leuk.', 54, INK, 'Archivo Variable')), 1, -2);
  art += pop(s[2] - 0.6, 690, 300, rect(-130, -50, 260, 100, C.paper, 16, `stroke="${INK}" stroke-width="5" stroke-dasharray="16 12"`) + txt(0, 20, 'want …?', 54, C.orange, 'Archivo Variable'), 1, 3);
  return card(art, t / b.dur, 'transform:rotate(-.8deg);', t / b.dur) + col(big('Wat vindt&nbsp;u?', 'Waarom?', 'Examen <span style="color:#ff8a55">Spreken A2</span>', s[3] - 1.9)) + caption(b, t);
}
function deel(b, t) {
  const s = b.ts.map((x) => t - x[0]), z = L === 'land' ? 60 : 52;
  const row = (dt, nr, name, tiles) => `<div style="${inn(dt)}"><div style="display:inline-block" class="lab an">${nr} · ${name}</div><div class="row" style="font-size:${z}px">${tiles}</div></div>`;
  return topic('<span class="nr">Uitleg</span>Mening en reden') + card(SCENES.park(t), t / b.dur, 'transform:rotate(.6deg);')
    + col(row(s[1], 1, 'Mening', '<span class="tile o">Ik vind</span><span class="tile">het</span><span class="tile">mooi,</span>') + row(s[2], 2, 'Reden', '<span class="tile y">want</span><span class="tile">het is rustig.</span>')) + caption(b, t);
}
function omdat(b, t) {
  const s = b.ts.map((x) => t - x[0]), k = L === 'land' ? 1.6 : 1.18, H = 104, gap = 16, move = ease((s[2] - 1.1) / 0.8);
  const line = (words, dt) => { let x = 0; return `<div style="position:relative;height:${H + 40}px;${inn(dt)}">` + words.map(([w, wd, cls, x1]) => { const h = `<span class="tile ${cls}" style="position:absolute;left:${x1 === undefined ? x : x1}px;top:${cls === 'o' && x1 !== undefined ? -46 * Math.sin(Math.PI * move) : 0}px;width:${wd}px;height:${H}px;padding:0;text-align:center;line-height:${H - 4}px;font-size:56px">${w}</span>`; x += wd + gap; return h; }).join('') + '</div>'; };
  const from = 230 + 130 + gap * 2, end = 230 + 130 + 210 + gap * 3, slot = 100 + gap;
  const row2 = [['omdat', 230, 'y', 0], ['het', 130, '', 246], ['rustig', 210, '', from + slot * (1 - move)], ['is', 100, 'o', from + (end - from) * move]];
  const lab = (x) => `<div style="margin-bottom:18px"><span class="lab an" style="font-size:44px">${x}</span></div>`;
  return topic('<span class="nr">Uitleg</span>Want of omdat?') + `<div class="abs" style="left:${L === 'land' ? 250 : 60}px;top:${L === 'land' ? 180 : 210}px;transform-origin:0 0;transform:scale(${k});width:800px">`
    + `<div>${lab('Want: gewone zin')}</div>` + line([['want', 190, 'y'], ['het', 130, ''], ['is', 100, 'o'], ['rustig', 210, '']], 1)
    + `<div style="margin-top:${L === 'land' ? 0 : 70}px;${inn(s[2] + 0.1)}">${lab('Omdat: werkwoord naar het einde')}</div>` + line(row2, s[2] - 0.3) + '</div>' + caption(b, t);
}
function woorden(b, t) {
  const land = L === 'land', W = land ? 540 : 486, Hh = land ? 330 : 246, G = 20;
  const cells = ['leuk', 'mooi', 'lekker', 'spannend', 'vervelend', 'saai'].map((w, i) => { const dt = t - b.ts[i + 1][0], c = i % (land ? 3 : 2), r = Math.floor(i / (land ? 3 : 2)), on = dt >= -0.05;
    return `<div class="abs" style="${box((land ? 130 : 44) + c * (W + G), (land ? 180 : 126) + r * (Hh + G), W, Hh)}background:${on ? '#fbf8ee' : '#fbf8ee55'};box-shadow:${on ? '0 5px 14px #2b211c33' : 'none'};transform:rotate(${[-0.7, 0.6, 0.5, -0.5, -0.4, 0.7][i]}deg)">` + (on ? `<div style="transform:scale(${(0.8 + 0.2 * back((dt + 0.05) / 0.35)).toFixed(3)});height:100%"><svg style="position:absolute;left:${land ? 30 : 14}px;top:${Hh / 2 - 90}px" width="180" height="180" viewBox="-90 -90 180 180">${face(w)}</svg><div class="an" style="position:absolute;left:${land ? 226 : 200}px;top:${Hh / 2 - 42}px;font-size:${land ? 72 : 61}px;text-transform:none">${w}</div></div>` : '') + '</div>'; }).join('');
  return topic('<span class="nr">Uitleg</span>Uw mening') + cells + caption(b, t);
}
function einde(b, t) {
  const s = b.ts.map((x) => t - x[0]), z = L === 'land' ? 58 : 60;
  return topic('Wat vindt u? Waarom?') + card(SCENES.weer(t, (i) => (i < 2 ? 1 + t : t - 1)), t / b.dur, 'transform:rotate(.6deg);')
    + col(`<div class="row" style="font-size:${z}px;flex-wrap:wrap"><span class="tile o" style="${inn(s[0])}">mening</span><span class="tile y" style="${inn(s[0] - 0.8)}">want</span><span class="tile" style="${inn(s[0] - 1.5)}">reden</span></div>` + `<div style="${inn(s[2] - 0.9)}">${big('Nu u!', '', 'Geef hardop antwoord')}</div>`) + caption(b, t);
}
function frame(t) {
  const b = T.beats.findLast((x) => t >= x.at - 1e-6), u = t - b.at;
  return dots() + (b.q ? vraag(b, u) : b.type === 'intro' ? intro(b, u) : b.type === 'einde' ? einde(b, u) : b.board === 'omdat' ? omdat(b, u) : b.board === 'woorden' ? woorden(b, u) : deel(b, u));
}
window.show = (t) => { const h = frame(t), el = document.getElementById('f'); if (h === window.was) return false; el.innerHTML = window.was = h; return true; };
window.setup = async (timeline, layout) => { T = timeline; L = layout; window.was = ''; await Promise.all(['400 20px Anton', '700 20px "Archivo Variable"'].map((f) => document.fonts.load(f))); };
