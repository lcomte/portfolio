// Contrôle les fichiers livrés, et écrit ../public/film/film.json : node scripts/controler.mjs [images|fichiers|navigateurs|tout]
import {execFileSync, spawnSync} from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {chromium as nav, webkit} from 'playwright-core';
import {ARRET, BOUTON} from '../src/fin.mjs';
import {chromium as shell, ff} from './outils.mjs';

const IDS = ['en-16x9', 'en-4x5', 'fr-16x9', 'fr-4x5'], DOS = path.resolve('../public/film'), quoi = process.argv[2] ?? 'tout', veut = (x) => quoi === 'tout' || quoi === x;
// images rendues, puis fichiers vidéo : le 4:5 est rendu en 1080 × 1350 et livré en 864 × 1080, en MP4 seulement
const large = (id) => id.endsWith('16x9'), dims = (id) => (large(id) ? [1920, 1080] : [1080, 1350]), dimsV = (id) => (large(id) ? [1920, 1080] : [864, 1080]), types_ = () => ['mp4'], img = (id, f) => `out/images/${id}/${String(f).padStart(4, '0')}.png`, md5 = (f) => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');
let rate = 0; const dit = (ok, ...t) => { if (!ok) rate++; console.log(ok ? 'OK    ' : 'ÉCHEC ', ...t); };

