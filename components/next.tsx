import type { Content, ProjectId } from '@/content/types'
import { path } from '@/lib/routes'
import { Shot } from './shot'

/** Un projet proposé en bas de page : son nom, une phrase, son image. */
export function Next({ c, id, label }: { c: Content; id: ProjectId; label: string }) {
  const p = c.projects[id]
  return (
    <aside className="next wrap">
      <div>
        <p className="label">{label}</p>
        <h2 className="title"><a href={path(c.locale, id)}>{p.name}</a></h2>
        <p>{p.lead}</p>
      </div>
      <Shot c={c} id={id} caption={false} />
    </aside>
  )
}
