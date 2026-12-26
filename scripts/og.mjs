// Les images de partage (1200 × 630), une par page et par langue : le portrait, le nom, et l'image du produit
// pour les pages projet. npm run build, npm run og, puis npm run build pour les publier.
import { mkdir, readdir, readFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { content } from '../content/index.ts'
import { projectIds } from '../content/types.ts'
import { allPages } from '../lib/routes.ts'
import { shot } from '../lib/work.ts'
import { open } from './browser.mjs'

const root = join(import.meta.dirname, '..')
const folder = join(root, 'public', 'og')
await mkdir(folder, { recursive: true })
for (const old of await readdir(folder)) await rm(join(folder, old))
const data = async (file, type) => `data:${type};base64,${(await readFile(join(root, file))).toString('base64')}`

const anybody = await data('assets/fonts/anybody-latin-variable.woff2', 'font/woff2')
const b612 = await data('assets/fonts/b612-latin-700-normal.woff2', 'font/woff2')
const lucas = await data('assets/work/lucas.png', 'image/png')
const css = `
  @font-face { font-family: Anybody; src: url(${anybody}); font-weight: 100 900; font-stretch: 50% 150% }
  @font-face { font-family: B612; src: url(${b612}) }
  * { box-sizing: border-box; margin: 0 }
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #C4D8E2; color: #0B1420; font: 30px/1.3 B612 }
  h1 { font: 400 100px/1.02 Anybody; font-variation-settings: 'wdth' 114, 'wght' 820; letter-spacing: -.02em; text-wrap: balance }
  .text { position: absolute; left: 56px; top: 56px; bottom: 50px; display: flex; flex-direction: column; justify-content: space-between }
  .big { position: absolute; right: 20px; bottom: 0; height: 600px }
  .shot { position: absolute; left: 500px; top: 56px; height: 446px; border: 3px solid #0B1420 }
  .sign { display: flex; align-items: center; gap: 20px }
  .face { width: 96px; height: 96px; background: #9DBBC9 url(${lucas}) 14% 0 / 196px no-repeat; flex: none }`

const { browser, close } = await open()
for (const locale of ['en', 'fr']) {
  const c = content[locale]
  const tagline = `${c.header.tagline}, ex-CERN`
  for (const id of allPages) {
    const project = projectIds.find((p) => p === id)
    const title = project ? c.projects[project].name : {
      home: c.cv.title, about: c.cv.title, cv: `CV ${c.cv.title}`, work: c.work.title, 'mcp-service': c.servicePages['mcp-service'].title,
    }[id]
    const image = project && (await data(`public${shot(project, locale).jpg}`, 'image/jpeg'))
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
    await page.setContent(project
      ? `<style>${css}</style><img class="shot" src="${image}"><div class="text" data-room="410"><h1>${title}</h1><div class="sign"><div class="face"></div><p>Lucas Comte<br>${tagline}</p></div></div>`
      : `<style>${css}</style><img class="big" src="${lucas}"><div class="text" data-room="${id === 'mcp-service' ? 740 : 700}"><h1>${title}</h1><p>${['home', 'about', 'cv'].includes(id) ? '' : 'Lucas Comte<br>'}${tagline}<br>lucascomte.com</p></div>`)
    // Le titre prend la plus grande taille qui tienne dans sa colonne.
    const size = await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].map((i) => i.decode()))
      const box = document.querySelector('.text')
      const h1 = document.querySelector('h1')
      h1.style.width = `${box.dataset.room}px`
      let size = 150
      while (size > 30 && ((h1.style.fontSize = `${size}px`), h1.scrollWidth > Number(box.dataset.room) || h1.offsetHeight > 380)) size -= 2
      return size
    })
    await page.screenshot({ path: join(folder, `${id}-${locale}.jpg`), quality: 86, type: 'jpeg' })
    console.log(`${id}-${locale}.jpg, titre ${size} px`)
    await page.close()
  }
}
await close()
