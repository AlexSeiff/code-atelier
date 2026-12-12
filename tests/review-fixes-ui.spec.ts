import { test, expect, type Page } from '@playwright/test';
import { lessonKey } from '../src/curriculum';
import { curricula } from '../src/curriculum/all';

test.use({ locale: 'de-DE' });

const notesLabel = 'Code lesen und Notizen festhalten';
const storedNotes = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('atelier-notes') ?? 'null'));

async function openLessonBySearch(page: Page, title: string) {
  await page.getByLabel('Lektionen suchen').fill(title);
  await page.locator('.search-results button').filter({ hasText: title }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
}

async function writeNote(page: Page, text: string) {
  await page.getByRole('button', { name: 'Notizen oder Code bearbeiten' }).click();
  await page.getByLabel(notesLabel).fill(text);
}

for (const link of [/Lektionen ansehen/, /Alle Lektionen/]) {
  test(`overview link ${link} opens the learning paths`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: link }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Lernpfad/);
    await expect(page.locator('.breadcrumbs strong')).toHaveText('Lernpfade');
    await expect(page.getByRole('button', { name: 'Lernpfade' })).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('.lesson-list button')).toHaveCount(36);
  });
}

test('notes written in two tabs both survive and appear in the other tab', async ({ context }) => {
  const [first, second] = [curricula.JavaScript[0].lessons[0], curricula.JavaScript[0].lessons[1]];
  const a = await context.newPage();
  const b = await context.newPage();
  await a.goto('/');
  await b.goto('/');

  await openLessonBySearch(a, first.title);
  await writeNote(a, 'Notiz aus Tab A');
  await openLessonBySearch(b, second.title);
  await writeNote(b, 'Notiz aus Tab B');
  await a.getByLabel(notesLabel).fill('Notiz aus Tab A, geändert');

  await expect.poll(() => storedNotes(a)).toEqual({
    [lessonKey('JavaScript', first.id)]: 'Notiz aus Tab A, geändert',
    [lessonKey('JavaScript', second.id)]: 'Notiz aus Tab B',
  });

  // Tab B learns about tab A's change through the storage event, without a reload.
  await b.getByRole('button', { name: 'Lektion schließen' }).click();
  await b.getByRole('button', { name: /Meine Notizen/ }).click();
  await expect(b.locator('.note-card')).toHaveCount(2);
  await expect(b.locator('.note-card').filter({ hasText: 'Notiz aus Tab A, geändert' })).toBeVisible();
});

test('completions from two tabs are merged', async ({ context }) => {
  const a = await context.newPage();
  const b = await context.newPage();
  await a.goto('/');
  await b.goto('/');
  await openLessonBySearch(a, curricula.JavaScript[0].lessons[0].title);
  await openLessonBySearch(b, curricula.JavaScript[0].lessons[1].title);
  await a.getByRole('button', { name: 'Als abgeschlossen markieren', exact: true }).click();
  await b.getByRole('button', { name: 'Als abgeschlossen markieren', exact: true }).click();
  const stored = await a.evaluate(() => JSON.parse(localStorage.getItem('atelier-completed') ?? '[]'));
  expect(stored).toHaveLength(2);
  await a.getByRole('button', { name: 'Lektion schließen' }).click();
  await expect(a.getByLabel('6 Prozent Fortschritt für JavaScript')).toBeVisible();
});

test('one corrupt note keeps the others, and retrying does not wipe stored data', async ({ page }) => {
  const good = lessonKey('JavaScript', curricula.JavaScript[0].lessons[0].id);
  await page.goto('/');
  await page.evaluate(key => localStorage.setItem('atelier-notes', JSON.stringify({ [key]: 'Gute Notiz', broken: 5 })), good);
  await page.reload();
  await expect(page.getByRole('alert')).toContainText('Gespeicherte Daten konnten nicht');
  await page.getByRole('button', { name: /Meine Notizen/ }).click();
  await expect(page.locator('.note-card')).toContainText('Gute Notiz');

  await page.getByRole('button', { name: 'Erneut speichern' }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  expect(await storedNotes(page)).toEqual({ [good]: 'Gute Notiz', broken: 5 });

  // A new note is added next to both, including the entry the app could not read.
  await openLessonBySearch(page, curricula.JavaScript[0].lessons[1].title);
  await writeNote(page, 'Zweite Notiz');
  await expect.poll(() => storedNotes(page)).toEqual({
    [good]: 'Gute Notiz', broken: 5, [lessonKey('JavaScript', curricula.JavaScript[0].lessons[1].id)]: 'Zweite Notiz',
  });
});

test('unparseable notes are kept as a backup before the next note replaces them', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('atelier-notes', '{kaputt'));
  await page.reload();
  await page.getByRole('button', { name: 'Erneut speichern' }).click();
  expect(await page.evaluate(() => localStorage.getItem('atelier-notes'))).toBe('{kaputt');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await writeNote(page, 'Neu');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('atelier-notes-unreadable'))).toBe('{kaputt');
});

for (const width of [375, 390, 768, 900, 1366]) {
  test(`${width}px shows exactly one usable locale switch without horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.locator('.locale-switch')).toHaveCount(1);
    const toggle = page.locator('.topbar .locale-switch');
    await expect(toggle).toBeVisible();
    for (const name of ['Deutsch', 'English']) {
      const box = (await toggle.getByRole('button', { name }).boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    await toggle.getByRole('button', { name: 'English' }).click();
    await expect(page.getByRole('button', { name: 'Start the first lesson' })).toBeVisible();
    await expect(page.getByLabel('Choose a programming language', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  });
}

test('the lesson editor is collapsed by default and opens on request', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  const toggle = page.getByRole('button', { name: 'Notizen oder Code bearbeiten' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByLabel(notesLabel)).toHaveCount(0);
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByLabel(notesLabel)).toBeVisible();
  await expect(page.getByText('Der Editor führt Code nicht aus und bewertet ihn nicht.', { exact: false })).toBeVisible();
  await toggle.click();
  await expect(page.getByLabel(notesLabel)).toHaveCount(0);
});

test('the search shortcut names the modifier key of the interface language', async ({ page }) => {
  await page.goto('/');
  const kbd = page.locator('.search-box kbd');
  const mac = await page.evaluate(() => /Mac|iPhone|iPad/.test(navigator.platform));
  await expect(kbd).toHaveText(mac ? '⌘ K' : 'Strg K');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await expect(kbd).toHaveText(mac ? '⌘ K' : 'Ctrl K');
});

test('the page has a favicon', async ({ page }) => {
  await page.goto('/');
  const href = await page.locator('link[rel="icon"]').getAttribute('href');
  const response = await page.request.get(new URL(href!, page.url()).href);
  expect(response.ok()).toBeTruthy();
  expect(await response.text()).toContain('<svg');
});
