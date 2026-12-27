#!/usr/bin/env node
// madstack x baku: one command for all three stages.
//   Baku builds and films a shot, Three.js runs it live, Bloodshot cuts and checks the film.
import { spawnSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, copyFileSync, rmSync, statSync } from 'node:fs';
import { join, resolve, dirname, extname, basename, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import http from 'node:http';
import { createHash } from 'node:crypto';
import { effects } from './sound.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), WEB = join(HERE, '..', 'web');
// look and web share one warm session for each folder you work in (each is a single step). A render takes several, so it gets its own and closes it.
const WARM = `mx-${createHash('sha1').update(process.cwd()).digest('hex').slice(0, 6)}`, OWN = `mx-${process.pid}`; let SESSION = WARM, dirty = false;
const HELP = `node mx.mjs <command>

  doctor                      what is installed, and what is missing
  shots [name]                list the shots, or the settings of one
  look    <shot> [options]    build it and make a sheet of six frames (seconds)
  render  <shot> [options]    build it and render the video with Baku
  web     <shot> [options]    export it as a live Three.js page
  capture <page folder>       film a Three.js page to video, frame by frame
  serve   <folder>            open a page folder at http://localhost:4173
  film    <plan.json>         render every shot in the plan, cut, mix and check it with Bloodshot
  stop                        close the warm Baku session

Options
  --set name=value            change a setting (repeat it). Values may be JSON: --set 'data=[["Jan",3],["Feb",5]]'
  --json settings.json        settings from a file
  --size 1080x1920            default 1920x1080
  --fps 30   --font /abs/brand.ttf   --out folder   --frames 1,30,60 (look)
  --samples 64                smoother glass and shadows, slower (default 24)
  --title, --label text       page title, and what the animation shows (web)`;

const die = m => { console.error('Error: ' + m); process.exit(1); };
process.on('exit', () => { if (dirty) spawnSync('ba', ['--session', OWN, 'session.shutdown']); });
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(130));
const has = bin => spawnSync('/bin/sh', ['-c', `command -v ${bin}`]).status === 0;
const need = (bin, how) => { if (!has(bin)) die(`${bin} is not installed. ${how}`); };
const HOW = { ba: 'This stage needs Baku (the ba command).', ffmpeg: 'Install FFmpeg, for example: brew install ffmpeg', bloodshot: 'Install Bloodshot, for example: brew install anomalyco/tap/bloodshot' };
const run = (bin, args, o = {}) => { const r = spawnSync(bin, args, { encoding: 'utf8', maxBuffer: 1 << 28, ...o }); if (r.error) die(`${bin}: ${r.error.message}`); return r; };
const names = () => readdirSync(join(HERE, 'shots')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();

function options(argv) {
  const o = { set: {}, rest: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]; if (!a.startsWith('--')) { o.rest.push(a); continue; }
    const k = a.slice(2), v = argv[++i]; if (v === undefined) die(`${a} needs a value`);
    if (k === 'set') { const e = v.indexOf('='); if (e < 1) die(`--set takes name=value, got ${v}`); let x = v.slice(e + 1); try { x = JSON.parse(x); } catch { /* plain text */ } o.set[v.slice(0, e)] = x; }
    else if (k === 'json') { try { Object.assign(o.set, JSON.parse(readFileSync(v, 'utf8'))); } catch (e) { die(`${v}: ${e.message}`); } }
    else if (['size', 'fps', 'font', 'out', 'frames', 'port', 'samples', 'title', 'label'].includes(k)) o[k] = v; else die(`unknown option ${a}\n\n${HELP}`);
  }
  if (o.size) { const m = /^(\d+)x(\d+)$/.exec(o.size); if (!m) die('--size looks like 1920x1080'); o.size = [+m[1], +m[2]]; if (o.size.some(n => n % 2)) die('--size needs even numbers, or video encoders refuse it'); }
  if (o.fps) o.fps = +o.fps; if (o.samples) o.samples = +o.samples; if (o.frames) o.frames = o.frames.split(',').map(Number);
  return o;
}

