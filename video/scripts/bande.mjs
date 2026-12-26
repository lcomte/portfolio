// Regarder un passage image par image, à partir des images déjà rendues : node scripts/bande.mjs en-16x9 56-79 [largeur] [colonnes] [sortie.png]
import fs from 'node:fs';
import {ff, images} from './outils.mjs';
const [id, liste, larg = '320', col = '6', sortie = 'out/bande.png'] = process.argv.slice(2), F = images(liste), dos = `out/bande-${process.pid}`;
fs.mkdirSync(dos, {recursive: true}); F.forEach((f, i) => fs.copyFileSync(`out/images/${id}/${String(f).padStart(4, '0')}.png`, `${dos}/${String(i).padStart(3, '0')}.png`));
ff('-i', `${dos}/%03d.png`, '-frames:v', '1', '-vf', `scale=${larg}:-2,tile=${col}x${Math.ceil(F.length / col)}:padding=4:color=0x00AA66`, sortie); fs.rmSync(dos, {recursive: true}); console.log(sortie, F.length);
