// Encode les images rendues : node scripts/encoder.mjs [en-16x9,…] [mp4,jpg,son] → ../public/film/<version>.mp4 et .jpg (l'image 0). « son » : ne refait que le son.
import fs from 'node:fs';
import {ff} from './outils.mjs';

const ids = (process.argv[2] ?? 'en-16x9,en-4x5,fr-16x9,fr-4x5').split(','), quoi = (process.argv[3] ?? 'mp4,jpg').split(','), dos = '../public/film';
// Plus le réglage (crf) est haut, plus c'est léger. Cible, son compris : 6 Mo en 16:9, 3,5 Mo en 4:5.
// Le 4:5 est pour les téléphones : un seul fichier, en H.264, que presque tous décodent par le matériel, réduit à 864 × 1080 et à 60 images par seconde.
const X264 = {'16x9': {crf: 25.2, taille: '1920:1080'}, '4x5': {crf: 27, taille: '864:1080'}};
// Un seul format : le H.264 se lit partout. L'AV1 pesait presque autant et plantait dans Firefox juste avant la fin.
// La courbe est marquée sRGB, pas bt709 : c'est celle des images rendues. Sans cela, Chrome et Safari sur Mac éclaircissent
// le carmin du mur final, et on voit la couture avec la page (vérifié : #CE0048 au lieu de #C70040).
const couleurs = ['-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-colorspace', 'bt709', '-color_range', 'tv'], vf = (taille) => `scale=${taille}:in_range=pc:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p,setparams=color_primaries=bt709:color_trc=iec61966-2-1:colorspace=bt709:range=tv`;
fs.mkdirSync(dos, {recursive: true});
for (const id of ids) {
  const f = id.slice(3), entree = (taille) => ['-framerate', '60', '-i', `out/images/${id}/%04d.png`, '-i', 'public/son.wav', '-map', '0:v', '-map', '1:a', '-vf', vf(taille)];
  if (quoi.includes('mp4')) ff(...entree(X264[f].taille), '-c:v', 'libx264', '-preset', 'veryslow', '-crf', String(X264[f].crf), '-tune', 'animation', '-profile:v', 'high', '-level', '4.2', '-g', '120', '-x264-params', 'rc-lookahead=120:ref=4:me=umh', ...couleurs, '-c:a', 'aac', '-b:a', '128k', '-t', '48', '-movflags', '+faststart', `${dos}/${id}.mp4`);
  if (quoi.includes('son')) for (const [e, c] of [['mp4', ['-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart']]]) { // ne refait que le son, sans toucher à l'image
    const s = `${dos}/${id}.${e}`, t = `out/${id}.${e}`; ff('-i', s, '-i', 'public/son.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', ...c, '-t', '48', t); fs.copyFileSync(t, s); fs.unlinkSync(t);
  }
  if (quoi.includes('jpg')) ff('-i', `out/images/${id}/0000.png`, '-pix_fmt', 'yuvj444p', '-q:v', '2', `${dos}/${id}.jpg`);
  console.log(id, quoi.filter((e) => e !== 'son' && fs.existsSync(`${dos}/${id}.${e}`)).map((e) => `${e} ${(fs.statSync(`${dos}/${id}.${e}`).size / 1e6).toFixed(2)} Mo`).join(', '));
}
