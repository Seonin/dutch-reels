// Step 3: turn the frames into the film (16:9) and into one reel per part, and put the reels in the feed.
// Usage: node cut.mjs OUT FFMPEG film.mp4   (film)   |   node cut.mjs OUT FFMPEG reels [id]   (public/v1 + src/reels.json)
import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { THEMES } from '../../src/decks.js';
import { clip, FPS, COLOR, TAGS } from '../clip.mjs';
const run = promisify(execFile), [OUT, FF, what] = process.argv.slice(2);
const T = JSON.parse(readFileSync(`${OUT}/timeline.json`)), ROOT = new URL('../../', import.meta.url).pathname;
if (what !== 'reels') {
  await run(FF, ['-v', 'error', '-y', '-framerate', FPS, '-i', `${OUT}/frames-land/%05d.jpg`, '-i', `${OUT}/mix.wav`, '-vf', `fps=25,${COLOR}`, '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', 20, '-c:a', 'aac', '-b:a', '160k', ...TAGS, '-t', T.dur, what]);
  console.log(what);
} else {
  const only = process.argv[5], todo = T.beats.filter((b) => !only || b.id === only);
  await Promise.all([0, 1, 2].map(async () => { for (let b; (b = todo.shift());) {
    await clip(FF, OUT, b, b.q ? b.tn + 0.4 : b.dur - 0.9, `${ROOT}public/v1/${b.id}`);
  } }));
  // The words are drawn in the clips themselves, so these reels need no q or caps on top.
  const of = T.beats.filter((b) => b.q || b.type === 'woord').length, path = `${ROOT}src/reels.json`;
  const mine = T.beats.map((b) => ({ id: b.id, cat: T.deck, type: b.type, title: b.title, section: b.q ? 'Vraag' : b.section, dur: +b.dur.toFixed(2), ...(b.nr && { nr: b.nr, of }), ...(b.q && { pics: 0 }) }));
  const order = THEMES.flatMap((t) => t.decks), all = [...JSON.parse(readFileSync(path)).filter((r) => r.cat !== T.deck), ...mine];
  if (!order.includes(T.deck)) throw new Error(`put ${T.deck} in src/decks.js first`);
  all.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); // the feed follows the themes
  writeFileSync(path, JSON.stringify(all));
  console.log(all.length, 'reels');
}
