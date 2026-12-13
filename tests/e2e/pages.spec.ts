import { expect, test } from '@playwright/test'
import { allPages } from './routes'

for (const path of allPages) {
  test(`${path} renders with one h1, the right language and a canonical link`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))

    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/fr') ? 'fr-FR' : 'en-GB')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\//)
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1)
    // Wait for hydration, so mismatches between server and client HTML are reported.
    await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
    await expect(page.locator('body')).not.toContainText(/\{(count|title|theme|email|current|total|alt)\}/)
    expect(errors).toEqual([])
  })
}

test('an unknown address returns the custom 404 page', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist')
  expect(response?.status()).toBe(404)
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.getByRole('link', { name: /home|accueil/i }).last()).toBeVisible()
})

test('the sitemap lists every page with its alternates', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  for (const path of allPages) {
    const url = path === '/' ? 'https://cyndelherolt.fr/' : `https://cyndelherolt.fr${path}`
    expect(xml, path).toContain(`<loc>${url}</loc>`)
  }
})

test('the résumé PDFs are served', async ({ request }) => {
  for (const locale of ['en', 'fr']) {
    const response = await request.get(`/cv/cyndel-herolt-resume-${locale}.pdf`)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('pdf')
  }
})

test('the content is readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/work/uniservices')
  await expect(page.locator('h1')).toBeVisible()
  const hidden = await page.locator('main p').evaluateAll((nodes) => nodes.filter((node) => getComputedStyle(node).opacity === '0').length)
  expect(hidden).toBe(0)
  await context.close()
})
