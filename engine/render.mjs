// Renders one short frame by frame in headless Edge into <short>/video-silent.mp4 (+ .json for finish.mjs).
// Usage: node engine/render.mjs shorts/02-born-a-goldfish            full render
//        node engine/render.mjs shorts/02-born-a-goldfish --stills 1,2.5,4   single frames into <short>/stills/
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), [, , shortArg, mode, stillArg] = process.argv, short = resolve(shortArg), FPS = 24, WORKERS = 8;
const target = mode === "--stills" ? mode : join(short, "video-silent.mp4");
const FF = process.env.FFMPEG || "ffmpeg";
const edge = [process.env.BROWSER, `${process.env['ProgramFiles(x86)']}\\Microsoft\\Edge\\Application\\msedge.exe`, `${process.env.ProgramFiles}\\Microsoft\\Edge\\Application\\msedge.exe`, `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`].filter(Boolean).find(existsSync);

async function openPage() {
  const dir = mkdtempSync(join(tmpdir(), 'toast-render-'));
  const proc = spawn(edge, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${dir}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((ok, fail) => { let s = ''; proc.stderr.on('data', d => { s += d; const m = s.match(/ws:\/\/127\.0\.0\.1:(\d+)/); if (m) ok(m[1]); }); proc.on('exit', () => fail(new Error('Edge exited: ' + s))); });
  let page;
  while (!page) { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(p => p.type === 'page'); }
  const ws = new WebSocket(page.webSocketDebuggerUrl), waiting = new Map(); let id = 0, loaded;
  await new Promise(ok => ws.addEventListener('open', ok));
  ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.method === 'Page.loadEventFired') loaded?.(); const w = waiting.get(m.id); if (w) { waiting.delete(m.id); m.error ? w.fail(new Error(m.error.message)) : w.ok(m.result); } });
  const send = (method, params = {}) => new Promise((ok, fail) => { waiting.set(++id, { ok, fail }); ws.send(JSON.stringify({ id, method, params })); });
  const run = async expression => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
  const ready = new Promise(ok => { loaded = ok; });
  await send('Page.navigate', { url: pathToFileURL(join(here, 'stage.html')).href + '?s=' + encodeURIComponent(basename(short)) });
  await ready;
  return {
    run,
    shot: async (t, file) => { await run(`renderAt(${t})`); writeFileSync(file, Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 95 })).data, 'base64')); },
    close: async () => { await send('Browser.close').catch(() => {}); ws.close(); await new Promise(ok => setTimeout(ok, 500)); try { rmSync(dir, { recursive: true, force: true, maxRetries: 5 }); } catch {} },
  };
}

if (target === "--stills") {
  const dir = join(short, 'stills'), page = await openPage();
  mkdirSync(dir, { recursive: true });
  for (const t of stillArg.split(',')) await page.shot(+t, join(dir, `${t.padStart(6, '0')}.jpg`));
  await page.close();
} else {
  const frames = mkdtempSync(join(tmpdir(), 'toast-frames-')), start = Date.now();
  const pages = await Promise.all(Array.from({ length: WORKERS }, openPage));
  const duration = await pages[0].run('SHORT.duration'), total = Math.round(duration * FPS), meta = await pages[0].run("META()"); let next = 0;
  await Promise.all(pages.map(async p => { while (next < total) { const i = next++; await p.shot(i / FPS, join(frames, `${String(i).padStart(6, '0')}.jpg`)); } await p.close(); }));
  console.log(`${total} frames in ${((Date.now() - start) / 1000).toFixed(0)}s`);
  writeFileSync(target + '.json', meta);
  const r = spawnSync(FF, ['-y', '-v', 'error', '-framerate', String(FPS), '-i', join(frames, '%06d.jpg'), '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', target], { encoding: 'utf8' });
  if (r.status) throw new Error(r.stderr);
  rmSync(frames, { recursive: true, force: true });
}
