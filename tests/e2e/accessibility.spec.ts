import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { openInteractive } from './helpers'
import { allPages } from './routes'

/*
 * Automated WCAG 2.2 A/AA checks with axe-core, in both colour schemes.
 * Automated checks find a subset of issues: they complement, not replace,
 * the manual keyboard and screen-reader checks listed in docs/TEST_REPORT.md.
 */
for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} theme`, () => {
    test.use({ colorScheme, reducedMotion: 'reduce' })

    for (const path of allPages) {
      test(`${path} has no detectable accessibility violations`, async ({ page }) => {
        await page.goto(path)
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
        const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)
        expect(summary).toEqual([])
      })
    }
  })
}

test('the photo viewer has no detectable accessibility violations when open', async ({ page }) => {
  await openInteractive(page, '/photography')
  await page.locator('button[data-photo]').first().click()
  await expect(page.locator('dialog[open]')).toBeVisible()
  const results = await new AxeBuilder({ page }).include('dialog').withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()
  expect(results.violations.map((v) => v.id)).toEqual([])
})
