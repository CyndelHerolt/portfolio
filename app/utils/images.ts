import manifestJson from '~~/content/generated/image-manifest.json'
import type { ImageManifest, ImageManifestEntry } from '~~/content/types'

export const imageManifest = manifestJson as ImageManifest

export function getImage(id: string): ImageManifestEntry {
  const entry = imageManifest[id]
  if (!entry) throw new Error(`Unknown image "${id}". Add it to assets-src/images.json and run npm run images.`)
  return entry
}

/** Every image is published as WebP, at the widths listed in the manifest. */
export function imageUrl(id: string, width: number): string {
  return `/images/${id}-${width}.webp`
}

export function srcset(id: string): string {
  return getImage(id)
    .widths.map((w) => `${imageUrl(id, w)} ${w}w`)
    .join(', ')
}

/** The smallest available width that covers `target` pixels, or the largest one. */
export function closestWidth(id: string, target: number): number {
  const { widths } = getImage(id)
  return widths.find((w) => w >= target) ?? widths.at(-1)!
}
