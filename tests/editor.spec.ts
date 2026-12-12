import { test, expect } from '@playwright/test';

// The app follows the browser language; these specs describe the German interface.
test.use({ locale: 'de-DE' });

test('language workspaces retain separate drafts across switching and reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Übungslabor' }).click();
  await page.getByRole('textbox', { name: 'JavaScript-Quellcode' }).fill('const saved = 17;');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('Python');
  await page.getByRole('textbox', { name: 'Python-Quellcode' }).fill('saved = 42');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('JavaScript');
  await expect(page.getByRole('textbox', { name: 'JavaScript-Quellcode' })).toHaveText('const saved = 17;');
  await page.reload();
  await page.getByRole('button', { name: 'Übungslabor' }).click();
  await expect(page.getByRole('textbox', { name: 'JavaScript-Quellcode' })).toHaveText('const saved = 17;');
});

test('SQL completion suggests starter table names', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('SQL');
  await page.getByRole('button', { name: 'Übungslabor' }).click();
  await page.getByRole('textbox', { name: 'SQL-Quellcode' }).fill('SELECT * FROM mem');
  await page.keyboard.press('Control+Space');
  await expect(page.getByRole('option', { name: /members/ })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'SQL-Quellcode' })).toContainText('members');
  await expect(page.getByRole('textbox', { name: 'SQL-Quellcode' })).toBeFocused();
});

test('restore starter can be cancelled and download contains the draft', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Übungslabor' }).click();
  const editor = page.getByRole('textbox', { name: 'JavaScript-Quellcode' });
  await editor.fill('console.log(42);');
  await page.getByRole('button', { name: 'Startcode wiederherstellen' }).click();
  await page.getByRole('button', { name: 'Entwurf behalten' }).click();
  await expect(editor).toHaveText('console.log(42);');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'main.js herunterladen' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('main.js');
  const stream = await download.createReadStream();
  let contents = '';
  for await (const chunk of stream!) contents += chunk.toString();
  expect(contents).toBe('console.log(42);');
  await page.getByRole('button', { name: 'Startcode wiederherstellen' }).click();
  await page.getByRole('button', { name: 'Entwurf ersetzen' }).click();
  await expect(editor).toContainText('const name = "Ada"');
});

test('editor undo and search controls work', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Übungslabor' }).click();
  const editor = page.getByRole('textbox', { name: 'JavaScript-Quellcode' });
  await editor.fill('const changed = 1;');
  await page.getByRole('button', { name: 'Rückgängig', exact: true }).click();
  await expect(editor).toContainText('const name = "Ada"');
  await page.getByRole('button', { name: 'Suchen / ersetzen' }).click();
  await expect(page.locator('.cm-search')).toBeVisible();
});

test('Go has its own runnable starter, mode, and downloadable source file', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Übungslabor' }).click();
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('Go');
  const editor = page.getByRole('textbox', { name: 'Go-Quellcode' });
  await expect(editor).toContainText('package main');
  await expect(editor).toContainText('fmt.Println(name)');
  await expect(page.locator('.cm-line span').first()).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'main.go herunterladen' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('main.go');
});