// ---------- stage 1: Baku ----------
function build(shot, params, root) {
  if (!names().includes(shot)) die(`no shot called "${shot}". There are: ${names().join(', ')}`);
  need('ba', HOW.ba); if (SESSION === OWN) dirty = true;
  for (const k of ['model', 'screen', 'svg']) if (params.set?.[k]) { params.set[k] = resolve(params.set[k]); if (!existsSync(params.set[k])) die(`${k}: no file at ${params.set[k]}`); }
  const r = run('ba', ['--session', SESSION, 'script', '--timeout_ms', '600000', '--root', root, '--module_paths', HERE, '--params', JSON.stringify({ shot, ...params }), '-'], { input: readFileSync(join(HERE, 'look.js'), 'utf8') });
  let d; try { d = JSON.parse(r.stdout || r.stderr); } catch { die((r.stderr || r.stdout).slice(0, 2000)); }
  if (d.error) die(d.error.message.replace(/^<program>:\d+:\d+: Error: /, ''));
  for (const w of [].concat(d.warnings ?? [], d.problems ?? [])) console.error('note:', typeof w === 'string' ? w : w.message ?? JSON.stringify(w));
  for (const c of d.result.cropped ?? []) console.error(`note: ${c.name} is cut off at the ${(c.cropped ?? ['edge']).join(' and ')} at ${c.t.toFixed(1)} s`);
  return d.result;
}
const stop = () => { if (has('ba')) run('ba', ['--session', SESSION, 'session.shutdown']); if (SESSION === OWN) dirty = false; };
const folder = o => { const d = resolve(o.out ?? 'mx-out'); mkdirSync(d, { recursive: true }); return d; };
const base = o => ({ set: o.set, size: o.size ?? [1920, 1080], fps: o.fps ?? 30, font: o.font ? resolve(o.font) : undefined, samples: o.samples });

function look(shot, o) { const dir = folder(o), sheet = join(dir, `${shot}-look.png`); build(shot, { ...base(o), samples: o.samples ?? 12, sheet, frames: o.frames }, dir); console.log(sheet); }

function render(shot, o, name = shot) {
  need('ffmpeg', HOW.ffmpeg);
  const dir = folder(o), frames = join(dir, `${name}-frames`), notes = join(dir, `${name}.json`), video = join(dir, `${name}.mp4`), b = build(shot, { ...base(o), notes, blend: join(dir, `${name}.blend`) }, dir);
  rmSync(frames, { recursive: true, force: true }); mkdirSync(frames);
  const r = run('ba', ['--session', SESSION, 'render.sequence', '--out_dir', frames, '--frame_start', '1', '--frame_end', String(b.frames), '--encode_mp4', video]);
  let d; try { d = JSON.parse(r.stdout); } catch { die((r.stderr || r.stdout).slice(0, 2000)); } if (d.error) die(d.error.message);
  if (d.frames_rendered !== b.frames) die(`rendered ${d.frames_rendered} of ${b.frames} frames`);
  if (d.blank_frames?.length) console.error('note: blank frames', d.blank_frames.join(', '));
  return { video, frames, notes, count: b.frames };
}

