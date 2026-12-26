# Le film du portfolio

Un film de 48 secondes : qui est Lucas, ce qu'il a construit, comment lui parler. Fabriqué en code avec [Remotion](https://remotion.dev). Le son est synthétisé par `scripts/son.mjs` : aucun échantillon. Projet à part : le site n'en dépend pas, il lit seulement les fichiers de `../public/film/`.

## Relancer

```bash
npm install                        # une fois
npm run son                        # la bande-son → public/son.wav
npm run rendre -- en-16x9          # les images → out/images/en-16x9 (environ une minute)
npm run encoder -- en-16x9         # → ../public/film/en-16x9.mp4 et .jpg
node scripts/soustitres.mjs        # → ../public/film/en.vtt et fr.vtt
npm run controler                  # vérifie tout et réécrit ../public/film/film.json
```

Fichiers livrés : un MP4 (H.264) par version, en 1920 × 1080 pour le 16:9 et en 864 × 1080 pour le 4:5 (téléphones), et une affiche `.jpg`.

Versions : `en-16x9`, `en-4x5`, `fr-16x9`, `fr-4x5` (plusieurs, séparées par des virgules). Il faut `ffmpeg`, et un Chromium de Playwright (ou `REMOTION_CHROME=/chemin/vers/chrome`).

- Refaire un morceau : `npm run rendre -- en-16x9 570-749`, puis encoder.
- Ne refaire que le son : `npm run son`, puis `npm run encoder -- en-16x9 son`.
- Regarder vite : `npm run studio`, ou `npm run planche -- en-16x9 0,600,1200` (planche d'images dans `out/`).

## Éclairs lumineux : à vérifier après tout changement de mouvement

Le film démarre seul : il ne doit jamais dépasser 3 éclairs par seconde (WCAG 2.3.1, risque pour les personnes épileptiques). `npm run controler -- fichiers` le mesure sur les fichiers livrés, ou directement :

```bash
node scripts/eclairs.mjs ../public/film/en-16x9.mp4 96 54    # 64 80 en 4:5
```

Ce qui fait monter la mesure : un tremblement, du grand texte clair qui se déplace, des aplats clairs qui passent vite. Ce qui marche : des mouvements courts et doux (`E.doux` dans `src/lib.tsx`), des mots dans une boîte fixe dont seule la graisse change.

## Changer un texte

`src/textes/en.json` et `src/textes/fr.json` : un plan par ligne. `l` = lignes en 16:9, `p` = lignes en 4:5, `petite` = la petite ligne du haut. La taille du texte s'adapte à la place. Compter 0,4 s + 0,28 s par mot de lecture. Les temps (`debut`, `fin`, en images) servent de repères : les mouvements sont calés dessus dans le code. Penser à la transcription du site : `../content/film.ts`.

## Où est quoi

| Fichier | Contenu |
| --- | --- |
| `src/lib.tsx` | couleurs, mouvements, texte variable, formes |
| `src/plans/Lui.tsx` | son nom et son portrait, le robot du CERN, les papiers, la question |
| `src/plans/Projets.tsx` | le rapport, Joube, la conversation, l'écran en trois états |
| `src/plans/Extraits.tsx` | les extraits des vraies vidéos de produit |
| `src/plans/Fin.tsx`, `src/fin.mjs` | le mur final ; la place du bouton et l'image d'arrêt |
| `public/clips/`, `public/images/` | extraits et images des produits, données fictives |

Polices : Anybody et B612, licence OFL (`public/polices/`).
