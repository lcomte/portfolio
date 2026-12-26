// La bande-son, entièrement synthétisée : node scripts/son.mjs → public/son.wav (48 kHz, stéréo, 48 s). Aucun échantillon, aucun droit.
// Tous les temps sont en images (60 par seconde), les mêmes que ceux du film. 120 temps par minute : un temps = 30 images.
import fs from 'node:fs';

const SR = 48000, TAU = Math.PI * 2, IPS = 60, N = 48 * SR, S = (f) => f / IPS;
const L = new Float32Array(N), D = new Float32Array(N), RL = new Float32Array(N), RD = new Float32Array(N); // direct, et envoi vers la pièce
let graine = 7; const alea = () => { graine = (graine * 16807) % 2147483647; return (graine / 2147483647) * 2 - 1; };
const midi = (n) => 440 * 2 ** ((n - 69) / 12), borne = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const filtre = () => { let l = 0, b = 0; return (x, fc, q = 0.7) => { const f = 2 * Math.sin((Math.PI * Math.min(fc, 11000)) / SR / 2); let h = 0; for (let k = 0; k < 2; k++) { l += f * b; h = x - l - q * b; b += f * h; } return {l, b, h}; }; };
// Joue fn(t) à l'image f, pendant d secondes. piece : part envoyée dans la réverbération courte.
const joue = (f, d, fn, g = 1, pan = 0, piece = 0, coupe = null) => {
  const i0 = Math.round(S(f) * SR), n = Math.min(N - i0, Math.round(d * SR)), fin = coupe === null ? Infinity : Math.round(S(coupe) * SR), a = (pan + 1) * Math.PI / 4, gl = g * Math.cos(a) * 1.414, gd = g * Math.sin(a) * 1.414;
  for (let i = 0; i < n; i++) { if (i0 + i >= fin) break; const x = fn(i / SR) * Math.min(1, (n - i) / 200) * (fin === Infinity ? 1 : Math.min(1, (fin - i0 - i) / 90)); L[i0 + i] += x * gl; D[i0 + i] += x * gd; if (piece) { RL[i0 + i] += x * gl * piece; RD[i0 + i] += x * gd * piece; } }
};

// ---------- Les instruments ----------
const sub = (f, g, {de = 130, a = 38, dur = 1.1, chute = 26, piece = 0.1, coupe = null} = {}) => { let p = 0; joue(f, dur, (t) => { p += (TAU * (a + de * Math.exp(-t * chute))) / SR; return Math.tanh(Math.sin(p) * 2.4 * Math.exp((-t * 3.4) / dur)); }, g, 0, piece, coupe); };
const claque = (f, g, {fc = 2600, d = 0.24, pan = 0, piece = 0.25, coupe = null} = {}) => { const F = filtre(), G = filtre(); joue(f, d, (t) => F(alea(), fc, 0.6).b * (Math.exp(-t * 26) + (t < 0.026 ? Math.exp(-(t % 0.009) * 300) : 0)) + G(alea(), 6800, 0.7).h * Math.exp(-t * 75) * 0.45, g, pan, piece, coupe); };
const corps = (f, g, hz = 92, d = 0.4, piece = 0.2, coupe = null) => { let p = 0; const F = filtre(); joue(f, d, (t) => { p += (TAU * hz * (1 + 1.4 * Math.exp(-t * 42))) / SR; return Math.sin(p) * Math.exp((-t * 4.6) / d) + F(alea(), 700, 0.8).l * Math.exp(-t * 48) * 0.8; }, g, 0, piece, coupe); };
const souffle = (f, d, f0, f1, forme, g, {pan = 0, q = 0.5, piece = 0.05} = {}) => { const F = filtre(); joue(f, d, (t) => { const k = t / d; return F(alea(), f0 * (f1 / f0) ** k, q).b * forme(k); }, g, pan, piece); };
const cloche = (f, n, g, {d = 1.1, pan = 0, piece = 0.3, dur = 0.42} = {}) => { const h = midi(n); joue(f, d, (t) => (Math.sin(TAU * h * t) + 0.32 * Math.sin(TAU * 2.004 * h * t) * Math.exp(-t * 7) + 0.12 * Math.sin(TAU * 5.4 * h * t) * Math.exp(-t * 26)) * Math.min(1, t / 0.002) * Math.exp(-t / dur), g, pan, piece); };
const clic = (f, g, {hz = 1700, pan = 0, piece = 0.06, d = 0.05} = {}) => { const F = filtre(); joue(f, d, (t) => Math.sin(TAU * hz * t) * Math.exp(-t * 130) * 0.6 + F(alea(), 4800, 0.6).b * Math.exp(-t * 260) * 0.9, g, pan, piece); };
const bois = (f, n, g, pan = 0) => { const h = midi(n); joue(f, 0.3, (t) => (Math.sin(TAU * h * t) + 0.3 * Math.sin(TAU * 3.9 * h * t) * Math.exp(-t * 60)) * Math.exp(-t * 17) * Math.min(1, t / 0.0015), g, pan, 0.22); };

