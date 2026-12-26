import { projectIds, type Content, type ProjectId } from '@/content/types'
import { path } from '@/lib/routes'
import { clip } from '@/lib/work'
import { Crumbs } from './crumbs'
import { Next } from './next'
import { Paper, Row } from './row'
import { Shot } from './shot'
import { Wall } from './wall'

export function Project({ c, id }: { c: Content; id: ProjectId }) {
  const p = c.projects[id]
  const nextId = projectIds[(projectIds.indexOf(id) + 1) % projectIds.length]!
  const video = clip(id, c.locale)

  return (
    <>
      <main id="main" className="page">
        <div className="wrap">
          <Crumbs c={c} />
          <h1 className="title">{p.name}</h1>
          <p className="lead">{p.lead}</p>
          {video ? (
            <figure className="shot">
              <video controls muted playsInline preload="none" poster={video.poster} width={1280} height={720} aria-label={p.clip}>
                <source src={video.mp4} type="video/mp4" />
              </video>
              <figcaption>{p.image.caption}</figcaption>
            </figure>
          ) : (
            <Shot c={c} id={id} first />
          )}
        </div>

        <div className="wrap body">
          <Row title={c.project.problem} paragraphs={p.problem} />
          <Row title={c.project.does} steps={p.does} />
          <Row title={c.project.did} paragraphs={p.did}>
            <dl className="facts">
              <div><dt>{c.project.role}</dt><dd>{p.role}</dd></div>
              <div><dt>{c.project.dates}</dt><dd>{p.dates}</dd></div>
              <div><dt>{c.work.stack}</dt><dd>{p.stack}</dd></div>
            </dl>
            {p.link && <p><a href={p.link.href}>{p.link.label}</a></p>}
          </Row>
          {id === 'cern' && <Row title={c.project.paper}><Paper note={c.about.paperNote} /></Row>}
          {id === 'mcp' && (
            <Row title={c.project.service}>
              <p><a href={path(c.locale, 'mcp-service')}>{c.servicePages['mcp-service'].title}</a></p>
            </Row>
          )}
        </div>

        <Next c={c} id={nextId} label={c.project.next} />
      </main>
      <Wall c={c} line={p.contact} />
    </>
  )
}
