// What all steps of this deck share: the reel files, the timeline, the drawing code, and the queue that keeps the computer usable.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { promisify } from 'node:util';
import vm from 'node:vm';
export const run = promisify(execFile);
export const DECK = 'spreken', FF = process.env.FFMPEG || 'ffmpeg';
export const HERE = new URL('./', import.meta.url).pathname, ROOT = new URL('../../', import.meta.url).pathname;
export const WORK = process.env.WORK || `${HERE}work`, CLIPS = `${ROOT}public/v1`;
export const SECTIONS = ['Over uzelf', 'Eén plaatje', 'Kies een plaatje', 'Drie plaatjes'];
export const TURN = 12;                                                        // seconds to answer, as in the other exam decks

/* ---- The reel files. They are run together with the drawing code, so a mistake in a scene shows up here, without a browser. ---- */
const ART = ['../wat-vindt-u/art.js', '../meer-werkwoorden/scenes.js', 'kit.js'];
const code = (f) => readFileSync(`${HERE}${f}`, 'utf8');
const world = vm.createContext({});
for (const f of ART) vm.runInContext(code(f), world, { filename: f });
export const IDS = readdirSync(`${HERE}reels`).filter((f) => /^spreken-\d\d\.js$/.test(f)).map((f) => f.slice(0, -3)).sort();
export const plain = (t) => t.replace(/[*_]/g, '');
export function read(id) {
  const file = `${HERE}reels/${id}.js`, src = readFileSync(file, 'utf8'); let r;
  world.reel = (x) => { r = x; };
  vm.runInContext(`((reel) => {${src}\n})(reel)`, world, { filename: file });
  const parts = r.a.split('|').map((x) => x.trim()), sent = [[]];
  parts.forEach((x, i) => { sent.at(-1).push(i); if (/[.!?]$/.test(plain(x)) && i < parts.length - 1) sent.push([]); });
  const show = r.show || parts.map(() => (r.pics === 2 ? r.kies : 0));
  return { ...r, id, nr: +id.slice(-2), src, parts, sent, show, hint: r.hint || [], section: SECTIONS[r.pics], text: plain(parts.join(' ')) };
}
/* One scene as SVG: nothing said yet, or everything. */
export const draw = (r, k, said) => r.scenes[k](said ? 60 : 2, (i) => (said ? 10 - i * 1.5 : -1));
/* Everything a clip is made from, as one short code: when it changes, the clip has to be made again. A new thing in the drawing box changes nothing for the reels that do not use it. */
export const stamp = (r) => createHash('sha1').update([r.src, ...['film.js', 'film.html', 'voice.mjs', '../wat-vindt-u/art.js'].map(code),
  ...r.scenes.flatMap((s) => [1, 7.3, 18, 40].map((t) => s(t, (i) => t - 5 - i * 6)))].join('\0')).digest('hex').slice(0, 12);

/* ---- The timeline of a reel. voice: { q, s } with the length of the question and of every sentence, and where the parts begin in it. ---- */
const up = (t) => +(Math.ceil(t / 0.08 - 1e-6) * 0.08).toFixed(2);
export function timeline(r, voice) {
  const b = { id: r.id, nr: r.nr, title: r.title, q: r.q, parts: r.parts, sent: r.sent, pics: r.pics, kies: r.kies, show: r.show, hint: r.hint, at: 0 };
  b.tq = 0.4; b.tb = up(b.tq + voice.q.dur + 0.4); b.te = +(b.tb + TURN + 0.04).toFixed(2);
  let u = b.te + 0.72; b.ts = []; b.tp = [];
  for (const s of voice.s) { b.ts.push(u); b.tp.push(...s.starts.map((x) => u + x)); u += s.dur + 0.36; }
  b.last = u - 0.1;
  if (r.pics < 3) {                                                             // now you: say it again, one sentence after the other
    b.tn = up(b.last + 0.3); let v = b.tn; b.tx = voice.s.map((s) => (v += s.dur * 1.12 + 0.55));
    b.dur = up(v + 0.5);
  } else b.dur = up(b.last + 2.4);                                              // three pictures: the whole answer stays a moment, as in Drie plaatjes
  return b;
}
/* A good guess of the voice, to look at a reel before it has one. Ronnie says about eleven characters in a second. */
export const guess = (r) => ({ q: { dur: r.q.length / 11 }, s: r.sent.map((p) => { const len = p.map((i) => plain(r.parts[i]).length + 1), all = len.reduce((x, y) => x + y); return { dur: all / 11, starts: p.map((_, k) => len.slice(0, k).reduce((x, y) => x + y, 0) / 11) }; }) });
/* Each scene on its own, on times that no reel reaches: for the lists and for looking at a drawing. */
export const scenes = (r, at = 1000) => r.scenes.map((_, k) => ({ id: r.id, scene: k, at: at + k * 100 }));