// ---------- La musique, du début à la fin : basse ronde, piano, percussion légère ----------
const MUS = 0.72;
const ACC = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]], BASSE = [33, 29, 36, 31];
const basse = (f, n, d, g) => { const F = filtre(), h = midi(n); joue(f, d, (t) => { const s = Math.sin(TAU * h * t) + 0.42 * Math.sin(TAU * 2 * h * t + 0.4) + 0.16 * Math.sin(TAU * 3 * h * t); return F(Math.tanh(s * 1.3), 420 + 700 * Math.exp(-t * 18), 0.9).l * Math.min(1, t / 0.006) * Math.min(1, (d - t) / 0.05); }, g * MUS, 0, 0.03); };
const grosse = (f, g) => { let p = 0; joue(f, 0.26, (t) => { p += (TAU * (47 + 110 * Math.exp(-t * 44))) / SR; return Math.sin(p) * Math.exp(-t * 12); }, g * MUS, 0, 0.03); };
const balai = (f, g, d = 0.05, pan = 0.2) => { const F = filtre(); joue(f, d, (t) => F(alea(), 7600, 0.7).h * Math.exp((-t * 5) / d), g * MUS, pan, 0.08); };
const rim = (f, g) => { const F = filtre(); joue(f, 0.09, (t) => Math.sin(TAU * 1720 * t) * Math.exp(-t * 90) * 0.5 + Math.sin(TAU * 430 * t) * Math.exp(-t * 60) * 0.6 + F(alea(), 3000, 0.6).b * Math.exp(-t * 110) * 0.7, g * MUS, -0.15, 0.35); };
const piano = (f, notes, d, g) => notes.forEach((n, i) => { const h = midi(n); joue(f + i * 0.35, d, (t) => (Math.sin(TAU * h * t + 1.1 * Math.exp(-t * 7) * Math.sin(TAU * h * t)) + 0.14 * Math.sin(TAU * 7 * h * t) * Math.exp(-t * 32)) * Math.exp((-t * 3) / d) * Math.min(1, t / 0.003), g * MUS * 1.3, (i - 1.5) * 0.25, 0.3); });
const nappe = (f, notes, d, g, fc = 900) => notes.forEach((n, i) => { const h = midi(n), F = filtre(); joue(f, d, (t) => F(2 * ((h * 0.997 * t) % 1) - 1 + (2 * ((h * 1.004 * t + 0.3) % 1) - 1), fc, 0.95).l * Math.min(1, t / (d * 0.25)) * Math.min(1, (d - t) / (d * 0.3)), g * MUS, (i - 1.5) * 0.4, 0.15); });

