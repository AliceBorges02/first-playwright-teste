// @ts-check
import { test, expect } from '@playwright/test';

test('Teste de login com sucesso', async ({ page }) => {
  await page.goto('https://saucedemo.com/v1/index.html')
  await page.locator('[data-test="username"]').fill('standard_user')
  await page.locator('[data-test="password"]').fill('secret_sauce')
  await page.locator('[id="login-button"]').click()
  await expect(page.locator('#inventory_filter_container')).toContainText('Products')
});

test('Teste compra e logout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/v1/index.html')
  await page.locator('[data-test="username"]').click()
  await page.locator('[data-test="username"]').fill('standard_user')
  await page.locator('[data-test="password"]').click()
  await page.locator('[data-test="password"]').fill('secret_sauce')
  await page.getByRole('button', { name: 'LOGIN' }).click()
  await page.getByText('Products').click()
  await page.getByRole('button', { name: 'ADD TO CART' }).first().click()
  await page.getByRole('link', { name: '1' }).click()
  await page.getByRole('button', { name: 'REMOVE' }).click()
  await page.getByRole('link', { name: 'Continue Shopping' }).click()
  await page.getByRole('button', { name: 'Open Menu' }).click()
  await page.getByRole('link', { name: 'Logout' }).click()
});