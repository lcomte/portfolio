import React from 'react';
import {CAP, C, E, GRAS, Ligne, pourLargeur, pr, useCtx} from '../lib';

export type Ctx = ReturnType<typeof useCtx>;
export const planA = (c: Ctx, numeros: number[]) => numeros.map((n) => c.plan(n)).find((p) => c.f >= p.debut && c.f <= p.fin)!;
export const Texte: React.FC<{x: number; y: number; t: string; taille: number; c?: string; gras?: boolean; ancre?: 'start' | 'middle' | 'end'; o?: number}> = ({x, y, t, taille, c = C.muet, gras, ancre, o}) => (
  <text x={x} y={y} fontSize={taille} fill={c} opacity={o} textAnchor={ancre} style={{fontFamily: 'B612', fontWeight: gras ? 700 : 400, whiteSpace: 'pre', textRendering: 'geometricPrecision'}}>{t}</text>
);
// Où se posent la petite ligne, le titre et l'image du produit. Les mêmes partout.
export const page = (c: Ctx) => (c.P ? {petite: 86, taillePetite: 34, haut: 176, max: 116, image: {x: 60, y: 520, w: 960, h: 830}} : {petite: 78, taillePetite: 32, haut: 116, max: 108, image: {x: 90, y: 246, w: 1740, h: 834}});
// La petite ligne : quel projet, quand, quel rôle.
export const Petite: React.FC<{n: number}> = ({n}) => {
  const c = useCtx(), {f, P, m, plan} = c, pl = plan(n), g = page(c); if (!pl.petite) return null;
  const L = P ? (pl.petiteP ?? [pl.petite]) : [pl.petite], p = pl.suite ? 1 : pr(f, pl.debut, 8);
  return <g opacity={p}>{L.map((t, i) => <Texte key={t} x={m} y={g.petite + (i - (L.length - 1) * 0.6) * g.taillePetite * 1.35} t={t} taille={g.taillePetite} gras c={C.muet} />)}</g>;
};
// Le titre d'un plan : chaque mot prend du poids, puis plus rien ne bouge.
export const Titre: React.FC<{n: number; haut?: number; max?: number; larg?: number; a?: number; c?: string; pas?: number}> = ({n, haut, max, larg, a, c: couleur = C.clair, pas = 3}) => {
  const c = useCtx(), {W, m, lignes, plan} = c, L = lignes(n), g = page(c), l0 = larg ?? W - 2 * m;
  const taille = Math.min(max ?? g.max, ...L.map((t) => pourLargeur(t, l0, GRAS))), y0 = (haut ?? g.haut) + taille * CAP; let k = 0;
  return <g>{L.map((t, i) => { const deb = (a ?? plan(n).debut) + k * pas; k += t.split(' ').length; return <Ligne key={i} t={t} x={m} y={y0 + i * taille * 1.08} taille={taille} axes={GRAS} a={deb} pas={pas} d={8} c={couleur} calme />; })}</g>;
};
export const arrive = (f: number, a: number, d = 12) => pr(f, a, d, E.out);
