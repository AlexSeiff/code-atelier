import { test, expect, type Page } from '@playwright/test';
import { diffScenarios, diffPatterns, isChangedRow } from '../src/aiDiff/scenarios';
import { englishScenarios } from '../src/aiDiff/en';
import { hashText, parseUnifiedDiff } from '../src/aiDiff/parseDiff';

// The app follows the browser language; these specs describe the German interface.
test.use({ locale: 'de-DE' });

const row = (page: Page, number: number) => page.getByRole('button', { name: new RegExp(`^Zeile ${number}(?!\\d)`) });

async function openReviewer(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Diff-Betrachter' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Was ändert dieser Diff wirklich?' })).toBeVisible();
}

test('scenario data covers every language with a valid answer key and an English overlay', () => {
  const languages = ['JavaScript', 'TypeScript', 'Python', 'Java', 'Rust', 'C#', 'Go', 'SQL'];
  expect(diffScenarios).toHaveLength(16);
  expect(new Set(diffScenarios.map(scenario => scenario.id)).size).toBe(16);
  for (const language of languages) expect(diffScenarios.filter(scenario => scenario.language === language)).toHaveLength(2);
  for (const scenario of diffScenarios) {
    expect(diffPatterns).toContain(scenario.pattern);
    expect(scenario.behaviorRows.length).toBeGreaterThan(0);
    for (const index of scenario.behaviorRows) expect(isChangedRow(scenario.rows[index])).toBe(true);
    const cosmetic = scenario.rows.filter((item, index) => isChangedRow(item) && !scenario.behaviorRows.includes(index));
    expect(cosmetic.length, scenario.id).toBeGreaterThan(0);
    expect(englishScenarios[scenario.id]?.title, scenario.id).toBeTruthy();
  }
});

test('the parser pairs changes, keeps pure insertions and deletions, and tolerates CRLF', () => {
  const diff = [
    'diff --git a/q.sql b/q.sql',
    'index 1111111..2222222 100644',
    '--- a/q.sql',
    '+++ b/q.sql',
    '@@ -1,4 +1,4 @@',
    ' SELECT id',
    '--- old comment',
    '-LIMIT 100;',
    '+LIMIT 10;',
    '+-- new note',
    ' FROM members',
    '\\ No newline at end of file',
  ].join('\r\n');
  const [file] = parseUnifiedDiff(diff);
  expect(file.oldPath).toBe('q.sql');
  expect(file.newPath).toBe('q.sql');
  expect(file.hunks).toHaveLength(1);
  expect(file.hunks[0].rows.map(item => [item.original, item.changed])).toEqual([
    ['SELECT id', 'SELECT id'],
    ['-- old comment', 'LIMIT 10;'],
    ['LIMIT 100;', '-- new note'],
    ['FROM members', 'FROM members'],
  ]);

  const insertOnly = parseUnifiedDiff('--- a.py\n+++ b.py\n@@ -1,2 +1,3 @@\n x = 1\n+y = 2\n print(x)\n');
  expect(insertOnly[0].hunks[0].rows[1]).toMatchObject({ original: null, changed: 'y = 2', oldLine: null, newLine: 2 });
  const deleteOnly = parseUnifiedDiff('@@ -3,2 +3 @@\n-gone()\n kept()\n');
  expect(deleteOnly[0].hunks[0].rows[0]).toMatchObject({ original: 'gone()', changed: null, oldLine: 3 });
  expect(parseUnifiedDiff('just some text')).toEqual([]);
  expect(hashText('a\r\nb\n')).toBe(hashText('a\nb'));
});

test('too-high hunk counts do not swallow the next file header', () => {
  const diff = [
    'diff --git a/a.js b/a.js',
    '--- a/a.js',
    '+++ b/a.js',
    '@@ -1,5 +1,5 @@',
    '-old()',
    '+next()',
    '--- a/b.js',
    '+++ b/b.js',
    '@@ -1 +1 @@',
    '-x',
    '+y',
  ].join('\n');
  const files = parseUnifiedDiff(diff);
  expect(files.map(file => file.newPath)).toEqual(['a.js', 'b.js']);
  expect(files[0].hunks[0].rows.map(item => [item.original, item.changed])).toEqual([['old()', 'next()']]);
  expect(files[1].hunks[0].rows.map(item => [item.original, item.changed])).toEqual([['x', 'y']]);
});

test('removed and added lines that look like a file header stay rows when the counts need them', () => {
  const diff = '--- a/q.sql\n+++ b/q.sql\n@@ -1,2 +1,2 @@\n SELECT 1;\n--- old\n+++ new\n@@ -9 +9 @@\n-a\n+b\n';
  const [file] = parseUnifiedDiff(diff);
  expect(file.hunks).toHaveLength(2);
  expect(file.hunks[0].rows.map(item => [item.original, item.changed])).toEqual([['SELECT 1;', 'SELECT 1;'], ['-- old', '++ new']]);
});