/* ---- The browser and the queue ---- */
const CHROME = process.env.CHROME || ['/opt/pw-browsers/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
export async function film(out, beats, args = [], more = {}, workers = 2) {
  mkdirSync(out, { recursive: true });
  const reels = [...new Set(beats.map((b) => b.id).filter(Boolean))];
  writeFileSync(`${out}/timeline.json`, JSON.stringify({ film: DECK, dur: beats[0]?.dur || 0, beats, code: Object.fromEntries(reels.map((id) => [id, code(`reels/${id}.js`)])), ...more }));
  await run('node', [`${HERE}../wat-vindt-u/render.mjs`, out, 'port', ...args], { env: { ...process.env, ...(CHROME && { CHROME }), WORKERS: workers }, maxBuffer: 1 << 26 })
    .catch((e) => { throw new Error((e.stderr.match(/Error: ([\s\S]+?)(?=\n\s+at |\n\n|$)/) || [0, e.stderr])[1].replace(/^Error: /, '')); });
}
/* At most n programs at the same time do this kind of work, for everybody who works on this computer. */
export async function queue(name, n, work) {
  const dir = `${WORK}/queue`; mkdirSync(dir, { recursive: true });
  const alive = (f) => { try { process.kill(+readFileSync(f, 'utf8'), 0); return true; } catch (e) { return e.code === 'EPERM'; } };
  for (;;) {
    for (let i = 0; i < n; i++) {
      const f = `${dir}/${name}-${i}`;
      try { writeFileSync(f, String(process.pid), { flag: 'wx' }); } catch { if (!alive(f)) rmSync(f, { force: true }); continue; }
      const free = () => rmSync(f, { force: true });
      process.once('exit', free);
      try { return await work(); } finally { free(); process.off('exit', free); }
    }
    await new Promise((ok) => setTimeout(ok, 200 + Math.random() * 300));
  }
}
/* The reels named on the command line: numbers, ids, a range (12-20) or all. */
export function chosen(args) {
  const names = args.filter((a) => !a.startsWith('--')), out = names.includes('all') ? IDS : names.flatMap((a) => { const m = a.replace('spreken-', '').match(/^(\d+)(?:-(\d+))?$/); if (!m) throw new Error(`unknown reel: ${a}`); return IDS.filter((id) => +id.slice(-2) >= +m[1] && +id.slice(-2) <= +(m[2] || m[1])); });
  if (!out.length) { console.error('Name the reels: 12, spreken-12, 12-20 or all'); process.exit(1); }
  return [...new Set(out)];
}
/* Do the work for every item, n at a time. Returns the ones that failed. */
export async function each(list, n, work) {
  const todo = [...list], failed = [];
  await Promise.all(Array.from({ length: n }, async () => { for (let x; (x = todo.shift());) try { await work(x); } catch (e) { failed.push(x); console.error(`${x}: ${e.message}`); } }));
  return failed;
}
