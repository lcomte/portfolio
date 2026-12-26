import { FlatCompat } from '@eslint/eslintrc'

const compat = new FlatCompat({ baseDirectory: import.meta.dirname })

const config = [
  { ignores: ['.next/**', 'out/**', 'node_modules/**', 'public/**', 'video/**', 'next-env.d.ts'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    rules: {
      // Les pages sont de simples documents reliés par de vrais liens : c'est ce qui permet les
      // transitions natives entre pages et le préchargement par règles de spéculation.
      '@next/next/no-html-link-for-pages': 'off',
      // Export statique : pas d'optimiseur d'images. Le portrait est déjà en AVIF et WebP.
      '@next/next/no-img-element': 'off',
    },
  },
]

export default config
