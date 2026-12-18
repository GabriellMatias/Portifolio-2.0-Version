import { test, expect } from '@playwright/test'

test('homepage links to the work and uses a locally loaded portrait', async ({ page }) => {
  const failures: string[] = []
  page.on('pageerror', error => failures.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Gabriel Matias.' })).toBeVisible()
  const portrait = page.getByRole('img', { name: 'Gabriel Matias' })
  await expect(portrait).toBeVisible()
  expect(await portrait.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  await page.getByRole('link', { name: 'See selected work' }).click()
  await expect(page).toHaveURL(/\/projects\/$/)
  expect(failures).toEqual([])
})

test('project filters update the count and keep matching cards', async ({ page }) => {
  await page.goto('/projects/')
  await expect(page.getByRole('article')).toHaveCount(7)
  await page.getByRole('button', { name: 'Automation' }).click()
  await expect(page.getByRole('button', { name: 'Automation' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('status')).toHaveText('1 project')
  await expect(page.getByRole('heading', { name: 'Weekly case distribution' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Docker manager' })).toHaveCount(0)
  await page.getByRole('button', { name: 'All' }).click()
  await expect(page.getByRole('article')).toHaveCount(7)
})

test('theme follows the OS and persists after the visitor toggles it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Dark theme' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
})

test('existing URLs and phone widths work without horizontal overflow', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/projects/', '/aboutMe/', '/technologiesPage/', '/contact/']) {
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} at ${width}px`).toBeLessThanOrEqual(width)
    }
  }
})
