import { Page } from '@/components/page'
import { metadataFor } from '@/lib/seo'
import '../../../styles/parts.css'

export const metadata = metadataFor('fr', 'about')

export default function Route() {
  return <Page locale="fr" page="about" />
}
