import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/** Le Chromium déjà installé par Playwright (ou celui donné dans REMOTION_CHROME), pour ne rien télécharger. */
export const chromium = () => {
  if (process.env.REMOTION_CHROME) return process.env.REMOTION_CHROME;
  const base = path.join(os.homedir(), 'Library/Caches/ms-playwright');
  if (!fs.existsSync(base)) return null;
  for (const d of fs.readdirSync(base).filter((x) => x.startsWith('chromium_headless_shell-')).sort().reverse()) for (const s of fs.readdirSync(path.join(base, d))) {
    const f = path.join(base, d, s, s.includes('chrome-headless-shell') ? 'chrome-headless-shell' : 'headless_shell'); if (fs.existsSync(f)) return f;
  }
  return null;
};
/** « 0,30,60-70,120-300/30 » → liste d'images. */
export const images = (t) => t.split(',').flatMap((m) => { const [, a, b, p] = m.match(/^(\d+)(?:-(\d+))?(?:\/(\d+))?$/); const L = []; for (let i = +a; i <= +(b ?? a); i += +(p ?? 1)) L.push(i); return L; });
export const ff = (...args) => { const o = typeof args.at(-1) === 'object' ? args.pop() : {}; return execFileSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...args], {stdio: [o.input ? 'pipe' : 'ignore', 'pipe', 'inherit'], maxBuffer: 1 << 30, ...o}); };
export const planche = (dos, n, col, sortie) => ff('-i', `${dos}/%03d.png`, '-frames:v', '1', '-vf', `tile=${col}x${Math.ceil(n / col)}:padding=6:color=0x00AA66`, sortie);
