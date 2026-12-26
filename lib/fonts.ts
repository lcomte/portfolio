import localFont from 'next/font/local'

// Titres : Anybody, variable en largeur (50 à 150) et en graisse (100 à 900). C'est le volume de la voix.
export const anybody = localFont({
  src: '../assets/fonts/anybody-latin-variable.woff2',
  variable: '--font-title',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '50% 150%' }],
  // Le titre EST le dessin : on préfère l'attendre un instant que de le montrer dans une autre police.
  display: 'block',
  fallback: ['Arial Black', 'Arial', 'sans-serif'],
  adjustFontFallback: false,
})

// Texte : B612, dessinée pour les écrans de cockpit.
export const b612 = localFont({
  src: [
    { path: '../assets/fonts/b612-latin-400-normal.woff2', weight: '400' },
    { path: '../assets/fonts/b612-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-text',
  display: 'swap',
  fallback: ['Verdana', 'sans-serif'],
})
