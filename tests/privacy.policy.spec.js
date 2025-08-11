import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://intofilm.my.site.com/portal/privacy-policy');
  await page.locator('#main-content').getByRole('heading', { name: 'Privacy Policy', exact: true }).click();
  await page.getByText('Home | Privacy Policy').click();
  await page.getByRole('heading', { name: 'Introduction' }).click();
  await page.getByText('Into Film needs to collect').click();
  await page.getByRole('heading', { name: 'Our principles' }).click();
  await page.getByRole('heading', { name: 'The information we collect' }).click();
  await page.getByRole('heading', { name: 'Registering for an Into Film' }).click();
  await page.getByRole('heading', { name: 'Into Film Festival' }).click();
  await page.getByRole('heading', { name: 'Data provided by Children and' }).click();
  await page.getByRole('heading', { name: 'Competitions and surveys' }).click();
  await page.locator('.layout-basic-content-wrapper').click();
  await page.getByRole('heading', { name: 'How do we profile the data we' }).click();
  await page.getByRole('heading', { name: 'Cookies', exact: true }).click();
  await page.getByRole('heading', { name: 'When will Into Film contact' }).click();
  await page.getByRole('heading', { name: 'Into Film may contact you:' }).click();
  await page.getByRole('heading', { name: 'Film Clubs' }).click();
  await page.getByRole('heading', { name: 'Photography' }).click();
  await page.getByRole('heading', { name: 'Filming' }).click();
  await page.getByRole('heading', { name: 'Request to review, change or' }).click();
  await page.getByRole('heading', { name: 'How long will we keep' }).click();
  await page.getByRole('heading', { name: 'Making a complaint' }).click();
  await page.getByRole('heading', { name: 'Changes to this privacy policy' }).click();
  await page.getByRole('heading', { name: '/5/18' }).click();
});