// Avant chaque construction : une version AVIF, bien plus légère, de chaque affiche du film (public/film/*.jpg).
// Toujours refaite à partir du .jpg, donc jamais en retard. Si l'outil manque, le site se contente du .jpg.
import { readdir } from 'node:fs/promises'
import { join } from 'node:path'

const folder = join(import.meta.dirname, '..', 'public', 'film')
try {
  const { default: sharp } = await import('sharp')
  const names = (await readdir(folder)).filter((n) => n.endsWith('.jpg'))
  for (const name of names)
    await sharp(join(folder, name)).avif({ quality: 60, chromaSubsampling: '4:4:4' }).toFile(join(folder, name.replace(/jpg$/, 'avif')))
  console.log(`${names.length} affiches en AVIF`)
} catch (error) {
  console.log(`Affiches laissées en JPEG : ${error.message}`)
}
