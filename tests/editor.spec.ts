import { test, expect } from '@playwright/test';

test('language workspaces retain separate drafts across switching and reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Practice lab/ }).click();
  await page.getByRole('textbox', { name: 'JavaScript source code' }).fill('const saved = 17;');
  await page.getByLabel('Learning language', { exact: true }).selectOption('Python');
  await page.getByRole('textbox', { name: 'Python source code' }).fill('saved = 42');
  await page.getByLabel('Learning language', { exact: true }).selectOption('JavaScript');
  await expect(page.getByRole('textbox', { name: 'JavaScript source code' })).toHaveText('const saved = 17;');
  await page.reload();
  await page.getByRole('button', { name: /Practice lab/ }).click();
  await expect(page.getByRole('textbox', { name: 'JavaScript source code' })).toHaveText('const saved = 17;');
});

test('SQL completion suggests starter table names', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Learning language', { exact: true }).selectOption('SQL');
  await page.getByRole('button', { name: /Practice lab/ }).click();
  await page.getByRole('textbox', { name: 'SQL source code' }).fill('SELECT * FROM mem');
  await page.keyboard.press('Control+Space');
  await expect(page.getByRole('option', { name: /members/ })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'SQL source code' })).toContainText('members');
  await expect(page.getByRole('textbox', { name: 'SQL source code' })).toBeFocused();
});

test('restore starter can be cancelled and download contains the draft', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Practice lab/ }).click();
  const editor = page.getByRole('textbox', { name: 'JavaScript source code' });
  await editor.fill('console.log(42);');
  await page.getByRole('button', { name: 'Restore starter' }).click();
  await page.getByRole('button', { name: 'Keep draft' }).click();
  await expect(editor).toHaveText('console.log(42);');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download main.js' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('main.js');
  const stream = await download.createReadStream();
  let contents = '';
  for await (const chunk of stream!) contents += chunk.toString();
  expect(contents).toBe('console.log(42);');
  await page.getByRole('button', { name: 'Restore starter' }).click();
  await page.getByRole('button', { name: 'Replace draft' }).click();
  await expect(editor).toContainText('function greet');
});

test('editor undo and search controls work', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Practice lab/ }).click();
  const editor = page.getByRole('textbox', { name: 'JavaScript source code' });
  await editor.fill('const changed = 1;');
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(editor).toContainText('function greet');
  await page.getByRole('button', { name: 'Find / replace' }).click();
  await expect(page.locator('.cm-search')).toBeVisible();
});
