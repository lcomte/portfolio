// Les sous-titres : node scripts/soustitres.mjs → ../public/film/en.vtt et fr.vtt. Les textes à l'écran.
import fs from 'node:fs';
const t = (f) => { const s = f / 60, m = Math.floor(s / 60); return `00:${String(m).padStart(2, '0')}:${(s - m * 60).toFixed(3).padStart(6, '0')}`; };
for (const l of ['en', 'fr']) {
  const {plans} = JSON.parse(fs.readFileSync(`src/textes/${l}.json`, 'utf8'));
  const C = plans.map((p) => [p.debut, Math.min(p.fin + 1, 2850), [p.l.join(' '), p.suite ? '' : p.petite].filter(Boolean).join('\n')]);
  fs.writeFileSync(`../public/film/${l}.vtt`, `WEBVTT\nLanguage: ${l}\n\n${C.map(([a, b, x], i) => `${i + 1}\n${t(a)} --> ${t(b)}\n${x}\n`).join('\n')}`); console.log(`${l}.vtt`, C.length, 'sous-titres');
}
