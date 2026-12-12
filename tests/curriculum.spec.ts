import { test, expect } from '@playwright/test';
import { lessonKey } from '../src/curriculum';
import { curricula } from '../src/curriculum/all';

// The app follows the browser language; these specs describe the German interface.
test.use({ locale: 'de-DE' });

for (const [language, tracks] of Object.entries(curricula)) {
  test(`${language}: complete, distinct lessons with a gentle first example`, async ({ page }) => {
    expect(tracks.map(track => track.lessons.length)).toEqual([14, 8, 8, 6]);
    const lessons = tracks.flatMap(track => track.lessons);
    expect(new Set(lessons.map(lesson => lesson.id)).size).toBe(36);
    expect(new Set(lessons.map(lesson => lesson.title)).size).toBe(36);
    expect(tracks[3].lessons[2].title).toMatch(/KI.*(prüf|review|bewert)/iu);
    expect(tracks[3].lessons[3].title).toMatch(/refaktor|refactor|umstruktur|struktur.*verhalten/iu);
    expect(tracks[3].lessons.at(-1)?.title).toMatch(/abschluss|capstone|projekt/iu);
    for (const lesson of lessons) {
      for (const field of ['title', 'body', 'why', 'code', 'task', 'starter', 'solution', 'explanation', 'question', 'feedback'] as const) {
        expect(lesson[field].trim().length, `${language}/${lesson.id}/${field}`).toBeGreaterThan(0);
      }
      expect(lesson.choices.length).toBe(3);
      expect(new Set(lesson.choices).size).toBe(3);
      expect(lesson.answer).toBeGreaterThanOrEqual(0);
      expect(lesson.answer).toBeLessThan(3);
      expect(Number.isInteger(lesson.answer)).toBeTruthy();
      expect(lesson.minutes).toBeGreaterThan(0);
      const wordCount = lesson.body.trim().split(/\s+/u).length;
      expect(wordCount, `${language}/${lesson.id} explanation words`).toBeGreaterThanOrEqual(50);
      expect(wordCount, `${language}/${lesson.id} explanation words`).toBeLessThanOrEqual(125);
    }
    const first = lessons[0];
    if (language === 'JavaScript' || language === 'TypeScript') {
      expect(first.code).not.toMatch(/function|=>|class\s|interface\s|type\s+\w+\s*=/);
      expect(first.code).toMatch(/(?:const|let)\s/);
    }
    if (language === 'Python') expect(first.code).not.toMatch(/\bdef\b|\bclass\b/);
    if (language === 'Java' || language === 'C#') expect(first.code).not.toMatch(/\brecord\b|\bclass\b/);
    if (language === 'Rust') expect(first.code).not.toMatch(/\bstruct\b|&\w|fn\s+(?!main)/);
    if (language === 'Go') {
      expect(first.code).toContain('package main');
      expect(first.code).toContain('fmt.Println');
      expect([...first.code.matchAll(/\bfunc\s+(\w+)/g)].map(match => match[1])).toEqual(['main']);
    }
    await page.goto('/');
    await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption(language);
    await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
    const lessonDialog = page.getByRole('dialog');
    await expect(lessonDialog.getByRole('heading', { name: first.title })).toBeVisible();
    await expect(lessonDialog.locator('.beginner-playground')).toBeVisible();
    // Trace values stay masked until the prediction is checked or skipped.
    await lessonDialog.locator('.beginner-playground').getByRole('button', { name: 'Überspringen' }).click();
    const trace = lessonDialog.getByRole('region', { name: 'Programmablauf' });
    await trace.getByRole('button', { name: 'Schritt weiter' }).click();
    await expect(trace.locator('[aria-current="step"] code')).toContainText('Ada');
    await trace.getByRole('button', { name: 'Schritt weiter' }).click();
    await expect(trace.locator('.trace-states > div').last()).toContainText('Ada');
    await trace.getByRole('button', { name: 'Schritt zurück' }).click();
    await expect(trace.locator('.trace-states > div').last()).not.toContainText('Ada');
    await trace.locator('summary').click();
    await expect(trace.locator('.language-route')).toBeVisible();
    await expect(page.locator('.code-example')).toContainText(first.code.split('\n')[0]);
    await page.locator('.answer-list button').nth(first.answer).click();
    await expect(page.locator('.quiz-feedback')).toContainText('Richtig.');
    await page.getByRole('button', { name: 'Beispielerklärung ansehen' }).click();
    await expect(page.locator('.reference-answer')).toContainText(first.explanation);
  });
}

test('old progress does not complete new lessons and old notes remain readable', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('atelier-completed', JSON.stringify(['JavaScript:0:0']));
    localStorage.setItem('atelier-notes', JSON.stringify({ 'JavaScript:0:0': 'Meine alte Notiz bleibt erhalten.' }));
  });
  await page.goto('/');
  await expect(page.getByLabel('0 Prozent Fortschritt für JavaScript')).toBeVisible();
  await expect(page.getByText('Der Lernpfad wurde neu aufgebaut.', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Meine Notizen' }).click();
  await expect(page.locator('.note-card')).toContainText('Meine alte Notiz bleibt erhalten.');
});

test('lesson drafts stay attached to stable ids and are not overwritten by starters', async ({ page }) => {
  const key = lessonKey('JavaScript', curricula.JavaScript[0].lessons[0].id);
  await page.addInitScript(({ key }) => {
    localStorage.setItem('atelier-notes', JSON.stringify({ [key]: 'const meinName = "Alex";' }));
  }, { key });
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toContainText('const meinName = "Alex";');
  await page.getByRole('button', { name: 'Nächste Lektion →' }).click();
  await page.getByRole('button', { name: 'Notizen oder Code bearbeiten' }).click();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toBeVisible();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).not.toContainText('meinName');
  await page.getByRole('button', { name: '← Zurück' }).click();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toContainText('const meinName = "Alex";');
});

test('all lessons are discoverable and numbered without a fixed eight-lesson limit', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await expect(page.locator('.lesson-list button')).toHaveCount(36);
  await page.locator('.lesson-list').first().getByRole('button').nth(13).click();
  await expect(page.locator('.lesson-breadcrumb')).toContainText('LEKTION 14 VON 14');
  await page.getByRole('button', { name: 'Nächste Lektion →' }).click();
  await expect(page.locator('.lesson-breadcrumb')).toContainText('LERNPFAD 02');
});
