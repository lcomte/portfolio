// Le CV en PDF, tiré de la vraie page : npm run build, npm run cv, puis npm run build pour le publier.
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { content } from '../content/index.ts'
import { path } from '../lib/routes.ts'
import { open } from './browser.mjs'

const folder = join(import.meta.dirname, '..', 'public', 'cv')
await mkdir(folder, { recursive: true })
const { browser, base, close } = await open()

for (const locale of ['en', 'fr']) {
  const page = await browser.newPage()
  await page.goto(base + path(locale, 'cv'))
  await page.evaluate(() => document.fonts.ready)
  await page.emulateMedia({ media: 'print' })
  const spill = await page.evaluate(() => {
    const sheet = document.querySelector('.sheet')
    const bottom = Math.max(...[...sheet.children].map((e) => e.getBoundingClientRect().bottom))
    return Math.round(bottom - document.querySelector('main > .footer').getBoundingClientRect().top)
  })
  const file = join(folder, content[locale].cv.file)
  const pdf = await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true, tagged: true })
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
  console.log(`${content[locale].cv.file} : ${pages} page, ${Math.round(pdf.length / 1024)} Ko`)
  if (pages !== 1 || spill > 0) {
    console.error(`Le CV déborde (${spill} px, ${pages} pages).`)
    process.exitCode = 1
  }
  await page.close()
}
await close()
