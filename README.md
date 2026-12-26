# lucascomte.com

The portfolio of Lucas Comte, AI engineer, ex-CERN: [lucascomte.com](https://lucascomte.com), also [in French](https://lucascomte.com/fr/).

![Portrait of Lucas Comte next to his name](public/og/home-en.jpg)

Who I am, five projects shown with pictures, my path, and how to reach me. A 48-second film at the top of the home page tells the same story.

## How it is made

- Next.js, exported as static files. No UI library, no animation library, no analytics. The booking calendar (Cal.com) is the only thing that comes from elsewhere, and it loads when you get near it.
- The project pictures are made by a script from real screens of each product, or drawn when the product isn't mine to show. The data in them is made up, or my own.
- The film is made in code too, with Remotion: see [video/README.md](video/README.md).
- Two typefaces under the Open Font License, served locally: [Anybody](https://github.com/Etcetera-Type-Co/Anybody) for titles, and [B612](https://github.com/polarsys/b612), drawn for cockpit screens, for text.
- It reads without JavaScript, by keyboard, with reduced motion and with text at 200%.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serves out/ like the host, http://localhost:3005
npm run check      # links, anchors, languages, images, headings, metadata of the exported site
```

| Where | What |
| --- | --- |
| `content/en.ts`, `content/fr.ts` | Every word of the site, in both languages |
| `content/seo.ts` | Titles, descriptions, dates |
| `content/film.ts` | Film settings: stop frame, button position, transcript |
| `lib/site.ts` | Email, booking links, profiles |
| `lib/routes.ts` | Addresses |
| `assets/work/`, `public/work/` | Source screens, and the project pictures made from them |

Project pictures (`npm run work`), share images, icons and the PDF CV are made with scripts, in a local Chrome. Build first, then run `npm run og`, `npm run icons` or `npm run cv`, and build again.

![A project page: the site diary on WhatsApp](docs/project.jpg)
