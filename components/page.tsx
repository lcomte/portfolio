import type { ReactNode } from 'react'
import { content } from '@/content'
import { projectIds, serviceIds } from '@/content/types'
import type { PageId } from '@/lib/routes'
import { schemaFor } from '@/lib/schema'
import type { Locale } from '@/lib/site'
import { AboutPage } from './about-page'
import { Cv } from './cv'
import { Header } from './header'
import { Home } from './home'
import { Project } from './project'
import { Service } from './service'
import { WorkPage } from './work-page'

function body(locale: Locale, page: PageId): ReactNode {
  const c = content[locale]
  const project = projectIds.find((id) => id === page)
  if (project) return <Project c={c} id={project} />
  const service = serviceIds.find((id) => id === page)
  if (service) return <Service c={c} id={service} />
  if (page === 'work') return <WorkPage c={c} />
  if (page === 'about') return <AboutPage c={c} />
  if (page === 'cv') return <Cv c={c} />
  return <Home c={c} />
}

/** Une page complète : en-tête, contenu, données structurées. Les routes ne font qu'appeler ceci. */
export function Page({ locale, page }: { locale: Locale; page: PageId }) {
  return (
    <>
      <Header c={content[locale]} page={page} />
      {body(locale, page)}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(locale, page)).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
