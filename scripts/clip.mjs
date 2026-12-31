// The clip that every deck shares: frames and sound to one reel (1080x1530, 25 fps), equally loud, with its thumbnail.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
export const FPS = 12.5;
export const COLOR = 'scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=colorspace=bt709:color_primaries=bt709:color_trc=iec61966-2-1';
export const TAGS = ['-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-colorspace', 'bt709', '-movflags', '+faststart'];

/* b: { at, dur } is the part of OUT/frames-port and OUT/mix.wav, mid the moment of the thumbnail, f the path without .mp4. */
export async function clip(FF, OUT, b, mid, f) {
  // Every reel equally loud: measure this part of the sound, then bring it to -16.6 LUFS.
  const { stderr } = await run(FF, ['-hide_banner', '-ss', b.at, '-t', b.dur, '-i', `${OUT}/mix.wav`, '-af', 'ebur128', '-f', 'null', '-']);
  const gain = -16.6 - Number(stderr.match(/I:\s+(-[\d.]+) LUFS/g).at(-1).match(/-[\d.]+/)[0]);
  await run(FF, ['-v', 'error', '-y', '-framerate', FPS, '-start_number', Math.round(b.at * FPS), '-i', `${OUT}/frames-port/%05d.jpg`, '-ss', b.at, '-t', b.dur, '-i', `${OUT}/mix.wav`,
    '-filter_complex', `[0:v]trim=duration=${b.dur},fps=25,${COLOR}[v];[1:a]volume=${gain.toFixed(2)}dB,alimiter=limit=0.84:level=0,afade=t=in:d=0.04,afade=t=out:st=${(b.dur - 0.06).toFixed(2)}:d=0.06[a]`, '-map', '[v]', '-map', '[a]',
    '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', 27, '-bf', 6, '-refs', 6, '-x264-params', 'aq-mode=1:deblock=2,2:psy-rd=0:keyint=250', '-threads', 3, '-c:a', 'aac', '-ac', 1, '-b:a', '80k', ...TAGS, '-t', b.dur, `${f}.mp4`]);
  await run(FF, ['-v', 'error', '-y', '-i', `${OUT}/frames-port/${String(Math.round((b.at + mid) * FPS)).padStart(5, '0')}.jpg`, '-vf', 'scale=240:340', '-q:v', 5, `${f}.jpg`]);
}
