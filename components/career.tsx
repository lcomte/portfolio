import type { Content } from '@/content/types'

/** Le parcours, du plus récent au plus ancien. */
export function Career({ c }: { c: Content }) {
  return (
    <ol className="career">
      {c.path.jobs.map((j) => (
        <li key={j.name}>
          <p className="when">{j.dates}</p>
          <p className="where"><strong>{j.name}</strong> <span>{j.role}</span></p>
          <p>{j.text}</p>
        </li>
      ))}
    </ol>
  )
}
