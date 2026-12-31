// Step 1: speak every line with the Mac voice, find the pauses, lay out the timeline and mix the sound.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { listen, mix } from '../sound.mjs';
const run = promisify(execFile);
const [OUT, FF, DECK = 'wat-vindt-u'] = process.argv.slice(2);
// DECK is a folder with a script.json, or folder/name: then name is a deck in the decks.mjs of that folder.
const [DIR, NAME] = DECK.split('/');
const S = NAME ? (await import(`../${DIR}/decks.mjs`)).default(NAME) : JSON.parse(readFileSync(new URL(`../${DIR}/script.json`, import.meta.url)));
const GRID = 0.08, up = (t) => Math.ceil(t / GRID - 1e-6) * GRID;
mkdirSync(`${OUT}/vo`, { recursive: true });
const plain = (t) => t.replace(/[*_]/g, '').replace(/’/g, "'");

async function speak(text) {
  const raw = `${OUT}/vo/${createHash('sha1').update(S.voice + S.rate + text).digest('hex').slice(0, 12)}.wav`; // spoken once, then reused
  if (!existsSync(raw)) await run('say', ['-v', S.voice, '-r', S.rate, '--file-format=WAVE', '--data-format=LEI16@22050', '-o', raw, text]);
  return listen(FF, raw);
}

const jobs = [];
S.beats.forEach((b, i) => {
  if (b.q) { jobs.push([i, 'q', 0, b.q]); jobs.push([i, 'a', 0, b.a.split('|').map(plain).join(' [[slnc 320]] ')]); }
  else b.say.forEach((t, k) => jobs.push([i, 'say', k, t]));
});
const res = {}, todo = [...jobs];
await Promise.all(Array.from({ length: 6 }, async () => { for (let j; (j = todo.shift());) res[j.slice(0, 3)] = await speak(j[3]); }));

let t = 0; const clips = [], pops = [], beats = [];
S.beats.forEach((b, i) => {
  const o = { ...b, id: `${S.deck}-${String(i + 1).padStart(2, '0')}`, a0: t };
  if (b.q) {
    const q = res[[i, 'q', 0]], a = res[[i, 'a', 0]], parts = b.a.split('|');
    o.nr = beats.filter((x) => x.q).length + 1;
    o.tq = 0.4; clips.push([t + o.tq, q]);
    o.tb = up(o.tq + q.dur + 0.4); o.te = o.tb + 7.04;          // your turn: seven seconds
    o.ta = o.te + 0.72; clips.push([t + o.ta, a]);
    // The n-1 longest pauses are the ones we asked for.
    const gaps = a.runs.slice(1).map((r, k) => [r[0] - a.runs[k][1], r[0]]).sort((x, y) => y[0] - x[0]).slice(0, parts.length - 1).map((g) => g[1]).sort((x, y) => x - y);
    if (gaps.length !== parts.length - 1) throw new Error(`pauses missing in ${b.title}`);
    o.tp = [0, ...gaps].map((x) => o.ta + x);
    o.tn = up(o.ta + a.dur + 0.5); o.tx = o.tn + up(a.dur * 1.15 + 0.6); // now you: repeat it
    o.dur = up(o.tx + 0.56);
    pops.push([t + o.te + 0.1, 1], ...o.tp.slice(1).map((x) => [t + x, 0.6]), [t + o.tb, 0.7], [t + o.tn, 0.7]);
  } else {
    let u = b.lead || 0.4; o.ts = [];
    b.say.forEach((_, k) => { const c = res[[i, 'say', k]]; o.ts.push([u, u + c.dur]); clips.push([t + u, c]); pops.push([t + u, 0.5]); u += c.dur + (b.gaps ? b.gaps[k] : c.dur < 1.2 ? 0.55 : 0.5); });
    o.dur = up(u + (b.gaps ? 0 : 0.5));
  }
  delete o.a0; o.at = t; t = +(t + o.dur).toFixed(2); beats.push(o);
});
writeFileSync(`${OUT}/timeline.json`, JSON.stringify({ title: S.title, deck: S.deck, film: S.film || S.deck, dur: t, beats }, null, 1));

await mix(FF, OUT, t, clips, pops);
console.log(`${beats.length} beats, ${t} s`); for (const b of beats) console.log(b.id, b.dur.toFixed(2), b.title);
