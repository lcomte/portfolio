// Planche de contrôle : node scripts/planche.mjs en-16x9 0,30,60-70,120-300/30 [largeur] [colonnes] [sortie.png]
import {chromium, images, planche} from './outils.mjs';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [id = 'en-16x9', liste = '0', larg = '640', col = '3', sortie = `out/planche-${id}.png`] = process.argv.slice(2);
const F = images(liste), nb = Math.min(4, F.length), dos = `out/planche-${id}-${process.pid}`;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')}), browserExecutable = chromium();
const navs = await Promise.all(Array.from({length: nb}, () => openBrowser('chrome', {browserExecutable})));
const composition = await selectComposition({serveUrl, id, browserExecutable, puppeteerInstance: navs[0]});
fs.mkdirSync(dos, {recursive: true});
const file = F.map((f, i) => ({f, i}));
await Promise.all(navs.map(async (nav) => { for (let x; (x = file.shift());) await renderStill({serveUrl, composition, frame: x.f, output: `${dos}/${String(x.i).padStart(3, '0')}.png`, scale: +larg / composition.width, browserExecutable, puppeteerInstance: nav}); }));
await Promise.all(navs.map((n) => n.close({silent: true})));
planche(dos, F.length, +col, sortie); fs.rmSync(dos, {recursive: true}); fs.rmSync(serveUrl, {recursive: true, force: true});
console.log(sortie, F.length, 'images'); process.exit(0);
