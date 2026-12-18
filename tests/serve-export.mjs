// Serve only the static production export on loopback during browser tests.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'

const directory = resolve('out')
const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.jpg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.pdf', 'application/pdf'],
  ['.json', 'application/json'],
])
createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    const file = resolve(directory, '.' + path + (path.endsWith('/') ? 'index.html' : ''))
    if (!file.startsWith(directory + sep)) throw new Error('Outside export')
    const body = await readFile(file)
    response.writeHead(200, {'Content-Type': types.get(extname(file)) ?? 'application/octet-stream'}).end(body)
  } catch {
    response.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'}).end(await readFile(resolve(directory, '404.html')).catch(() => 'Not found'))
  }
}).listen(Number(process.env.PORT ?? 43729), '127.0.0.1')
