import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://intofilm.my.site.com/portal/accessibility');
  await page.locator('#main-content').getByRole('heading', { name: 'Accessibility', exact: true }).click();
  await page.locator('section').filter({ hasText: 'Home | Accessibility' }).click();
  await page.getByRole('heading', { name: 'At Into Film we are committed' }).click();
  await page.locator('.layout-basic-content-wrapper').click();
  await page.getByRole('heading', { name: 'Website Accessibility' }).click();
  await page.getByRole('heading', { name: 'How do I move around the site' }).click();
  await page.getByRole('heading', { name: 'How do I open your PDF files?' }).click();
  await page.getByRole('heading', { name: 'Screenings and Venue' }).click();
  await page.getByRole('heading', { name: 'Accessible Screenings' }).click();
  await page.getByRole('heading', { name: 'Autism Friendly Screenings' }).click();
  await page.getByRole('heading', { name: 'Accessibility Terms' }).click();
  await page.getByRole('heading', { name: 'Audio Description (AD)' }).click();
  await page.getByRole('heading', { name: 'Audio Loop System' }).click();
  await page.getByRole('heading', { name: 'Autism Friendly', exact: true }).click();
  await page.getByRole('heading', { name: 'Closed Captions (CC)' }).click();
  await page.getByRole('heading', { name: 'Subtitles (HOH)' }).click();
  await page.getByRole('heading', { name: 'Wheelchair Access' }).click();
});