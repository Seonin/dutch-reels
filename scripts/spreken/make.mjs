// Make the clips: speak, photograph and cut. Usage: node scripts/spreken/make.mjs 12 [13 20-24 | all] [--voice] [--out FOLDER]
// Writes public/v1/ID.mp4, ID.jpg and ID-t.jpg. --voice only speaks (to listen: work/ID/mix.wav). --out writes the clips somewhere else.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { mix } from '../sound.mjs';
import { clip } from '../clip.mjs';
import { CLIPS, FF, WORK, chosen, each, film, queue, read, run, scenes, stamp, timeline } from './lib.mjs';
import { voice } from './voice.mjs';
const args = process.argv.slice(2), o = args.indexOf('--out'), TO = o < 0 ? CLIPS : args.splice(o, 2)[1];

/* The picture in the lists: the drawing itself, before anything of the answer is said. Two pictures share it. */
async function tile(id, n, out) {
  const cuts = n === 2 ? [0, 1].map((k) => `[${k}]crop=608:779:236:0,scale=178:230:flags=lanczos${k ? '' : ',pad=182:230:0:0:0xfbf8ee'}[c${k}]`).join(';') + ';[c0][c1]hstack' : 'crop=1080:690:0:44,scale=360:230:flags=lanczos';
  await run(FF, ['-v', 'error', '-y', ...[0, 1].slice(0, n === 2 ? 2 : 1).flatMap((k) => ['-i', `${out}/stills-port/${(1002 + k * 100).toFixed(2)}.jpg`]), '-filter_complex', cuts, '-q:v', 4, `${TO}/${id}-t.jpg`]);
}
async function make(id) {
  const t0 = Date.now(), r = read(id), out = `${WORK}/${id}`; mkdirSync(out, { recursive: true }); mkdirSync(TO, { recursive: true });
  const v = await voice(r), b = timeline(r, v);
  await mix(FF, out, b.dur, [[b.tq, v.q], ...v.s.map((s, k) => [b.ts[k], s])], [[b.te + 0.1, 1], ...b.tp.slice(1).map((x) => [x, 0.6]), [b.tb, 0.7], ...(b.tn ? [[b.tn, 0.7]] : [])]);
  if (args.includes('--voice')) return console.log(`${id} ${b.dur.toFixed(2)} s  ${out}/mix.wav`);
  await queue('film', 2, async () => {
    rmSync(`${out}/frames-port`, { recursive: true, force: true });
    const all = [b, ...scenes(r)];
    await film(out, all);
    await film(out, all, ['--stills', scenes(r).slice(0, 2).map((s) => s.at + 2).join()], {}, 1);
    await clip(FF, out, b, b.last, `${TO}/${id}`);
    await tile(id, r.pics, out);
    rmSync(`${out}/frames-port`, { recursive: true }); rmSync(`${out}/mix.f32`);
  });
  writeFileSync(`${out}/made.json`, JSON.stringify({ stamp: stamp(r), dur: b.dur }));
  console.log(`${id} ${b.dur.toFixed(2)} s, made in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
const failed = await each(chosen(args), args.includes('--voice') ? 3 : 2, make);
if (failed.length) { console.error(`Not made: ${failed.join(' ')}`); process.exit(1); }
