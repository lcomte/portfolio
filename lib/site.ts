// Les réglages du site. Changer de lien de réservation, d'e-mail ou de profil se fait ici, une ligne.

export type Locale = 'en' | 'fr'

export const site = {
  name: 'Lucas Comte',
  url: 'https://lucascomte.com',
  email: 'contact@lucascomte.com',
  linkedin: 'https://www.linkedin.com/in/lucas-comte-2011a1161/',
  github: 'https://github.com/lcomte',
  openalex: 'https://openalex.org/A5114751510',
  orcid: 'https://orcid.org/0009-0006-6876-2783',
  // Ligne obligatoire, mot pour mot, sur toutes les pages.
  legal: 'Lucas Comte · Entrepreneur individuel (EI) · SIRET 889 059 606 00018 · contact@lucascomte.com',
} as const

// Rendez-vous de 30 minutes chacun, malgré l'adresse française.
export const booking: Record<Locale, string> = {
  en: 'https://cal.com/allwayz/30min',
  fr: 'https://cal.com/allwayz/15min',
}

export const paper = {
  title:
    'Towards Increasing Robot Autonomy in CHARM Facility: Network Performance, 3D Perception, and Human Robot Interface',
  venue: 'ICINCO 2024, Porto',
  pages: '445–452',
  doi: '10.5220/0013020100003822',
  url: 'https://doi.org/10.5220/0013020100003822',
} as const
