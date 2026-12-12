import { test, expect, type Page } from '@playwright/test';

// The app follows the browser language; these specs describe the German interface.
test.use({ locale: 'de-DE' });

// Matches the language chunks of the build (`lang-python-*.js`) and of the dev server (`@codemirror_lang-python.js`).
const modeChunk = (name: string) => new RegExp(`(lang|mode)[-_]${name}(?![a-z])`);
const keywordColor = 'rgb(86, 156, 214)';

function recordRequests(page: Page) {
  const urls: string[] = [];
  page.on('request', request => urls.push(request.url()));
  return urls;
}

async function openLab(page: Page, language?: string) {
  await page.goto('/');
  if (language) await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption(language);
  await page.getByRole('button', { name: 'Übungslabor' }).click();
}

test('the JavaScript editor loads only the JavaScript mode', async ({ page }) => {
  const urls = recordRequests(page);
  await openLab(page);
  const editor = page.getByRole('textbox', { name: 'JavaScript-Quellcode' });
  await expect(editor.locator('span', { hasText: 'const' }).first()).toHaveCSS('color', keywordColor);
  expect(urls.some(url => modeChunk('javascript').test(url))).toBe(true);
  for (const other of ['python', 'rust', 'sql', 'java', 'go', 'clike']) {
    expect(urls.filter(url => modeChunk(other).test(url)), other).toEqual([]);
  }
});

test('switching the programming language loads its mode and highlights the code', async ({ page }) => {
  const urls = recordRequests(page);
  await openLab(page);
  await expect(page.getByRole('textbox', { name: 'JavaScript-Quellcode' }).locator('span', { hasText: 'const' }).first()).toHaveCSS('color', keywordColor);
  expect(urls.some(url => modeChunk('rust').test(url))).toBe(false);
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('Rust');
  const editor = page.getByRole('textbox', { name: 'Rust-Quellcode' });
  await expect(editor.locator('span', { hasText: /^fn$/ })).toHaveCSS('color', keywordColor);
  expect(urls.some(url => modeChunk('rust').test(url))).toBe(true);
});

test('typing while the mode loads is kept and undo still works afterwards', async ({ page }) => {
  let release!: () => void;
  const released = new Promise<void>(resolve => { release = resolve; });
  await page.route(url => modeChunk('python').test(url.href), async route => { await released; await route.continue(); });
  await openLab(page, 'Python');
  const editor = page.getByRole('textbox', { name: 'Python-Quellcode' });
  await expect(editor).toContainText('print(name)');
  await expect(editor.locator('.cm-line span')).toHaveCount(0);
  await editor.click();
  await page.keyboard.press('Control+End');
  await page.keyboard.type('x = 1');
  release();
  await expect(editor.locator('span', { hasText: /^print$/ })).not.toHaveCount(0);
  await expect(editor).toContainText('x = 1');
  // The edit made before the mode swap is still in the undo history.
  await page.getByRole('button', { name: 'Rückgängig', exact: true }).click();
  await expect(editor).not.toContainText('x = 1');
  await expect(editor).toContainText('print(name)');
  await page.getByRole('button', { name: 'Wiederholen', exact: true }).click();
  await expect(editor).toContainText('x = 1');
});

test('a mode chunk that fails to load leaves a working plain-text editor', async ({ page }) => {
  const errors: Error[] = [];
  page.on('pageerror', error => errors.push(error));
  await page.route(url => modeChunk('sql').test(url.href), route => route.abort());
  await openLab(page, 'SQL');
  const editor = page.getByRole('textbox', { name: 'SQL-Quellcode' });
  await expect(editor).toContainText("SELECT 'Ada' AS name;");
  await editor.fill('SELECT 1;');
  await expect(editor).toHaveText('SELECT 1;');
  await page.getByRole('button', { name: 'Rückgängig', exact: true }).click();
  await expect(editor).toContainText("SELECT 'Ada' AS name;");
  expect(errors).toEqual([]);
});
