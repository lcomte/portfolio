import { Page } from '@/components/page'
import { metadataFor } from '@/lib/seo'
import '../../styles/parts.css'

export const metadata = metadataFor('en', 'mcp-service')

export default function Route() {
  return <Page locale="en" page="mcp-service" />
}
