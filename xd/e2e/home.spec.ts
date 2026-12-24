import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('homepage renders and primary navigation works', async ({ page }) => {
  await page.goto('/ReactMsKrimice/#/uvod')

  await expect(page.getByRole('heading', { level: 1, name: 'Každý den plný objevů' })).toBeVisible()

  await page.getByRole('button', { name: 'O nás' }).click()
  await expect(page).toHaveURL(/#\/o-nas$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('homepage has no automatically detectable accessibility violations', async ({ page }) => {
  await page.goto('/ReactMsKrimice/#/uvod')
  await expect(page.getByRole('heading', { level: 1, name: 'Každý den plný objevů' })).toBeVisible()
  await page.waitForTimeout(700)

  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})
