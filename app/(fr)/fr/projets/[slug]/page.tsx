import { notFound } from 'next/navigation'
import { Page } from '@/components/page'
import { projectFromSlug, slugsOf } from '@/lib/routes'
import { metadataFor } from '@/lib/seo'
import '../../../../styles/parts.css'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => slugsOf('fr')

async function pageOf({ params }: Props) {
  return projectFromSlug('fr', (await params).slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  return metadataFor('fr', await pageOf(props))
}

export default async function Route(props: Props) {
  return <Page locale="fr" page={await pageOf(props)} />
}
