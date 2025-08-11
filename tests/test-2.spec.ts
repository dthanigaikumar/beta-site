import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('https://intofilm.my.site.com/portal/films-landing');
  await page.getByText('Discover our curated film').nth(1).click();
  await page.getByRole('link', { name: 'View Film Lists' }).click();
  await page.getByRole('heading', { name: 'Find Film Lists' }).click();
  await page.getByRole('textbox', { name: 'Search film lists by keyword' }).click();
  await page.getByRole('textbox', { name: 'Search film lists by keyword' }).fill('christmas');
  await page.getByRole('textbox', { name: 'Search film lists by keyword' }).click();
  await page.getByRole('textbox', { name: 'Search film lists by keyword' }).press('Enter');
  await page.getByText('christmas', { exact: true }).click();
  await page.getByRole('link', { name: 'Christmas on Film A list of' }).click();
  await page.getByRole('heading', { name: 'Christmas on Film' }).click();
  await page.getByText('Home | Films | Explore Film').click();
  await page.getByRole('tab', { name: 'Primary' }).click();
  await page.getByRole('tab', { name: 'Secondary' }).click();
  await page.getByRole('tab', { name: 'Primary' }).click();
  await page.getByRole('heading', { name: 'Christmas is Coming! Archive' }).click();
 
  await page.getByRole('tabpanel').locator('c-sw-large-film-card').filter({ hasText: 'CertAge group—Duration13' }).locator('a').click();
  await page.locator('c-sw-film-masthead div').filter({ hasText: 'Christmas is Coming! Archive' }).nth(2).click();
   await page.goBack ('https://intofilm.my.site.com/portal/film-lists/Film_Lists__c/Default');
  await page.getByRole('tab', { name: 'Secondary' }).click();
  await page.getByRole('tab', { name: 'Secondary' }).click();
  await page.getByRole('tabpanel').locator('c-sw-large-film-card').filter({ hasText: 'CertAge group8-15 yearsDuration97 minsElf (2003)Hilarious but cuddly Will' }).locator('a').click();
  await page.getByRole('heading', { name: 'Elf' }).click();
  await page.getByRole('heading', { name: 'Elf' }).click();
});