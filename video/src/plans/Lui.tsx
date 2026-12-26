import React from 'react';
import {staticFile} from 'remotion';
import {axeLargeur, borne, C, CAP, E, GRAS, hasard, mesure, mix, pourLargeur, pr, R, T, useCtx} from '../lib';
import {Petite, Titre} from './outils';
import {Robot} from './Robot';

// ---------- Plan 1 : son nom et son visage. Tout est là dès l'image 0 : c'est l'affiche. ----------
export const Plan1: React.FC = () => {
  const {f, P, W, H, m, lignes, plan} = useCtx(), L = lignes(1);
  const pan = P ? {x: 0, y: 620, w: W, h: H - 620} : {x: 1110, y: 0, w: W - 1110, h: H};
  const larg = P ? W - 2 * m : 950, tailles = [Math.min(P ? 170 : 176, pourLargeur(L[0]!, larg, GRAS)), pourLargeur(L[1]!, larg, [118, 880])];
  const y1 = (P ? 84 : 270) + tailles[0]! * CAP, y2 = y1 + (P ? 44 : 60) + tailles[1]! * CAP;
  const glisse = -14 * pr(f, 0, 149, E.lin), hp = P ? 1060 : 1120, lp = (hp * 912) / 1400;
  // Le poids passe d'un mot à l'autre ; chaque mot garde sa place exacte.
  const poids = (i: number) => mix(760, 900, pr(f, 8 + i * 12, 12));
  const mots = [...L[0]!.split(' ').map((t, i, a) => ({t, x: m + mesure(`${a.slice(0, i).join(' ')}${i ? ' ' : ''}`, GRAS) * tailles[0]!, y: y1, taille: tailles[0]!, w: mesure(t, GRAS) * tailles[0]!})), {t: L[1]!, x: m, y: y2, taille: tailles[1]!, w: larg}];
  return <g>
    <R {...pan} c={C.bleu} />
    <clipPath id="pan"><rect {...{x: pan.x, y: P ? 0 : pan.y, width: pan.w, height: P ? H : pan.h}} /></clipPath>
    <image href={staticFile('images/lucas.png')} x={P ? W - lp - 30 : pan.x + (pan.w - lp) / 2 + glisse} y={P ? 470 : 74} width={lp} height={hp} clipPath="url(#pan)" />
    {mots.map((b, i) => { const g = poids(i); return <T key={b.t} t={b.t} x={b.x} y={b.y} taille={b.taille} axes={[axeLargeur(b.t, b.w, b.taille, g), g]} />; })}
    {P ? <g>{plan(1).petite!.replace(' IA', '|IA').replace('AI ', 'AI|').split('|').map((t, i) => <T key={t} t={t} x={m} y={800 + i * 72} taille={58} axes={GRAS} c={C.encre} />)}</g> : <T t={plan(1).petite!} x={m} y={y2 + 130} taille={72} axes={GRAS} c={C.muet} />}
  </g>;
};

// ---------- Plan 2 : le CERN ----------
export const Plan2: React.FC = () => {
  const {f, P, W, H} = useCtx(), sol = P ? 1190 : 950, k = P ? 1.12 : 1.3, plafond = sol - 380 * k, allume = 204;
  const x = mix(-420, P ? 430 : 720, pr(f, 152, 46, E.out)) + Math.max(0, f - 198) * (P ? 0.35 : 0.9), route = Math.max(0, f - 198) * 3 + pr(f, 152, 46, E.out) * 200, feu = pr(f, allume, 4, E.lin);
  const lx = x + 206 * k, ly = sol - 101 * k;
  return <g>
    {Array.from({length: 12}, (_, i) => <R key={i} x={((i * 300 - route) % 3600 + 3600) % 3600 - 300} y={plafond} w={16} h={sol - plafond} c={C.sourd} />)}
    <R x={0} y={plafond - 22} w={W} h={22} c={C.sourd} /><R x={0} y={plafond + 40} w={W} h={8} c={C.ardoise} /><R x={0} y={plafond + 64} w={W} h={8} c={C.ardoise} />
    {feu > 0 && <polygon points={`${lx},${ly - 12} ${lx + 1500},${ly - 300} ${lx + 1500},${sol} ${lx},${ly + 14}`} fill="#1D3140" opacity={feu} />}
    <R x={0} y={sol} w={W} h={10} c={C.barre} /><R x={0} y={sol + 10} w={W} h={H - sol} c="#101C29" />
    <Robot x={x} sol={sol} k={k} t={f} feu={feu} />
    <Petite n={2} /><Titre n={2} />
  </g>;
};

