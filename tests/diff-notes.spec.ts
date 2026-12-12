import { test, expect, type Page } from '@playwright/test';

// The app follows the browser language; these specs describe the German interface.
test.use({ locale: 'de-DE' });

const diff = '--- a/app.py\n+++ b/app.py\n@@ -1,2 +1,3 @@\n total = 0\n+total = load_default()\n print(total)\n';

async function openOwnDiff(page: Page) {
  await page.getByRole('button', { name: 'Diff-Betrachter' }).click();
  await page.getByRole('button', { name: 'Eigenen Diff prüfen' }).click();
}

async function startReview(page: Page) {
  await page.goto('/');
  await openOwnDiff(page);
  await page.getByLabel('Unified Diff einfügen').fill(diff);
  await page.getByLabel('Welche Annahmen macht die Änderung?').fill('load_default() liefert eine Zahl');
}

test('the diff and the answers survive a tab switch and a reload', async ({ page }) => {
  await startReview(page);
  await page.getByRole('button', { name: 'Übungen' }).click();
  await page.getByRole('button', { name: 'Eigenen Diff prüfen' }).click();
  await expect(page.getByLabel('Unified Diff einfügen')).toHaveValue(diff);
  await expect(page.getByLabel('Welche Annahmen macht die Änderung?')).toHaveValue('load_default() liefert eine Zahl');

  await page.reload();
  await openOwnDiff(page);
  await expect(page.getByLabel('Unified Diff einfügen')).toHaveValue(diff);
  await expect(page.getByRole('heading', { name: 'app.py' })).toBeVisible();
  await expect(page.getByLabel('Welche Annahmen macht die Änderung?')).toHaveValue('load_default() liefert eine Zahl');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('atelier-diff-review') ?? 'null'));
  expect(stored).toMatchObject({ diff, answers: { assumptions: 'load_default() liefert eine Zahl' } });
  expect(typeof stored.updatedAt).toBe('number');
});

test('editing the diff keeps the answers', async ({ page }) => {
  await startReview(page);
  const input = page.getByLabel('Unified Diff einfügen');
  await input.fill(diff.replace('load_default', 'load_defaults'));
  await expect(page.locator('.diff-insert .diff-after')).toContainText('load_defaults()');
  await expect(page.getByLabel('Welche Annahmen macht die Änderung?')).toHaveValue('load_default() liefert eine Zahl');
  await page.getByRole('button', { name: 'Leeren' }).click();
  await expect(input).toHaveValue('');
  await input.fill(diff);
  await expect(page.getByLabel('Welche Annahmen macht die Änderung?')).toHaveValue('load_default() liefert eine Zahl');
});

test('"Neu beginnen" asks first and then deletes the diff and the answers', async ({ page }) => {
  await startReview(page);
  const messages: string[] = [];
  page.once('dialog', dialog => { messages.push(dialog.message()); void dialog.dismiss(); });
  await page.getByRole('button', { name: 'Neu beginnen' }).click();
  await expect.poll(() => messages.length).toBe(1);
  expect(messages[0]).toContain('gelöscht');
  await expect(page.getByLabel('Unified Diff einfügen')).toHaveValue(diff);

  page.once('dialog', dialog => void dialog.accept());
  await page.getByRole('button', { name: 'Neu beginnen' }).click();
  await expect(page.getByLabel('Unified Diff einfügen')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Neu beginnen' })).toBeDisabled();
  await page.reload();
  await openOwnDiff(page);
  await expect(page.getByLabel('Unified Diff einfügen')).toHaveValue('');
  await page.getByLabel('Unified Diff einfügen').fill(diff);
  await expect(page.getByLabel('Welche Annahmen macht die Änderung?')).toHaveValue('');
});

test('a damaged draft keeps its readable parts and old per-diff notes stay untouched', async ({ page }) => {
  await page.addInitScript(([text]) => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    localStorage.setItem('atelier-diff-review', JSON.stringify({ diff: text, answers: { behavior: 42, test: 'Grenzwert 0' } }));
    localStorage.setItem('atelier-diff-notes', JSON.stringify({ abc: { behavior: 'alt' } }));
  }, [diff]);
  await page.goto('/');
  await openOwnDiff(page);
  await expect(page.getByLabel('Unified Diff einfügen')).toHaveValue(diff);
  await expect(page.getByLabel('Welcher Test würde den Fehler finden?')).toHaveValue('Grenzwert 0');
  await page.getByLabel('Welche Randfälle fehlen?').fill('leere Liste');
  const notes = await page.evaluate(() => localStorage.getItem('atelier-diff-notes'));
  expect(JSON.parse(notes ?? 'null')).toEqual({ abc: { behavior: 'alt' } });
});

test('another tab editing an answer does not lose this tab\'s diff', async ({ page, context }) => {
  await startReview(page);
  const other = await context.newPage();
  await other.goto('/');
  await openOwnDiff(other);
  await expect(other.getByLabel('Unified Diff einfügen')).toHaveValue(diff);
  await other.getByLabel('Welcher Test würde den Fehler finden?').fill('Test mit leerer Datei');
  await expect(page.getByLabel('Welcher Test würde den Fehler finden?')).toHaveValue('Test mit leerer Datei');
  await page.getByLabel('Welche Randfälle fehlen?').fill('negativer Betrag');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('atelier-diff-review') ?? 'null'));
  expect(stored.answers).toEqual({ assumptions: 'load_default() liefert eine Zahl', test: 'Test mit leerer Datei', edgeCases: 'negativer Betrag' });
  expect(stored.diff).toBe(diff);
});
