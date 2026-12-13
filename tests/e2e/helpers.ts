import type { Page } from '@playwright/test'

/** Opens a page and waits until the app is hydrated, so JavaScript-driven controls respond. */
export async function openInteractive(page: Page, path: string): Promise<void> {
  await page.goto(path)
  await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
}
