import type { Metadata } from 'next'
import { seo } from '@/content/seo'
import { path, type PageId } from './routes'
import { site, type Locale } from './site'

export const ogImage = (locale: Locale, page: PageId) => `/og/${page}-${locale}.jpg`

export const icons: Metadata['icons'] = {
  icon: [
    { url: '/favicon.ico', sizes: '32x32' },
    { url: '/icon.svg', type: 'image/svg+xml' },
    { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
  ],
  apple: '/apple-touch-icon.png',
}

export function metadataFor(locale: Locale, page: PageId): Metadata {
  const { title, description } = seo[page][locale]
  const url = path(locale, page)
  const image = { url: ogImage(locale, page), width: 1200, height: 630, alt: title }
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: path('en', page), fr: path('fr', page), 'x-default': path('en', page) },
    },
    openGraph: {
      type: page === 'about' ? 'profile' : 'website',
      siteName: site.name,
      locale: locale === 'en' ? 'en_GB' : 'fr_FR',
      alternateLocale: locale === 'en' ? 'fr_FR' : 'en_GB',
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    icons,
  }
}
