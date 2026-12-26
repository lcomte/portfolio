// Sert out/ comme l'hébergeur : barre finale, page 404, lecture des vidéos par morceaux. `npm run preview`, port 3005.
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import http from 'node:http'
import path from 'node:path'

const root = path.resolve('out')
const port = Number(process.env.PORT ?? 3005)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.avif': 'image/avif', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf', '.mp4': 'video/mp4',
  '.webm': 'video/webm', '.vtt': 'text/vtt',
}
// Un fichier peut disparaître pendant une reconstruction : on coupe la réponse, pas le serveur.
const send = (response, file, options) =>
  createReadStream(file, options).on('error', () => response.destroy()).pipe(response)
const size = async (file) => stat(file).then((s) => (s.isFile() ? s.size : -1), () => undefined)

http
  .createServer(async (request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://local')
    let file = path.join(root, decodeURIComponent(pathname))
    if (file !== root && !file.startsWith(root + path.sep)) return response.writeHead(403).end()
    let status = 200
    let length = await size(file)
    if (length === -1) {
      if (!pathname.endsWith('/')) return response.writeHead(301, { location: `${pathname}/` }).end()
      file = path.join(file, 'index.html')
      length = await size(file)
    }
    if (length === undefined || length < 0) {
      status = 404
      file = path.join(root, '404.html')
      length = (await size(file)) ?? 0
    }
    const headers = { 'content-type': types[path.extname(file)] ?? 'application/octet-stream', 'accept-ranges': 'bytes' }
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? '')
    if (range && status === 200) {
      const start = Number(range[1])
      const end = range[2] ? Math.min(Number(range[2]), length - 1) : length - 1
      response.writeHead(206, { ...headers, 'content-range': `bytes ${start}-${end}/${length}`, 'content-length': end - start + 1 })
      return send(response, file, { start, end })
    }
    response.writeHead(status, { ...headers, 'content-length': length })
    send(response, file)
  })
  .listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`))
