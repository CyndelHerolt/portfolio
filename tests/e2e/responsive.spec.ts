import { expect, test } from '@playwright/test'
import { allPages } from './routes'

const widths = [320, 375, 390, 768, 1024, 1440, 1920, 2560]

test.describe('no horizontal scrolling', () => {
  for (const width of widths) {
    test(`at ${width}px`, async ({ page }) => {
      // One test visits every page at this width: give it room.
      test.setTimeout(120_000)
      // Images carry their width and height, so layout does not depend on
      // downloading them; skipping them keeps this test fast.
      await page.route(/\.(avif|webp|png)$/, (route) => route.abort())
      await page.setViewportSize({ width, height: 900 })
      const overflowing: string[] = []
      for (const path of allPages) {
        await page.goto(path, { waitUntil: 'domcontentloaded' })
        await page.evaluate(() => document.fonts.ready)
        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
        if (scrollWidth > width) overflowing.push(`${path} (${scrollWidth}px)`)
      }
      expect(overflowing).toEqual([])
    })
  }
})
