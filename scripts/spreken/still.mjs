// Look at a reel in a few seconds, without the voice. Usage: node scripts/spreken/still.mjs 12 [13 20-24]   or   still.mjs kit (the drawing box)
// Writes for each reel work/stills/ID.jpg (question, your turn, answer) and work/stills/ID-scene.jpg (every drawing large: left before the answer, right after it).
import { mkdirSync, rmSync } from 'node:fs';
import { FF, WORK, chosen, film, guess, queue, read, run, scenes, timeline } from './lib.mjs';
const args = process.argv.slice(2), TO = `${WORK}/stills`, own = `${WORK}/still-${process.pid}`;
mkdirSync(TO, { recursive: true });
const shot = (t) => `${own}/stills-port/${t.toFixed(2)}.jpg`;
const sheet = (list, w, cols, to) => run(FF, ['-v', 'error', '-y', ...list.flatMap((t) => ['-i', shot(t)]), '-filter_complex',
  `${list.map((_, i) => `[${i}]${cols === 2 ? 'crop=1080:779:0:0,' : ''}scale=${w}:-2,pad=iw+12:ih+12:6:6:0x2b211c[s${i}]`).join(';')};${list.map((_, i) => `[s${i}]`).join('')}xstack=inputs=${list.length}:layout=${list.map((_, i) => `${i % cols ? Array(i % cols).fill('w0').join('+') : 0}_${i >= cols ? Array(Math.floor(i / cols)).fill('h0').join('+') : 0}`).join('|')}`, '-q:v', 3, to]);
await queue('still', 2, async () => {
  if (args[0] === 'kit') {
    const n = 5;
    await film(own, [], ['--stills', Array.from({ length: n }, (_, i) => i).join()], { kit: 1 }, 1);
    for (let i = 0; i < n; i++) await run(FF, ['-v', 'error', '-y', '-i', shot(i), '-q:v', 2, `${TO}/kit-${i + 1}.jpg`]);
    return console.log(`${TO}/kit-1.jpg to kit-${n}.jpg`);
  }
  const beats = [], jobs = chosen(args).map((id, i) => {
    const r = read(id), b = timeline(r, guess(r)), at = i * 10000, s = scenes(r, at + 1000); beats.push({ ...b, at }, ...s);
    return { id, words: [at + 0.6 * b.tb, at + b.te - 5, at + b.last - 0.2, ...(r.pics < 3 ? [at + b.tn + 1] : [])], drawings: s.flatMap((x) => [x.at + 2, x.at + 70]) };
  });
  await film(own, beats, ['--stills', jobs.flatMap((j) => [...j.words, ...j.drawings]).join()]);
  await Promise.all(jobs.map(async (j) => { await sheet(j.words, 560, 4, `${TO}/${j.id}.jpg`); await sheet(j.drawings, 800, 2, `${TO}/${j.id}-scene.jpg`); console.log(`${TO}/${j.id}.jpg  ${TO}/${j.id}-scene.jpg`); }));
}).catch((e) => { console.error(e.message); process.exitCode = 1; }).finally(() => rmSync(own, { recursive: true, force: true }));
