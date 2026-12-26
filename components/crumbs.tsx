import type { Content } from '@/content/types'
import { path } from '@/lib/routes'
import { site } from '@/lib/site'

/** Où l'on est : l'accueil, puis la liste des projets. */
export function Crumbs({ c, work = true }: { c: Content; work?: boolean }) {
  return (
    <p className="crumbs">
      <a href={path(c.locale, 'home')}>{site.name}</a>
      {work && (
        <>
          <span aria-hidden="true">/</span>
          <a href={path(c.locale, 'work')}>{c.header.work}</a>
        </>
      )}
    </p>
  )
}
