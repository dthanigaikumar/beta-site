import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.setViewportSize({ width: 1440, height: 900 });
  
  await page.goto('https://intofilm.my.site.com/portal/faqs');
  await page.locator('#main-content').getByRole('heading', { name: 'FAQs', exact: true }).click();
  await page.getByRole('heading', { name: 'If there\'s a question you\'d' }).click();
  await page.getByRole('tab', { name: 'GENERAL' }).click();
  await page.getByRole('tab', { name: 'INTO FILM+' }).click();
  await page.getByRole('tab', { name: 'SCREENINGS' }).click();
  await page.getByRole('tab', { name: 'LEARNING PLATFORM' }).click();
  await page.getByRole('tab', { name: 'GENERAL' }).click();
  await page.getByRole('tabpanel').getByText('Educational Resources').click();
  await page.getByRole('heading', { name: 'Educational Resources' }).click();
  await page.getByText('Are all Into Film resources').click();
  await page.getByText('Yes. All of our resources are').click();
  await page.getByRole('tab', { name: 'SCREENINGS' }).click();
  await page.getByRole('tabpanel').getByText('After the event').click();
  await page.getByRole('heading', { name: 'After the event' }).click();
  await page.getByText('How can I give feedback on an').click();
  await page.getByText('We welcome any feedback you').click();
  await page.getByRole('tab', { name: 'LEARNING PLATFORM' }).click();
  await page.getByRole('tabpanel').getByText('Webinars').click();
  await page.getByRole('heading', { name: 'Webinars' }).click();
  await page.getByText('How do I know if I\'ve').click();
  await page.getByText('When you enrol for a webinar').click();
  await page.locator('#main-content').getByRole('link', { name: 'Into Film+ Help Centre' }).click();
  await page.goBack();
  await page.getByRole('link', { name: 'Get In Touch' }).click();
  await page.getByRole('heading', { name: 'Contact us' }).click();
  await page.goBack();
});