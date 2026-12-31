// The voice: Ronnie, a free Dutch voice for Piper that runs on this computer. Every text is spoken once and then kept in work/vo.
import { readdirSync, existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { listen } from '../sound.mjs';
import { FF, HERE, WORK, plain, run } from './lib.mjs';
const DIR = `${HERE}voice`, find = () => existsSync(DIR) && readdirSync(DIR).map((d) => `${DIR}/${d}/nl_NL-ronnie-medium.onnx`).find(existsSync);
const PYTHON = process.env.PIPER || `${DIR}/venv/bin/python`, MODEL = process.env.VOICE || find();   // the Python that has piper-tts, and the .onnx file
const PACE = 1.12, REST = 0.4;

/* say: words that Ronnie reads wrong, written the way they sound. take: another number gives another recording of the same words. */
async function speak(text, { say = {}, take = 1 }) {
  let words = text.replace(/’/g, "'");
  for (const [a, b] of Object.entries(say)) words = words.replaceAll(a, b);
  const f = `${WORK}/vo/${createHash('sha1').update(`ronnie ${PACE} ${REST} ${take} ${words}`).digest('hex').slice(0, 14)}`;
  if (!existsSync(`${f}.wav`)) {
    if (!MODEL || !existsSync(PYTHON)) throw new Error('the voice is not installed, see README.md');
    mkdirSync(`${WORK}/vo`, { recursive: true });
    const own = `${f}.${process.pid}`;                                          // two programs may want the same words
    writeFileSync(`${own}.txt`, words);
    await run(PYTHON, ['-m', 'piper', '-m', MODEL, '--length-scale', PACE, '--sentence-silence', REST, '-i', `${own}.txt`, '-f', `${own}.wav`]);
    renameSync(`${own}.wav`, `${f}.wav`); renameSync(`${own}.txt`, `${f}.txt`);
  }
  return listen(FF, `${f}.wav`, 5);
}

/* The question in one go, the answer sentence by sentence. Where a part begins inside a sentence: at the short pause nearest to where it should be by its length. */
export async function voice(r) {
  const [q, ...s] = await Promise.all([r.q, ...r.sent.map((p) => p.map((i) => plain(r.parts[i])).join(' '))].map((x) => speak(x, r)));
  r.sent.forEach((p, k) => {
    const len = p.map((i) => plain(r.parts[i]).length + 1), all = len.reduce((x, y) => x + y), pauses = s[k].runs.slice(1).map((x) => x[0]);
    s[k].starts = p.map((_, n) => { const want = s[k].dur * len.slice(0, n).reduce((x, y) => x + y, 0) / all, near = pauses.toSorted((x, y) => Math.abs(x - want) - Math.abs(y - want))[0]; return n === 0 ? 0 : near !== undefined && Math.abs(near - want) < 0.7 ? near : want; });
  });
  return { q, s };
}
