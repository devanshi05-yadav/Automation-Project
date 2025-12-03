import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://sauce-demo.myshopify.com/');
  await page.getByRole('link', { name: 'Sauce Demo' }).click();
  await page.getByRole('banner').getByRole('link', { name: 'About Us' }).click();
  await page.getByRole('link', { name: 'Log In' }).click();
  await page.getByText('Search About Us Log In Sign up My Cart (0) My Cart (0) Check Out Just a demo').click();
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByRole('link', { name: 'Grey jacket Grey jacket £' }).click();
  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByRole('link', { name: 'My Cart (1)' }).click();
  await page.getByRole('link', { name: 'Check Out' }).click();
  await page.getByRole('textbox', { name: 'Add a note to your order...' }).click();
  await page.getByRole('textbox', { name: 'Add a note to your order...' }).fill('I want to buy this.');
  await page.getByRole('button', { name: 'Check Out' }).click();
});