import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto('https://intofilm.my.site.com/portal/cookies-policy');
  await page.locator('#main-content').getByRole('heading', { name: 'Cookies Policy' }).click();
  await page.getByText('Home | Cookies Policy').click();
  await page.getByRole('heading', { name: 'What are cookies?' }).click();
  await page.getByRole('heading', { name: 'How does intofilm.org use' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'contact us', exact: true }).click();
  const page1 = await page1Promise;
});