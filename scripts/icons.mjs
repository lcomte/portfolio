// L'icône d'onglet : « LC » en blanc sur encre. SVG, PNG, Apple et .ico tirés du même dessin.
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { open } from './browser.mjs'

const folder = join(import.meta.dirname, '..', 'public')

/** pad : marge autour du dessin, pour les coins arrondis d'iOS. */
const icon = (pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${32 + pad * 2} ${32 + pad * 2}">
  <rect x="${-pad}" y="${-pad}" width="${32 + pad * 2}" height="${32 + pad * 2}" fill="#0B1420"/>
  <path d="M4 8h5v11h5v5H4zM16 8h12v5h-7v6h7v5H16z" fill="#C4D8E2"/>
</svg>
`

const { browser, close } = await open()
const png = async (size, pad) => {
  const page = await browser.newPage({ viewport: { width: size, height: size } })
  await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${icon(pad)}`)
  const image = await page.screenshot()
  await page.close()
  return image
}

await writeFile(join(folder, 'icon.svg'), icon())
await writeFile(join(folder, 'icon-192.png'), await png(192, 3))
await writeFile(join(folder, 'apple-touch-icon.png'), await png(180, 5))

// Un .ico est un petit en-tête suivi d'un PNG.
const image = await png(32, 0)
const header = Buffer.alloc(22)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(1, 4)
header.writeUInt8(32, 6)
header.writeUInt8(32, 7)
header.writeUInt16LE(1, 10)
header.writeUInt16LE(32, 12)
header.writeUInt32LE(image.length, 14)
header.writeUInt32LE(22, 18)
await writeFile(join(folder, 'favicon.ico'), Buffer.concat([header, image]))
await close()
console.log('icon.svg, icon-192.png, apple-touch-icon.png, favicon.ico')