// ---------- stage 2: Three.js ----------
function web(shot, o) {
  const root = folder(o), dir = join(root, `${shot}-web`); mkdirSync(dir, { recursive: true });
  build(shot, { ...base(o), glb: join(dir, 'shot.glb'), notes: join(dir, 'stage.json') }, root);
  copyFileSync(join(WEB, 'stage.js'), join(dir, 'stage.js'));
  // the page is the user's to edit, so it is made once and then left alone
  const page = join(dir, 'index.html'), safe = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), st = JSON.parse(readFileSync(join(dir, 'stage.json'), 'utf8'));
  if (existsSync(page)) console.error('kept your index.html; delete it to get a new one');
  else writeFileSync(page, readFileSync(join(WEB, 'index.html'), 'utf8').replace('{{title}}', safe(o.title ?? o.set.title ?? shot)).replace('{{label}}', safe(o.label ?? '3D animation. Drag to turn it.')).replace('{{colour}}', safe(st.mood.set)));
  return dir;
}
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.css': 'text/css' };
const serve = (dir, port = 0) => new Promise((ok, no) => {
  const root = resolve(dir), s = http.createServer((q, r) => {
    let p; try { p = resolve(root, '.' + decodeURIComponent(new URL(q.url, 'http://x').pathname)); } catch { r.writeHead(400).end(); return; }
    if (p !== root && !p.startsWith(root + sep)) { r.writeHead(403).end(); return; }
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { 'content-type': TYPES[extname(p)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(readFileSync(p));
  });
  s.on('error', no); s.listen(port, '127.0.0.1', () => ok(s));
});
const CHROME = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];

// Films the page by asking it for each exact time, so a slow computer gives the same video as a fast one.
async function capture(dir, o) {
  need('ffmpeg', HOW.ffmpeg); if (!existsSync(join(dir, 'stage.json'))) die(`${dir} is not a page made by "mx.mjs web"`);
  const bin = CHROME.find(p => p && existsSync(p)); if (!bin) die('Chrome was not found. Set CHROME=/path/to/chrome');
  if (typeof WebSocket === 'undefined') die('capture needs Node 22 or newer');
  const st = JSON.parse(readFileSync(join(dir, 'stage.json'), 'utf8')), [w, h] = o.size ?? st.size, fps = o.fps ?? st.fps, n = Math.round(st.seconds * fps), video = resolve(o.out ? join(folder(o), basename(resolve(dir)) + '.mp4') : resolve(dir) + '.mp4');
  const srv = await serve(dir), prof = join(resolve(dir), '.chrome'), ch = spawn(bin, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', '--ignore-gpu-blocklist', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const end = m => { ch.kill(); srv.close(); try { rmSync(prof, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 }); } catch { /* Chrome is still letting go */ } if (m) die(m); };
  const port = await new Promise((ok, no) => { let s = ''; const t = setTimeout(() => no(new Error('Chrome did not start')), 20000); ch.stderr.on('data', d => { s += d; const m = /ws:\/\/[^:]+:(\d+)\//.exec(s); if (m) { clearTimeout(t); ok(m[1]); } }); }).catch(e => end(e.message));
  const tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'), ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
  let id = 0; const wait = new Map(), logs = []; ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)?.(m); wait.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') logs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise(r => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); }), ask = async x => (await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true })).result?.result?.value;
  await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/?film` });
  for (let i = 0; ; i++) { const s = await ask('window.mx && (mx.failed || (mx.ready && "ready"))'); if (s === 'ready') break; if (s || logs.length || i > 240) end(`the page did not load: ${s || logs[0] || 'no answer in 60 s'}`); await new Promise(r => setTimeout(r, 250)); }
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(fps), '-i', '-', '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', video], { stdio: ['pipe', 'inherit', 'inherit'] }), done = new Promise(r => ff.on('close', r));
  for (let i = 0; i < n; i++) {
    await ask(`mx.seek(${i / fps})`); const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 98 }); if (!s.result?.data) end(`no picture for frame ${i + 1}`);
    if (!ff.stdin.write(Buffer.from(s.result.data, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); const code = await done; ws.close(); end(code ? 'ffmpeg failed' : logs[0] ? `the page reported: ${logs[0]}` : ''); return { video, count: n };
}

// ---------- stage 3: Bloodshot ----------
function blood(args, cwd) {
  const r = run('bloodshot', args, { cwd }), t = (r.stdout.trim() || r.stderr.trim()); let d = null; try { d = JSON.parse(t); } catch { try { d = JSON.parse(t.split('\n').pop()); } catch { /* not JSON */ } }
  if (r.status !== 0 || d?.ok === false) die(`bloodshot ${args.slice(0, 2).join(' ')}: ${t.slice(0, 1500)}`); return d;
}
// Same shot, settings and code as last time: keep the clip. So changing one shot re-renders one shot.
function fingerprint(s, o) {
  const h = createHash('sha1').update(JSON.stringify([s.shot, s.via, o.set, o.size, o.fps, o.font])), files = [join(HERE, 'kit.js'), join(HERE, 'look.js'), join(HERE, 'shots', `${s.shot}.js`), ...(s.via === 'three' ? [join(WEB, 'stage.js')] : [])];
  for (const f of files) if (existsSync(f)) h.update(readFileSync(f));
  for (const k of ['model', 'screen', 'svg']) if (o.set[k] && existsSync(o.set[k])) h.update(readFileSync(o.set[k]));
  return h.digest('hex');
}
async function film(planFile) {
  need('bloodshot', HOW.bloodshot); need('ffmpeg', HOW.ffmpeg);
  let plan; try { plan = JSON.parse(readFileSync(planFile, 'utf8')); } catch (e) { die(`${planFile}: ${e.message}`); }
  const home = dirname(resolve(planFile)), dir = join(home, basename(planFile, '.json') + '-film'), size = plan.size ?? [1920, 1080], fps = plan.fps ?? 30; mkdirSync(dir, { recursive: true });
  if (!plan.shots?.length) die('the plan needs a "shots" list');
  const media = {}, clips = [], markers = {}, cues = []; let at = 0;
  for (const [i, s] of plan.shots.entries()) {
    const id = `${String(i + 1).padStart(2, '0')}-${s.shot ?? 'clip'}`, o = { set: { ...(s.set ?? {}) }, size, fps, out: dir, font: plan.font && resolve(home, plan.font) }; let video, count, notes;
    for (const k of ['model', 'screen', 'svg']) if (o.set[k]) o.set[k] = resolve(home, o.set[k]);
    const key = s.video ? '' : fingerprint(s, o), mark = join(dir, `${id}.done`), old = key && existsSync(mark) ? JSON.parse(readFileSync(mark, 'utf8')) : null, kept = old?.key === key && existsSync(old.video) && existsSync(old.notes);
    console.error(`${id} ${kept ? 'unchanged' : '...'}`);
    if (s.video) { video = resolve(home, s.video); if (!existsSync(video)) die(`no file at ${video}`); const p = run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).stdout; count = Math.floor((s.seconds ?? +p) * fps + 1e-6); }
    else if (kept) ({ video, count, notes } = old);
    else if (s.via === 'three') { const w = join(dir, `${id}-web`), made = web(s.shot, o); rmSync(w, { recursive: true, force: true }); run('mv', [made, w]); ({ video, count } = await capture(w, { size, fps })); notes = join(w, 'stage.json'); }
    else { ({ video, count, notes } = render(s.shot, o, id)); rmSync(join(dir, `${id}-frames`), { recursive: true, force: true }); }
    if (key) writeFileSync(mark, JSON.stringify({ key, video, count, notes }));
    media[id] = video; clips.push({ id, src: id, track: 0, at, duration: count, in: 0, audio: false }); markers[id] = at;
    if (notes) for (const c of JSON.parse(readFileSync(notes, 'utf8')).cues) if (c.t * fps < count) cues.push({ ...c, t: at / fps + c.t });
    at += count;
  }
  stop();
  const total = at / fps;
  if (plan.sounds !== false && cues.length) { writeFileSync(join(dir, 'effects.wav'), effects(cues, total)); media.effects = 'effects.wav'; clips.push({ id: 'effects', src: 'effects', track: 1, at: 0, duration: at, in: 0, video: false, gain_db: plan.effects_db ?? -8 }); }
  if (plan.music) { const m = resolve(home, plan.music); if (!existsSync(m)) die(`no music at ${m}`); const r = run('ffmpeg', ['-y', '-v', 'error', '-i', m, '-ar', '48000', '-ac', '2', '-af', 'apad', '-t', String(total + 0.1), join(dir, 'music.wav')]); if (r.status) die(r.stderr); media.music = 'music.wav'; clips.push({ id: 'music', src: 'music', track: 2, at: 0, duration: at, in: 0, video: false, gain_db: plan.music_db ?? -6, fade_out: Math.min(fps, at) }); }
  const cut = join(dir, 'film.json'), out = join(dir, 'film.mp4'); writeFileSync(cut, JSON.stringify({ version: 1, rate: String(fps), size, media, markers, clips }, null, 1));
  for (const f of ['master.wav', 'loudness-ops.json', 'film-mastered.json', 'film.mp4']) rmSync(join(dir, f), { force: true });   // Bloodshot refuses to overwrite, and these are ours
  blood(['project', 'validate', 'film.json'], dir);
  let project = 'film.json'; const sound = clips.some(c => c.video === false);
  if (sound) {
    const l = blood(['project', 'loudness', 'film.json', '--target', String(plan.loudness ?? -14), '--ceiling', '-1', '--master-out', 'master.wav', '--emit-ops'], dir);
    writeFileSync(join(dir, 'loudness-ops.json'), JSON.stringify(l.ops ?? l.result?.ops ?? l)); blood(['project', 'apply', 'film.json', '--ops', 'loudness-ops.json', '-o', 'film-mastered.json'], dir); project = 'film-mastered.json';
  }
  blood(['project', 'render', project, '-o', 'film.mp4', '--codec', 'h264'], dir);
  console.log(out); report(out, dir, fps, at, sound);
}
// Measure the finished file; never trust that it is right because the commands ended well.
function report(file, dir, fps, frames, sound) {
  const p = JSON.parse(run('ffprobe', ['-v', 'error', '-count_packets', '-show_streams', '-of', 'json', file]).stdout).streams, v = p.find(s => s.codec_type === 'video'), a = p.find(s => s.codec_type === 'audio'), bad = [], say = (n, x, ok) => { console.log(`${ok ? 'ok ' : 'BAD'} ${n}: ${x}`); if (!ok) bad.push(n); };
  say('picture', `${v.width}x${v.height} ${v.codec_name} ${v.r_frame_rate}`, true); say('frames', `${v.nb_read_packets} of ${frames}`, +v.nb_read_packets === frames);
  if (sound) { say('sound', a ? `${a.codec_name} ${a.sample_rate} Hz` : 'missing', !!a); const t = run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr, s = t.slice(t.lastIndexOf('Summary')), I = +/I:\s+(-?[\d.]+)/.exec(s)?.[1], P = +/Peak:\s+(-?[\d.]+)/.exec(s)?.[1]; say('loudness', `${I} LUFS, true peak ${P} dBTP`, P <= -0.5); }
  const f = join(dir, 'qa'); rmSync(f, { recursive: true, force: true }); mkdirSync(f); run('ffmpeg', ['-v', 'error', '-i', file, '-vf', 'scale=640:-2', join(f, '%06d.png')]);
  const q = run('bloodshot', ['qa', '--frames', f, '--fps', String(fps), '--flicker', '--json'], {}); let d = {}; try { d = JSON.parse(q.stdout.trim().split('\n').pop()); } catch { try { d = JSON.parse(q.stdout); } catch { /* text */ } }
  writeFileSync(join(dir, 'qa.json'), q.stdout); say('flashes', q.status === 0 ? 'under the limit of three a second' : `see ${join(dir, 'qa.json')}`, q.status === 0);
  const png = join(dir, 'film-sheet.png'), g = run('bloodshot', ['sheet', '--in', f, '--count', '12', '--cols', '4', '--tile-w', '480', '--labels', '--out', png]);   // from the frames: its own video reader fails on new FFmpeg versions
  rmSync(f, { recursive: true, force: true }); console.log(g.status === 0 ? png : `no sheet: ${(g.stderr || g.stdout).trim()}`); if (bad.length) die(`check ${bad.join(', ')}`);
}

// ---------- commands ----------
const [cmd, ...argv] = process.argv.slice(2), o = options(argv), first = o.rest[0], want = w => first ?? die(`${cmd} needs ${w}`);
switch (cmd) {
  case 'doctor': for (const [b, w] of [['ba', 'stage 1, building and rendering'], ['ffmpeg', 'all video files'], ['bloodshot', 'stage 3, the cut and the checks']]) console.log(`${has(b) ? 'ok     ' : 'missing'} ${b} (${w})${has(b) ? '' : '. ' + HOW[b]}`); console.log(`${CHROME.some(p => p && existsSync(p)) ? 'ok     ' : 'missing'} Chrome (filming a web page)`); console.log(`${+process.versions.node.split('.')[0] >= 22 ? 'ok     ' : 'old    '} Node ${process.versions.node}`); break;
  case 'shots': if (!first) for (const n of names()) console.log(n.padEnd(9), readFileSync(join(HERE, 'shots', n + '.js'), 'utf8').split('\n')[0].replace(/^\/\/ \w+: /, '')); else { if (!names().includes(first)) die(`no shot called "${first}"`); const s = readFileSync(join(HERE, 'shots', first + '.js'), 'utf8'), a = s.indexOf('export const defaults'); console.log(s.split('\n')[0].slice(3) + '\n' + s.slice(a, s.indexOf('export function', a)).trim()); } break;
  case 'look': look(want('a shot name'), o); break;
  case 'render': { SESSION = OWN; const r = render(want('a shot name'), o); stop(); console.log(r.video); break; }
  case 'web': { const d = web(want('a shot name'), o); console.log(`${d}\nOpen it: node ${join(HERE, 'mx.mjs')} serve ${d}`); break; }
  case 'capture': console.log((await capture(want('a page folder'), o)).video); break;
  case 'serve': { const s = await serve(want('a folder'), +(o.port ?? 4173)).catch(e => die(e.code === 'EADDRINUSE' ? 'that port is busy; add --port 4174' : e.message)); console.log(`http://localhost:${s.address().port}  (Ctrl+C to stop)`); break; }
  case 'film': SESSION = OWN; await film(want('a plan file')); break;
  case 'stop': { need('ba', HOW.ba); const on = run('ba', ['daemon', 'list']).stdout.includes(`"${SESSION}"`); stop(); console.log(on ? 'closed the warm Baku session for this folder' : 'nothing was open for this folder'); break; }
  default: console.log(HELP); if (cmd && !['help', '--help', '-h'].includes(cmd)) process.exit(1);
}
