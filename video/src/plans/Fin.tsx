import React from 'react';
import {staticFile} from 'remotion';
import {BOUTON} from '../fin.mjs';
import {Axes, C, CAP, E, GRAS, Ligne, mesure, pourLargeur, pr, R, T, useCtx} from '../lib';

// ---------- Plan 16 : le mur carmin, le bouton, l'adresse. Plus rien ne bouge à partir de l'image 2700. ----------
export const Fin: React.FC = () => {
  const {f, P, W, H, m, lignes, plan, mot} = useCtx(), t = lignes(16)[0]!, b = BOUTON[P ? '4x5' : '16x9'], courriel = mot('courriel');
  const axT: Axes = P ? [112, 860] : [96, 880], larg = P ? W - 2 * m : 1090, taille = Math.min(pourLargeur(t, larg, axT), 330), yT = P ? 120 + taille * CAP : b.y - 120;
  const tb = plan(16).petite!, tailleB = Math.min(pourLargeur(tb, b.w - 90, GRAS), 84), hp = P ? 940 : 1010, lp = (hp * 912) / 1400, monte = (1 - pr(f, 2540, 22)) * 260, pb = pr(f, 2562, 14);
  const axM: Axes = [84, 620], tailleM = Math.min(pourLargeur(courriel, b.w, axM), P ? 80 : 74);
  return <g>
    <R x={0} y={0} w={W} h={H} c={C.carmin} />
    <clipPath id="mur"><rect x={0} y={0} width={W} height={P ? b.y : H} /></clipPath>
    <g clipPath="url(#mur)"><image href={staticFile('images/lucas.png')} x={P ? (W - lp) / 2 : W - lp - 40} y={(P ? 330 : H - hp + 30) + monte} width={lp} height={hp} opacity={pr(f, 2540, 10)} /></g>
    <Ligne t={t} x={m} y={yT} taille={taille} axes={axT} c={C.blanc} a={2520} pas={6} d={10} calme />
    <g opacity={pr(f, 2562, 6)} transform={`translate(0 ${(1 - pb) * 120})`}><R {...b} c={C.blanc} /><T t={tb} x={b.x + (b.w - mesure(tb, GRAS) * tailleB) / 2} y={b.y + b.h / 2 + (tailleB * CAP) / 2} taille={tailleB} axes={GRAS} c={C.carmin} /></g>
    <g opacity={pr(f, 2592, 10, E.out)}><T t={courriel} x={m} y={b.y + b.h + 56 + tailleM * CAP} taille={tailleM} axes={axM} c={C.blanc} /></g>
  </g>;
};
