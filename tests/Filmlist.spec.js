import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    const username = process.env.PLAYWRIGHT_USERNAME || 'default_user@example.com';
  const password = process.env.PLAYWRIGHT_PASSWORD || 'default_password';



  await page.setViewportSize({ width: 1440, height: 900 });
   
  await page.goto('https://intofilm.my.site.com/portal/login?startURL=%2Fportal');
  await page.getByRole('button', { name: 'Login using INTOFILM' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  await page.goto('https://intofilm.my.site.com/portal/');

  await page.goto('https://intofilm.my.site.com/portal/films-landing');
  await page.getByText('Discover our curated film').nth(1).click();
  await page.getByRole('link', { name: 'View Film Lists' }).click();
  await page.getByRole('heading', { name: 'Find Film Lists' }).click();
  await page.getByRole('link', { name: 'Filter ' }).click();
  await page.getByText('-12').click();
  await page.getByText('Romance').click();
  await page.getByRole('link', { name: 'Christmas on Film A list of' }).click();

});