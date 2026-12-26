import { notFound } from 'next/navigation'
import { Page } from '@/components/page'
import { projectFromSlug, slugsOf } from '@/lib/routes'
import { metadataFor } from '@/lib/seo'
import '../../../styles/parts.css'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => slugsOf('en')

async function pageOf({ params }: Props) {
  return projectFromSlug('en', (await params).slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  return metadataFor('en', await pageOf(props))
}

export default async function Route(props: Props) {
  return <Page locale="en" page={await pageOf(props)} />
}