test('text after a complete hunk is ignored, even when it starts with - or +', () => {
  const diff = [
    'diff --git a/my file.py b/my file.py',
    'index 1111111..2222222 100644',
    '--- a/my file.py\t2026-01-01',
    '+++ b/my file.py\t2026-01-02',
    '@@ -1,2 +1,2 @@',
    ' a = 1',
    '-b = 2',
    '+b = 3',
    '\\ No newline at end of file',
    '',
    'Notizen:',
    '- bullet',
    '+ plus',
    '  eingerückt',
  ].join('\r\n');
  const [file, ...rest] = parseUnifiedDiff(diff);
  expect(rest).toEqual([]);
  expect(file.newPath).toBe('my file.py');
  expect(file.hunks[0].rows.map(item => [item.original, item.changed])).toEqual([['a = 1', 'a = 1'], ['b = 2', 'b = 3']]);

  const created = parseUnifiedDiff('--- /dev/null\n+++ b/new.ts\n@@ -0,0 +1 @@\n+export {};\n- trailing\n');
  expect(created[0]).toMatchObject({ oldPath: '/dev/null', newPath: 'new.ts' });
  expect(created[0].hunks[0].rows).toEqual([{ original: null, changed: 'export {};', oldLine: null, newLine: 1 }]);
});

test('marking exactly the behaviour rows succeeds and names the pattern', async ({ page }) => {
  await openReviewer(page);
  await expect(page.getByRole('heading', { name: 'Mengenrabatt' })).toBeVisible();
  // Context rows are plain text, changed rows are toggle buttons.
  await expect(row(page, 1)).toHaveCount(0);
  await row(page, 3).click();
  await expect(row(page, 3)).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Prüfen', exact: true }).click();
  const status = page.getByRole('status');
  await expect(status).toContainText('3 von 3 Änderungen richtig eingeordnet');
  await expect(status).toContainText('Alles richtig');
  await expect(status).toContainText('Muster: Grenzwert geändert');
  await expect(page.locator('.diff-feedback.is-wrong')).toHaveCount(0);
});

test('marking only a cosmetic row hints at the missed behaviour row', async ({ page }) => {
  await openReviewer(page);
  await row(page, 2).press('Enter');
  await page.getByRole('button', { name: 'Prüfen', exact: true }).click();
  const status = page.getByRole('status');
  await expect(status).toContainText('1 von 3 Änderungen richtig eingeordnet');
  await expect(status).toContainText('Mindestens eine Zeile ändert das Verhalten, aber du hast sie nicht markiert.');
  await expect(status).toContainText('nur kosmetisch');
  await expect(page.getByText('Übersehen: Diese Zeile ändert das Verhalten')).toBeVisible();
  await expect(status).not.toContainText('Alles richtig');
});

test('the language select and next button cycle through the scenarios', async ({ page }) => {
  await openReviewer(page);
  await page.getByLabel('Sprache', { exact: true }).selectOption('Python');
  await expect(page.getByRole('heading', { name: 'Wörter zusammenfassen' })).toBeVisible();
  await page.getByRole('button', { name: 'Nächste Übung' }).click();
  await expect(page.getByRole('heading', { name: 'Passwortregel' })).toBeVisible();
  await expect(page.getByText('ÜBUNG 2 VON 2')).toBeVisible();
  await page.getByRole('button', { name: 'Nächste Übung' }).click();
  await expect(page.getByRole('heading', { name: 'Wörter zusammenfassen' })).toBeVisible();
});

test('an own diff with a pure insertion renders and checklist answers survive a reload', async ({ page }) => {
  const diff = '--- a/app.py\n+++ b/app.py\n@@ -1,2 +1,3 @@\n total = 0\n+total = load_default()\n print(total)\n';
  await openReviewer(page);
  await page.getByRole('button', { name: 'Eigenen Diff prüfen' }).click();
  await page.getByLabel('Unified Diff einfügen').fill(diff);
  await expect(page.getByRole('heading', { name: 'app.py' })).toBeVisible();
  const inserted = page.locator('.diff-insert');
  await expect(inserted).toHaveCount(1);
  await expect(inserted.locator('.diff-after')).toContainText('total = load_default()');
  await expect(inserted.locator('.diff-before')).toHaveText(/keine Zeile/);
  await page.getByLabel('Welche Randfälle fehlen?').fill('Was passiert, wenn load_default() scheitert?');
  await page.reload();
  await page.getByRole('button', { name: 'Diff-Betrachter' }).click();
  await page.getByRole('button', { name: 'Eigenen Diff prüfen' }).click();
  await expect(page.getByLabel('Unified Diff einfügen')).toHaveValue(diff);
  await expect(page.getByLabel('Welche Randfälle fehlen?')).toHaveValue('Was passiert, wenn load_default() scheitert?');
  await expect(page.getByLabel('Welcher Test würde den Fehler finden?')).toHaveValue('');
});

test('text without a hunk explains what is missing', async ({ page }) => {
  await openReviewer(page);
  await page.getByRole('button', { name: 'Eigenen Diff prüfen' }).click();
  await page.getByLabel('Unified Diff einfügen').fill('nur ein Satz');
  await expect(page.getByText('Kein Abschnitt gefunden.', { exact: false })).toBeVisible();
});
