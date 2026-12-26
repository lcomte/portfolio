import { content } from '@/content'
import { film } from '@/content/film'
import { seo } from '@/content/seo'
import { projectIds, serviceIds, type Content } from '@/content/types'
import { filmFiles } from './film'
import { videoDuration } from './mp4'
import { absolute, path, type PageId } from './routes'
import { shot } from './work'
import { paper, site, type Locale } from './site'
import { ogImage } from './seo'

// Données structurées. Règle : rien ici qui ne soit écrit quelque part sur la page.

const includes = <T extends string>(list: readonly T[], x: string): x is T => (list as readonly string[]).includes(x)

const personId = `${site.url}/#lucas`
const siteId = `${site.url}/#site`

const person = (c: Content) => ({
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  url: `${site.url}/`,
  image: `${site.url}/lucas-comte.jpg`,
  jobTitle: c.cv.role,
  description: seo.home[c.locale].description,
  email: `mailto:${site.email}`,
  knowsLanguage: ['fr', 'en'],
  worksFor: { '@type': 'Organization', name: 'Allwayz', url: 'https://allwayz.fr/' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Epitech' },
    { '@type': 'Organization', name: 'CERN', url: 'https://home.cern/' },
  ],
  sameAs: [site.linkedin, site.github, site.orcid, site.openalex],
})

const article = {
  '@type': 'ScholarlyArticle',
  '@id': paper.url,
  headline: paper.title,
  url: paper.url,
  sameAs: paper.url,
  datePublished: '2024',
  pagination: paper.pages,
  isPartOf: { '@type': 'PublicationIssue', name: 'ICINCO 2024' },
  author: { '@id': personId },
}

const crumbs = (c: Content, page: PageId, names: [string, PageId][]) => ({
  '@type': 'BreadcrumbList',
  '@id': `${absolute(path(c.locale, page))}#breadcrumb`,
  itemListElement: names.map(([name, id], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absolute(path(c.locale, id)),
  })),
})

export function schemaFor(locale: Locale, page: PageId) {
  const c = content[locale]
  const url = absolute(path(locale, page))
  const { title, description } = seo[page][locale]
  const base = {
    '@id': `${url}#page`,
    url,
    name: title,
    description,
    inLanguage: locale,
    dateModified: seo[page].updated,
    isPartOf: { '@id': siteId },
    primaryImageOfPage: absolute(ogImage(locale, page)),
  }
  const home: [string, PageId] = [site.name, 'home']
  const graph: object[] = []

  if (page === 'home') {
    graph.push({ '@type': 'WebSite', '@id': siteId, name: site.name, url: `${site.url}/`, inLanguage: ['en', 'fr'], publisher: { '@id': personId } })
    graph.push({ '@type': 'WebPage', ...base, about: { '@id': personId } }, person(c))
    const files = filmFiles(locale)['16x9']
    if (files.mp4 && files.poster) {
      const seconds = Math.round(videoDuration(files.mp4) ?? film.stopAt)
      graph.push({
        '@type': 'VideoObject',
        '@id': `${url}#film`,
        name: c.film.label,
        description: film.description[locale],
        thumbnailUrl: absolute(files.poster),
        contentUrl: absolute(files.mp4),
        uploadDate: `${film.published}T00:00:00+00:00`,
        duration: `PT${seconds}S`,
        inLanguage: locale,
        transcript: film.transcript[locale].join(' '),
      })
    }
  } else if (page === 'about') {
    graph.push({ '@type': 'ProfilePage', ...base, mainEntity: person(c) }, article)
    graph.push(crumbs(c, page, [home, [c.header.about, 'about']]))
  } else if (page === 'work') {
    graph.push({ '@type': 'CollectionPage', ...base })
    graph.push(crumbs(c, page, [home, [c.header.work, 'work']]))
  } else if (includes(projectIds, page)) {
    const p = c.projects[page]
    graph.push({ '@type': 'WebPage', ...base, mainEntity: { '@id': `${url}#work` } })
    graph.push({
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      name: p.name,
      description: p.lead,
      url,
      image: absolute(shot(page, locale).jpg),
      inLanguage: locale,
      author: { '@type': 'Person', '@id': personId, name: site.name, url: `${site.url}/` },
    })
    if (page === 'cern') graph.push(article)
    graph.push(crumbs(c, page, [home, [c.header.work, 'work'], [p.name, page]]))
  } else {
    graph.push({ '@type': 'WebPage', ...base, author: { '@type': 'Person', '@id': personId, name: site.name, url: `${site.url}/` } })
    graph.push(crumbs(c, page, [home, [includes(serviceIds, page) ? c.servicePages[page].title : c.header.cv, page]]))
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
