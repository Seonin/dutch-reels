// Bring a flat word drawing to life. prepare() sorts the parts of a drawing once; picture() draws it for time t.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 3;
const back = (x) => { x = clamp(x); return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
const F2 = (x) => +x.toFixed(2);

function prepare(svg) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  el.setAttribute('viewBox', '0 0 400 250'); el.style.cssText = 'position:absolute;left:0;top:0;width:400px;height:250px;visibility:hidden';
  el.innerHTML = svg; document.body.append(el);
  let bunting = 0;
  const parts = [...el.children].map((n, i) => {
    const r = n.getBoundingClientRect(), h = n.outerHTML.replace(/ xmlns="[^"]+"/, ''), a = (k) => n.getAttribute(k);
    const p = { i, h, x: r.left, y: r.top, w: r.width, k: r.height, kind: '', cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    const area = (Math.min(400, r.right) - Math.max(0, r.left)) * (Math.min(250, r.bottom) - Math.max(0, r.top));
    if (n.tagName === 'path' && a('d').startsWith('M0,20 Q50,50')) { bunting = 8; p.kind = 'bg'; }
    else if (bunting > 0) { bunting--; p.kind = 'bg'; }
    else if (p.w >= 380 || area > 38000 && !a('stroke-width')) p.kind = 'bg';
    else if (n.tagName === 'circle' && +a('r') >= 90) p.kind = 'spot';
    else if (n.tagName === 'line' && a('stroke') === '#4a8fc7') p.kind = 'rain';
    else if (n.tagName === 'circle' && a('r') === '4' && a('fill') === '#ffffff') p.kind = 'snow';
    else if (n.tagName === 'line' && a('stroke') === '#e8a630') p.kind = 'ray';
    else if (n.tagName === 'g' && /c-6,-8 6,-12 0,-20/.test(h)) p.kind = 'steam';
    else if (n.tagName === 'g' && h.includes('<polyline')) { p.kind = 'man'; p.who = a('transform'); }
    return p;
  });
  el.remove();
  for (const k of ['rain', 'snow']) if (parts.filter((p) => p.kind === k).length < 8) parts.forEach((p) => { if (p.kind === k) p.kind = ''; });
  const inside = (p, g, m) => p.cx > g.x0 - m && p.cx < g.x1 + m && p.cy > g.y0 - m && p.cy < g.y1 + m;
  const grow = (g, p) => { g.x0 = Math.min(g.x0, p.x); g.y0 = Math.min(g.y0, p.y); g.x1 = Math.max(g.x1, p.x + p.w); g.y1 = Math.max(g.y1, p.y + p.k); g.n.push(p); p.g = g; };
  const fresh = (p, kind) => { const g = { kind, x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, n: [] }; grow(g, p); return g; };
  const groups = [], men = {};
  for (const p of parts) if (p.kind === 'man') { if (men[p.who]) grow(men[p.who], p); else groups.push(men[p.who] = fresh(p, 'man')); }
  // small things that touch a person belong to that person
  for (const p of parts) if (!p.kind) { const g = groups.find((g) => g.kind === 'man' && inside(p, g, 6) && p.w * p.k < 0.3 * (g.x1 - g.x0) * (g.y1 - g.y0)); if (g) { p.g = g; g.n.push(p); } }
  // everything else: parts that touch each other form one thing
  for (const p of parts) if (!p.kind && !p.g) {
    const hit = groups.filter((g) => g.kind === 'thing' && p.x < g.x1 + 1 && p.x + p.w > g.x0 - 1 && p.y < g.y1 + 1 && p.y + p.k > g.y0 - 1);
    if (!hit.length) { groups.push(fresh(p, 'thing')); continue; }
    grow(hit[0], p);
    for (const g of hit.slice(1)) { g.n.forEach((q) => grow(hit[0], q)); groups.splice(groups.indexOf(g), 1); }
  }
  const spot = parts.some((p) => p.kind === 'spot'), things = groups.filter((g) => g.kind === 'thing');
  const size = (g) => (g.x1 - g.x0) * (g.y1 - g.y0), main = spot && !groups.some((g) => g.kind === 'man') ? things.toSorted((a, b) => size(b) - size(a))[0] : null;
  let n = 0;
  for (const g of things) { const free = Math.max(g.x1 - g.x0, g.y1 - g.y0) < 78 && g.y1 < 205; g.kind = g === main ? 'main' : free ? 'extra' : 'still'; if (free && g !== main) g.o = n++; }
  things.filter((g) => g.kind === 'extra').forEach((g) => { g.d = 0.55 + g.o * Math.min(0.16, 0.9 / n); });
  groups.filter((g) => g.kind === 'man').forEach((g, i) => { g.o = i; });
  const suns = parts.filter((p) => p.h.includes('fill="#f6c445"'));
  for (const p of parts) if (p.kind === 'ray') p.sun = suns.toSorted((a, b) => Math.hypot(a.cx - p.cx, a.cy - p.cy) - Math.hypot(b.cx - p.cx, b.cy - p.cy))[0];
  const span = (k) => { const q = parts.filter((p) => p.kind === k); return q.length && { y0: Math.min(...q.map((p) => p.y)), len: Math.max(...q.map((p) => p.y)) - Math.min(...q.map((p) => p.y)) + 24 }; };
  return { parts, rain: span('rain'), snow: span('snow') };
}

const about = (x, y, r, s, dy = 0) => `translate(${F2(x)} ${F2(y + dy)}) rotate(${F2(r)}) scale(${F2(s * 1000) / 1000}) translate(${F2(-x)} ${F2(-y)})`;
/* hop: seconds since the last spoken line began. calm: a still picture for small uses. */
function picture(c, t, hop = 9, calm = false) {
  const jump = hop > 0 && hop < 0.5 ? Math.sin((hop / 0.5) * Math.PI) : 0;
  const move = (g) => {
    if (calm || !g) return '';
    const cx = (g.x0 + g.x1) / 2;
    if (g.kind === 'man') return about(cx, g.y1, 1.1 * Math.sin(t * 2.1 + g.o * 2.4), 1, -5 * jump);
    if (g.kind === 'main') return g.y1 > 205 ? about(cx, g.y1, 0, 1 + 0.008 * Math.sin(t * 2) + 0.04 * jump) : about(cx, (g.y0 + g.y1) / 2, 1.6 * Math.sin(t * 1.7), 1 + 0.06 * jump);
    if (g.kind === 'extra') return about(cx, (g.y0 + g.y1) / 2, 0, Math.max(0.01, back((t - g.d) / 0.4)) * (1 + 0.05 * Math.sin(t * 3 + g.o)), 1.5 * Math.sin(t * 2 + g.o * 1.7));
    return '';
  };
  let bg = '', fg = '', top = '', fall = '';
  for (const p of c.parts) {
    if (p.kind === 'bg' || p.kind === 'spot') { if (fg) fg += p.h; else bg += p.h; }
    else if (p.kind === 'ray' && p.sun && !calm) fg += `<g transform="rotate(${F2(t * 9)} ${F2(p.sun.cx)} ${F2(p.sun.cy)})">${p.h}</g>`;
    else if (p.kind === 'steam') top += calm ? p.h : `<g transform="translate(${F2(1.5 * Math.sin(t * 2))} ${F2(-6 * ((t * 0.45) % 1))})" opacity="${F2(1 - Math.abs(((t * 0.45) % 1) * 2 - 1) ** 3)}">${p.h}</g>`;
    else if (p.kind === 'rain' || p.kind === 'snow') {
      const s = c[p.kind], at = p.y - s.y0, to = calm ? at : (at + t * (p.kind === 'rain' ? 150 : 26 + (p.i % 3) * 5)) % s.len, dy = to - at, edge = clamp(Math.min(to, s.len - to) / 9);
      fall += `<g transform="translate(${F2(p.kind === 'rain' ? -dy * 0.375 : 5 * Math.sin(t * 1.4 + p.i))} ${F2(dy)})" opacity="${calm ? 1 : F2(edge)}">${p.h}</g>`;
    } else { const m = move(p.g); fg += m ? `<g transform="${m}">${p.h}</g>` : p.h; }
  }
  return `<svg viewBox="0 0 400 250"><g transform="${calm ? '' : about(200, 125, 0, 1 + 0.03 * clamp(t / 10))}">${bg}<g filter="url(#cut)">${fg}</g>${top}${fall}</g></svg>`;
}
