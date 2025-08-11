import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('https://intofilm.my.site.com/portal/account-options');
  await page.locator('#main-content').getByRole('heading', { name: 'Account Options' }).click();
  await page.getByRole('heading', { name: 'Get started and find the' }).click();
  await page.getByRole('heading', { name: 'Take a look at the below' }).click();
  await page.getByText('To create an account, you’ll').click();
  await page.getByRole('heading', { name: 'Which account option works' }).click();
  await page.getByRole('heading', { name: 'Educator', exact: true }).click();
  await page.getByRole('heading', { name: 'Educator and Into Film+' }).click();
  await page.getByRole('heading', { name: 'Into Film Clubs' }).click();
  await page.getByRole('heading', { name: 'If your organisation is an' }).click();
  await page.getByRole('link', { name: 'Contact Us (Opens a new' }).click();
  await page.goto('https://intofilm.my.site.com/portal/account-options');
  await page.getByRole('heading', { name: 'Do I Need a Licence?' }).click();
 await page.goto('https://intofilm.my.site.com/portal/account-options');
  await page.getByRole('link', { name: 'NOT IN THE UK?' }).click();
  await page.getByRole('heading', { name: 'FAQs', exact: true }).click();
  await page.getByRole('heading', { name: 'If there\'s a question you\'d' }).click();
  await page.goto('https://intofilm.my.site.com/portal/account-options');
  await page.getByRole('link', { name: 'FAQS', exact: true }).click();
  await page.getByRole('heading', { name: 'FAQs', exact: true }).click();
  await page.getByRole('heading', { name: 'If there\'s a question you\'d' }).click();
  await page.goBack();
  await page.getByRole('cell', { name: 'Features' }).click();
  await page.getByRole('cell', { name: 'Educator', exact: true }).locator('span').click();
  await page.getByRole('cell', { name: 'Educator and Into Film+' }).click();
  await page.getByRole('cell', { name: 'Into Film Clubs' }).locator('span').click();
});