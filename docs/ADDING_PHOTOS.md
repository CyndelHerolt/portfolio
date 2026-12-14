# Adding photographs

The site has no photo gallery: Cyndel's photographs are its graphic material (halftone screens, two-colour prints, portraits). Every photograph on the site is her own; the footer and the legal notice say so.

Originals stay on your machine. Only light WebP derivatives are committed, so the site builds without them.

## 1. The photo library

The photographs come from a folder outside the repository, one subfolder per series (for example `Paleo/`, `FeuArtifice/`). Its location is given by the `PHOTO_SOURCE` environment variable (default: `assets-src/photos`, ignored by Git).

Only add photographs you took yourself. Avoid recognisable people unless they agreed: a halftone screen does not make a face anonymous.

## 2. Declare the source

In `assets-src/images.json`, map an image id to its file:

```json
"paleo-canine-skull": "photo:Paleo/DSC09123.jpg"
```

## 3. Generate the light versions

```bash
PHOTO_SOURCE="/mnt/c/Users/User/OneDrive - URCA/Images/PHOTO" npm run images
```

PowerShell: `$env:PHOTO_SOURCE = "C:\Users\User\OneDrive - URCA\Images\PHOTO"; npm run images`

This writes three WebP widths (480, 960, 1600 px) to `public/images/` and updates `content/generated/image-manifest.json`. Camera metadata (including GPS) is never copied. Each file stays under 450 kB; a unit test fails above 500 kB. Images no longer listed are removed. A photograph that is also listed in `assets-src/halftones.json` is only the raw material of a halftone screen: it gets a single 1600 px variant in `assets-src/halftone-sources/`, which is committed but never published.

## 4. Use it

- **As a halftone screen**: add the id to `assets-src/halftones.json` (dot size, floor, gamma, invert; see the comment in the file), run `npm run halftones`, then reference it in `content/visuals.ts` (`halftones`) and place it with `<UiHalftone :id="halftones.name" />`.
- **As content** (a portrait, an image that carries meaning): use `<UiResponsiveImage :id="…" :alt="…" />` with alternative text in both languages.

Treated photographs are decorative (`aria-hidden`, empty `alt`): they repeat nothing the text does not say.

## 5. Check

```bash
npm run test:unit
```

The tests check that every referenced image and halftone exists and stays light.