if (veut('images')) {
  const versions = {};
  for (const id of IDS) {
    const fin = md5(img(id, ARRET)); let a = ARRET; while (a > 0 && md5(img(id, a - 1)) === fin) a--; dit(ARRET - a >= 60, id, `plus rien ne bouge depuis l'image ${a}, soit ${((ARRET - a) / 60).toFixed(2)} s avant l'arrêt`);
    // le bouton doit être blanc sur toute sa surface annoncée, et le mur carmin juste à côté
    const [W, H] = dims(id), B = BOUTON[id.slice(3)], b = ff('-i', img(id, ARRET), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'), px = (x, y) => [...b.subarray((y * W + x) * 3, (y * W + x) * 3 + 3)].join();
    dit([[2, 2], [B.w - 3, 2], [2, B.h - 3], [B.w - 3, B.h - 3]].every(([x, y]) => px(B.x + x, B.y + y) === '255,255,255') && [[-4, 5], [5, B.h + 3]].every(([x, y]) => px(B.x + x, B.y + y) === '199,0,64'), id, 'le bouton est à sa place');
    const pc = (v, t) => +((v / t) * 100).toFixed(3);
    versions[id] = {lang: id.slice(0, 2), ratio: id.slice(3), files: types_(id).map((e) => `${id}.${e}`), width: dimsV(id)[0], height: dimsV(id)[1], button: {left: pc(B.x, W), top: pc(B.y, H), width: pc(B.w, W), height: pc(B.h, H)}};
  }
  fs.writeFileSync(`${DOS}/film.json`, `${JSON.stringify({fps: 60, frames: 2880, duration: 48, stopFrame: ARRET, stopTime: +((ARRET + 0.5) / 60).toFixed(4), wallColor: '#C70040', unit: 'percent of width and height', versions}, null, 2)}\n`);
}
if (veut('fichiers')) for (const id of IDS) {
  for (const e of types_(id)) {
    const f = `${DOS}/${id}.${e}`, p = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f])), v = p.streams.find((s) => s.codec_type === 'video'), a = p.streams.find((s) => s.codec_type === 'audio'), [W, H] = dimsV(id), mo = +p.format.size / 1e6, max = large(id) ? 6 : 3.5, d = +p.format.duration;
    dit(v.width === W && v.height === H && Math.abs(d - 48) < 0.05 && mo <= max && v.pix_fmt === 'yuv420p' && v.color_space === 'bt709' && v.r_frame_rate === '60/1', `${id}.${e}`, `${v.width}×${v.height}`, `${d.toFixed(3)} s`, `${mo.toFixed(2)} Mo (max ${max})`, v.codec_name, a.codec_name, v.r_frame_rate, v.pix_fmt, v.color_space);
    const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], {encoding: 'utf8'}).stderr.split('Summary:')[1], I = +r.match(/I:\s+(-?[\d.]+)/)[1], c = +r.match(/Peak:\s+(-?[\d.]+)/)[1]; dit(Math.abs(I + 16) <= 1 && c <= -0.9, `${id}.${e}`, `${I} LUFS, crête vraie ${c} dB`);
  }
  // éclairs lumineux (WCAG 2.3.1), sur les fichiers livrés
  for (const e of types_(id)) { const r = execFileSync('node', ['scripts/eclairs.mjs', `${DOS}/${id}.${e}`, ...(large(id) ? ['96', '54'] : ['64', '80'])], {encoding: 'utf8'}).trim(); dit(r.endsWith('CONFORME'), r); }
}
if (veut('navigateurs')) {
  const types = {'.mp4': 'video/mp4', '.webm': 'video/webm', '.html': 'text/html'}, srv = http.createServer((q, r) => { if (q.url === '/') { r.writeHead(200, {'content-type': 'text/html'}); return r.end('<!doctype html><body style="margin:0;background:#C70040"></body>'); } const f = path.join(DOS, path.basename(q.url)); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } const t = fs.statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range ?? ''), a = m ? +m[1] : 0, z = m && m[2] ? +m[2] : t - 1; r.writeHead(m ? 206 : 200, {'content-type': types[path.extname(f)], 'accept-ranges': 'bytes', 'content-length': z - a + 1, ...(m ? {'content-range': `bytes ${a}-${z}/${t}`} : {})}); fs.createReadStream(f, {start: a, end: z}).pipe(r); }).listen(0), port = await new Promise((ok) => srv.on('listening', () => ok(srv.address().port)));
  for (const [nom, lance] of [['Chromium', () => nav.launch({executablePath: shell() ?? undefined})], ['Chrome', () => nav.launch({channel: 'chrome'})], ['WebKit', () => webkit.launch()]]) {
    let b; try { b = await lance(); } catch { console.log('      ', nom, 'absent, passé'); continue; } const pg = await b.newPage({viewport: {width: 1280, height: 900}}); await pg.goto(`http://localhost:${port}/`);
    for (const id of IDS) for (const e of types_(id)) {
      const r = await pg.evaluate(async ({u, t}) => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.width = 1280; v.style.display = 'block'; v.src = u; document.body.replaceChildren(v); const att = (x) => new Promise((ok, ko) => { v.addEventListener(x, ok, {once: true}); v.addEventListener('error', () => ko(new Error(`erreur ${v.error?.code} ${v.error?.message}`)), {once: true}); setTimeout(() => ko(new Error(`délai : ${x}`)), 15000); });
        try { await att('loadeddata'); await v.play(); await new Promise((ok) => setTimeout(ok, 600)); const joue = v.currentTime; v.pause(); v.currentTime = t; await att('seeked'); await new Promise((ok) => setTimeout(ok, 1500)); return {w: v.videoWidth, h: v.videoHeight, d: v.duration, joue}; } catch (err) { return {err: String(err.message ?? err)}; } }, {u: `/${id}.${e}`, t: (ARRET + 0.5) / 60});
      const [W, H] = dimsV(id);
      // la couleur du mur telle qu'elle s'affiche, comparée au fond de la page (#C70040)
      const px = r.err ? [0, 0, 0] : [...ff('-f', 'image2pipe', '-i', '-', '-vf', 'crop=1:1:1270:4', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-', {input: await pg.screenshot()})].slice(0, 3), ec = Math.max(Math.abs(px[0] - 199), px[1], Math.abs(px[2] - 64)); dit(!r.err && r.w === W && r.h === H && Math.abs(r.d - 48) < 0.05 && r.joue > 0.1 && ec < 3, nom, `${id}.${e}`, r.err ?? `${r.w}×${r.h}, ${r.d.toFixed(3)} s, lecture ${r.joue.toFixed(2)} s, mur affiché ${JSON.stringify(px)} (écart ${ec})`);
    }
    await b.close();
  }
  srv.close();
}
console.log(rate ? `${rate} contrôle(s) en échec` : 'Tout est bon.'); process.exit(rate ? 1 : 0);
