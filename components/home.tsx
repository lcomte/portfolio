import type { Content } from '@/content/types'
import { film } from '@/content/film'
import { captionsFile, filmFiles } from '@/lib/film'
import { anchors, path } from '@/lib/routes'
import { Career } from './career'
import { FilmStage } from './film-stage'
import { Mail } from './mail'
import { Questions } from './questions'
import { Wall } from './wall'
import { WorkList } from './work-list'

export function Home({ c }: { c: Content }) {
  const a = anchors[c.locale]
  const contact = `#${a.contact}`

  return (
    <>
      <main id="main">
        <div className="wrap">
          <FilmStage
            words={c.film}
            files={filmFiles(c.locale)}
            captions={captionsFile(c.locale)}
            locale={c.locale}
            book={{ label: c.hero.book, href: contact }}
            transcript={film.transcript[c.locale]}
          />

          <section className="hero" id={a.about}>
            <h1 className="title">{c.hero.title}</h1>
            <div className="who">
              <div className="intro">
                {c.hero.paragraphs.map((p) => <p key={p}>{p}</p>)}
                <div className="first">
                  <a className="book" href={contact}>{c.hero.book}</a>
                  <div>
                    <Mail c={c} className="address" />
                    <p>{c.hero.note}</p>
                  </div>
                </div>
              </div>
              <dl className="facts">
                {c.hero.facts.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.text}</dd></div>)}
              </dl>
            </div>
          </section>

          <section className="work" id={a.work} aria-labelledby="work-title">
            <h2 className="title" id="work-title">{c.work.title}</h2>
            <p className="under">{c.work.intro}</p>
            <WorkList c={c} />
          </section>

          <section className="also" aria-labelledby="also-title">
            <h2 className="title" id="also-title">{c.also.title}</h2>
            <ul>
              {c.also.items.map((i) => (
                <li key={i.name}>
                  <p className="when">{i.year}</p>
                  <h3>{i.name}</h3>
                  <p>{i.text}{i.href && <> <a href={i.href}>{i.link}</a></>}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="path" aria-labelledby="path-title">
            <h2 className="title" id="path-title">{c.path.title}</h2>
            <div>
              <Career c={c} />
              <p><a className="more" href={path(c.locale, 'about')}>{c.path.more}</a></p>
            </div>
          </section>
        </div>

        <section className="services" aria-labelledby="services-title">
          <div className="wrap">
            <h2 className="title" id="services-title">{c.services.title}</h2>
            <ul className="offers">
              {c.services.items.map((s) => (
                <li key={s.title}>
                  <h3 className="title">{s.title}</h3>
                  <p>{s.text}</p>
                  {s.service && <a className="more" href={path(c.locale, s.service)}>{c.services.more}</a>}
                </li>
              ))}
            </ul>
            <h3 className="how">{c.services.stepsTitle}</h3>
            <ol className="steps">
              {c.services.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="title" aria-hidden="true">{i + 1}</span>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <a className="book" href={contact}>{c.hero.book}</a>
          </div>
        </section>

        <div className="wrap">
          <section className="tools" aria-labelledby="tools-title">
            <h2 className="title" id="tools-title">{c.tools.title}</h2>
            <dl>
              {c.tools.groups.map((g) => <div key={g.name}><dt>{g.name}</dt><dd>{g.text}</dd></div>)}
            </dl>
          </section>
          <Questions title={c.questions.title} items={c.questions.items} />
        </div>
      </main>
      <Wall c={c} />
    </>
  )
}
