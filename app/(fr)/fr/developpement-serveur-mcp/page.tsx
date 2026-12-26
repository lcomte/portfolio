import { Page } from '@/components/page'
import { metadataFor } from '@/lib/seo'
import '../../../styles/parts.css'

export const metadata = metadataFor('fr', 'mcp-service')

export default function Route() {
  return <Page locale="fr" page="mcp-service" />
}