const papiers = (f) => f >= 345 && f < 480, question = (f) => f >= 2370 && f < 2520, fin = (f) => f >= 2520;
for (let k = 0; k * 30 < 2700; k++) {
  const f = k * 30, m = Math.floor(k / 4) % 4, b = k % 4, a = ACC[m], n = BASSE[m];
  if (question(f)) { if (b % 2 === 0) balai(f, 0.05); if (f === 2370) piano(f, [57, 60, 64, 69], 2.4, 0.09); continue; } // la question se pose presque dans le silence
  if (b === 0) { basse(f, n, 0.42, 0.24); basse(f + 22.5, n, 0.1, 0.24); } if (b === 1) basse(f + 15, n + 12, 0.14, 0.28); if (b === 2) { basse(f, n, 0.2, 0.26); basse(f + 15, n + 7, 0.2, 0.24); }
  if (k >= 5) { if (b === 0 || b === 2) grosse(f, 0.44); if (b === 1 || b === 3) rim(f, 0.2); balai(f + 15, 0.1); if (f >= 570) { balai(f + 7.5, 0.04, 0.03, -0.3); balai(f + 22.5, 0.05, 0.03, -0.3); } }
  if (b === 0) piano(f, a.map((x) => x + 12), 1.6, 0.08);
  if (b === 2 && !papiers(f)) piano(f + 15, a.slice(1).map((x) => x + 12), 0.5, 0.055);
  if (b === 0) nappe(f, a, 2, fin(f) ? 0.05 : 0.032, fin(f) ? 1100 : 700);
  // une petite mélodie dès que l'on montre les projets
  if (f >= 570 && f < 2190) { const M = [[76, 0], [74, 45], [72, 60], [79, 90]]; if (b === 0) for (const [note, d] of M) if ((m + d) % 2 === 0 || m % 2 === 0) bois(f + d, note + (m === 1 ? -3 : m === 3 ? -1 : 0), 0.075, 0.25); }
}

// ---------- Un accent par coupe, et les gestes de l'image ----------
const coupe = (f, g = 1) => { corps(f, 0.42 * g, 104, 0.26, 0.2); claque(f, 0.13 * g, {fc: 2100, d: 0.09}); };
for (const f of [150, 345, 570, 750, 975, 1155, 1380, 1590, 1785, 1935]) { souffle(f - 14, 0.23, 500, 3000, (k) => k ** 2, 0.1); coupe(f); }
[8, 20, 32].forEach((f, i) => { corps(f, 0.3, 110 - i * 8, 0.2); cloche(f, [72, 76, 79][i], 0.09, {dur: 0.5}); }); // son nom
clic(204, 0.3, {hz: 620}); cloche(204, 76, 0.12, {dur: 0.5}); // le phare
{ const F = filtre(), G = filtre(); joue(152, 3.1, (t) => (F(alea(), 260, 0.5).b * 0.4 + G(Math.tanh(4 * Math.sin(TAU * 62 * t)), 330, 0.6).l * 0.3) * Math.min(1, t / 0.4) * Math.min(1, (3.1 - t) / 0.3), 0.09); } // le moteur
for (let i = 0; i < 34; i++) { const F = filtre(), pan = alea() * 0.8; joue(352 + (i / 34) ** 0.7 * 92, 0.09, (t) => F(alea(), 1900, 0.6).b * Math.exp(-t * 50), 0.13 + i * 0.003, pan, 0.15); } // les papiers
souffle(470, 0.36, 400, 3600, (k) => k ** 1.6 * (1 - k ** 20), 0.24); coupe(494, 1.2); cloche(506, 79, 0.16, {dur: 0.7}); cloche(506, 84, 0.1, {dur: 0.7}); // tout se range
for (let i = 0; i < 12; i++) clic(1000 + i * 8, 0.07, {hz: 1500, pan: -0.4 + i * 0.07}); cloche(1100, 81, 0.1, {dur: 0.6}); // 41 documents lus
for (let i = 0; i < 9; i++) bois(1190 + i * 17, 69 + [0, 3, 5, 7, 10, 12, 15, 17, 19][i], 0.1, -0.3 + i * 0.08); // chaque texte à sa place
for (let i = 0; i < 18; i++) clic(1800 + i * 3, 0.06 + 0.02 * alea(), {hz: 1500 + 400 * alea()}); // la question s'écrit
[1884, 1908, 1932].forEach((f, i) => bois(f, 72 + i * 4, 0.14)); cloche(1980, 84, 0.16, {dur: 0.7}); corps(1980, 0.3, 130, 0.16);
[2190, 2250, 2310].forEach((f, i) => { coupe(f, 1.1); piano(f, [[57, 64, 69], [53, 60, 69], [55, 62, 71]][i], 0.8, 0.1); }); for (let i = 0; i < 11; i++) clic(2252 + i * 3, 0.06, {hz: 1300 + i * 40});
// le mur : l'accord final, le bouton, puis plus rien
souffle(2500, 0.33, 300, 2600, (k) => k ** 2, 0.2); sub(2520, 0.5, {de: 70, a: 44, dur: 0.8}); coupe(2520, 1.4);
[48, 55, 60, 64, 67, 74].forEach((n, i) => { const h = midi(n); joue(2520 + i * 0.4, 4.6, (t) => (Math.sin(TAU * h * t) + 0.4 * Math.sin(TAU * 2 * h * t) * Math.exp(-t * 2)) * Math.min(1, t / 0.006) * Math.exp(-t * 0.8) * Math.min(1, (4.6 - t) / 1.2), 0.085, (i - 2.5) * 0.2, 0.3); });
corps(2562, 0.5, 150, 0.14, 0.15); clic(2562, 0.2, {hz: 520}); cloche(2592, 79, 0.1, {dur: 0.6});

