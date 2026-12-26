import type { Content } from '@/content/types'
import { path } from '@/lib/routes'
import { paper, site } from '@/lib/site'
import { Footer } from './footer'
import { mailto } from './mail'

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')

/** Une page à l'écran, une feuille A4 à l'impression. Le PDF en est tiré (npm run cv). */
export function Cv({ c }: { c: Content }) {
  const v = c.cv
  return (
    <main id="main" className="wrap">
      <div className="cv-tools">
        <a href={`/cv/${v.file}`} download>{v.download}</a>
      </div>
      <article className="sheet">
        <div className="cv-head">
          <h1>{v.title} <span>{v.role}</span></h1>
          <ul>
            <li><a href={mailto(c)}>{site.email}</a></li>
            <li><a href={site.url}>{bare(site.url)}</a></li>
            <li><a href={site.linkedin}>{bare(site.linkedin)}</a></li>
            <li><a href={site.github}>{bare(site.github)}</a></li>
            <li>{v.remote}</li>
          </ul>
        </div>
        <p className="cv-summary">{v.summary}</p>

        <section className="cv-main">
          <h2>{v.experience}</h2>
          {v.jobs.map((j) => (
            <div className="cv-job" key={j.name}>
              <p>{j.dates}</p>
              <div>
                <h3>{j.name} <span>{j.role}</span></h3>
                {j.text.map((t) => <p key={t}>{t}</p>)}
              </div>
            </div>
          ))}
        </section>

        <div className="cv-side">
          <section>
            <h2>{v.skills}</h2>
            <dl>
              {v.skillGroups.map((g) => (
                <div key={g.name}><dt>{g.name}</dt><dd>{g.text}</dd></div>
              ))}
            </dl>
          </section>
          <section>
            <h2>{v.publication}</h2>
            <p><a href={paper.url}><cite lang="en">{paper.title}</cite></a></p>
            <p>{paper.venue}, pp. {paper.pages}</p>
          </section>
          <section>
            <h2>{v.education}</h2>
            {v.educationItems.map((e) => <p key={e.name}><strong>{e.name}</strong>, {e.dates}<br />{e.text}</p>)}
          </section>
          <section>
            <h2>{v.languages}</h2>
            <p>{v.languagesText}</p>
          </section>
        </div>
      </article>
      <p className="cv-more"><a href={path(c.locale, 'work')}>{c.notFound.back}</a></p>
      <Footer c={c} />
    </main>
  )
}
