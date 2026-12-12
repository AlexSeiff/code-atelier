import { test, expect } from '@playwright/test';
import { curricula } from '../src/curriculum/all';
import { englishCurriculum } from '../src/i18n/curriculum/en';

// The app follows the browser language; these specs switch explicitly.
test.use({ locale: 'de-DE' });

test('starts in German for German browsers and switches the interface to English', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Code Atelier — KI-Code verstehen');
  await expect(page.getByRole('button', { name: 'Erste Lektion starten' })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Sprache der Oberfläche' })).toHaveCount(1);
  await expect(page.locator('.sidebar .locale-switch')).toHaveCount(0);

  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await expect(page).toHaveTitle('Code Atelier — Understand AI-generated code');
  await expect(page.getByRole('button', { name: 'Start the first lesson' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Learning paths', exact: true })).toBeVisible();
  await expect(page.getByLabel('Choose a programming language', { exact: true })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');

  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.getByRole('button', { name: 'Erste Lektion starten' })).toBeVisible();
});

test('shows the English interface to English browsers and remembers an explicit choice', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Start the first lesson' })).toBeVisible();
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.getByRole('button', { name: 'Erste Lektion starten' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Erste Lektion starten' })).toBeVisible();
  await context.close();
});

test('translates lesson content, code comments and the editor, and returns to German', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Start the first lesson' }).click();

  const lesson = englishCurriculum.JavaScript.lessons[curricula.JavaScript[0].lessons[0].id]!;
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: lesson.title })).toBeVisible();
  await expect(dialog.getByText(lesson.why, { exact: true })).toBeVisible();
  await expect(page.getByText('COMPREHENSION QUESTION', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Edit notes or code' }).click();
  await expect(page.getByLabel('Read code and take notes')).toContainText(lesson.code.split('\n')[0]);

  await page.getByRole('button', { name: 'Close lesson' }).click();
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'Deutsch' }).click();
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  const german = curricula.JavaScript[0].lessons[0];
  await expect(dialog.getByRole('heading', { name: german.title })).toBeVisible();
  await expect(page.getByText('VERSTÄNDNISFRAGE', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toBeVisible();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toContainText(german.code.split('\n')[0]);
});

test('keeps notes and completion attached to the lesson across a language switch', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Start the first lesson' }).click();
  await page.getByRole('button', { name: 'Edit notes or code' }).click();
  await page.getByLabel('Read code and take notes').fill('The variable holds Ada.');
  await page.getByRole('button', { name: 'Mark as completed', exact: true }).click();
  await page.getByRole('button', { name: 'Close lesson' }).click();
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.getByLabel('3 Prozent Fortschritt für JavaScript')).toBeVisible();
  await page.getByRole('button', { name: /Meine Notizen/ }).click();
  await expect(page.locator('.note-card')).toContainText('The variable holds Ada.');
});

test('translates the program trace and the beginner playground with the lesson', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Start the first lesson' }).click();
  const trace = page.getByRole('region', { name: 'Program flow' });
  await expect(trace.getByRole('button', { name: 'Step forward' })).toBeVisible();
  await trace.getByRole('button', { name: 'Step forward' }).click();
  await expect(trace.locator('[aria-current="step"] code')).toContainText('Ada');
  await expect(page.locator('.beginner-playground')).toContainText('Change the value of name');
  await page.getByRole('button', { name: 'Close lesson' }).click();
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'Deutsch' }).click();
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.getByRole('region', { name: 'Programmablauf' }).getByRole('button', { name: 'Schritt weiter' })).toBeVisible();
  await expect(page.locator('.beginner-playground')).toContainText('Ändere den Wert von name');
});

test('English has every lesson and track with complete translations', async () => {
  for (const [language, tracks] of Object.entries(curricula)) {
    const texts = englishCurriculum[language];
    expect(texts, language).toBeTruthy();
    for (const track of tracks) {
      const translated = texts.tracks[track.id];
      expect(translated, `${language}/${track.id}`).toBeTruthy();
      for (const field of ['title', 'level', 'description'] as const) expect(translated[field].trim(), `${language}/${track.id}/${field}`).not.toBe('');
      for (const lesson of track.lessons) {
        const text = texts.lessons[lesson.id];
        expect(text, `${language}/${lesson.id}`).toBeTruthy();
        for (const field of ['title', 'body', 'why', 'task', 'explanation', 'question', 'feedback', 'code', 'starter', 'solution'] as const) {
          expect(text[field].trim(), `${language}/${lesson.id}/${field}`).not.toBe('');
        }
        expect(text.choices).toHaveLength(lesson.choices.length);
        expect(new Set(text.choices).size).toBe(text.choices.length);
        const words = text.body.trim().split(/\s+/u).length;
        expect(words, `${language}/${lesson.id} body words`).toBeGreaterThanOrEqual(45);
        expect(words, `${language}/${lesson.id} body words`).toBeLessThanOrEqual(135);
        // German remains in no prose field of the English overlay.
        expect(`${text.title} ${text.body} ${text.why} ${text.task} ${text.explanation} ${text.question} ${text.feedback}`, `${language}/${lesson.id}`)
          .not.toMatch(/\b(der|die|das|und|nicht|eine?|wird|kannst|du)\b/u);
      }
    }
  }
});
