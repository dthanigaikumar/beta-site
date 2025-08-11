import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('https://intofilm.my.site.com/portal/do-i-need-a-licence');
  await page.getByRole('heading', { name: 'Do I Need a Licence?', exact: true }).click();
  await page.getByRole('heading', { name: 'You need a Filmbankmedia PVS' }).click();
  await page.getByRole('heading', { name: 'When does my organisation' }).click();
  await page.getByRole('heading', { name: 'Showing a film in a club' }).click();
  await page.getByRole('heading', { name: 'Showing a film in other' }).click();
  await page.getByRole('heading', { name: 'When do I need a licence?' }).click();
  await page.getByRole('heading', { name: 'My organisation is a school.' }).click();
  await page.getByText('What licence information do I').click();
  await page.getByText('How do I find out if my').click();
  await page.getByText('How do I purchase a PVS').click();
  await page.getByText('Will I be able to stream').click();
  await page.getByText('How long is a PVS licence').click();
  await page.getByText('What is Into Film+ Premium?').click();
  await page.getByText('What is an ERA Licence?').click();
  await page.getByText('My organisation has a licence from the Motion Picture Licensing Company. Can I').click();
  await page.getByText('Find the account option that').click();
  await page.getByText('Browse our FAQs to find more').click();
  await page.getByText('* Screenings of Filmbankmedia').click();
  await page.getByText('Filmbankmedia is Into Film\'s').click();
  await page.locator('#main-content').getByRole('link', { name: 'Account Options' }).click();
  await page.goBack();
  await page.locator('#main-content').getByRole('link', { name: 'FAQs', exact: true }).click();
  await page.locator('#main-content').getByRole('link', { name: 'FAQs', exact: true }).click();
});