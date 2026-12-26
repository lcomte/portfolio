import { Page } from '@/components/page'
import { metadataFor } from '@/lib/seo'
import '../../../styles/cv.css'

export const metadata = metadataFor('fr', 'cv')

export default function Route() {
  return <Page locale="fr" page="cv" />
}
