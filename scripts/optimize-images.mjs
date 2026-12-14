/**
 * Image pipeline.
 *
 * Reads assets-src/images.json and, for every source image, writes light WebP
 * variants at a few widths to public/images/, plus a manifest
 * (content/generated/image-manifest.json) holding the intrinsic size, a
 * dominant colour used as placeholder, and the widths that exist.
 *
 * Sources are either:
 *   "web/tokyo1.webp"            a path relative to assets-src/
 *   "photo:Japon/DSC_0166.jpg"   a path relative to the photo library folder,
 *                                given by the PHOTO_SOURCE environment variable
 *                                (default: assets-src/photos, not committed)
 *
 * Photographs listed in assets-src/halftones.json are only the raw material
 * of a halftone screen and are never shown as such: they get a single variant
 * (the largest width) in assets-src/halftone-sources/, which is not published.
 *
 * Outputs are committed, so the site builds without the originals: a missing
 * source keeps its previous output. Camera metadata (including GPS position)
 * is never copied to the outputs.
 *
 * Usage: npm run images                      (only new or changed sources)
 *        npm run images -- --force           (rebuild everything)
 *        npm run images -- --only=id1,id2    (rebuild these images)
 *
 *   PowerShell: $env:PHOTO_SOURCE = "D:\Photos\Portfolio"; npm run images
 */
import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = join(root, 'assets-src')
const photoDir = resolve(process.env.PHOTO_SOURCE ?? join(sourceDir, 'photos'))
const outputDir = join(root, 'public', 'images')
const halftoneDir = join(sourceDir, 'halftone-sources')
const manifestPath = join(root, 'content', 'generated', 'image-manifest.json')

/** Widths in CSS pixels × density that the layouts actually request. */
const WIDTHS = [480, 960, 1600]
const WEBP = { quality: 72, effort: 6, smartSubsample: true }
/**
 * Size budget per file. Very detailed photographs (foliage, grain) are
 * re-encoded at a lower quality until they fit.
 */
const MAX_BYTES = 450_000
const FALLBACK_QUALITIES = [64, 56, 48]
/** Bump when the encoding settings change, so every image is rebuilt. */
const SETTINGS = `v4:${WIDTHS.join(',')}:${JSON.stringify(WEBP)}:${MAX_BYTES}`

const force = process.argv.includes('--force')
/** --only=id1,id2 rebuilds just these images (others keep their output). */
const only = new Set(
  (process.argv.find((arg) => arg.startsWith('--only=')) ?? '--only=').slice('--only='.length).split(',').filter(Boolean),
)

const sources = JSON.parse(readFileSync(join(sourceDir, 'images.json'), 'utf8'))
delete sources.$comment
const halftoneIds = new Set(Object.keys(JSON.parse(readFileSync(join(sourceDir, 'halftones.json'), 'utf8'))))

const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {}
const manifest = {}

mkdirSync(outputDir, { recursive: true })
mkdirSync(halftoneDir, { recursive: true })
mkdirSync(dirname(manifestPath), { recursive: true })

const toHex = ({ r, g, b }) => `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
const resolveSource = (path) => (path.startsWith('photo:') ? join(photoDir, path.slice('photo:'.length)) : join(sourceDir, path))

let built = 0
let bytes = 0
for (const [id, relativePath] of Object.entries(sources)) {
  const input = resolveSource(relativePath)
  if (!existsSync(input)) {
    if (previous[id]) manifest[id] = previous[id]
    console.warn(`! missing source for "${id}": ${relativePath}${previous[id] ? ' (keeping previous output)' : ''}`)
    continue
  }

  const halftone = halftoneIds.has(id)
  const dir = halftone ? halftoneDir : outputDir
  const { size, mtimeMs } = statSync(input)
  const fingerprint = createHash('sha1').update(`${SETTINGS}:${relativePath}:${size}:${mtimeMs}:${halftone}`).digest('hex').slice(0, 10)
  const requested = force || only.has(id)
  if (!requested && previous[id]?.fingerprint === fingerprint) {
    manifest[id] = previous[id]
    continue
  }

  // .rotate() applies the EXIF orientation; sharp writes no metadata unless asked (no GPS leaks).
  const base = sharp(input, { limitInputPixels: false }).rotate()
  const { width, height } = await base
    .clone()
    .toBuffer({ resolveWithObject: true })
    .then(({ info }) => info)
  const { dominant } = await base.clone().stats()

  const targets = [...new Set((halftone ? WIDTHS.slice(-1) : WIDTHS).map((w) => Math.min(w, width)))].sort((a, b) => a - b)
  const widths = []

  for (const target of targets) {
    // Lower the quality first; if the file is still too heavy, shrink the width (the real width goes in the manifest).
    let w = target
    let buffer
    for (;;) {
      const resized = base.clone().resize({ width: w, withoutEnlargement: true })
      buffer = await resized.clone().webp(WEBP).toBuffer()
      for (const quality of FALLBACK_QUALITIES) {
        if (buffer.length <= MAX_BYTES) break
        buffer = await resized
          .clone()
          .webp({ ...WEBP, quality })
          .toBuffer()
      }
      if (buffer.length <= MAX_BYTES || w <= WIDTHS[0]) break
      w = Math.round((w * 0.85) / 16) * 16
    }
    if (widths.includes(w)) continue
    writeFileSync(join(dir, `${id}-${w}.webp`), buffer)
    widths.push(w)
    bytes += buffer.length
  }

  manifest[id] = { width, height, color: toHex(dominant), widths, fingerprint, ...(halftone && { halftone: true }) }
  built++
  console.log(`✓ ${id} (${width}×${height}) → ${widths.join(', ')}`)
}

// Remove outputs that no longer belong to any image (renamed, removed, old widths or formats).
const filesOf = (halftone) =>
  new Set(
    Object.entries(manifest)
      .filter(([, entry]) => Boolean(entry.halftone) === halftone)
      .flatMap(([id, { widths }]) => widths.map((w) => `${id}-${w}.webp`)),
  )
const expected = filesOf(false)
let removed = 0
for (const [dir, keep] of [
  [outputDir, expected],
  [halftoneDir, filesOf(true)],
]) {
  for (const file of readdirSync(dir)) {
    if (/\.(webp|avif)$/.test(file) && !keep.has(file)) {
      rmSync(join(dir, file))
      removed++
    }
  }
}

writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
const total = [...expected].reduce((sum, file) => sum + statSync(join(outputDir, file)).size, 0)
console.log(
  `\n${Object.keys(manifest).length} images in manifest, ${built} built (${(bytes / 1e6).toFixed(1)} MB), ${removed} stale files removed.` +
    `\npublic/images: ${expected.size} files, ${(total / 1e6).toFixed(1)} MB.`,
)
