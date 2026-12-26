import { site, type Locale } from './site.ts'
import { projectIds, serviceIds, type ProjectId, type ServiceId } from '../content/types.ts'

export type PageId = 'home' | 'work' | 'about' | 'cv' | ProjectId | ServiceId

export const allPages: PageId[] = ['home', 'work', ...projectIds, ...serviceIds, 'about', 'cv']

const paths: Record<PageId, Record<Locale, string>> = {
  home: { en: '/', fr: '/fr/' },
  work: { en: '/work/', fr: '/fr/projets/' },
  cern: { en: '/work/cern-robots/', fr: '/fr/projets/robots-cern/' },
  mcp: { en: '/work/mcp-server/', fr: '/fr/projets/serveur-mcp/' },
  tender: { en: '/work/tender-ai/', fr: '/fr/projets/appels-d-offres-ia/' },
  joube: { en: '/work/joube/', fr: '/fr/projets/joube/' },
  diary: { en: '/work/whatsapp-site-diary/', fr: '/fr/projets/journal-chantier-whatsapp/' },
  'mcp-service': { en: '/mcp-server-development/', fr: '/fr/developpement-serveur-mcp/' },
  about: { en: '/about/', fr: '/fr/a-propos/' },
  cv: { en: '/cv/', fr: '/fr/cv/' },
}

export const path = (locale: Locale, page: PageId) => paths[page][locale]
export const absolute = (p: string) => `${site.url}${p}`
export const other = (locale: Locale): Locale => (locale === 'en' ? 'fr' : 'en')

const slug = (locale: Locale, id: ProjectId) => path(locale, id).split('/').at(-2) ?? ''
export const slugsOf = (locale: Locale) => projectIds.map((id) => ({ slug: slug(locale, id) }))
export const projectFromSlug = (locale: Locale, s: string) => projectIds.find((id) => slug(locale, id) === s)

/** Les ancres de l'accueil. Chaque bouton de réservation mène à « contact », sur la page où il se trouve. */
export const anchors = {
  en: { work: 'work', about: 'about', contact: 'talk' },
  fr: { work: 'projets', about: 'a-propos', contact: 'parler' },
} as const satisfies Record<Locale, Record<string, string>>
