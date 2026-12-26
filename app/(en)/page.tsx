import { Page } from '@/components/page'
import { metadataFor } from '@/lib/seo'
import '../styles/home.css'

export const metadata = metadataFor('en', 'home')

export default function Route() {
  return <Page locale="en" page="home" />
}
