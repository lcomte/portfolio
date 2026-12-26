// Un navigateur sans fenêtre et le site exporté (out/) servi en local, pour les scripts de ce dossier.
// Chrome est cherché sur la machine ; sinon, donner son chemin : CHROME_PATH=… npm run og
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { chromium } from 'playwright-core'

const out = join(import.meta.dirname, '..', 'out')
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png',
}

export async function open() {
  const server = createServer(async (request, response) => {
    const name = normalize(decodeURIComponent(new URL(request.url ?? '/', 'http://local').pathname))
    const file = join(out, name.endsWith('/') ? `${name}index.html` : name)
    const body = await readFile(file).catch(() => undefined)
    if (body) response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body)
    else response.writeHead(404).end()
  })
  await new Promise((done) => server.listen(0, '127.0.0.1', done))
  const { CHROME_PATH } = process.env
  const browser = await chromium.launch(CHROME_PATH ? { executablePath: CHROME_PATH } : { channel: 'chrome' })
  return {
    browser,
    base: `http://127.0.0.1:${server.address().port}`,
    close: async () => {
      await browser.close()
      server.close()
    },
  }
}
