import { test, expect } from '@playwright/test';
import { curricula } from '../src/curriculum/all';
import { errorExercises, exercisesFor } from '../src/errorTrainer/data';
import { englishErrorExercises } from '../src/errorTrainer/en';
import { englishCurriculum } from '../src/i18n/curriculum/en';

// The app follows the browser language; this spec starts German and switches explicitly.
test.use({ locale: 'de-DE' });

test('every exercise belongs to a real lesson, has a valid culprit and an English overlay', () => {
  for (const language of Object.keys(curricula)) {
    const exercises = exercisesFor(language);
    expect(exercises, language).toHaveLength(2);
    const lessonIds = curricula[language].flatMap(track => track.lessons.map(lesson => lesson.id));
    for (const exercise of exercises) {
      expect(lessonIds, exercise.id).toContain(exercise.lessonId);
      expect(exercise.id.startsWith(`${language}:${exercise.lessonId}:`), exercise.id).toBe(true);
      expect(exercise.codeLines[exercise.culpritLine], exercise.id).toBeTruthy();
      expect(englishErrorExercises[exercise.id]?.explanation, exercise.id).toBeTruthy();
      expect(englishErrorExercises[exercise.id]?.hint, exercise.id).toBeTruthy();
    }
  }
  expect(new Set(errorExercises.map(exercise => exercise.id)).size).toBe(errorExercises.length);
  expect(Object.keys(englishErrorExercises).sort()).toEqual(errorExercises.map(exercise => exercise.id).sort());
});

test('finds the culprit line, gives hints, cycles exercises and follows the interface language', async ({ page }) => {
  const lesson = curricula.JavaScript.flatMap(track => track.lessons).find(item => item.id === 'reading-errors')!;
  const [first, second] = exercisesFor('JavaScript');
  await page.goto('/');
  await page.getByLabel('Lektionen suchen').fill(lesson.title);
  await page.locator('.search-results button').filter({ hasText: lesson.title }).click();

  const dialog = page.getByRole('dialog');
  const trainer = dialog.locator('.error-trainer');
  await expect(dialog.getByRole('heading', { name: 'Fehler lesen und eingrenzen' })).toBeVisible();
  await expect(dialog.locator('.exercise-block + .error-trainer')).toBeVisible();
  await expect(trainer.getByRole('region', { name: 'Fehlermeldung' })).toContainText('ReferenceError: Preis is not defined');

  await trainer.getByRole('button', { name: 'Zeile 1', exact: true }).click();
  await expect(trainer.getByText(first.hint)).toBeVisible();
  await expect(trainer.getByText('Zeile 1 ist es nicht.')).toBeVisible();

  await trainer.getByRole('button', { name: `Zeile ${first.culpritLine + 1}`, exact: true }).click();
  await expect(trainer.getByText(first.explanation)).toBeVisible();
  await expect(trainer.locator('.error-fix code')).toHaveText(first.fix);
  await expect(trainer.getByText(first.hint)).toHaveCount(0);

  await trainer.getByRole('button', { name: 'Nächste Übung' }).click();
  await expect(trainer.getByText('Übung 2 von 2', { exact: false })).toBeVisible();
  await expect(trainer.getByRole('region', { name: 'Fehlermeldung' })).toContainText("Cannot read properties of undefined (reading 'length')");
  await expect(trainer.getByText(first.explanation)).toHaveCount(0);
  await trainer.getByRole('button', { name: `Zeile ${second.culpritLine + 1}`, exact: true }).click();
  await expect(trainer.getByText(second.explanation)).toBeVisible();

  await dialog.getByRole('button', { name: 'Lektion schließen' }).click();
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  const englishTitle = englishCurriculum.JavaScript.lessons[lesson.id]!.title!;
  await page.getByLabel('Search lessons').fill(englishTitle);
  await page.locator('.search-results button').filter({ hasText: englishTitle }).click();
  const english = dialog.locator('.error-trainer');
  await expect(english.getByText('Which line causes the error?')).toBeVisible();
  await english.getByRole('button', { name: `Line ${first.culpritLine + 1}`, exact: true }).click();
  await expect(english.getByText(englishErrorExercises[first.id].explanation)).toBeVisible();
  await expect(english.getByText('SMALLEST FIX')).toBeVisible();
});

test('stays hidden in lessons without an exercise', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.getByRole('dialog').locator('.exercise-block')).toBeVisible();
  await expect(page.locator('.error-trainer')).toHaveCount(0);
});
