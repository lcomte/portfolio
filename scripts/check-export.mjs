// Vérifie le site exporté : npm run build && npm run check
// Liens et ancres, images, adresses canoniques, langues réciproques, un seul H1, images de partage,
// ligne légale, sitemap, données structurées, mots interdits.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { absolute, allPages, path } from '../lib/routes.ts'
import { booking, site } from '../lib/site.ts'

const out = join(import.meta.dirname, '..', 'out')
const errors = []
const fail = (page, message) => errors.push(`${page} : ${message}`)

const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)])
const pages = new Map(files(out).filter((f) => f.endsWith('.html')).map((f) => [
  `/${relative(out, f).replace(/index\.html$/, '')}`,
  readFileSync(f, 'utf8'),
]))

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const all = (html, pattern) => [...html.matchAll(pattern)].map((m) => decode(m[1]))
const exists = (url) => existsSync(join(out, decodeURIComponent(url), url.endsWith('/') ? 'index.html' : ''))
const ids = (html) => new Set(all(html, /\sid="([^"]+)"/g))

// Les mots à ne jamais publier. Ce dépôt est public : la liste vit dans un fichier local, ignoré par Git,
// une expression par ligne. Sans lui, seules les règles générales s'appliquent.
const list = join(import.meta.dirname, '..', 'mots-interdits.local')
// L'ancienne histoire de la version 1 ne doit plus apparaître nulle part.
const forbidden = [/shut up/i, /se taire/i, /1[,\s\u00a0\u202f]?21[15]\b/, /co-?host/i, /co-?animat/i, /@gmail\./i, /cal\.com\/lucas-comte/i, /\/Users\//]
if (existsSync(list)) for (const line of readFileSync(list, 'utf8').split('\n')) if (line.trim()) forbidden.push(new RegExp(line.trim(), 'i'))
if (!existsSync(list)) console.log('mots-interdits.local absent : contrôle des noms confidentiels non fait.')

const expected = allPages.flatMap((id) => ['en', 'fr'].map((locale) => ({ id, locale, url: path(locale, id) })))
for (const { url } of expected) if (!pages.has(url)) fail(url, 'page absente')

for (const [url, html] of pages) {
  const lost = url.startsWith('/404')
  // Le texte vu par le lecteur : sans scripts ni styles.
  const visible = decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' '))
  const text = visible.replace(/<[^>]+>/g, ' ')

  for (const word of forbidden) if (word.test(html)) fail(url, `mot interdit ${word}`)
  if (/—/.test(html)) fail(url, 'tiret cadratin')
  if (!text.includes(site.legal)) fail(url, 'ligne légale absente')
  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0
  if (h1 !== 1) fail(url, `${h1} balises H1`)

  // Titres dans l'ordre, sans saut de niveau.
  let level = 0
  for (const [, n] of visible.matchAll(/<h([1-6])[\s>]/g)) {
    if (Number(n) > level + 1) fail(url, `titre h${n} après h${level}`)
    level = Number(n)
  }

  const here = ids(html)
  for (const href of all(html, /<a\s[^>]*?href="([^"]*)"/g)) {
    if (/^mailto:/.test(href)) continue
    if (/^https?:/.test(href)) {
      if (href.startsWith(site.url) && href !== site.url && !exists(href.slice(site.url.length))) fail(url, `lien cassé ${href}`)
      continue
    }
    const [target, anchor] = href.split('#')
    if (target && !exists(target)) fail(url, `lien cassé ${href}`)
    if (target && !target.endsWith('/') && !/\.\w+$/.test(target)) fail(url, `barre finale oubliée ${href}`)
    if (anchor && !(target ? ids(pages.get(target) ?? '') : here).has(anchor)) fail(url, `ancre absente ${href}`)
  }
  for (const src of all(html, /<(?:img|source|link|script|video)\s[^>]*?(?:src|srcSet|srcset|href|poster)="(\/[^"]*)"/g))
    if (!exists(src.split('?')[0]) && !src.endsWith('/')) fail(url, `fichier absent ${src}`)
  for (const tag of html.match(/<img\s[^>]*>/g) ?? []) if (!/\salt="[^"]+"/.test(tag)) fail(url, 'image sans texte de remplacement')

  if (lost) continue
  const page = expected.find((p) => p.url === url)
  if (!page) {
    fail(url, 'page inattendue')
    continue
  }
  const attribute = (pattern) => all(html, pattern)[0]
  if (attribute(/<html lang="([^"]+)"/g) !== page.locale) fail(url, 'mauvaise langue')
  if (attribute(/<link rel="canonical" href="([^"]+)"/g) !== absolute(url)) fail(url, 'adresse canonique')
  const languages = Object.fromEntries([...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], m[2]]))
  for (const [lang, want] of [['en', 'en'], ['fr', 'fr'], ['x-default', 'en']])
    if (languages[lang] !== absolute(path(want, page.id))) fail(url, `hreflang ${lang}`)

  const title = attribute(/<title>([^<]*)<\/title>/g) ?? ''
  const description = attribute(/<meta name="description" content="([^"]*)"/g) ?? ''
  if (!title || title.length > 60) fail(url, `titre de ${title.length} caractères`)
  if (!description || description.length > 155) fail(url, `description de ${description.length} caractères`)
  for (const name of ['og:image', 'twitter:image']) {
    const image = attribute(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`, 'g')) ?? ''
    if (!image.startsWith(`${site.url}/og/`) || !exists(image.slice(site.url.length))) fail(url, `${name} absente : ${image}`)
  }

  // Le calendrier est le bon.
  if (page.id !== 'cv' && !html.includes(booking[page.locale])) fail(url, 'lien de réservation')

  for (const json of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const graph = JSON.parse(json[1])['@graph']
      if (!Array.isArray(graph) || !graph.length) fail(url, 'données structurées vides')
    } catch {
      fail(url, 'données structurées illisibles')
    }
  }
}

const sitemap = readFileSync(join(out, 'sitemap.xml'), 'utf8')
const listed = all(sitemap, /<loc>([^<]+)<\/loc>/g)
for (const { url } of expected) if (!listed.includes(absolute(url))) fail('sitemap.xml', `manque ${url}`)
if (listed.length !== expected.length) fail('sitemap.xml', `${listed.length} adresses pour ${expected.length} pages`)
for (const name of ['404.html', 'robots.txt', 'favicon.ico', 'icon.svg', 'icon-192.png', 'apple-touch-icon.png', 'cv/lucas-comte-cv-en.pdf', 'cv/lucas-comte-cv-fr.pdf'])
  if (!existsSync(join(out, name))) fail(name, 'absent')

if (errors.length) {
  console.error(errors.join('\n'))
  console.error(`\n${errors.length} problème(s) sur ${pages.size} pages.`)
  process.exit(1)
}
console.log(`${pages.size} pages vérifiées, rien à signaler.`)
