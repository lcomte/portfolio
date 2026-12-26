import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {useCtx} from '../lib';
import {page} from './outils';

// Les vraies images des produits (public/clips/), posées au-dessus du dessin. Données fictives.
// debut : première image du film où l'extrait se voit. Le cadre (page().image) coupe ce qui dépasse.
export const Extraits: React.FC = () => {
  const c = useCtx(), {P, langue} = c, {x, y, w, h} = page(c).image;
  const E = [
    {nom: `voix-${langue}-${P ? '4x5' : '16x9'}`, debut: 750, fin: 975, taille: P ? [1080, 912] : [1920, 960], gauche: 0, vu: P ? 1080 : 1920},
    {nom: `lire-${langue}`, debut: 975, fin: 1155, taille: [1920, 795], gauche: P ? 845 : 60, vu: P ? 919 : 1760},
    {nom: `ranger-${langue}`, debut: 1155, fin: 1380, taille: [1920, 795], gauche: P ? 950 : 60, vu: P ? 919 : 1808},
  ] as const;
  return <>{E.map((e) => { const k = w / e.vu, [tw, th] = [e.taille[0]! * k, e.taille[1]! * k]; return (
    <Sequence key={e.nom} from={e.debut} durationInFrames={e.fin - e.debut} layout="none">
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', background: '#F3F2EC'}}>
        <OffthreadVideo muted src={staticFile(`clips/${e.nom}.mp4`)} style={{position: 'absolute', left: -e.gauche * k, top: 0, width: tw, height: th, maxWidth: 'none'}} />
      </div>
    </Sequence>); })}</>;
};
