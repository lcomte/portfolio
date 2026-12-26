import { projectIds, type Content } from '@/content/types'
import { path } from '@/lib/routes'
import { Shot } from './shot'

/** Les cinq projets, chacun avec sa grande image. */
export function WorkList({ c, as: Title = 'h3' }: { c: Content; as?: 'h2' | 'h3' }) {
  return (
    <ol className="worklist">
      {projectIds.map((id) => {
        const p = c.projects[id]
        return (
          <li key={id}>
            <div className="name">
              <Title className="title"><a href={path(c.locale, id)}>{p.name}</a></Title>
              <p>{p.meta}</p>
            </div>
            <Shot c={c} id={id} />
            <div className="about-work">
              <p className="text">{p.text}</p>
              <dl>
                <div><dt>{c.work.part}</dt><dd>{p.part}</dd></div>
                <div><dt>{c.work.stack}</dt><dd>{p.stack}</dd></div>
              </dl>
              <a className="more" href={path(c.locale, id)} aria-label={`${c.work.see} : ${p.name}`}>{c.work.see}</a>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
