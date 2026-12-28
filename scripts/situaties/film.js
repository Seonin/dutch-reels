// The layouts of the reels: intro, section title, word, practice, story and ending. All 1080x1530.
let T, C, FIT = {};
const words = (s) => s.replace(/\*(.+?)\*/g, '<b class="u">$1</b>').replace(/\[(.+?)\]/g, '<b class="g">$1</b>').replace(/\{(.+?)\}/g, '<b class="o">$1</b>');
const fade = (dt) => `opacity:${clamp((dt + 0.1) / 0.25).toFixed(3)};`;
const pop = (dt, r = 0) => `opacity:${clamp(dt / 0.1).toFixed(3)};transform:rotate(${r}deg) scale(${(0.6 + 0.4 * back(dt / 0.4)).toFixed(4)});`;
const at = (x, y, w, h) => `left:${x}px;top:${y}px;width:${w}px;${h ? `height:${h}px;` : ''}`;
const card = (name, pos, r, o = {}) => `<div class="card ${o.cls || ''}" style="${pos}transform:rotate(${r}deg);${o.style || ''}">${picture(C[name], o.t ?? 0, o.hop ?? 9, o.calm)}${o.cls === 'xs' ? '' : '<div class="tape"></div>'}</div>`;
const small = (name, x, y, w, r, dt, o = {}) => `<div style="${at(x, y, w, w * 0.625 + 6)}${pop(dt)}">${card(name, at(0, 0, w, w * 0.625 + 6) + 'position:absolute;', r, { cls: 's', ...o })}</div>`;
const bar = (p, text = 'Uw beurt') => `<div class="bar"><em>${text}</em><i><b style="width:${(100 * clamp(p)).toFixed(1)}%"></b></i></div>`;
/* Font size so that a line fits in the width. Measured once. */
const fit = (text, font, size, max) => { const k = text + size; if (!FIT[k]) { const c = document.createElement('canvas').getContext('2d'); c.font = `${font.replace('SIZE', size)}`; FIT[k] = Math.min(size, Math.floor((size * max) / c.measureText(text).width)); } return FIT[k]; };