// ---------- La pièce : quatre échos courts qui se croisent. On reste proche, presque dans un studio de radio. ----------
{ const T = [1117, 1453, 1789, 2143], B = T.map((n) => new Float32Array(n)), P = [0, 0, 0, 0], bas = [0, 0, 0, 0];
  for (let i = 0; i < N; i++) { const o = B.map((b, j) => b[P[j]]), s = (o[0] + o[1] + o[2] + o[3]) / 2; for (let j = 0; j < 4; j++) { bas[j] += 0.42 * ((o[j] - s) * 0.76 - bas[j]); B[j][P[j]] = (j % 2 ? RD[i] : RL[i]) + bas[j]; P[j] = (P[j] + 1) % T[j]; } L[i] += (o[0] + o[2]) * 0.55; D[i] += (o[1] + o[3]) * 0.55; } }

// ---------- Niveau : un limiteur doux avec anticipation, puis une crête sous -1 dB après encodage ----------
const GAIN = +(process.env.GAIN ?? 1.2), PLAFOND = 10 ** (-2.3 / 20);
{ const av = Math.round(0.004 * SR), red = new Float32Array(N).fill(1); for (let i = 0; i < N; i++) { L[i] *= GAIN; D[i] *= GAIN; const p = Math.max(Math.abs(L[i]), Math.abs(D[i])); red[i] = p > PLAFOND ? PLAFOND / p : 1; }
  const m = new Float32Array(N); { const file = []; let t = 0; for (let i = N - 1; i >= 0; i--) { while (file.length > t && red[file[file.length - 1]] >= red[i]) file.pop(); file.push(i); if (file[t] > i + av) t++; m[i] = red[file[t]]; } }
  let g = 1; const mont = 1 - Math.exp(-1 / (0.0012 * SR)), desc = 1 - Math.exp(-1 / (0.09 * SR)); for (let i = 0; i < N; i++) { g += (m[i] - g) * (m[i] < g ? mont : desc); const k = Math.min(g, red[i]); L[i] *= k; D[i] *= k; } }
const b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40);
let crete = 0; for (let i = 0; i < N; i++) { crete = Math.max(crete, Math.abs(L[i]), Math.abs(D[i])); b.writeInt16LE(Math.round(borne(L[i], -1, 1) * 32767), 44 + i * 4); b.writeInt16LE(Math.round(borne(D[i], -1, 1) * 32767), 46 + i * 4); }
fs.writeFileSync('public/son.wav', b); console.log(`public/son.wav, crête ${(20 * Math.log10(crete)).toFixed(2)} dB`);
