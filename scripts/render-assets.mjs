/**
 * Renders the generated assets that are committed to `public/`:
 *
 *   public/cv/cyndel-herolt-resume-{en,fr}.pdf   from /resume and /fr/resume (print styles, A4)
 *   public/og/default-{en,fr}.png                  1200×630 share images, set in the site's own fonts
 *   public/favicon-32.png, apple-touch-icon.png,   from public/favicon.svg
 *   public/icon-192.png, icon-512.png
 *
 * The PDFs and share images are rendered from a running copy of the site, so
 * the résumé PDF can never drift from the résumé page.
 *
 * Usage:
 *   npm run dev            (or: npm run generate && npm run preview)
 *   BASE_URL=http://localhost:3000 npm run assets:render
 *
 * Set PLAYWRIGHT_CHANNEL=msedge or chrome to use an installed browser instead
 * of the Playwright-managed Chromium.
 */
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { mkdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')
const baseUrl = (process.env.BASE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

mkdirSync(join(publicDir, 'cv'), { recursive: true })
mkdirSync(join(publicDir, 'og'), { recursive: true })

/* ------------------------------------------------------------------ icons */

const PAPER = '#ebe5da'
const svg = readFileSync(join(publicDir, 'favicon.svg'))
const icons = [
  { file: 'favicon-32.png', size: 32, padding: 0 },
  { file: 'apple-touch-icon.png', size: 180, padding: 18 },
  { file: 'icon-192.png', size: 192, padding: 0 },
  { file: 'icon-512.png', size: 512, padding: 0 },
]
for (const icon of icons) {
  const inner = icon.size - icon.padding * 2
  const mark = await sharp(svg, { density: 1200 }).resize(inner, inner).png().toBuffer()
  await sharp({ create: { width: icon.size, height: icon.size, channels: 4, background: PAPER } })
    .composite([{ input: mark, top: icon.padding, left: icon.padding }])
    .png({ compressionLevel: 9 })
    .toFile(join(publicDir, icon.file))
  console.log(`✓ ${icon.file}`)
}

/* ------------------------------------------------------- PDFs and images */

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
const context = await browser.newContext({ colorScheme: 'light', reducedMotion: 'reduce' })

for (const locale of ['en', 'fr']) {
  const page = await context.newPage()
  const prefix = locale === 'en' ? '' : `/${locale}`
  await page.goto(`${baseUrl}${prefix}/resume`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const file = join(publicDir, 'cv', `cyndel-herolt-resume-${locale}.pdf`)
  await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true })
  console.log(`✓ cv/cyndel-herolt-resume-${locale}.pdf`)
  await page.close()
}

/* ------------------------------------------------------------ share cards */

const copy = {
  en: {
    role: 'Full-Stack Web Developer',
    caseStudy: 'Case study',
    line: 'Symfony · API Platform · Vue.js · Nuxt',
    place: 'Based in France',
  },
  fr: {
    role: 'Développeuse web full-stack',
    caseStudy: 'Étude de cas',
    line: 'Symfony · API Platform · Vue.js · Nuxt',
    place: 'Basée en France',
  },
}

/*
 * The cards follow the site's printed-matter look, in its dark theme: bone
 * type on black, the title in the display face, a red halftone screen cut
 * from one of Cyndel's photographs, crop marks in the corners.
 */
const CARD_CSS = `
  html, body { margin: 0; background: var(--paper); }
  .og { position: relative; width: 1200px; height: 630px; box-sizing: border-box; color: var(--ink); overflow: hidden;
    background: var(--paper); }
  .screen { position: absolute; top: 0; right: 0; width: 520px; height: 630px; background: var(--screen); opacity: 0.85;
    -webkit-mask: var(--mask) center / cover no-repeat; mask: var(--mask) center / cover no-repeat; }
  .crop { position: absolute; width: 22px; height: 22px; border-color: var(--accent); border-style: solid; border-width: 0; }
  .crop.tl { top: 32px; left: 32px; border-top-width: 2px; border-left-width: 2px; }
  .crop.br { bottom: 32px; right: 32px; border-bottom-width: 2px; border-right-width: 2px; }
  .mark { position: absolute; top: 64px; left: 72px; width: 58px; height: 48px; }
  .kicker, .line, .place { position: absolute; margin: 0; font-family: var(--font-mono); font-size: 19px;
    letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
  .kicker { top: 78px; left: 160px; }
  .stack { position: absolute; left: 72px; right: 72px; bottom: 132px; }
  .name { margin: 0 0 14px; font-family: var(--font-serif); font-style: italic; font-size: 50px; line-height: 1; color: var(--accent); }
  .title { margin: 0 0 0 -4px; font-size: 112px; line-height: 0.88; max-width: 1000px; }
  .title.long { font-size: 88px; }
  .line { left: 72px; bottom: 64px; color: var(--ink); }
  .place { right: 72px; bottom: 64px; }
`
/** One halftone screen per card, so that each share image is different. */
const SCREENS = ['paleo-canine-skull', 'malta-balconies', 'paleo-teeth', 'japan-torii', 'kyoto-pagoda-wires']
let screenIndex = 0

/**
 * Renders one 1200×630 card. Text is set with textContent, never innerHTML,
 * because project titles are read from the pages.
 */
async function renderCard(page, card, file) {
  const screen = `/textures/${SCREENS[screenIndex++ % SCREENS.length]}.webp`
  await page.evaluate(
    ({ card, css, screen }) => {
      document.documentElement.dataset.theme = 'dark'
      document.body.innerHTML = `
        <div class="og">
          <div class="screen"></div>
          <span class="crop tl"></span><span class="crop br"></span>
          <svg class="mark" viewBox="0 0 48 40" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square">
              <path d="M17 3.5H3.5V36.5H17"/><path d="M25 3.5V36.5"/><path d="M41 3.5V36.5"/><path d="M25 25H41"/>
            </g>
          </svg>
          <p class="kicker"></p>
          <div class="stack"><p class="name"></p><p class="title display"></p></div>
          <p class="line"></p><p class="place"></p>
        </div>`
      for (const key of ['kicker', 'name', 'title', 'line', 'place']) {
        document.querySelector(`.og .${key}`).textContent = card[key]
      }
      if (card.title.length > 16) document.querySelector('.og .title').classList.add('long')
      document.querySelector('.og .screen').style.setProperty('--mask', `url("${screen}")`)
      const style = document.createElement('style')
      style.textContent = css
      document.head.appendChild(style)
    },
    { card, css: CARD_CSS, screen },
  )
  await page.evaluate(async (screen) => {
    await Promise.all([
      document.fonts.load('italic 56px "Instrument Serif"'),
      document.fonts.load('800 104px "Archivo Variable"'),
      document.fonts.load('20px "IBM Plex Mono"'),
      new Promise((done) => {
        const image = new Image()
        image.onload = image.onerror = done
        image.src = screen
      }),
    ])
    await document.fonts.ready
  }, screen)
  await page.screenshot({ path: join(publicDir, 'og', file), clip: { x: 0, y: 0, width: 1200, height: 630 } })
  console.log(`✓ og/${file}`)
}

for (const [locale, text] of Object.entries(copy)) {
  const prefix = locale === 'en' ? '' : `/${locale}`
  const page = await context.newPage()
  await page.setViewportSize({ width: 1200, height: 630 })

  // Each card loads a real page first, so the self-hosted fonts are available.
  await page.goto(`${baseUrl}${prefix}/`, { waitUntil: 'networkidle' })
  await renderCard(
    page,
    { kicker: 'Portfolio — cyndelherolt.fr', name: 'Cyndel Herolt', title: text.role, line: text.line, place: text.place },
    `default-${locale}.png`,
  )

  await page.goto(`${baseUrl}${prefix}/work`, { waitUntil: 'networkidle' })
  const slugs = await page.evaluate((p) => {
    const pattern = new RegExp(`^${p}/work/([a-z0-9-]+)$`)
    const found = [...document.querySelectorAll('a[href]')].map((a) => pattern.exec(a.getAttribute('href') ?? '')?.[1])
    return [...new Set(found.filter(Boolean))]
  }, prefix)

  for (const slug of slugs) {
    await page.goto(`${baseUrl}${prefix}/work/${slug}`, { waitUntil: 'networkidle' })
    const title = (await page.locator('h1').first().innerText()).trim()
    await renderCard(
      page,
      { kicker: `${text.caseStudy} — cyndelherolt.fr`, name: 'Cyndel Herolt', title, line: text.role, place: text.place },
      `${slug}-${locale}.png`,
    )
  }
  await page.close()
}

await browser.close()