const LAYOUT = {
  woord(b, u, s) {
    const r = b.nr % 2 ? -0.8 : 0.7, last = s.length - 1, big = fit(b.big, '400 SIZEpx Anton', 148, 830), hop = Math.min(...s.slice(1).filter((x) => x > 0), 9);
    return card(b.card, at(78, 80, 948, 602), r, { t: u, hop })
      + (b.small ? `<div class="small" style="${fade(u)}">${b.small}</div>` : '')
      + (u < 0.35 ? '' : `<div class="tag" style="font-size:${big}px;top:${b.small ? 790 : 730}px;transform-origin:0 60%;${pop(u - 0.35, -r * 1.4)}">${b.big}</div>`)
      + `<div class="zin" style="top:${b.small ? 1038 : 990}px">${b.s.map((x, i) => `<span style="${fade(s[1 + i])}">${words(x)}</span>`).join('')}</div>`
      + `<div class="extra" style="${fade(s[last])}"><small>${b.label}</small>${words(b.x)}</div>`;
  },
  intro(b, u, s) {
    const f = Math.min(...b.head.filter(Boolean).map((x) => fit(x.toUpperCase(), '400 SIZEpx Anton', 160, 860)));
    return card(b.card, at(66, 80, 948, 602), -0.8, { t: u, hop: s[1] })
      + `<div class="big" style="left:50px;top:740px;font-size:${f}px;"><div style="${fade(u)}">${b.head[0]}</div><div style="color:#e55317;${fade(u - 0.3)}">${b.head[1]}</div></div>`
      + `<div class="tag" style="font-size:84px;top:${(b.head[0] ? 800 : 780) + f * 1.12 * b.head.filter(Boolean).length}px;transform-origin:0 60%;${pop(s[1], -1.5)}">${b.count} WOORDEN</div>`;
  },
  kaart(b, u) {
    const f = fit(b.title.toUpperCase(), '400 SIZEpx Anton', 150, 800), n = b.cards.length;
    return `<div class="tag" style="left:0;right:0;margin:auto;width:max-content;top:330px;font-size:${f}px;text-transform:uppercase;${pop(u - 0.1, -1.5)}">${b.title}</div>`
      + b.cards.map((c, i) => small(c, n === 3 && i === 2 ? 325 : 95 + (i % 2) * 460, 640 + Math.floor(i / 2) * 330, 430, [-1.2, 1, 0.9, -1][i], u - 0.35 - i * 0.18, { t: u })).join('');
  },
  oefenen(b, u, s) {
    const [q] = b.ts, end = b.ts[1][0] - 0.25, n = b.cards.length;
    return `<div class="big" style="left:50px;top:74px;font-size:112px;${fade(u)}">Weet u <span style="color:#e55317">het nog?</span></div>`
      + b.cards.map((c, i) => { const x = 50 + (i % 2) * 436, y = 278 + Math.floor(i / 2) * 480, on = s[1 + i] > -0.05, f = fit(c, "700 SIZEpx 'Archivo Variable'", 42, 360);
        return small(c, x, y, 414, [-0.9, 0.8, 0.7, -0.8][i], u - 0.1 - i * 0.12, { t: u, hop: s[1 + i] })
          + (on ? `<div style="${at(x, y + 284, 414)}display:flex;justify-content:center;${pop(s[1 + i])}"><div class="lab" style="font-size:${f}px">${c.replace(/^(de|het) /, '<b style="color:#d1470f">$1</b> ')}</div></div>` : `<div style="${at(x + 60, y + 294, 294, 58)}border:4px dashed #2b211c55;${fade(u - 0.6)}"></div>`); }).join('')
      + (u >= q[1] && u < end ? bar((end - u) / (end - q[1])) : '');
  },
  verhaal(b, u, s) {
    const q = b.ts[0], end = b.ts[1][0] - 0.3;
    return b.cards.map((c, i) => { const y = 74 + i * 440, on = s[1 + i] > -0.05;
      return small(c, 50, y, 480, [-0.9, 0.8, -0.7][i], u - 0.1 - i * 0.25, { t: u, hop: s[1 + i] })
        + `<div style="${at(570, y + 24, 460)}${fade(u - 0.5 - i * 0.25)}"><span class="step ${on ? 'on' : ''}">${['Eerst', 'Daarna', 'Tot slot'][i]}</span><div style="margin-top:26px;width:${i === 2 ? 350 : 440}px;font-size:46px;line-height:1.28;text-wrap:balance;${fade(s[1 + i])}">${b.lines[i]}</div></div>`; }).join('')
      + (u >= q[1] && u < end ? bar((end - u) / (end - q[1])) : '');
  },
  einde(b, u, s) {
    const cols = 6, w = 158, n = b.cards.length, rows = Math.ceil(n / cols), h = 116, done = s[2] > -0.05, end = b.ts[2][0] - 0.2;
    return `<div style="inset:0;opacity:${done ? 0.28 : 1}">` + b.cards.map((c, i) => { const dt = u - 0.1 - i * 0.05; return dt < 0 ? '' : `<div style="position:absolute;${at(50 + (i % cols) * (w + 6), 110 + Math.floor(i / cols) * h, w, 107)}${pop(dt)}">${card(c, 'position:absolute;inset:0;', 0, { cls: 'xs', calm: true })}</div>`; }).join('') + '</div>'
      + `<div class="zin" style="top:${170 + rows * h}px;font-size:70px;line-height:1.24;${fade(s[1])}${done ? 'opacity:.28;' : ''}">${b.ask}</div>`
      + (u >= b.ts[1][1] && u < end ? bar((end - u) / (end - b.ts[1][1])) : '')
      + (done ? `<div class="tag" style="left:0;right:0;margin:auto;width:max-content;top:300px;font-size:170px;background:#2b211c;color:#eae1ca;text-transform:uppercase;${pop(s[2], -2)}">Veel succes!</div>` : '');
  },
};
function frame(t) { const b = T.beats.findLast((x) => t >= x.at - 1e-6), u = t - b.at; return LAYOUT[b.type](b, u, b.ts.map((x) => u - x[0])); }
window.show = (t) => { const h = frame(t), el = document.getElementById('f'); if (h === window.was) return false; el.innerHTML = window.was = h; return true; };
window.setup = async (timeline) => { T = timeline; window.was = ''; await Promise.all(['400 20px Anton', '700 20px "Archivo Variable"'].map((f) => document.fonts.load(f))); C = Object.fromEntries(Object.entries(CARDS[T.deck]).map(([k, v]) => [k, prepare(v)])); };
