import React from 'react';
import {staticFile} from 'remotion';
import {borne, C, CAP, E, GRAS, mix, mesure, pourLargeur, pr, T, useCtx} from '../lib';
import {arrive, page, Petite, planA, Texte, Titre} from './outils';

const Cadre: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.ardoise, children}) => { const {x, y, w, h} = page(useCtx()).image; return <g><clipPath id="cadre"><rect x={x} y={y} width={w} height={h} /></clipPath><g clipPath="url(#cadre)"><rect x={x} y={y} width={w} height={h} fill={c} />{children}</g></g>; };

// ---------- 4 : le vrai rapport, en grand : le haut de la page, puis les photos. Rien ne défile (voir les éclairs, README). ----------
export const Rapport: React.FC = () => {
  const c = useCtx(), {f, P, langue} = c, {x, y, w, h} = page(c).image, l = P ? 880 : 826, haut = l * (1839 / 1300), src = staticFile(`images/report-${langue}.jpg`);
  const morceau = (id: string, px: number, dy: number, a: number) => { const e = (1 - pr(f, a, 12)) * 60; return f < a ? null : <g><clipPath id={id}><rect x={px} y={y + 40 + e} width={l} height={h} /></clipPath><image href={src} x={px} y={y + 40 + e - dy} width={l} height={haut} clipPath={`url(#${id})`} /></g>; };
  return <g><Petite n={4} /><Titre n={4} /><Cadre>
    {P ? <>{f < 660 && morceau('haut', x + (w - l) / 2, 0, 570)}{morceau('bas', x + (w - l) / 2, 0.44 * haut, 660)}</>
      : <>{morceau('haut', x + 30, 0, 570)}{morceau('bas', x + w - l - 30, 0.4 * haut, 600)}</>}
  </Cadre></g>;
};
// ---------- 5 à 7 : le titre seulement ; les extraits vidéo viennent par-dessus (Extraits.tsx) ----------
export const Produit: React.FC = () => { const c = useCtx(), n = planA(c, [5, 6, 7]).n; return <g><Petite n={n} /><Titre key={n} n={n} /></g>; };

// ---------- 8 et 9 : Joube ----------
export const Joube: React.FC = () => {
  const c = useCtx(), {f, P} = c, {x, y, w, h} = page(c).image, n = planA(c, [8, 9]).n;
  // Vue d'ensemble, puis on s'approche des semaines et on les parcourt de la première à la dernière.
  const A = P ? {k: 0.56, cx: 40, cy: 30} : {k: 0.725, cx: 0, cy: 60}, B = P ? {k: 0.86, cx: 80, cy: 690} : {k: 1.12, cx: 80, cy: 690};
  const z = pr(f, 1470, 40, E.io), va = pr(f, 1540, 200, E.io), fin = 2300 - w / B.k;
  const k = mix(A.k, B.k, z), cx = mix(mix(A.cx, B.cx, z), fin, va), cy = Math.min(mix(A.cy, B.cy, z), 1350 - h / k), monte = (1 - pr(f, 1380, 14)) * 70;
  return <g><Petite n={n} /><Titre key={n} n={n} /><Cadre c={C.blanc}><image href={staticFile('images/joube.jpg')} x={x - cx * k} y={y - cy * k + monte} width={2400 * k} height={1350 * k} /></Cadre></g>;
};

// ---------- 10 et 11 : la conversation ----------
export const Conversation: React.FC = () => {
  const c = useCtx(), {f, P, liste, mot} = c, {x, y, w} = page(c).image, n = planA(c, [10, 11]).n, q = liste('question'), b = P ? 40 : 70, r = P ? liste('reponse') : [liste('reponse').join(' ')], t = P ? 46 : 54, tr = Math.min(P ? 66 : 80, ...r.map((s) => pourLargeur(s, w - 2 * b - 76, GRAS)));
  const lettres = Math.floor(borne((f - 1800) / 54) * q.join('').length), lq = P ? 780 : 960, xq = x + w - b - lq, yq = y + b;
  const lig = q.map((s, i) => s.slice(0, Math.max(0, lettres - (i ? q[0]!.length : 0)))), hq = t * 1.18 * 2 + 56, ye = yq + hq + (P ? 66 : 62), pas = P ? 58 : 58;
  const hr = P ? 262 : 250, yr = ye + 2 * pas + 44, pr2 = arrive(f, 1980, 14);
  return <g><Petite n={n} /><Titre key={n} n={n} />
    <Cadre>
      <rect x={xq} y={yq} width={lq} height={hq} fill={C.bleu} />
      {lig.map((s, i) => <T key={i} t={s} x={xq + 34} y={yq + 34 + t * CAP + i * t * 1.18 + 6} taille={t} axes={[104, 760]} c={C.encre} />)}
      {liste('etapes').map((s, i) => { const a = 1884 + i * 24, p = arrive(f, a, 8); return f < a ? null : <g key={s} opacity={p}><path d={`M${x + b} ${ye + i * pas - 12}l13 13 24 -28`} fill="none" stroke={C.vert} strokeWidth={7} /><Texte x={x + b + 60} y={ye + i * pas} t={s} taille={P ? 38 : 40} c={C.blanc} /></g>; })}
      {f >= 1980 && <g transform={`translate(0 ${(1 - pr2) * 160})`} opacity={pr(f, 1980, 6)}>
        <rect x={x + b} y={yr} width={w - 2 * b} height={hr} fill={C.blanc} />
        {r.map((s, i) => <T key={s} t={s} x={x + b + 36} y={yr + 40 + tr * CAP + i * tr * 1.12} taille={tr} axes={GRAS} c={C.encre} />)}
        <g opacity={pr(f, 2010, 8)}><Texte x={x + b + 36} y={yr + hr - 34} t={mot('source')} taille={P ? 32 : 36} gras c={C.ardoise} /></g>
      </g>}
    </Cadre></g>;
};

