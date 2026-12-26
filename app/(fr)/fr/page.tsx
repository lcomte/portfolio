import { Page } from '@/components/page'
import { metadataFor } from '@/lib/seo'
import '../../styles/home.css'

export const metadata = metadataFor('fr', 'home')

export default function Route() {
  return <Page locale="fr" page="home" />
}
