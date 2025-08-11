import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('https://intofilm.my.site.com/portal/filmmaking');
  await page.locator('#main-content').getByRole('heading', { name: 'Filmmaking', exact: true }).click();
  await page.getByText('Find out everything you need').click();
  await page.getByText('Find Training Events', { exact: true }).nth(1).click();
  await page.getByRole('link', { name: 'View All' }).first().click();
  await page.locator('#main-content').getByRole('heading', { name: 'Training', exact: true }).click();
  await page.goBack(); 
  await page.getByText('Filmmaking resources', { exact: true }).nth(1).click();
  await page.getByRole('tab', { name: 'Development' }).click();
  await page.getByRole('tab', { name: 'Pre-Production' }).click();
  await page.getByRole('tab', { name: 'Production', exact: true }).click();
  await page.getByRole('tab', { name: 'Post-Production' }).click();
  await page.getByRole('tab', { name: 'Exhibition & Distribution' }).click();
  await page.getByRole('tab', { name: 'Careers' }).click();
  await page.getByRole('heading', { name: 'Film Industry Careers' }).click();
  await page.getByRole('link', { name: 'Moving Minds' }).click();
  await page.goBack();
  await page.getByRole('heading', { name: 'Let Us Inspire You' }).click();
  await page.getByRole('heading', { name: 'What our educators say' }).click();
  await page.getByRole('heading', { name: '"Into Film can be used to' }).click();
});