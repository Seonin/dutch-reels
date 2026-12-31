// Is a reel good enough to go in the feed? Usage: node scripts/spreken/check.mjs 12 [13 20-24 | all] [--draft] [--out FOLDER] [--source questions.json]
// --draft: only the reel file, not the clip. --out: where the clips are. --source: compare the words with the exam (also with the environment variable EXAM).
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { CLIPS, DECK, FF, IDS, ROOT, WORK, chosen, draw, each, film, guess, plain, queue, read, run, stamp, timeline } from './lib.mjs';
const args = process.argv.slice(2), take = (name) => { const i = args.indexOf(name); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const FROM = take('--out') || CLIPS, SOURCE = take('--source') || process.env.EXAM, draft = args.includes('--draft');
const ids = chosen(args), wrong = new Map(ids.map((id) => [id, []])), bad = (id, text) => wrong.get(id)?.push(text);
const all = new Map(); for (const id of IDS) try { all.set(id, read(id)); } catch (e) { bad(id, `the file does not run: ${e.message}`); }
const feed = JSON.parse(readFileSync(`${ROOT}src/reels.json`)), mine = ids.filter((id) => all.has(id)).map((id) => all.get(id)), same = (t) => t.toLowerCase().replace(/[^a-zà-ÿ0-9]/g, '');

/* ---- The file: words, order, drawings ---- */
const exam = SOURCE && JSON.parse(readFileSync(SOURCE)).filter((x) => !x.skip);
const others = readdirSync(`${ROOT}scripts`).filter((d) => d !== DECK && existsSync(`${ROOT}scripts/${d}/script.json`)).flatMap((d) => JSON.parse(readFileSync(`${ROOT}scripts/${d}/script.json`)).beats || []).filter((b) => b.q);
const pictures = new Map(), first = (map, key, id) => { if (!map.has(key)) map.set(key, []); map.get(key).push(id); };
for (const r of all.values()) r.scenes.forEach((_, k) => { try { first(pictures, draw(r, k, true), r.id); } catch { /* reported below */ } });
for (const r of mine) {
  const say = (t) => bad(r.id, t), x = exam?.[r.nr - 1];
  if (x && (x.q !== r.q || x.a !== r.text)) say(`the words are not those of the exam:\n    ${x.q} ${x.a}\n    ${r.q} ${r.text}`);
  if (x && x.deel - 1 !== r.pics) say(`this question has ${x.deel - 1} pictures`);
  if (/^\s|\s$|\s{2}| \||\*\*|__/.test(r.a) || (r.a.match(/\*/g) || []).length % 2 || (r.a.match(/_/g) || []).length % 2) say('a mark or a space too many in the answer');
  if (!/\*/.test(r.a)) say('mark the verbs of the answer: *werk*');
  if (r.show.length !== r.parts.length || r.show.some((n) => n < 0 || n > r.pics)) say(`show needs a picture number for each of the ${r.parts.length} parts`);
  if (r.pics === 3 && [1, 2, 3].some((n) => !r.show.includes(n))) say('show skips a picture');
  if (r.pics === 2 && ![1, 2].includes(r.kies)) say('kies must be 1 or 2');
  if (r.pics === 2 && /plaatje (\d)/.test(r.text) && +r.text.match(/plaatje (\d)/)[1] !== r.kies) say(`the answer chooses ${r.text.match(/plaatje \d/)[0]}`);
  if (r.scenes.length !== Math.max(1, r.pics) || r.see.length !== r.scenes.length) say(`it needs ${Math.max(1, r.pics)} scenes, each with its line in see`);
  if (r.pics === 3 ? r.hint.length !== 3 : r.hint.length < 2 || r.hint.length > 4) say(r.pics === 3 ? 'three hints, one next to each picture' : 'two to four hints');
  for (const o of [...all.values()].filter((o) => o.id !== r.id)) { if (same(o.title) === same(r.title)) say(`same title as ${o.id}`); if (same(o.q) === same(r.q) && same(o.text) === same(r.text)) say(`same question and answer as ${o.id}`); }
  for (const o of feed.filter((o) => o.cat !== DECK)) if (same(o.title) === same(r.title)) say(`same title as ${o.id}`);
  for (const o of others) if (same(plain(o.q)) === same(r.q) && !r.pics) say(`same question as the reel ${o.title}`);
  r.scenes.forEach((s, k) => {
    try {
      const [a, b, c] = [s(2, () => -1), draw(r, k, true), s(3.3, () => -1)], name = `picture ${k + 1}`;
      if (a.includes('NOG TEKENEN')) return say(`${name} is not drawn yet`);
      if (/NaN|undefined|\[object|Infinity/.test(a + b + c)) say(`${name} has NaN or undefined in it`);
      if (a === c) say(`nothing moves in ${name}`);
      const twin = pictures.get(b).filter((id) => id !== r.id); if (twin.length || pictures.get(b).length > 1) say(`${name} is the same as one of ${twin[0] || r.id}`);
    } catch (e) { say(`picture ${k + 1} does not draw: ${e.message}`); }
  });
}
/* Does all the text fit? The page itself measures it. */
const page = `${WORK}/check-${process.pid}`, fit = mine.filter((r) => !wrong.get(r.id).some((t) => t.startsWith('show')));
if (fit.length) await queue('still', 2, () => film(page, fit.map((r, i) => ({ ...timeline(r, guess(r)), at: i * 1000 })), ['--stills', '1'], {}, 1))
  .catch((e) => e.message.split('\n').forEach((line) => { const m = line.match(/^(spreken-\d\d): (.*)/); if (m) bad(m[1], m[2]); else ids.forEach((id) => bad(id, line)); }))
  .finally(() => rmSync(page, { recursive: true, force: true }));

/* ---- The clip: form, length, loudness, small pictures ---- */
const size = (f) => run('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f]).then((x) => x.stdout.trim());
if (!draft) await each(mine, 4, async (r) => {
  const f = `${FROM}/${r.id}`, say = (t) => bad(r.id, t), made = existsSync(`${WORK}/${r.id}/made.json`) && JSON.parse(readFileSync(`${WORK}/${r.id}/made.json`));
  if (!['.mp4', '.jpg', '-t.jpg'].every((e) => existsSync(f + e))) return say('there is no clip yet');
  if (!made || made.stamp !== stamp(r)) say('the reel or the drawing box has changed since the clip was made: make it again');
  const [info, sound, thumb, tile] = await Promise.all([run('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_name,width,height,pix_fmt,r_frame_rate,sample_rate:format=duration', '-of', 'json', `${f}.mp4`]), run(FF, ['-hide_banner', '-nostats', '-i', `${f}.mp4`, '-vn', '-af', 'ebur128', '-f', 'null', '-'], { maxBuffer: 1 << 26 }), size(`${f}.jpg`), size(`${f}-t.jpg`)]);
  const { streams: [v, a], format } = JSON.parse(info.stdout), loud = +sound.stderr.match(/I:\s+(-?[\d.]+) LUFS(?![\s\S]*I:\s)/)[1];
  if ([v?.codec_name, v?.width, v?.height, v?.pix_fmt, v?.r_frame_rate].join() !== 'h264,1080,1530,yuv420p,25/1' || a?.codec_name !== 'aac' || a?.sample_rate !== '48000') say('the clip is not 1080 x 1530 h264 at 25 pictures a second with aac at 48000');
  if (made && Math.abs(format.duration - made.dur) > 0.1) say(`the clip takes ${format.duration} s and not ${made.dur}`);
  if (Math.abs(loud + 16.6) > 0.8) say(`the sound is ${loud} LUFS and not about -16.6`);
  if (thumb !== '240,340' || tile !== '360,230') say('the small pictures have the wrong size');
}).then((failed) => failed.forEach((r) => bad(r.id, 'the clip cannot be read')));
/* Pictures that look the same: every small picture as 24 x 15 grey dots. */
if (!draft) {
  const list = [...feed.filter((r) => r.tile && r.cat !== DECK).map((r) => [r.id, `${CLIPS}/${r.id}-t.jpg`]), ...IDS.map((id) => [id, `${FROM}/${id}-t.jpg`])].filter(([, f]) => existsSync(f)), txt = `${WORK}/tiles-${process.pid}.txt`;
  writeFileSync(txt, list.map(([, f]) => `file '${f}'`).join('\n'));
  const { stdout } = await run(FF, ['-v', 'error', '-f', 'concat', '-safe', 0, '-i', txt, '-vf', 'scale=24:15:flags=area,format=gray', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], { encoding: 'buffer', maxBuffer: 1 << 26 }).finally(() => rmSync(txt));
  const dots = list.map((_, i) => stdout.subarray(i * 360, (i + 1) * 360)), far = (a, b) => a.reduce((s, x, i) => s + Math.abs(x - b[i]), 0) / 360;
  if (stdout.length !== list.length * 360) throw new Error('the small pictures cannot be compared');
  list.forEach(([id], i) => { if (wrong.has(id)) list.forEach(([o], j) => { if (i !== j && far(dots[i], dots[j]) < 4) bad(id, `the picture looks like the one of ${o}`); }); });
}
for (const [id, list] of wrong) if (list.length) console.log(`${id}\n  ${list.join('\n  ')}`);
const n = [...wrong.values()].filter((x) => x.length).length;
console.log(n ? `${n} of ${ids.length} not ready` : `${ids.length} good${exam ? '' : ' (the words are not compared with the exam: give --source)'}`);
process.exitCode = n ? 1 : 0;
