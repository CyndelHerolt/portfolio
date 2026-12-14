/**
 * Halftone screens.
 *
 * Turns a few of Cyndel's photographs into halftone dot screens, the site's
 * main graphic texture. Each screen is a transparent WebP whose dots are
 * opaque: the CSS uses it as a mask over a solid colour, so the same file
 * prints red on black or black on paper, whatever the theme.
 *
 * Input:  the optimised variant in assets-src/halftone-sources (npm run images),
 *         so the originals are not needed; it is never published.
 * Output: public/textures/<id>.webp
 *
 * Usage: npm run halftones            (only missing or outdated screens)
 *        npm run halftones -- --force
 */
import sharp from 'sharp'
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(readFileSync(join(root, 'content', 'generated', 'image-manifest.json'), 'utf8'))
const config = JSON.parse(readFileSync(join(root, 'assets-src', 'halftones.json'), 'utf8'))
delete config.$comment
const outputDir = join(root, 'public', 'textures')
mkdirSync(outputDir, { recursive: true })

const force = process.argv.includes('--force')
/** Output width in pixels. Dots stay crisp when the screen is shown larger. */
const WIDTH = 1400

for (const [id, options] of Object.entries(config)) {
  const entry = manifest[id]
  if (!entry?.halftone) throw new Error(`"${id}" has no halftone source: add it to assets-src/images.json, then run npm run images`)
  const input = join(root, 'assets-src', 'halftone-sources', `${id}-${Math.max(...entry.widths)}.webp`)
  const output = join(outputDir, `${id}.webp`)
  if (!force && existsSync(output) && statSync(output).mtimeMs > statSync(input).mtimeMs) continue

  const cell = options.cell ?? 11
  const gamma = options.gamma ?? 1
  const invert = options.invert ?? false
  const floor = options.floor ?? 0.18
  const height = Math.round((WIDTH * entry.height) / entry.width)
  const cols = Math.ceil(WIDTH / cell)
  const rows = Math.ceil(height / cell)

  // One luminance sample per cell (area average), contrast stretched.
  const { data } = await sharp(input)
    .resize(cols, rows, { fit: 'fill', kernel: 'cubic' })
    .grayscale()
    .normalise({ lower: 2, upper: 98 })
    .raw()
    .toBuffer({ resolveWithObject: true })

  const circles = []
  for (let y = 0; y < rows; y++) {
    // Every other row is shifted by half a cell: a hexagonal screen, as in print.
    const shift = y % 2 ? cell / 2 : 0
    for (let x = 0; x < cols; x++) {
      let value = data[y * cols + x] / 255
      if (invert) value = 1 - value
      // Tones under the floor print nothing: backgrounds stay clean.
      value = Math.max(0, (value - floor) / (1 - floor)) ** gamma
      // Area of the dot proportional to the value: radius follows its square root.
      const r = (cell / 2) * Math.sqrt(value) * 1.08
      if (r < 0.6) continue
      circles.push(
        `<circle cx="${(x * cell + cell / 2 + shift).toFixed(1)}" cy="${(y * cell + cell / 2).toFixed(1)}" r="${r.toFixed(2)}"/>`,
      )
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${height}"><g fill="#fff">${circles.join('')}</g></svg>`
  const info = await sharp(Buffer.from(svg)).webp({ quality: 70, alphaQuality: 60, effort: 6 }).toFile(output)
  console.log(`${id}: ${WIDTH}×${height}, ${circles.length} dots, ${(info.size / 1024).toFixed(0)} KB`)
}
