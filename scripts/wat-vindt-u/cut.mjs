// Step 3: turn the frames into the film (16:9) and into one reel per part, and put the reels in the feed.
// Usage: node cut.mjs OUT FFMPEG film.mp4   (film)   |   node cut.mjs OUT FFMPEG reels [id]   (public/v1 + src/reels.json)
import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { THEMES } from '../../src/decks.js';
const run = promisify(execFile), [OUT, FF, what] = process.argv.slice(2), FPS = 12.5;
const T = JSON.parse(readFileSync(`${OUT}/timeline.json`)), ROOT = new URL('../../', import.meta.url).pathname;
const COLOR = 'scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=colorspace=bt709:color_primaries=bt709:color_trc=iec61966-2-1';
const TAGS = ['-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-colorspace', 'bt709', '-movflags', '+faststart'];
if (what !== 'reels') {
  await run(FF, ['-v', 'error', '-y', '-framerate', FPS, '-i', `${OUT}/frames-land/%05d.jpg`, '-i', `${OUT}/mix.wav`, '-vf', `fps=25,${COLOR}`, '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', 20, '-c:a', 'aac', '-b:a', '160k', ...TAGS, '-t', T.dur, what]);
  console.log(what);
} else {
  const only = process.argv[5], todo = T.beats.filter((b) => !only || b.id === only);
  await Promise.all([0, 1, 2].map(async () => { for (let b; (b = todo.shift());) {
    const f = `${ROOT}public/v1/${b.id}`, mid = b.q ? b.tn + 0.4 : b.dur - 0.9;
    // Every reel equally loud: measure this part of the sound, then bring it to -16.6 LUFS.
    const { stderr } = await run(FF, ['-hide_banner', '-ss', b.at, '-t', b.dur, '-i', `${OUT}/mix.wav`, '-af', 'ebur128', '-f', 'null', '-']);
    const gain = -16.6 - Number(stderr.match(/I:\s+(-[\d.]+) LUFS/g).at(-1).match(/-[\d.]+/)[0]);
    await run(FF, ['-v', 'error', '-y', '-framerate', FPS, '-start_number', Math.round(b.at * FPS), '-i', `${OUT}/frames-port/%05d.jpg`, '-ss', b.at, '-t', b.dur, '-i', `${OUT}/mix.wav`,
      '-filter_complex', `[0:v]trim=duration=${b.dur},fps=25,${COLOR}[v];[1:a]volume=${gain.toFixed(2)}dB,alimiter=limit=0.84:level=0,afade=t=in:d=0.04,afade=t=out:st=${(b.dur - 0.06).toFixed(2)}:d=0.06[a]`, '-map', '[v]', '-map', '[a]',
      '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', 27, '-bf', 6, '-refs', 6, '-x264-params', 'aq-mode=1:deblock=2,2:psy-rd=0:keyint=250', '-threads', 3, '-c:a', 'aac', '-ac', 1, '-b:a', '80k', ...TAGS, '-t', b.dur, `${f}.mp4`]);
    await run(FF, ['-v', 'error', '-y', '-i', `${OUT}/frames-port/${String(Math.round((b.at + mid) * FPS)).padStart(5, '0')}.jpg`, '-vf', 'scale=240:340', '-q:v', 5, `${f}.jpg`]);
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
