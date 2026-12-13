/**
 * Serves the static build (.output/public) the way a static host does:
 * `/work` and `/work/` both answer with `/work/index.html`, and unknown paths
 * answer with `404.html` and a 404 status. Used by `npm run preview` and the
 * end-to-end tests. No dependencies.
 *
 * Usage: node scripts/serve-static.mjs [port]   (default 4173)
 */
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createGzip } from 'node:zlib'

// Text responses are gzipped, as every static host does in production;
// without it, local performance measurements would be pessimistic.
const compressible = new Set(['.html', '.js', '.mjs', '.css', '.json', '.xml', '.txt', '.svg', '.webmanifest'])

const root = resolve(fileURLToPath(new URL('../.output/public', import.meta.url)))
const port = Number(process.argv[2] ?? process.env.PORT ?? 4173)

if (!existsSync(root)) {
  console.error('No static build found. Run `npm run generate` first.')
  process.exit(1)
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.webmanifest': 'application/manifest+json',
}

/** Resolves a URL path to a file inside the build, or null. */
function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0])
  const target = normalize(join(root, decoded))
  if (target !== root && !target.startsWith(root + sep)) return null // path traversal
  for (const candidate of [target, join(target, 'index.html'), `${target}.html`]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate
  }
  return null
}

createServer((request, response) => {
  const file = resolveFile(request.url ?? '/')
  const status = file ? 200 : 404
  const path = file ?? join(root, '404.html')
  const gzip = compressible.has(extname(path)) && /\bgzip\b/.test(String(request.headers['accept-encoding'] ?? ''))
  response.writeHead(status, {
    'Content-Type': types[extname(path)] ?? 'application/octet-stream',
    Vary: 'Accept-Encoding',
    ...(gzip ? { 'Content-Encoding': 'gzip' } : {}),
  })
  if (request.method === 'HEAD') return response.end()
  const stream = createReadStream(path)
  if (gzip) stream.pipe(createGzip()).pipe(response)
  else stream.pipe(response)
}).listen(port, () => {
  console.log(`Serving ${root} at http://localhost:${port}`)
})
