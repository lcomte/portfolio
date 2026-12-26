import React, {createContext, useContext} from 'react';
import en from './textes/en.json';
import fr from './textes/fr.json';

// ---------- Couleurs, formats ----------
export const C = {encre: '#0B1420', clair: '#F4F8FA', bleu: '#C4D8E2', muet: '#9DBBC9', barre: '#5C7C8E', ardoise: '#36505F', sourd: '#22343F', ombre: '#3A5564', carmin: '#C70040', blanc: '#FFFFFF', vert: '#8FE0B0'};
export const IPS = 60, TOTAL = 2880;
export type Langue = 'en' | 'fr';
export type Format = '16x9' | '4x5';
export const FORMATS: Record<Format, {W: number; H: number; m: number}> = {'16x9': {W: 1920, H: 1080, m: 90}, '4x5': {W: 1080, H: 1350, m: 60}};
export type Plan = {n: number; debut: number; fin: number; l: string[]; p: string[]; petite?: string; petiteP?: string[]; suite?: boolean};
export type Textes = {plans: Plan[]; mots: Record<string, string | string[]>};
export const TEXTES: Record<Langue, Textes> = {en, fr};

type Ctx = {f: number; P: boolean; W: number; H: number; m: number; langue: Langue; ou: <A>(paysage: A, portrait: A) => A; tr: <A>(en: A, fr: A) => A; plan: (n: number) => Plan; lignes: (n: number) => string[]; mot: (k: string) => string; liste: (k: string) => string[]};
const Contexte = createContext<Ctx | null>(null);
export const Fournir: React.FC<{f: number; langue: Langue; format: Format; children: React.ReactNode}> = ({f, langue, format, children}) => {
  const P = format === '4x5', T = TEXTES[langue];
  const plan = (n: number) => T.plans.find((p) => p.n === n)!;
  return <Contexte.Provider value={{f, P, ...FORMATS[format], langue, ou: (a, b) => (P ? b : a), tr: (a, b) => (langue === 'fr' ? b : a), plan, lignes: (n) => (P ? plan(n).p : plan(n).l), mot: (k) => T.mots[k] as string, liste: (k) => T.mots[k] as string[]}}>{children}</Contexte.Provider>;
};
export const useCtx = () => useContext(Contexte)!;

