import { expect, test } from '@playwright/test'
import { openInteractive } from './helpers'

test('the photo viewer works with the keyboard and returns focus', async ({ page }) => {
  await openInteractive(page, '/photography')
  const thumbs = page.locator('button[data-photo]')
  await thumbs.first().focus()
  await page.keyboard.press('Enter')

  const dialog = page.locator('dialog[open]')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button', { name: /close/i })).toBeFocused()
  await expect(dialog.locator('.counter')).toHaveText(/^1 of \d+$/i)

  await page.keyboard.press('ArrowRight')
  await expect(dialog.locator('.counter')).toHaveText(/^2 of \d+$/i)

  await page.keyboard.press('Escape')
  await expect(page.locator('dialog[open]')).toHaveCount(0)
  // Focus lands on the thumbnail of the photograph last viewed.
  await expect(thumbs.nth(1)).toBeFocused()
})

test('photography shows places instead of dates in both languages', async ({ page }) => {
  for (const language of [
    {
      path: '/photography',
      seriesCount: /^Japan · \d+ photographs$/,
      undatedSeriesCount: /^Paris · \d+ photographs$/,
      unknownSeriesCount: /^Location not specified · \d+ photographs$/,
      unknownPlace: 'Location not specified',
    },
    {
      path: '/fr/photography',
      seriesCount: /^Japon · \d+ photographies$/,
      undatedSeriesCount: /^Paris · \d+ photographies$/,
      unknownSeriesCount: /^Lieu non précisé · \d+ photographies$/,
      unknownPlace: 'Lieu non précisé',
    },
  ]) {
    await openInteractive(page, language.path)

    const datedSeries = page.locator('#japan .meta')
    await expect(datedSeries).toHaveText(language.seriesCount)
    await page.locator('[data-photo="tokyo-skytree"]').click()
    const dialog = page.locator('dialog[open]')
    await expect(dialog.locator('figcaption')).toHaveText('Tokyo')
    await expect(dialog.locator('figcaption')).not.toContainText(/2025/)
    await dialog.locator('button.close').click()

    const undatedSeries = page.locator('#cabinet .meta')
    await expect(undatedSeries).toHaveText(language.undatedSeriesCount)
    await page.locator('[data-photo="paleo-gallery"]').click()
    await expect(dialog.locator('figcaption')).toHaveText('Paris')
    await dialog.locator('button.close').click()

    const unknownSeries = page.locator('#fireworks .meta')
    await expect(unknownSeries).toHaveText(language.unknownSeriesCount)
    await page.locator('[data-photo="fireworks-burst"]').click()
    await expect(dialog.locator('figcaption')).toHaveText(language.unknownPlace)
    await dialog.locator('button.close').click()
  }
})

test('the theme choice is applied and remembered', async ({ page }) => {
  await openInteractive(page, '/')
  const toggle = page.locator('header button.theme').first()
  const html = page.locator('html')

  // system → light → dark
  await toggle.click()
  await expect(html).toHaveAttribute('data-theme', 'light')
  await toggle.click()
  await expect(html).toHaveAttribute('data-theme', 'dark')

  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')
})

test('the copy button puts the e-mail address on the clipboard', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium-specific')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await openInteractive(page, '/contact')
  await page.getByRole('button', { name: /copy/i }).first().click()
  await expect(page.getByRole('status').first()).toContainText(/copied/i)
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('@')
})

test('with reduced motion, content is visible without waiting for animations', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/')
  const hidden = await page
    .locator('[data-reveal]')
    .evaluateAll((nodes) => nodes.filter((node) => Number(getComputedStyle(node).opacity) < 1).length)
  expect(hidden).toBe(0)
  await context.close()
})
