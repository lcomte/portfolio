import type { Content } from '@/content/types'
import { path } from '@/lib/routes'
import { site } from '@/lib/site'

export function Footer({ c }: { c: Content }) {
  return (
    <footer className="footer">
      <p>{site.legal}</p>
      <ul>
        <li><a href={path(c.locale, 'work')}>{c.header.work}</a></li>
        <li><a href={path(c.locale, 'about')}>{c.header.about}</a></li>
        <li><a href={path(c.locale, 'cv')}>{c.header.cv}</a></li>
        <li><a href={path(c.locale, 'mcp-service')}>{c.footer.mcp}</a></li>
        <li><a href={site.linkedin} rel="me">LinkedIn</a></li>
        <li><a href={site.github} rel="me">GitHub</a></li>
      </ul>
    </footer>
  )
}
