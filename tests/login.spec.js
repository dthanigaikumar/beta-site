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
  await page.getByText('We Are Into Film').click();
  await page.getByRole('button', { name: 'Next slide' }).click();
  await page.getByText('Our Values and Commitments').click();
  await page.getByRole('button', { name: 'Next slide' }).click();
  await page.getByText('Our Mission and Vision').click();
  await page.locator('#section-whoweare-33').getByRole('img').click();
  await page.getByRole('heading', { name: 'Who We Are' }).click();
  await page.getByText('We are the UK’s leading').click();
  await page.getByRole('heading', { name: 'What we do' }).click();
  await page.getByRole('heading', { name: 'Teaching with Film' }).click();
  await page.getByRole('heading', { name: 'Into Film+' }).click();
  await page.getByRole('heading', { name: 'Filmmaking' }).click();
  await page.getByRole('heading', { name: 'Screen Careers' }).click();
  await page.getByRole('heading', { name: 'Annual Reviews and Reports' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByText('Connect with Into FilmIn').click();
  const page1 = await page1Promise;
});