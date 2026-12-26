import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { FilmFormat } from '@/content/film'
import type { Locale } from './site'

// Regarde, au moment de construire le site, quels fichiers du film existent dans public/film/.
// Rien à changer dans le code quand ils arrivent : on les dépose, on reconstruit.

export type FilmFiles = Record<FilmFormat, { poster?: string; avif?: string; mp4?: string }>

const file = (name: string) =>
  existsSync(join(process.cwd(), 'public', 'film', name)) ? `/film/${name}` : undefined

export function filmFiles(locale: Locale): FilmFiles {
  const of = (format: FilmFormat) => ({
    poster: file(`${locale}-${format}.jpg`),
    avif: file(`${locale}-${format}.avif`),
    mp4: file(`${locale}-${format}.mp4`),
  })
  return { '16x9': of('16x9'), '4x5': of('4x5') }
}

export const captionsFile = (locale: Locale) => file(`${locale}.vtt`)

export const hasFilm = (f: FilmFiles) =>
  Object.values(f).some((x) => Boolean(x.mp4))
