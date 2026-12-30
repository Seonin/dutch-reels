// Pictures for the lists: one clean picture from the clip, taken before the answer is on screen.
// The normal thumbnails of questions and exercises show the model answer. Writes public/v1/ID-t.jpg and `tile` in src/reels.json.
// Usage: node scripts/tiles.mjs FFMPEG
import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile), FF = process.argv[2] || 'ffmpeg', ROOT = new URL('../', import.meta.url).pathname;
const path = `${ROOT}src/reels.json`, all = JSON.parse(readFileSync(path));
const NEW = ['verhuizen', 'feest', 'kledingwinkel', 'restaurant', 'weer', 'taalles']; // made by scripts/situaties
// [second, x, y, width] of the first picture in the 1080 x 1530 clip. The height follows from the shape of a tile.
const column = [6, 52, 332, 320], speaker = [3, 52, 62, 710], photo = [5, 60, 190, 710], corner = [5, 40, 565, 440];
const EXAM = {
  'drie-plaatjes': () => column,
  'mogelijke-vragen': (n) => (n < 8 ? speaker : n === 8 ? [3, 40, 385, 420] : column),
  'moeilijke-vragen': (n) => ([2, 3].includes(n) ? corner : [5, 9].includes(n) ? column : [4, 8, 10].includes(n) ? speaker : photo),
};
function crop(r) {
  if (r.type === 'vraag') return EXAM[r.cat]?.(+r.id.split('-').at(-1));
  if (r.type === 'oefenen') return r.cat === 'scheidbaar' ? [3, 40, 215, 780] : NEW.includes(r.cat) ? [4, 70, 305, 370] : [4, 45, 190, 600];
  if (r.type === 'verhaal') return NEW.includes(r.cat) ? [8, 66, 92, 440] : [8, 36, 262, 360];
}
const todo = all.map((r) => [r, crop(r)]).filter(([, c]) => c);
await Promise.all(Array.from({ length: 6 }, async () => { for (let t; (t = todo.shift());) {
  const [r, [at, x, y, w]] = t, f = `${ROOT}public/v1/${r.id}`;
  await run(FF, ['-v', 'error', '-y', '-ss', at, '-i', `${f}.mp4`, '-frames:v', 1, '-vf', `crop=${w}:${Math.round(w / 1.57)}:${x}:${y},scale=360:230:flags=lanczos`, '-q:v', 4, `${f}-t.jpg`]);
  r.tile = 1;
} }));
writeFileSync(path, JSON.stringify(all));
