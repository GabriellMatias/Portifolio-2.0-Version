import { test, expect } from '@playwright/test'

test('homepage links to the work and uses a locally loaded portrait', async ({ page }) => {
  const failures: string[] = []
  page.on('pageerror', error => failures.push(error.message))
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { name: 'Gabriel Matias.' })).toBeVisible()
  const portrait = page.getByRole('img', { name: 'Gabriel Matias' })
  await expect(portrait).toBeVisible()
  await expect.poll(() => portrait.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  await page.getByRole('link', { name: 'See selected work' }).click()
  await expect(page).toHaveURL(/\/projects\/$/)
  expect(failures).toEqual([])
})

test('gallery retains frontend, backend and mobile projects plus featured cases', async ({ page }) => {
  await page.goto('/projects/', { waitUntil: 'domcontentloaded' })
  const gallery = page.locator('#project-grid')
  await expect(gallery.getByRole('article')).toHaveCount(48)
  for (const name of ['Frontend', 'Backend', 'Mobile']) await expect(gallery.getByRole('heading', { name, exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Mobile', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Mobile', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('status')).toHaveText('4 projects')
  await expect(gallery.getByRole('heading', { name: 'NLW_CUP_MobileApplication' })).toBeVisible()
  await expect(gallery.getByRole('heading', { name: 'RocketShoes-E-commerce' })).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Weekly case distribution' })).toBeVisible()
  await page.getByRole('button', { name: 'All' }).click()
  await expect(gallery.getByRole('article')).toHaveCount(48)
})

test('footer ends at the viewport bottom on short pages and follows long content', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('/contact/', { waitUntil: 'domcontentloaded' })
    const footer = page.locator('.site-footer')
    expect((await footer.boundingBox())!.y + (await footer.boundingBox())!.height).toBeCloseTo(1000, 0)
    await page.goto('/projects/', { waitUntil: 'domcontentloaded' })
    const main = (await page.locator('main').boundingBox())!
    expect((await footer.boundingBox())!.y).toBeGreaterThanOrEqual(main.y + main.height - 1)
  }
})

test('motion honors accessibility preferences and résumé downloads as a PDF', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const poster = page.locator('.legacy-frame img')
  expect(await poster.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain('legacy-hero.jpg')
  expect(await page.locator('.hero-visual').evaluate(el => getComputedStyle(el).animationName)).toBe('none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect.poll(() => poster.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain('legacy-hero.webp')
  const response = await request.get('/Gabriel-Matias-Resume.pdf')
  expect(response.ok()).toBeTruthy()
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('main').getByRole('link', { name: /download résumé/i }).click(),
  ])
  expect(download.suggestedFilename()).toBe('Gabriel-Matias-Resume.pdf')
})

test('theme follows the OS and persists after the visitor toggles it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const toggle = page.getByRole('button', { name: 'Dark theme' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
})

test('existing URLs and phone widths work without horizontal overflow', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/projects/', '/aboutMe/', '/technologiesPage/', '/contact/']) {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} at ${width}px`).toBeLessThanOrEqual(width)
    }
  }
})
