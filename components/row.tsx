import type { ReactNode } from 'react'
import { paper } from '@/lib/site'

/** Une ligne de page intérieure : le sujet à gauche, le texte à droite. */
export function Row({ title, paragraphs = [], items, steps, children }: {
  title: string
  paragraphs?: string[]
  items?: string[]
  /** Une suite d'étapes, numérotées. */
  steps?: string[]
  children?: ReactNode
}) {
  return (
    <section className="row">
      <h2>{title}</h2>
      <div>
        {paragraphs.map((text) => <p key={text}>{text}</p>)}
        {items && <ul>{items.map((text) => <li key={text}>{text}</li>)}</ul>}
        {steps && <ol>{steps.map((text) => <li key={text}>{text}</li>)}</ol>}
        {children}
      </div>
    </section>
  )
}

export function Paper({ note }: { note?: string }) {
  return (
    <p>
      <a href={paper.url}><cite lang="en">{paper.title}</cite></a>
      <span className="venue">{paper.venue}, pp. {paper.pages}. DOI {paper.doi}.{note && ` ${note}`}</span>
    </p>
  )
}
