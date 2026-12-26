import type { Content, ProjectId } from '@/content/types'
import { shot, shotSize } from '@/lib/work'

/** L'image d'un projet, dans son cadre. Sur téléphone, une version recadrée, plus haute. */
export function Shot({ c, id, first = false, caption = true }: { c: Content; id: ProjectId; first?: boolean; caption?: boolean }) {
  const s = shot(id, c.locale)
  const { alt, caption: text } = c.projects[id].image
  const small = '(max-width: 699px)'
  return (
    <figure className="shot">
      <picture>
        <source media={small} srcSet={s.tall.avif} type="image/avif" {...shotSize.tall} />
        <source media={small} srcSet={s.tall.webp} type="image/webp" {...shotSize.tall} />
        <source srcSet={s.avif} type="image/avif" />
        <source srcSet={s.webp} type="image/webp" />
        <img src={s.jpg} alt={alt} {...shotSize.wide} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : undefined} />
      </picture>
      {caption && <figcaption>{text}</figcaption>}
    </figure>
  )
}
