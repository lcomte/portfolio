import type { ReactNode } from 'react'
import { anybody, b612 } from '@/lib/fonts'
import type { Locale } from '@/lib/site'

// Les pages sont de simples documents. Le navigateur prépare la suivante dès que l'on approche d'un lien.
const speculation = JSON.stringify({
  prefetch: [
    {
      where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/*.pdf' } }] },
      eagerness: 'moderate',
    },
  ],
})

export function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${anybody.variable} ${b612.variable}`}>
      <body>
        {children}
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: speculation }} />
      </body>
    </html>
  )
}
