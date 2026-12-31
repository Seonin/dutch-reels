// Step 2: photograph the film frame by frame in headless Chrome. Run with: node --experimental-websocket render.mjs OUT land|port [from to] (seconds, for one part) or [--stills t1,t2]. CHROME is the path of the browser, WORKERS the number of browsers.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [OUT, L, ...rest] = process.argv.slice(2), FPS = 12.5, WORKERS = +process.env.WORKERS || 3;
const T = JSON.parse(readFileSync(`${OUT}/timeline.json`)), size = L === 'land' ? [1920, 1080] : [1080, 1530];
const stills = rest[0] === '--stills' ? rest[1].split(',').map(Number) : null;
const dir = `${OUT}/${stills ? 'stills' : 'frames'}-${L}`; mkdirSync(dir, { recursive: true });
const total = Math.round(T.dur * FPS), [from, to] = stills ? [] : rest.map(Number);
const jobs = stills || Array.from({ length: total }, (_, i) => i).filter((i) => rest.length < 2 || (i >= from * FPS - 0.01 && i < to * FPS - 0.01));
const url = new URL(`../${T.film || T.deck}/film.html`, import.meta.url).href, name = (j) => stills ? `${dir}/${j.toFixed(2)}.jpg` : `${dir}/${String(j).padStart(5, '0')}.jpg`;
async function worker(list) {
  if (!list.length) return;
  const prof = mkdtempSync(`${tmpdir()}/film-`);
  const ch = spawn(CHROME, ['--headless=new', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []), '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--allow-file-access-from-files', '--no-first-run', '--disable-background-networking', '--disable-component-update', '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const gone = new Promise((r) => ch.on('exit', r));
  try {
    const ws0 = await new Promise((ok, no) => { let s = ''; ch.stderr.on('data', (d) => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); ch.on('exit', () => no(new Error('Chrome stopped: ' + s))); });
    const ws0b = new WebSocket(ws0); await new Promise((ok) => { ws0b.onopen = ok; });
    const page = (await (await fetch(`http://${new URL(ws0).host}/json`)).json()).find((x) => x.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((ok) => { ws.onopen = ok; });
    let id = 0; const wait = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)(m); wait.delete(m.id); } };
    const cmd = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, (m) => (m.error ? no(new Error(JSON.stringify(m.error))) : ok(m.result))); ws.send(JSON.stringify({ id, method, params })); });
    const js = async (expression) => { const r = await cmd('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
    await cmd('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: 1, mobile: false });
    await cmd('Page.navigate', { url });
    while (!(await js('document.readyState === "complete" && !!window.setup').catch(() => false))) await new Promise((r) => setTimeout(r, 50));
    await js(`setup(${JSON.stringify(T)}, "${L}")`);
    let prev;
    for (const j of list) {
      const changed = await js(`show(${stills ? j : j / FPS})`);
      if (!changed && prev) { copyFileSync(prev, name(j)); continue; }
      const { data } = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 95, optimizeForSpeed: true });
      writeFileSync(prev = name(j), Buffer.from(data, 'base64'));
    }
    ws0b.send(JSON.stringify({ id: 1, method: 'Browser.close' }));
    await gone;
  } finally {
    ch.kill(); await gone;
    try { rmSync(prof, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 }); } catch { /* a leftover temp folder is harmless */ }
  }
}
const n = stills ? Math.min(WORKERS, jobs.length) : WORKERS, t0 = Date.now();
await Promise.all(Array.from({ length: n }, (_, k) => worker(jobs.slice(Math.floor(k * jobs.length / n), Math.floor((k + 1) * jobs.length / n)))));
console.log(`${jobs.length} frames ${L} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
process.exit(0); // an open connection to Chrome can keep the program waiting