// ---------- Mouvement (tout est en images) ----------
export const borne = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const E = {
  lin: (x: number) => x,
  in: (x: number) => x * x * x,
  in2: (x: number) => x * x,
  out: (x: number) => 1 - (1 - x) ** 4,
  expo: (x: number) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x)),
  doux: (x: number) => (1 - Math.cos(Math.PI * x)) / 2,
  io: (x: number) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2),
};
// 0 → 1 à partir de l'image a, en d images.
export const pr = (f: number, a: number, d: number, e: (x: number) => number = E.out) => e(borne((f - a) / d));
export const hasard = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const hex = (c: string) => (c[0] === '#' ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : c.match(/\d+/g)!.map(Number));
export const teinte = (a: string, b: string, p: number) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i]!, borne(p)))).join(',')})`; };

// ---------- Texte : la police variable, mesurée ----------
export const CAP = 0.675, XH = 0.593, ESPACEMENT = -0.015;
// Un seul style de titre, comme sur le site : large et gras.
export const GRAS: Axes = [112, 820];
export type Axes = readonly [number, number]; // largeur 50 à 150, graisse 100 à 900
const q = (a: Axes): Axes => [Math.round(borne(a[0], 50, 150) * 2) / 2, Math.round(borne(a[1], 100, 900) / 2) * 2];
const reglage = (a: Axes) => `"wdth" ${a[0]}, "wght" ${a[1]}`;
const cache = new Map<string, number>();
let sonde: HTMLSpanElement | null = null;
// Largeur d'un texte pour une taille de 1.
export const mesure = (t: string, axes: Axes) => {
  const a = q(axes), cle = `${a[0]}|${a[1]}|${t}`, vu = cache.get(cle);
  if (vu !== undefined) return vu;
  if (!sonde) { sonde = document.createElement('span'); Object.assign(sonde.style, {position: 'absolute', visibility: 'hidden', whiteSpace: 'pre', fontFamily: 'Anybody', fontSize: '1000px', lineHeight: '1', left: '0', top: '0', letterSpacing: `${ESPACEMENT}em`}); document.body.append(sonde); }
  sonde.style.fontVariationSettings = reglage(a); sonde.textContent = t.replaceAll(' ', '\u00a0');
  const w = sonde.getBoundingClientRect().width / 1000; cache.set(cle, w); return w;
};
export const pourLargeur = (t: string, largeur: number, axes: Axes) => largeur / mesure(t, axes);
const dicho = (fn: (x: number) => number, cible: number, a: number, b: number) => { for (let i = 0; i < 18; i++) { const c = (a + b) / 2; if (fn(c) < cible) a = c; else b = c; } return (a + b) / 2; };
// Largeur d'axe qui fait tenir le texte dans la boîte, à taille et graisse fixées.
export const axeLargeur = (t: string, largeur: number, taille: number, graisse: number) => dicho((w) => mesure(t, [w, graisse]) * taille, largeur, 50, 150);
export const mixA = (a: Axes, b: Axes, p: number): Axes => [mix(a[0], b[0], p), mix(a[1], b[1], p)];

export type PropsT = {t: string; x: number; y: number; taille: number; axes: Axes; c?: string; sx?: number; sy?: number; o?: number; rot?: number; contour?: string};
// Un texte posé sur sa ligne de base.
export const T: React.FC<PropsT> = ({t, x, y, taille, axes, c = C.clair, sx = 1, sy = 1, o, rot, contour}) => (
  <text transform={`translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}${sx !== 1 || sy !== 1 ? ` scale(${sx} ${sy})` : ''}`} fill={c} fontSize={taille} opacity={o} style={{fontFamily: 'Anybody', fontVariationSettings: reglage(q(axes)), letterSpacing: `${ESPACEMENT}em`, whiteSpace: 'pre', textRendering: 'geometricPrecision', ...(contour ? {stroke: contour, strokeWidth: 22, paintOrder: 'stroke'} : {})}}>{t}</text>
);
// Une ligne de mots qui prennent du volume l'un après l'autre, chacun dans sa boîte : la ligne ne saute jamais.
export type Sortie = 'net' | 'muet';
export const Ligne: React.FC<{t: string; x: number; y: number; taille: number; axes: Axes | ((i: number, n: number) => Axes); c?: string | ((i: number, n: number) => string); a: number; pas?: number; d?: number; fin?: number; sortie?: Sortie; calme?: boolean; contour?: string}> = ({t, x, y, taille, axes, c = C.clair, a, pas = 3, d = 8, fin, sortie = 'muet', calme, contour}) => {
  const {f} = useCtx(), mots = t.split(' '), n = mots.length, A = (i: number) => (typeof axes === 'function' ? axes(i, n) : axes);
  let cx = x;
  return <g>{mots.map((mo, i) => {
    const ax = A(i), x0 = cx, w = mesure(mo, ax) * taille; cx += w + mesure(' ', ax) * taille;
    const deb = a + i * pas, s = fin === undefined || sortie === 'net' ? 0 : pr(f, fin - 5, 5, E.in2);
    if (f < deb || (fin !== undefined && f >= fin)) return null;
    const e = pr(f, deb, d, E.out), k = calme ? 1 : 1 + 0.34 * Math.exp(-0.42 * (f - deb)) * (1 - borne((f - deb) / 14));
    const v = mixA([50, 100], ax, e * (1 - s)), l = mesure(mo, v) * taille;
    return <T key={i} t={mo} x={x0} y={y} taille={taille} axes={v} sx={l > w ? w / l : 1} sy={k * (1 - 0.86 * s)} c={typeof c === 'function' ? c(i, n) : c} contour={contour} />;
  })}</g>;
};

// ---------- Formes ----------
export const R: React.FC<{x: number; y: number; w: number; h: number; c?: string; rot?: number; o?: number}> = ({x, y, w, h, c = C.barre, rot, o}) => (w <= 0 || h <= 0 ? null : <rect x={x} y={y} width={w} height={h} fill={c} opacity={o} transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined} />);
