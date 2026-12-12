import { test, expect, type Page } from '@playwright/test';
import { curricula } from '../src/curriculum/all';
import { englishCurriculum } from '../src/i18n/curriculum/en';

// The dev server serves the overlay modules from source, one module per programming language.
const overlay = /\/src\/i18n\/curriculum\/en\//;
const german = curricula.JavaScript[0].lessons[0];
const english = englishCurriculum.JavaScript.lessons[german.id]!;

function overlayRequests(page: Page) {
  const urls: string[] = [];
  page.on('request', request => { if (overlay.test(request.url())) urls.push(request.url()); });
  return urls;
}

test.use({ locale: 'de-DE' });

test('German start does not download the English lesson texts', async ({ page }) => {
  const requests = overlayRequests(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: german.title })).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(requests).toEqual([]);
});

test('switching to English loads the lesson texts and shows them', async ({ page }) => {
  const requests = overlayRequests(page);
  await page.goto('/');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await expect(page.locator('.continue-text h3')).toHaveText(english.title);
  await page.waitForLoadState('networkidle');
  // Only the active language's overlay, not all eight.
  expect([...new Set(requests.map(url => new URL(url).pathname))]).toEqual(['/src/i18n/curriculum/en/javascript.ts']);
  await page.getByRole('button', { name: 'Start the first lesson' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: english.title })).toBeVisible();
});

test('an English browser gets English lessons at startup', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('.continue-text h3')).toHaveText(english.title);
  await context.close();
});

test('a failed download keeps German lessons, explains it and can be retried', async ({ page }) => {
  await page.route(overlay, route => route.abort('internetdisconnected'));
  await page.goto('/');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  const alert = page.getByRole('alert').filter({ hasText: 'English lesson texts could not be loaded' });
  await expect(alert).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start the first lesson' })).toBeVisible();
  await expect(page.locator('.continue-text h3')).toHaveText(german.title);
  await page.getByRole('button', { name: 'Start the first lesson' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: german.title })).toBeVisible();
  await page.getByRole('button', { name: 'Close lesson' }).click();

  await page.unroute(overlay);
  await alert.getByRole('button', { name: 'Try again' }).click();
  await expect(alert).toBeHidden();
  await expect(page.locator('.continue-text h3')).toHaveText(english.title);
});
