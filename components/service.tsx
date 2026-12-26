import type { Content, ServiceId } from '@/content/types'
import { Crumbs } from './crumbs'
import { Next } from './next'
import { Questions } from './questions'
import { Row } from './row'
import { Wall } from './wall'

export function Service({ c, id }: { c: Content; id: ServiceId }) {
  const s = c.servicePages[id]
  const rows = s.sections.map((x) => <Row key={x.title} title={x.title} paragraphs={x.text ? [x.text] : []} items={x.items} />)
  return (
    <>
      <main id="main" className="page">
        <div className="wrap">
          <Crumbs c={c} work={false} />
          <h1 className="title">{s.title}</h1>
          <p className="lead">{s.intro}</p>
        </div>

        <div className="wrap body">{rows.slice(0, s.before)}</div>

        <section className="promise" aria-labelledby="promise-title">
          <div className="wrap">
            <h2 className="title" id="promise-title">{s.dark.title}</h2>
            <ul>{s.dark.items.map((text) => <li key={text}>{text}</li>)}</ul>
          </div>
        </section>

        <div className="wrap body">{rows.slice(s.before)}</div>
        <Next c={c} id={s.project} label={c.project.example} />
        <div className="wrap">
          <Questions title={c.questions.title} items={s.questions} />
        </div>
      </main>
      <Wall c={c} line={s.contact} />
    </>
  )
}
