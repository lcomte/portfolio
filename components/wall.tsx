import type { Content } from '@/content/types'
import { anchors } from '@/lib/routes'
import { booking, site } from '@/lib/site'
import { Calendar } from './calendar'
import { Footer } from './footer'
import { Mail } from './mail'
import { Portrait } from './portrait'

/** Le dernier écran : l'agenda et l'adresse. */
export function Wall({ c, line }: { c: Content; line?: string }) {
  const url = booking[c.locale]
  return (
    <section className="wall" id={anchors[c.locale].contact} aria-labelledby="wall-title">
      <div className="wrap">
        <div>
          {line && <p className="line">{line}</p>}
          <h2 id="wall-title">{c.wall.title}</h2>
        </div>
        <div className="talk">
          <div className="say">
            <p>{c.wall.text}</p>
            <div className="direct">
              <p>{c.wall.write}</p>
              <Mail c={c} className="address" />
              <p className="links">
                <a href={site.linkedin} rel="me">LinkedIn</a>
                <a href={site.github} rel="me">GitHub</a>
              </p>
            </div>
          </div>
          <div className="calendar">
            <Portrait alt={c.hero.portraitAlt} />
            <Calendar src={`${url}/embed?theme=light&layout=month_view`} title={c.wall.calendarTitle} loading={c.wall.calendarLoading} />
            <div className="note">
              <span>{c.wall.calendarNote}</span>
              <a href={url} target="_blank" rel="noopener">{c.wall.calendarLink}</a>
            </div>
          </div>
        </div>
        <Footer c={c} />
      </div>
    </section>
  )
}
