# Adding photographs

Photographs go through a build-time pipeline: originals stay on your machine, and only light WebP derivatives are committed.

## 1. Put the original in your photo library

The photographs come from a photo library folder outside the repository, one subfolder per series (for example `Japon/`, `Malte/`, `Musique/`). Its location is given to the pipeline by the `PHOTO_SOURCE` environment variable; without it, the pipeline looks in `assets-src/photos/` (ignored by Git).

JPEG, PNG, WebP or TIFF; full resolution is fine. The pipeline only reads this folder, it never writes to it.

Only add photographs you took yourself. Avoid recognisable people unless they agreed, and third-party artwork or brands that are the main subject.

## 2. Give it an id

Add a line to `assets-src/images.json`:

```json
"alps-ridge": "photo:Nevache/IMG_1234.jpg"
```

`photo:` means "relative to the photo library folder". Paths without it are relative to `assets-src/` (used for the design work and the portrait).

The id (`alps-ridge`) is what the content refers to. Use lowercase and hyphens; keep it descriptive.

## 3. Run the pipeline

PowerShell:

```powershell
$env:PHOTO_SOURCE = "C:\path\to\your\PHOTO"; npm run images
```

macOS / Linux:

```bash
PHOTO_SOURCE=~/Pictures/PHOTO npm run images
```

For each new or changed image this writes `public/images/<id>-<width>.webp` at 480, 960 and 1600 px wide (never larger than the original), applies the EXIF orientation, writes no camera metadata (no GPS position, no camera serial), and records size and placeholder colour in `content/generated/image-manifest.json`. Unchanged images are skipped; `npm run images -- --force` rebuilds everything. Files that no longer belong to any image are deleted from `public/images/`.

If an original is missing (for example on another computer or in CI), the image keeps its previous output and the build still works.

## 4. Reference it

In `content/photography.ts`, add the photo to a series:

```ts
p(
  'alps-ridge',
  ['Alt text describing the image for someone who cannot see it.', 'Texte alternatif décrivant l’image pour qui ne peut pas la voir.'],
  nevache, // or ['Place', 'Lieu']
  '2023-08', // optional, ISO year or year-month
),
```

Alt text describes what is in the picture, in a sentence; it does not start with "Photo of".

Dates are optional; add one only if you are sure of it. Dates are not shown on the photography page, but are still used in the home-page selection. The camera metadata is reliable for the Canon EOS 1100D, the Nikon D5300 and the phone; it is not for the Sony α6000, whose clock was not set.

To feature a photograph on the home page, add its id to `featuredPhotoIds`.

A new series is a new entry in `photoSeries` with a title, place and short introduction in both languages. Use a generic description when the exact place is unknown; do not infer one.

## 5. Check

```bash
npm test      # fails if an id is missing from the manifest, alt text is missing, or a file is over 500 kB
npm run dev
```

Commit `assets-src/images.json`, `content/`, `content/generated/image-manifest.json` and the files in `public/images/`.