// ---------- Plan 3 : les papiers envahissent l'écran, puis tout se range d'un coup ----------
const Feuille: React.FC<{x: number; y: number; w: number; rot: number; graine: number}> = ({x, y, w, rot, graine}) => {
  const h = w * 1.38; return <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C.clair} stroke={C.barre} strokeWidth={2} />
    <rect x={-w * 0.36} y={-h * 0.38} width={w * (0.3 + 0.2 * hasard(graine))} height={h * 0.035} fill={C.ardoise} />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={-w * 0.36} y={-h * 0.24 + i * h * 0.085} width={w * (0.45 + 0.27 * hasard(graine + i * 5))} height={h * 0.016} fill={C.muet} />)}</g>;
};
export const Plan3: React.FC = () => {
  const {f, P, W, H, mot} = useCtx(), n = P ? 30 : 60, w = P ? 230 : 240, range = 480;
  const haut = P ? 560 : 420, cx = W / 2, cy = P ? 950 : 740, q = pr(f, range, 16, E.io), clos = pr(f, range + 13, 12, E.out), dw = P ? 520 : 560, dh = P ? 400 : 390;
  return <g>
    {Array.from({length: n}, (_, i) => {
      const a = 352 + (i / n) ** 0.7 * (P ? 74 : 92); if (f < a) return null; const h = hasard;
      const tx = mix(-20, W + 20, h(i * 3 + 1)), ty = mix(haut + 130, H + 30, h(i * 7 + 2)), p = pr(f, a, 14, E.out), rot = mix(-38, 38, h(i * 5 + 3));
      const x = mix(tx, cx + (i % 5) - 2, q), y = mix(mix(ty + 34, ty, p), cy - (i / n) * 60 + 20, q);
      return clos >= 1 ? null : <Feuille key={i} x={x} y={y} w={w} rot={mix(mix(rot * 1.08, rot, p), 0, q)} graine={i} />;
    })}
    {f >= range + 13 && <g transform={`translate(${cx} ${cy}) scale(${mix(0.9, 1, clos)})`}>
      <path d={`M${-dw / 2} ${-dh / 2}h${dw * 0.36}l34 44h${dw * 0.64 - 34}v${dh - 44}h${-dw}z`} fill={C.muet} />
      <rect x={-dw / 2 + 26} y={-dh / 2 + 62} width={dw - 52} height={60} fill={C.blanc} />
      <rect x={-dw / 2} y={-dh / 2 + 92} width={dw} height={dh - 92} fill={C.bleu} />
      <path d={`M-196 62l34 34 62 -70`} fill="none" stroke={C.encre} strokeWidth={18} pathLength={1} strokeDasharray={`${borne(pr(f, range + 24, 10))} 1`} />
      <T t={mot('fait')} x={-72} y={94} taille={88} axes={GRAS} c={C.encre} />
    </g>}
    <rect x={0} y={0} width={W} height={haut - 40} fill={C.encre} />
    <Titre n={3} haut={P ? 110 : 110} max={P ? 116 : 116} />
  </g>;
};

// ---------- Plan 15 : la question, seule ----------
export const Plan15: React.FC = () => { const {P, lignes, H, W, m} = useCtx(), L = lignes(15), t = Math.min(P ? 170 : 220, ...L.map((x) => pourLargeur(x, W - 2 * m, GRAS))); return <Titre n={15} max={t} haut={(H - t * (CAP + (L.length - 1) * 1.08)) / 2} pas={4} />; };
