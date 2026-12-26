import type { Metadata } from 'next'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { Shell } from '@/components/shell'
import { content } from '@/content'
import { path } from '@/lib/routes'
import { icons } from '@/lib/seo'
import './styles/base.css'
import './styles/not-found.css'

export const metadata: Metadata = {
  title: 'Page not found | Lucas Comte',
  description: 'This page doesn’t exist.',
  robots: { index: false },
  icons,
}

/** L'hébergeur n'a qu'une page 404 pour les deux langues : elle parle les deux. */
export default function NotFound() {
  const { en, fr } = content
  return (
    <Shell locale="en">
      <Header c={en} page="cv" />
      <main id="main" className="wrap lost">
        <h1 className="title">{en.notFound.title}</h1>
        <p><a href={path('en', 'work')}>{en.notFound.back}</a></p>
        <div lang="fr">
          <p className="title">{fr.notFound.title}</p>
          <p><a href={path('fr', 'work')} hrefLang="fr">{fr.notFound.back}</a></p>
        </div>
        <Footer c={en} />
      </main>
    </Shell>
  )
}
