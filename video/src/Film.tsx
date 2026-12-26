import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {C, Fournir, Format, FORMATS, Langue} from './lib';
import {Extraits} from './plans/Extraits';
import {Plan1, Plan15, Plan2, Plan3} from './plans/Lui';
import {Fin} from './plans/Fin';
import {Conversation, Ecran, Joube, Produit, Rapport} from './plans/Projets';

export type Props = {langue: Langue; format: Format};
const IMAGES = ['lucas.png', 'joube.jpg', 'report-en.jpg', 'report-fr.jpg'];
export const Film: React.FC<Props> = ({langue, format}) => {
  const f = useCurrentFrame(), {W, H} = FORMATS[format], [pret, setPret] = useState(false), [att] = useState(() => delayRender('polices et images'));
  useEffect(() => {
    const images = IMAGES.map((n) => { const i = new Image(); i.src = staticFile(`images/${n}`); return i.decode(); });
    Promise.all([document.fonts.ready, document.fonts.load('400 20px Anybody'), document.fonts.load('400 20px B612'), ...images]).then(() => { setPret(true); continueRender(att); });
  }, [att]);
  return <AbsoluteFill style={{background: C.encre}}>{pret && <Fournir f={f} langue={langue} format={format}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{display: 'block'}}>
      <rect width={W} height={H} fill={C.encre} />
      {f < 150 ? <Plan1 /> : f < 345 ? <Plan2 /> : f < 570 ? <Plan3 /> : f < 750 ? <Rapport /> : f < 1380 ? <Produit /> : f < 1785 ? <Joube /> : f < 2190 ? <Conversation /> : f < 2370 ? <Ecran /> : f < 2520 ? <Plan15 /> : <Fin />}
    </svg>
    <Extraits />
  </Fournir>}</AbsoluteFill>;
};
