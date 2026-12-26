import type { MetadataRoute } from 'next'
import { seo } from '@/content/seo'
import { absolute, allPages, path } from '@/lib/routes'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages.flatMap((page) => {
    const languages = {
      en: absolute(path('en', page)),
      fr: absolute(path('fr', page)),
      'x-default': absolute(path('en', page)),
    }
    return (['en', 'fr'] as const).map((locale) => ({
      url: languages[locale],
      lastModified: seo[page].updated,
      alternates: { languages },
    }))
  })
}
