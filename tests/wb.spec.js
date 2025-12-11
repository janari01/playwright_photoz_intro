import { test, expect } from '@playwright/test'

test('Display picture on mobile and video on desktop', async ({ page }) => {
  // mobile
  await page.setViewportSize({ width: 400, height: 800 })
  await page.goto('http://localhost:3000/')

  const picture = page.locator('picture')
  await expect(picture).toBeVisible()

  const videoMobile = page.locator('video.bgvid')
  await expect(videoMobile).toHaveCount(0)

  // desktop
  await page.setViewportSize({ width: 1200, height: 900 })
  await page.reload()

  const videoDesktop = page.locator('video.bgvid')
  await expect(videoDesktop).toBeVisible()

  await expect(page.locator('picture')).toHaveCount(0)
})

test('InformationSection external links are valid', async ({ page }) => {
  await page.goto('http://localhost:3000/')

  const links = [
    "https://opik.fyysika.ee/index.php/book/view/71#/section/51511",
    "https://arxiv.org/abs/1805.12574",
    "https://en.wikipedia.org/wiki/Random_forest",
    "https://arxiv.org/pdf/1812.05135"
  ]

  for (const href of links) {
    const link = page.locator(`a[href="${href}"]`)
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute("target", "_blank")
  }
})

test('Footer displays current year and navigation renders correctly', async ({ page }) => {
  await page.goto('http://localhost:3000/')

  // navigation
  const nav = page.locator('#navigation_bar')
  await expect(nav).toBeVisible()
  await expect(nav.locator('text=Avaleht')).toBeVisible()

  // footer year
  const currentYear = new Date().getFullYear().toString()
  const footerText = page.locator('#footer_text')

  await expect(footerText).toContainText(currentYear)
})