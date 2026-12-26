// Rend les images du film : node scripts/rendre.mjs en-16x9[,fr-16x9…] [570-974,2520-2879] [largeur]
// → out/images/<version>/0000.png… On peut ne refaire qu'un morceau : les autres images restent. L'encodage se fait ensuite (encoder.mjs).
import {bundle} from '@remotion/bundler';
import {renderFrames, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from './outils.mjs';

const [ids = 'en-16x9', plages = '0-2879', larg] = process.argv.slice(2), browserExecutable = chromium();
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const id of ids.split(',')) {
  const composition = await selectComposition({serveUrl, id, browserExecutable}), dos = `out/images/${id}${larg ? `-${larg}` : ''}`, t0 = Date.now(); let n = 0;
  fs.mkdirSync(dos, {recursive: true});
  for (const p of plages.split(',')) {
    const [a, b = a] = p.split('-').map(Number);
    await renderFrames({serveUrl, composition, browserExecutable, inputProps: composition.props, frameRange: [a, b], imageFormat: 'png', outputDir: null, concurrency: Number(process.env.COEURS ?? 6), scale: larg ? larg / composition.width : 1, muted: true, timeoutInMilliseconds: 900000, onStart: () => {}, onFrameUpdate: () => {},
      onFrameBuffer: (buf, f) => { n++; fs.writeFileSync(`${dos}/${String(f).padStart(4, '0')}.png`, buf); }});
  }
  console.log(id, n, 'images', ((Date.now() - t0) / 1000).toFixed(0), 's');
}
fs.rmSync(serveUrl, {recursive: true, force: true}); process.exit(0);
