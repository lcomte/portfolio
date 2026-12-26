import type { Content } from '@/content/types'
import { path } from '@/lib/routes'
import { site } from '@/lib/site'
import { Career } from './career'
import { Crumbs } from './crumbs'
import { Portrait } from './portrait'
import { Paper, Row } from './row'
import { Wall } from './wall'

export function AboutPage({ c }: { c: Content }) {
  const a = c.about
  return (
    <>
      <main id="main" className="page">
        <div className="wrap">
          <Crumbs c={c} work={false} />
          <h1 className="title">{a.title}</h1>
          <div className="who">
            <div className="intro">{a.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <Portrait alt={c.hero.portraitAlt} />
          </div>
        </div>
        <div className="wrap body flush">
          <Row title={c.path.title}><Career c={c} /></Row>
          <Row title={a.paper}><Paper note={a.paperNote} /></Row>
          <Row title={a.languages} paragraphs={[a.languagesText]} />
          <Row title={c.header.cv}>
            <p><a href={path(c.locale, 'cv')}>{c.cv.see}</a></p>
            <p><a href={`/cv/${c.cv.file}`}>{a.cv}</a></p>
          </Row>
          <Row title={a.elsewhere}>
            <p><a href={site.linkedin} rel="me">LinkedIn</a></p>
            <p><a href={site.github} rel="me">GitHub</a></p>
            <p><a href={site.orcid} rel="me">ORCID</a></p>
            <p><a href={site.openalex} rel="me">OpenAlex</a></p>
          </Row>
        </div>
      </main>
      <Wall c={c} />
    </>
  )
}
