// The sound that every deck shares: clean a recording and find its pauses, and mix a voice with the quiet piano and the paper taps.
import { writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
export const SR = 48000;

/* gap: a silence counts as a pause when it is longer than this many hundredths of a second. */
export async function listen(FF, raw, gap = 20) {
  const { stdout } = await run(FF, ['-v', 'error', '-i', raw, '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2', '-ar', SR, '-ac', 1, '-f', 'f32le', '-'], { encoding: 'buffer', maxBuffer: 1 << 28 });
  const pcm = new Float32Array(stdout.buffer.slice(stdout.byteOffset, stdout.byteOffset + stdout.length));
  // loud / quiet per 10 ms, then the stretches of speech between the pauses
  const w = SR / 100, n = Math.floor(pcm.length / w), loud = [];
  for (let i = 0; i < n; i++) { let m = 0; for (let j = 0; j < w; j++) m = Math.max(m, Math.abs(pcm[i * w + j])); loud.push(m > 0.008); }
  const runs = []; let a = -1, last = -1;
  loud.forEach((l, i) => { if (!l) return; if (a < 0) a = i; else if (i - last > gap) { runs.push([a / 100, (last + 1) / 100]); a = i; } last = i; });
  runs.push([a / 100, (last + 1) / 100]);
  const s0 = Math.max(0, runs[0][0] - 0.03), e0 = runs.at(-1)[1] + 0.06;
  let peak = 0; for (const x of pcm) peak = Math.max(peak, Math.abs(x));
  return { pcm: pcm.slice(s0 * SR, e0 * SR).map((x) => x * 0.86 / peak), dur: e0 - s0, runs: runs.map(([x, y]) => [x - s0, y - s0]) };
}

/* Mix: voice, a quiet felt-piano bed that ducks under the voice, and soft paper taps. */
export async function mix(FF, OUT, t, clips, pops) {
  const N = Math.round(t * SR), vo = new Float32Array(N), bed = new Float32Array(N), fx = new Float32Array(N);
  for (const [at, c] of clips) { const o = Math.round(at * SR); for (let i = 0; i < c.pcm.length && o + i < N; i++) vo[o + i] += c.pcm[i]; }
  const hz = (m) => 440 * 2 ** ((m - 69) / 12), beat = 60 / 84;
  function key(at, m, v) {
    const o = Math.round(at * SR), f = hz(m), L = Math.min(N - o, 2.6 * SR);
    for (let i = 0; i < L; i++) { const s = i / SR, p = 2 * Math.PI * f * s, att = Math.min(1, s / 0.012);
      bed[o + i] += v * att * (Math.sin(p) * Math.exp(-s * 1.9) + 0.28 * Math.sin(2 * p) * Math.exp(-s * 3.4) + 0.07 * Math.sin(3 * p) * Math.exp(-s * 6)); }
  }
  const CH = [[48, 60, 64, 67, 74], [45, 57, 60, 64, 71], [41, 57, 60, 65, 67], [43, 55, 59, 62, 69]];
  for (let k = 0, at = 0; at < t; k++, at += beat / 1) {
    const c = CH[Math.floor(k / 4) % 4], s = k % 4;
    if (s === 0) key(at, c[0], 0.34);
    key(at, c[1 + s], 0.17); if (s !== 3) key(at + beat / 2, c[1 + ((s + 2) % 4)], 0.1);
  }
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (const [at, v] of pops) { const o = Math.round(at * SR); let lp = 0; for (let i = 0; i < 0.07 * SR && o + i < N; i++) { const s = i / SR; lp += 0.22 * (rnd() - lp); fx[o + i] += v * 0.3 * (lp * Math.exp(-s * 70) + 0.35 * Math.sin(2 * Math.PI * (210 - 900 * s) * s) * Math.exp(-s * 60)); } }
  let env = 0; const buf = Buffer.alloc(N * 4);
  for (let i = 0; i < N; i++) {
    const x = Math.abs(vo[i]); env += (x > env ? 0.0008 : 0.00003) * (Math.min(1, x * 3) - env);
    const fade = Math.min(1, i / SR / 1.2, (N - i) / SR / 2.5);
    buf.writeFloatLE(vo[i] + bed[i] * 0.3 * fade * (1 - 0.62 * Math.min(1, env * 2.2)) + fx[i], i * 4);
  }
  writeFileSync(`${OUT}/mix.f32`, buf);
  await run(FF, ['-v', 'error', '-y', '-f', 'f32le', '-ar', SR, '-ac', 1, '-channel_layout', 'mono', '-i', `${OUT}/mix.f32`, '-af', 'loudnorm=I=-17:TP=-1.2:LRA=14,volume=1.8dB,alimiter=limit=0.9:level=0', '-ar', SR, '-ac', 1, `${OUT}/mix.wav`]);
}
