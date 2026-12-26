import type { ProjectId } from '../content/types.ts'
import type { Locale } from './site.ts'

// Les images des projets (public/work/), fabriquées par scripts/work-images.mjs.
// « tall » : la version pour téléphone, recadrée pour rester lisible.

export const shotSize = { wide: { width: 1600, height: 900 }, tall: { width: 900, height: 1080 } } as const

/** L'écran de Joube est le même dans les deux langues : le produit est en français. */
const name = (id: ProjectId, locale: Locale) => (id === 'joube' ? id : `${id}-${locale}`)

export function shot(id: ProjectId, locale: Locale) {
  const base = `/work/${name(id, locale)}`
  return {
    avif: `${base}.avif`, webp: `${base}.webp`, jpg: `${base}.jpg`,
    tall: { avif: `${base}-tall.avif`, webp: `${base}-tall.webp` },
  }
}

/** Les projets qui ont un extrait vidéo. */
export const clip = (id: ProjectId, locale: Locale) =>
  id === 'diary' || id === 'tender' ? { mp4: `/work/${id}-${locale}.mp4`, poster: `/work/${id}-${locale}.jpg` } : undefined
