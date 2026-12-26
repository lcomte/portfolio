import type { Content } from '@/content/types'
import { anchors, other, path, type PageId } from '@/lib/routes'
import { site } from '@/lib/site'
import { Mail } from './mail'

export function Header({ c, page }: { c: Content; page: PageId }) {
  const home = path(c.locale, 'home')
  const onHome = page === 'home'
  const current = (id: PageId) => (page === id ? 'page' as const : undefined)
  const a = anchors[c.locale]
  const language = other(c.locale)
  return (
    <header className="header">
      <a className="skip" href="#main">{c.header.skip}</a>
      <div className="wrap">
        <a className="me" href={home}>
          {site.name}{' '}
          <span>{c.header.tagline}</span>
        </a>
        <nav aria-label={c.header.nav}>
          <a href={onHome ? `#${a.work}` : path(c.locale, 'work')} aria-current={current('work')}>{c.header.work}</a>
          <a href={onHome ? `#${a.about}` : path(c.locale, 'about')} aria-current={current('about')}>{c.header.about}</a>
          <a href={path(c.locale, 'cv')} aria-current={current('cv')}>{c.header.cv}</a>
        </nav>
        <Mail c={c} className="mail" />
        <a className="lang" href={path(language, page)} hrefLang={language} lang={language} aria-label={c.header.otherLang.label}>
          {c.header.otherLang.short}
        </a>
        <a className="book" href={`${page === 'cv' ? home : ''}#${a.contact}`}>{c.header.book}</a>
      </div>
    </header>
  )
}
