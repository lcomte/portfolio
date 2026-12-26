import type { Content } from '@/content/types'
import { site } from '@/lib/site'
import { CopyEmail } from './copy-email'

export const mailto = (c: Content) => `mailto:${site.email}?subject=${encodeURIComponent(c.mailSubject)}`

/** L'adresse, écrite en clair, et le bouton qui la copie. */
export function Mail({ c, className }: { c: Content; className: string }) {
  return (
    <span className={className}>
      <a href={mailto(c)}>{site.email}</a>
      <CopyEmail copy={c.header.copy} copied={c.header.copied} />
    </span>
  )
}
