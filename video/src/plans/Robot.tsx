import React from 'react';
import {C, teinte} from '../lib';

// ---------- Le robot : barres et aplats, vu de côté. Origine au sol, au milieu ; il regarde à droite. ----------
type Encres = {corps: string; detail: string; roue: string; trou: string; ombre: string};
const VRAI: Encres = {corps: C.clair, detail: C.muet, roue: C.barre, trou: C.encre, ombre: C.sourd};
const Roue: React.FC<{x: number; y: number; r: number; a: number; e: Encres; fond?: boolean}> = ({x, y, r, a, e, fond}) => <g transform={`translate(${x} ${y}) rotate(${a})`}>
  <circle r={r} fill={fond ? e.ombre : e.roue} />{!fond && <><circle r={r * 0.62} fill={e.trou} />{[0, 60, 120].map((d) => <rect key={d} x={-r * 0.62} y={-r * 0.1} width={r * 1.24} height={r * 0.2} fill={e.corps} transform={`rotate(${d})`} />)}</>}
</g>;
export const Robot: React.FC<{x: number; sol: number; k: number; t: number; penche?: number; feu?: number}> = ({x, sol, k, t, penche = 0, feu = 1}) => {
  const V = VRAI, on = (c: string) => (feu < 1 ? teinte(C.ombre, c, feu) : c), e: Encres = {corps: on(V.corps), detail: on(V.detail), roue: on(V.roue), trou: V.trou, ombre: V.ombre}, a = t * 5.2, bras = -34 + 16 * Math.sin(t / 26), coude = 74 + 22 * Math.sin(t / 26 + 0.9), pince = 7 + 5 * Math.sin(t / 13), rebond = Math.round(2 * Math.sin(t * 0.9));
  return <g transform={`translate(${x} ${sol}) scale(${k})`}>
    <Roue x={-92} y={-50} r={46} a={a} e={e} fond /><Roue x={158} y={-50} r={46} a={a} e={e} fond />
    <g transform={`translate(0 ${rebond}) rotate(${penche} 0 -60)`}>
      {/* le bras : trois barres et une pince */}
      <g transform={`translate(-96 -150) rotate(${bras})`}><rect x={-17} y={-128} width={34} height={136} fill={e.detail} />
        <g transform={`translate(0 -122) rotate(${coude})`}><rect x={-13} y={-124} width={26} height={132} fill={e.corps} /><rect x={-22} y={-22} width={44} height={44} fill={e.roue} />
          <g transform="translate(0 -122) rotate(24)"><rect x={-21} y={-16} width={42} height={18} fill={e.detail} /><rect x={-21 - pince / 2} y={-52} width={11} height={40} fill={e.corps} /><rect x={10 + pince / 2} y={-52} width={11} height={40} fill={e.corps} /></g>
        </g><rect x={-27} y={-12} width={54} height={40} fill={e.roue} /></g>
      {/* le châssis, bas et large */}
      <path d="M-206 -74 V-150 H132 L206 -112 V-74 Z" fill={e.corps} />
      <rect x={-206} y={-88} width={412} height={14} fill={e.detail} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-184 + i * 26} y={-134} width={12} height={32} fill={e.trou} />)}
      {/* la caméra, sur son mât : c'est elle qui filme */}
      <rect x={70} y={-226} width={16} height={80} fill={e.detail} /><rect x={34} y={-270} width={104} height={56} fill={e.corps} /><rect x={110} y={-260} width={28} height={36} fill={e.trou} /><rect x={138} y={-254} width={12} height={24} fill={e.detail} />
      <rect x={178} y={-112} width={28} height={22} fill={on(C.blanc)} />
    </g>
    <Roue x={-128} y={-52} r={52} a={a} e={e} /><Roue x={122} y={-52} r={52} a={a} e={e} />
  </g>;
};
