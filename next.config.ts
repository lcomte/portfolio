import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  outputFileTracingRoot: import.meta.dirname,
  // L'hébergeur redirige vers la barre finale : autant publier ces adresses-là.
  trailingSlash: true,
  // Deux layouts racine (anglais, français) : la page 404 a besoin de son propre document.
  experimental: { globalNotFound: true },
}

export default nextConfig
