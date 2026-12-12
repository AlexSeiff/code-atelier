import { test, expect } from '@playwright/test';

// The app follows the browser language; these specs describe the German interface.
test.use({ locale: 'de-DE' });

for (const language of ['JavaScript', 'TypeScript', 'Python', 'Java', 'Rust', 'C#', 'Go', 'SQL']) {
  test(`${language} examples have syntax highlighting`, async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption(language);
    await page.getByRole('button', { name: 'Übungslabor' }).click();
    const example = page.getByRole('textbox', { name: `${language}-Quellcode` });
    await expect(example.locator('.cm-line span').first()).toBeVisible();
    await expect(page.locator('.cm-editor')).toHaveCSS('font-size', '16px');
    await expect(page.locator('.cm-editor')).toHaveCSS('background-color', 'rgb(30, 30, 30)');
    await expect(page.locator('.cm-lineNumbers')).toBeVisible();
  });
}

test('notes highlight inline as code is edited and treat HTML as source text', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.getByRole('button', { name: 'Notizen oder Code bearbeiten' }).click();
  await page.getByLabel('Code lesen und Notizen festhalten').fill('const message = "<img src=x onerror=alert(1)>";');
  const preview = page.locator('.cm-content');
  await expect(preview.locator('span').filter({ hasText: /^const$/ })).toBeVisible();
  await expect(preview).toContainText('<img');
  await expect(preview.locator('img')).toHaveCount(0);
  await page.getByLabel('Code lesen und Notizen festhalten').fill('let count = 42;');
  await expect(preview.locator('span').filter({ hasText: /^42$/ })).toBeVisible();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Beispielerklärung ansehen' })).toBeFocused();
});

test('larger mobile text does not overflow the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.track-card h3').first()).toHaveCSS('font-size', '19px');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.locator('.lesson-intro')).toHaveCSS('font-size', '17px');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});
