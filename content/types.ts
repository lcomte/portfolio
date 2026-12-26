import type { Locale } from '../lib/site'

export const projectIds = ['diary', 'tender', 'joube', 'mcp', 'cern'] as const
export type ProjectId = (typeof projectIds)[number]

export const serviceIds = ['mcp-service'] as const
export type ServiceId = (typeof serviceIds)[number]

/** Un projet : la carte de l'accueil, puis sa page. */
export type Project = {
  name: string
  /** Pour qui, et quand. */
  meta: string
  text: string
  part: string
  stack: string
  /** Texte de remplacement et légende de l'image. */
  image: { alt: string; caption: string }
  /** Ce que montre l'extrait vidéo, s'il y en a un. */
  clip?: string
  /** La page : une phrase, le problème, les étapes, ce que Lucas a fait. */
  lead: string
  role: string
  dates: string
  problem: string[]
  does: string[]
  did: string[]
  link?: { label: string; href: string }
  contact: string
}

export type ServicePage = {
  title: string
  intro: string
  sections: { title: string; text?: string; items?: string[] }[]
  /** Combien de ces sections passent avant la section sur fond encre. */
  before: number
  /** Ce qu'on livre : la section sur fond encre. */
  dark: { title: string; items: string[] }
  questions: { q: string; a: string }[]
  project: ProjectId
  contact: string
}

export type CvJob = { dates: string; name: string; role: string; text: string[] }

export type Content = {
  locale: Locale
  header: {
    tagline: string
    work: string
    about: string
    cv: string
    book: string
    copy: string
    copied: string
    otherLang: { short: string; label: string }
    skip: string
    nav: string
  }
  mailSubject: string
  film: {
    label: string
    posterAlt: string
    sound: string
    mute: string
    play: string
    pause: string
    resume: string
    replay: string
    transcript: string
    watch: string
  }
  hero: {
    title: string
    paragraphs: string[]
    facts: { name: string; text: string }[]
    book: string
    note: string
    portraitAlt: string
  }
  work: { title: string; intro: string; see: string; part: string; stack: string }
  projects: Record<ProjectId, Project>
  project: { role: string; dates: string; problem: string; does: string; did: string; paper: string; next: string; service: string; example: string }
  also: { title: string; items: { year: string; name: string; text: string; href?: string; link?: string }[] }
  path: { title: string; more: string; jobs: { dates: string; name: string; role: string; text: string }[] }
  services: {
    title: string
    items: { title: string; text: string; service?: ServiceId }[]
    more: string
    stepsTitle: string
    steps: { title: string; text: string }[]
  }
  tools: { title: string; groups: { name: string; text: string }[] }
  questions: { title: string; items: { q: string; a: string }[] }
  wall: {
    title: string
    text: string
    calendarTitle: string
    calendarNote: string
    calendarLink: string
    calendarLoading: string
    write: string
  }
  about: {
    title: string
    paragraphs: string[]
    paper: string
    paperNote: string
    languages: string
    languagesText: string
    cv: string
    elsewhere: string
  }
  servicePages: Record<ServiceId, ServicePage>
  cv: {
    title: string
    role: string
    summary: string
    see: string
    download: string
    file: string
    experience: string
    jobs: CvJob[]
    skills: string
    skillGroups: { name: string; text: string }[]
    education: string
    educationItems: { dates: string; name: string; text: string }[]
    publication: string
    languages: string
    languagesText: string
    remote: string
  }
  footer: { mcp: string }
  notFound: { title: string; back: string }
}
