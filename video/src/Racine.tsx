import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Film} from './Film';
import {FORMATS, Format, IPS, Langue, TOTAL} from './lib';

// Les polices sont dans le projet : on attend qu'elles soient prêtes avant de mesurer quoi que ce soit.
const attente = delayRender('polices');
Promise.all([
  new FontFace('Anybody', `url(${staticFile('polices/anybody.woff2')}) format("woff2")`, {weight: '100 900', stretch: '50% 150%'}),
  new FontFace('B612', `url(${staticFile('polices/b612.woff2')}) format("woff2")`),
].map((p) => p.load().then((x) => document.fonts.add(x)))).then(() => document.fonts.ready).then(() => continueRender(attente));

export const Racine: React.FC = () => <>{(['en', 'fr'] as Langue[]).flatMap((langue) => (['16x9', '4x5'] as Format[]).map((format) => (
  <Composition key={langue + format} id={`${langue}-${format}`} component={Film} durationInFrames={TOTAL} fps={IPS} width={FORMATS[format].W} height={FORMATS[format].H} defaultProps={{langue, format}} />
)))}</>;
