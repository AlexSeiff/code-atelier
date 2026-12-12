import { readFileSync } from 'node:fs';
import { test, expect, type Page } from '@playwright/test';
import { lessonKey } from '../src/curriculum';
import { curricula } from '../src/curriculum/all';
import { lessonIndex } from '../src/curriculum/lessonIndex';
import { englishCurriculum } from '../src/i18n/curriculum/en';
import { renderLessonIndex } from '../scripts/generate-lesson-index.mjs';

// The dev server serves each curriculum module from source, so its URL names the language.
const curriculumModule = /\/src\/curriculum\/(javascript|typescript|python|java|rust|csharp|go|sql|all)\.ts/;

function curriculumRequests(page: Page) {
  const files: string[] = [];
  page.on('request', request => {
    const match = curriculumModule.exec(request.url());
    if (match) files.push(match[1]);
  });
  return files;
}

test.use({ locale: 'de-DE' });

test('the start downloads only the curriculum of the active language', async ({ page }) => {
  const requests = curriculumRequests(page);
  await page.goto('/');
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.JavaScript[0].lessons[0].title);
  await page.waitForLoadState('networkidle');
  expect([...new Set(requests)]).toEqual(['javascript']);
});

test('the start downloads the saved language instead of the default', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('atelier-language', 'Python'));
  const requests = curriculumRequests(page);
  await page.goto('/');
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.Python[0].lessons[0].title);
  await page.waitForLoadState('networkidle');
  expect([...new Set(requests)]).toEqual(['python']);
});

test('switching the language downloads its curriculum and shows its lessons', async ({ page }) => {
  const requests = curriculumRequests(page);
  await page.goto('/');
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.JavaScript[0].lessons[0].title);
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('Rust');
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.Rust[0].lessons[0].title);
  await expect(page.getByLabel('0 Prozent Fortschritt für Rust')).toBeVisible();
  expect(requests).toContain('rust');
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await expect(page.locator('.lesson-list button').first()).toContainText(curricula.Rust[0].lessons[0].title);
  await page.waitForLoadState('networkidle');
  expect([...new Set(requests)].sort()).toEqual(['javascript', 'rust']);
});

test('a failed language download keeps the current lessons, explains it and can be retried', async ({ page }) => {
  await page.route(curriculumModule, route => route.request().url().includes('/go.ts') ? route.abort('internetdisconnected') : route.continue());
  await page.goto('/');
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.JavaScript[0].lessons[0].title);
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('Go');
  const alert = page.getByRole('alert').filter({ hasText: 'Die Lektionen für Go konnten nicht geladen werden' });
  await expect(alert).toBeVisible();
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.JavaScript[0].lessons[0].title);
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: curricula.JavaScript[0].lessons[0].title })).toBeVisible();
  await page.getByRole('button', { name: 'Lektion schließen' }).click();

  await page.unroute(curriculumModule);
  await alert.getByRole('button', { name: 'Erneut laden' }).click();
  await expect(alert).toBeHidden();
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.Go[0].lessons[0].title);
  await expect(page.getByLabel('0 Prozent Fortschritt für Go')).toBeVisible();
});

test('a failed start download shows placeholders, explains it and can be retried', async ({ page }) => {
  await page.route(/\/src\/curriculum\/javascript\.ts/, route => route.abort('internetdisconnected'));
  await page.goto('/');
  const alert = page.getByRole('alert').filter({ hasText: 'Die Lektionen für JavaScript konnten nicht geladen werden' });
  await expect(alert).toBeVisible();
  await expect(page.getByRole('button', { name: 'Erste Lektion starten' })).toBeDisabled();
  await page.unroute(/\/src\/curriculum\/javascript\.ts/);
  await alert.getByRole('button', { name: 'Erneut laden' }).click();
  await expect(alert).toBeHidden();
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.JavaScript[0].lessons[0].title);
});

test('My notes names notes of a language whose curriculum is not loaded yet', async ({ page }) => {
  const lesson = curricula.Go[1].lessons[2];
  await page.addInitScript(({ key }) => {
    localStorage.setItem('atelier-notes', JSON.stringify({ [key]: 'Notiz zu Go' }));
  }, { key: lessonKey('Go', lesson.id) });
  const requests = curriculumRequests(page);
  await page.goto('/');
  await page.getByRole('button', { name: /Meine Notizen/ }).click();
  await expect(page.locator('.note-card h2')).toHaveText(`Go · ${lesson.title}`);
  await page.waitForLoadState('networkidle');
  expect(requests).not.toContain('go');

  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await expect(page.locator('.note-card h2')).toHaveText(`Go · ${englishCurriculum.Go.lessons[lesson.id]!.title}`);
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'Deutsch' }).click();

  await page.getByRole('button', { name: 'Notiz bearbeiten' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: lesson.title })).toBeVisible();
  await expect(page.locator('.lesson-breadcrumb')).toContainText('LERNPFAD 02');
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toContainText('Notiz zu Go');
  expect(requests).toContain('go');
});

test('the static lesson index matches the curricula exactly', () => {
  const expected = Object.fromEntries(Object.entries(curricula).map(([language, tracks]) => [language,
    tracks.map(track => track.lessons.map(lesson => [lesson.id, lesson.title, englishCurriculum[language].lessons[lesson.id]?.title ?? lesson.title]))]));
  expect(lessonIndex).toEqual(expected);
  // The checked-in file is exactly what the generator writes, so regenerating never shows a surprise diff.
  const file = readFileSync(new URL('../src/curriculum/lessonIndex.ts', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  expect(file).toBe(renderLessonIndex(curricula, englishCurriculum));
});