// ---------- 12 à 14 : le même écran, en croquis, en code, puis fini ----------
const CODE = [['export function', ' Reports({ sites }) {'], ['  return', ' ('], ['    <List', ' title={t.today}>'], ['      {sites.map', '((site) => ('], ['        <Row', ' key={site.id}'], ['             name', '={site.name}'], ['             ready', '={site.done} />'], ['      ))}', ''], ['      <Send', ' to={client} />'], ['    </List>', ''], ['  )', '']];
export const Ecran: React.FC = () => {
  const c = useCtx(), {f, P, liste} = c, {x, y, w, h} = page(c).image, n = planA(c, [12, 13, 14]).n, [titre, ...reste] = liste('ecran') as [string, ...string[]], noms = reste.slice(0, 3), pret = reste[3]!, envoyer = reste[4]!;
  const g = {x: x + (P ? 50 : 270), w: w - (P ? 100 : 540), y: y + (P ? 60 : 50)}, lh = P ? 128 : 124, ly = g.y + (P ? 130 : 128), tl = P ? 40 : 44;
  const trace = {fill: 'none', stroke: C.muet, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const, d = (i: number) => ({pathLength: 1, strokeDasharray: `${borne((f - 2192 - i * 3) / 12)} 1`});
  const main = (X: number, Y: number, L: number, H: number) => `M${X + 4} ${Y - 3}L${X + L - 3} ${Y + 4}L${X + L + 3} ${Y + H - 4}L${X - 3} ${Y + H + 3}Z`;
  return <g><Titre key={n} n={n} haut={P ? 176 : 96} max={P ? 116 : 128} />
    {n === 12 && <Cadre c={C.sourd}>
      <path d={main(g.x, g.y - 20, g.w, h + 90)} {...trace} {...d(0)} /><path d={`M${g.x + 40} ${g.y + 60}q90 -34 180 0t180 0`} {...trace} {...d(1)} />
      {noms.map((s, i) => <g key={s}><path d={main(g.x + 36, ly + i * lh, g.w - 72, lh - 26)} {...trace} {...d(2 + i)} /><path d={`M${g.x + 76} ${ly + i * lh + 52}q60 -26 120 0t120 0t120 0`} {...trace} {...d(3 + i)} /><path d={`M${g.x + g.w - 150} ${ly + i * lh + 46}l24 24 46 -52`} {...trace} {...d(4 + i)} /></g>)}
      <path d={main(g.x + 36, ly + 3 * lh + 14, 360, 96)} {...trace} {...d(7)} /></Cadre>}
    {n === 13 && <Cadre c="#101C29">{CODE.map(([a, b], i) => f < 2251 + i * 3 ? null : <text key={i} x={x + (P ? 44 : 90)} y={y + (P ? 90 : 84) + i * (P ? 66 : 66)} fontSize={P ? 36 : 44} style={{fontFamily: 'Menlo, monospace', whiteSpace: 'pre'}}><tspan fill={C.vert}>{a}</tspan><tspan fill={C.bleu}>{b}</tspan></text>)}</Cadre>}
    {n === 14 && <Cadre c={C.bleu}>
      <rect x={g.x} y={g.y - 20} width={g.w} height={h + 90} fill={C.blanc} /><T t={titre} x={g.x + 40} y={g.y + 74} taille={P ? 60 : 68} axes={GRAS} c={C.encre} />
      {noms.map((s, i) => <g key={s}><rect x={g.x + 36} y={ly + i * lh} width={g.w - 72} height={lh - 22} fill="#E9F1F5" /><Texte x={g.x + 70} y={ly + i * lh + (lh - 22) / 2 + tl * 0.36} t={s} taille={tl} gras c={C.encre} />
        <g><path d={`M${g.x + g.w - (P ? 210 : 230)} ${ly + i * lh + (lh - 22) / 2 + 2}l12 12 24 -28`} fill="none" stroke="#1F7A4D" strokeWidth={8} /><Texte x={g.x + g.w - 64} y={ly + i * lh + (lh - 22) / 2 + tl * 0.36} t={pret} taille={tl * 0.9} gras ancre="end" c="#1F7A4D" /></g></g>)}
      <rect x={g.x + 36} y={ly + 3 * lh + 14} width={mesure(envoyer, GRAS) * 44 + 72} height={96} fill={C.encre} /><T t={envoyer} x={g.x + 72} y={ly + 3 * lh + 77} taille={44} axes={GRAS} c={C.blanc} /></Cadre>}
  </g>;
};
