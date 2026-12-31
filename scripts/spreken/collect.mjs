// Put the finished reels in the feed: writes the entries of this deck in src/reels.json again. Only one person runs this, after looking at the clips.
// Usage: node scripts/spreken/collect.mjs [all | 1-20 30]   (all = every reel that has a clip). A reel that check.mjs does not pass stops it.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { THEMES } from '../../src/decks.js';
import { CLIPS, DECK, HERE, IDS, ROOT, chosen, read, run } from './lib.mjs';
const args = process.argv.slice(2), ids = chosen(args.length ? args : ['all']).filter((id) => existsSync(`${CLIPS}/${id}.mp4`));
if (ids.length) await run('node', [`${HERE}check.mjs`, ...ids], { maxBuffer: 1 << 24 }).catch((e) => { console.error(e.stdout + e.stderr); process.exit(1); });
const path = `${ROOT}src/reels.json`, order = THEMES.flatMap((t) => t.decks);
if (!order.includes(DECK)) throw new Error(`put ${DECK} in src/decks.js first`);
const mine = await Promise.all(ids.map(async (id) => {
  const r = read(id), dur = +(await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${CLIPS}/${id}.mp4`])).stdout;
  return { id, cat: DECK, type: 'vraag', title: r.title, section: r.section, dur: +dur.toFixed(2), nr: r.nr, of: IDS.length, pics: r.pics, tile: 1 };
}));
const all = [...JSON.parse(readFileSync(path)).filter((r) => r.cat !== DECK), ...mine];
all.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); // the feed follows the themes
writeFileSync(path, JSON.stringify(all));
console.log(`${mine.length} of ${IDS.length} in the feed, ${all.length} reels`);
