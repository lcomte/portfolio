// Les images des projets : assets/work/ → public/work/ (AVIF, WebP, JPG ; une version « tall » pour téléphone).
// npm run work. Deux sont composées à partir de vraies images du produit, deux sont dessinées ici. Données fictives.
import { mkdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { open } from './browser.mjs'
import { robot, tunnel } from './robot.mjs'

const root = join(import.meta.dirname, '..')
const folder = join(root, 'public', 'work')
await mkdir(folder, { recursive: true })
const data = async (file, type) => `data:${type};base64,${(await readFile(join(root, 'assets', file))).toString('base64')}`
const picture = (name) => data(`work/${name}`, name.endsWith('png') ? 'image/png' : 'image/jpeg')

const fonts = `
  @font-face { font-family: Anybody; src: url(${await data('fonts/anybody-latin-variable.woff2', 'font/woff2')}); font-weight: 100 900; font-stretch: 50% 150% }
  @font-face { font-family: B612; src: url(${await data('fonts/b612-latin-400-normal.woff2', 'font/woff2')}); font-weight: 400 }
  @font-face { font-family: B612; src: url(${await data('fonts/b612-latin-700-normal.woff2', 'font/woff2')}); font-weight: 700 }`

const words = {
  en: {
    ask: 'When is the launch, and who’s in charge?',
    steps: ['Searched the meeting notes', 'Opened “Launch plan”', 'Checked the task board'],
    answer: '14 May. Emma is in charge.',
    source: 'From “Launch plan”, page 2',
    you: 'You', it: 'Assistant',
    camera: 'Live camera', radiation: 'Radiation', mission: 'Mission', missionText: 'Tunnel inspection', robotState: 'Robot connected',
  },
  fr: {
    ask: 'Le lancement, c’est quand, et qui s’en occupe ?',
    steps: ['A cherché dans les comptes rendus', 'A ouvert « Plan de lancement »', 'A regardé les tâches'],
    answer: 'Le 14 mai. C’est Emma qui s’en occupe.',
    source: 'Source : « Plan de lancement », page 2',
    you: 'Vous', it: 'Assistant',
    camera: 'Caméra en direct', radiation: 'Radioactivité', mission: 'Mission', missionText: 'Inspection du tunnel', robotState: 'Robot connecté',
  },
}

const chat = (w, tall) => `<style>
  .chat { position: absolute; inset: 0; background: #36505F; padding: ${tall ? '56px 52px' : '64px 120px'}; display: flex; flex-direction: column; justify-content: center; gap: ${tall ? 34 : 34}px; font-size: ${tall ? 38 : 34}px; line-height: 1.35 }
  .who { font-weight: 700; font-size: .72em; color: #C4D8E2; margin-bottom: 12px }
  .q { align-self: flex-end; max-width: ${tall ? '92%' : '74%'}; text-align: right }
  .q p, .a p { font-family: Anybody; font-variation-settings: 'wdth' 106, 'wght' 720; line-height: 1.16; letter-spacing: -.01em }
  .q p { background: #C4D8E2; padding: 28px 34px; font-size: 1.3em; text-align: left }
  .do { display: grid; gap: 14px; color: #fff }
  .do li { display: flex; align-items: center; gap: 20px }
  .do svg { width: 1.1em; height: 1.1em; flex: none }
  .a { max-width: ${tall ? '100%' : '86%'} }
  .a > div:last-child { background: #fff; padding: 34px 38px 30px }
  .a p { font-size: 1.62em }
  .src { display: inline-block; margin-top: 22px; padding: 10px 18px; border: 2px solid #0B1420; font-size: .82em; font-weight: 700 }
  </style><div class="chat">
  <div class="q"><div class="who">${w.you}</div><p>${w.ask}</p></div>
  <div class="a"><div class="who">${w.it}</div><ul class="do">${w.steps.map((s) => `<li><svg viewBox="0 0 24 24"><path d="M2 13l7 7L22 4" fill="none" stroke="#8FE0B0" stroke-width="4"/></svg>${s}</li>`).join('')}</ul></div>
  <div class="a"><div><p>${w.answer}</p><span class="src">${w.source}</span></div></div></div>`

const cern = (w, tall) => {
  // À gauche le tunnel, vu de côté ; à droite l'écran de l'opérateur. Sur téléphone, l'écran passe dessous.
  const scene = tall ? { w: 900, h: 560 } : { w: 960, h: 900 }
  const panel = tall ? 'left:0;top:560px;width:900px;height:520px' : 'left:960px;top:0;width:640px;height:900px'
  return `<style>
  .op { position: absolute; ${panel}; background: #F4F8FA; padding: ${tall ? '30px 40px' : '52px 48px'}; font-size: ${tall ? 28 : 27}px; display: ${tall ? 'grid' : 'flex'}; ${tall ? 'grid-template-columns: 1.15fr 1fr; gap: 10px 36px; align-content: center' : 'flex-direction: column; gap: 30px; justify-content: center'} }
  .op b { display: block; margin-bottom: 12px }
  .cam { ${tall ? 'grid-row: span 3;' : ''} }
  .cam svg { display: block; width: 100%; height: ${tall ? 380 : 340}px; background: #0B1420 }
  .dot { display: inline-block; width: .62em; height: .62em; background: #1F9D61; margin-right: 14px }
  .bar { display: flex; gap: 6px } .bar i { flex: 1; height: 34px; background: #C4D8E2 } .bar i.on { background: #E8A317 }
  </style>
  <svg style="position:absolute;left:0;top:0" width="${scene.w}" height="${scene.h}" viewBox="0 0 ${scene.w} ${scene.h}">${tunnel(scene)}${robot(tall ? 350 : 380, tall ? 470 : 690, tall ? 1.12 : 1.42)}</svg>
  <div class="op">
    <div class="cam"><b>${w.camera}</b><svg viewBox="0 0 544 340" preserveAspectRatio="xMidYMid slice"><rect width="544" height="340" fill="#22343F"/>
      ${[[272, 170, 330], [272, 172, 220], [272, 174, 140], [272, 176, 84], [272, 178, 46]].map(([x, y, r], i) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.72}" fill="${['#2C4350', '#36505F', '#46667A', '#6F93A6', '#C4D8E2'][i]}" stroke="#0B1420" stroke-width="4"/>`).join('')}
      <path d="M0 340L250 200h44L544 340z" fill="#16222E"/><path d="M262 200h20l26 140h-72z" fill="#5C7C8E"/><path d="M40 96L226 160M504 96L318 160" stroke="#0B1420" stroke-width="9"/>
      <path d="M272 150v44M250 172h44" stroke="#fff" stroke-width="3"/></svg></div>
    <div><b>${w.radiation}</b><div class="bar">${Array.from({ length: 10 }, (_, i) => `<i class="${i < 6 ? 'on' : ''}"></i>`).join('')}</div></div>
    <div><b>${w.mission}</b>${w.missionText}</div>
    <div><span class="dot"></span>${w.robotState}</div>
  </div>`
}

const diary = async (locale, tall) => {
  const phone = await picture(`phone-${locale}.png`)
  const report = await picture(`report-${locale}.jpg`)
  return tall
    ? `<div style="position:absolute;inset:0;background:#36505F"><img src="${report}" style="position:absolute;left:380px;top:70px;width:760px"><img src="${phone}" style="position:absolute;left:36px;top:60px;height:1050px"></div>`
    : `<div style="position:absolute;inset:0;background:#36505F"><img src="${report}" style="position:absolute;left:640px;top:50px;width:880px"><img src="${phone}" style="position:absolute;left:90px;top:38px;height:980px"></div>`
}

// Un morceau d'une image, agrandi k fois.
const cut = (src, full) => (x, y, w, h, left, top, k) => `<div style="position:absolute;left:${left}px;top:${top}px;width:${w * k}px;height:${h * k}px;overflow:hidden"><img src="${src}" style="position:absolute;left:${-x * k}px;top:${-y * k}px;width:${full * k}px"></div>`

const tender = async (locale, tall) => {
  const src = await picture(`tender-${locale}.png`)
  if (!tall) return `<img src="${src}" style="width:1600px">`
  const [width, zoom] = locale === 'en' ? [844, 0.98] : [1200, 0.695]
  // Le titre et les trois cartes, agrandis ; les traits qui viennent de gauche sont cachés.
  const part = cut(src, 1920)
  return `<div style="position:absolute;inset:0;background:#F4F2EC">${part(60, 0, 900, 84, 0, 0, 1)}${part(76, 110, width, 104, 34, 122 + (0.98 - zoom) * 52, zoom)}${part(1021, 236, 820, 740, 34, 262, 1.02)}</div>`
}

const joube = async (tall) => {
  const src = await picture('joube.jpg')
  return tall
    ? `<div style="position:absolute;inset:0;background:#fff">${cut(src, 2400)(68, 0, 1125, 1350, 0, 0, 0.8)}<div style="position:absolute;inset:0 0 auto;height:158px;background:#fff"></div>${cut(src, 2400)(20, 90, 230, 100, 26, 40, 1)}</div>`
    : `<img src="${src}" style="width:1600px">`
}

const { browser, close } = await open()
const only = process.argv[2]
for (const [name, html] of [
  ...['en', 'fr'].flatMap((l) => [
    [`diary-${l}`, (tall) => diary(l, tall)],
    [`tender-${l}`, (tall) => tender(l, tall)],
    [`mcp-${l}`, (tall) => chat(words[l], tall)],
    [`cern-${l}`, (tall) => cern(words[l], tall)],
  ]),
  ['joube', joube],
]) {
  if (only && !name.startsWith(only)) continue
  for (const tall of [false, true]) {
    const page = await browser.newPage({ viewport: tall ? { width: 900, height: 1080 } : { width: 1600, height: 900 } })
    await page.setContent(`<style>${fonts} *{box-sizing:border-box;margin:0;padding:0;list-style:none} body{overflow:hidden;font-family:B612;color:#0B1420}</style>${await html(tall)}`)
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]))
    const png = await page.screenshot()
    await page.close()
    const file = join(folder, `${name}${tall ? '-tall' : ''}`)
    await sharp(png).avif({ quality: 58 }).toFile(`${file}.avif`)
    await sharp(png).webp({ quality: 82 }).toFile(`${file}.webp`)
    if (!tall) await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(`${file}.jpg`)
  }
  console.log(name)
}
await close()
