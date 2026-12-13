import { expect, test } from '@playwright/test'
import { openInteractive } from './helpers'

test('switching language keeps the current page', async ({ page }) => {
  await page.goto('/work/uniservices')
  await page.locator('header a[hreflang^="fr"]').first().click()
  await expect(page).toHaveURL(/\/fr\/work\/uniservices$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr-FR')

  await page.locator('header a[hreflang^="en"]').first().click()
  await expect(page).toHaveURL(/\/work\/uniservices$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB')
})

test('the skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/about')
  await page.keyboard.press('Tab')
  const skip = page.locator('a[href="#main"]')
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
})

test('the main pages are reachable from the header', async ({ page, isMobile }) => {
  await openInteractive(page, '/')
  const header = page.locator('header').first()
  for (const [name, path] of [
    [/^work$/i, '/work'],
    [/^about$/i, '/about'],
    [/^photography$/i, '/photography'],
    [/^contact$/i, '/contact'],
  ] as const) {
    if (isMobile) await header.getByRole('button', { name: /menu/i }).click()
    await header.getByRole('link', { name }).first().click()
    await expect(page).toHaveURL(new RegExp(`${path}$`))
  }
})

test('the mobile menu opens, closes with Escape and returns focus to its button', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only')
  await openInteractive(page, '/')
  const toggle = page.locator('header').getByRole('button', { name: /menu/i })
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toBeFocused()
})
