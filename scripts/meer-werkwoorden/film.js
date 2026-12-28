// One word per reel, in the layout of the older word reels: picture, verb, sentence, perfectum.
const words = (s) => s.replace(/\*(.+?)\*/g, '<b style="font-weight:inherit" class="u">$1</b>').replace(/\[(.+?)\]/g, '<b style="font-weight:inherit" class="g">$1</b>');
const fade = (dt) => `opacity:${clamp((dt + 0.1) / 0.25).toFixed(3)}`;
function frame(t) {
  const b = T.beats.findLast((x) => t >= x.at - 1e-6), u = t - b.at, s = b.ts.map((x) => u - x[0]), r = b.nr % 2 ? -0.8 : 0.7, last = s.length - 1;
  return `<div class="card" style="left:78px;top:80px;width:948px;height:602px;transform:rotate(${r}deg)"><svg viewBox="0 0 860 537" preserveAspectRatio="xMidYMid slice">${SCENES[b.scene](u, (i) => s[i] ?? -1)}</svg><div class="tape"></div></div>`
    + (b.small ? `<div class="small" style="${fade(u)}">${b.small}</div>` : '')
    + (u < 0.35 ? '' : `<div class="verb" style="top:${b.small ? 790 : 730}px;transform-origin:0 60%;transform:rotate(${-r * 1.4}deg) scale(${(0.5 + 0.5 * back((u - 0.35) / 0.4)).toFixed(4)});opacity:${clamp((u - 0.35) / 0.1).toFixed(3)}">${b.big}</div>`)
    + `<div class="zin" style="top:${b.small ? 1038 : 990}px">${b.s.map((x, i) => `<span style="${fade(s[1 + i])}">${words(x)}</span>`).join('')}</div>`
    + `<div class="perf" style="${fade(s[last])}"><small>PERFECTUM</small>${words(b.p)}</div>`;
}
window.show = (t) => { const h = frame(t), el = document.getElementById('f'); if (h === window.was) return false; el.innerHTML = window.was = h; return true; };
window.setup = async (timeline, layout) => { T = timeline; L = layout; window.was = ''; await Promise.all(['400 20px Anton', '650 20px "Archivo Variable"'].map((f) => document.fonts.load(f))); };
