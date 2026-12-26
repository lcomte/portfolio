import type { Content } from '@/content/types'
import { Crumbs } from './crumbs'
import { Wall } from './wall'
import { WorkList } from './work-list'

export function WorkPage({ c }: { c: Content }) {
  return (
    <>
      <main id="main" className="page">
        <div className="wrap">
          <Crumbs c={c} work={false} />
          <h1 className="title">{c.work.title}</h1>
          <p className="lead">{c.work.intro}</p>
          <WorkList c={c} as="h2" />
        </div>
      </main>
      <Wall c={c} />
    </>
  )
}
