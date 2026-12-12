import { test, expect, type Page } from '@playwright/test';
import { curricula } from '../src/curriculum/all';
import { englishCurriculum } from '../src/i18n/curriculum/en';
import { getTraceScript, outputAt } from '../src/traceScripts';
import { traceScripts } from '../src/traceScripts/data';

test.use({ locale: 'de-DE' });

async function openLesson(page: Page, language: string, id: string) {
  await page.goto('/');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption(language);
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  const index = curricula[language][0].lessons.findIndex(lesson => lesson.id === id);
  await page.locator('.lesson-list').first().getByRole('button').nth(index).click();
  await expect(page.getByRole('dialog')).toBeVisible();
}

async function stepTo(page: Page, steps: number) {
  const trace = page.getByRole('region', { name: 'Programmablauf' });
  for (let i = 0; i < steps; i++) await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  return trace;
}

test.describe('prediction first', () => {
  test('playground and trace keep the result hidden until the prediction is checked', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
    const playground = page.locator('.beginner-playground');
    const output = playground.locator('.lab-output-value');
    await expect(output).toContainText('?');
    await expect(output).not.toContainText('Ada');
    await expect(playground.locator('.value-row')).not.toContainText('Ada');
    // Screen readers hear that the value is hidden, not the value itself.
    await expect(output.locator('.lab-sr-only')).toHaveText('verdeckt, bis du eine Vorhersage prüfst oder überspringst');

    const trace = await stepTo(page, 2);
    const states = trace.locator('.trace-states');
    await expect(states).not.toContainText('Ada');
    await expect(states.locator('.trace-masked')).toHaveCount(2);
    await expect(trace).toContainText('Die Werte bleiben verdeckt');

    await page.getByRole('textbox', { name: 'Deine Vorhersage' }).fill('Ada');
    await playground.getByRole('button', { name: 'Vorhersage prüfen' }).click();
    await expect(playground.getByRole('status')).toHaveText('Richtig — genau so.');
    await expect(output).toHaveText('Ada');
    await expect(states.locator('.trace-masked')).toHaveCount(0);
    await expect(states.locator('> div').last()).toContainText('Ada');
    await expect(trace).not.toContainText('Die Werte bleiben verdeckt');

    // A new prediction hides the values again.
    await playground.getByRole('button', { name: 'Neue Vorhersage' }).click();
    await expect(output).not.toContainText('Ada');
    await expect(states).not.toContainText('Ada');
  });

  test('skipping reveals the result and the trace values', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('SQL');
    await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
    const playground = page.locator('.beginner-playground');
    await expect(playground.locator('.result-table')).toHaveCount(0);
    const trace = await stepTo(page, 2);
    await expect(trace.locator('.trace-states table')).toHaveCount(0);

    await playground.getByRole('button', { name: 'Überspringen' }).click();
    await expect(playground.getByRole('status')).toHaveText('Vorhersage übersprungen.');
    await expect(playground.locator('.predict-actual')).toHaveText('Ada');
    await expect(playground.locator('.result-table td')).toHaveText('Ada');
    await expect(trace.locator('.trace-states table td')).toHaveText('Ada');
  });

  test('lessons without a prediction show values right away', async ({ page }) => {
    await openLesson(page, 'JavaScript', 'comparisons');
    await expect(page.locator('.beginner-playground .lab-output-value')).not.toContainText('?');
    await expect(page.locator('.beginner-playground').getByRole('button', { name: 'Überspringen' })).toHaveCount(0);
  });
});

test.describe('trace output', () => {
  test('output never falls back to "—" once something was printed, in German and English', () => {
    for (const key of Object.keys(traceScripts)) {
      const [language, lessonId] = key.split(':');
      for (const locale of ['de', 'en']) {
        const script = getTraceScript(language, lessonId, locale)!;
        let previous: string | undefined;
        for (let i = 0; i < script.steps.length; i++) {
          const shown = outputAt(script, i);
          if (previous !== undefined) {
            expect(shown, `${key} ${locale} step ${i + 1}`).toBeDefined();
            // Printed lines accumulate; they never disappear.
            expect(shown!.startsWith(previous), `${key} ${locale} step ${i + 1}`).toBe(true);
          }
          previous = shown;
        }
      }
    }
  });

  test('the Go loop still shows everything printed on its last step', async ({ page }) => {
    await openLesson(page, 'Go', 'go-for-loop');
    const trace = await stepTo(page, traceScripts['Go:go-for-loop'].steps.length - 1);
    await expect(trace.getByRole('button', { name: 'Schritt weiter' })).toBeDisabled();
    await expect(trace.locator('.trace-output b')).toHaveText('3\n5\n8');
  });

  test('SQL traces print values only, without a header row', () => {
    for (const [key, script] of Object.entries(traceScripts).filter(([key]) => key.startsWith('SQL:'))) {
      const [, lessonId] = key.split(':');
      for (const locale of ['de', 'en']) {
        const last = outputAt(getTraceScript('SQL', lessonId, locale)!, script.steps.length - 1)!;
        expect(last.split('\n')[0], `${key} ${locale}`).not.toMatch(/^(titel|name|wert)\b/);
      }
    }
  });
});

test.describe('loop counter', () => {
  test('"i = …" only appears for loops whose code really has i', () => {
    for (const [key, script] of Object.entries(traceScripts)) {
      const [language, lessonId] = key.split(':');
      const codes = [curricula[language][0].lessons.find(lesson => lesson.id === lessonId)!.code, englishCurriculum[language].lessons[lessonId]!.code];
      for (const step of script.steps) {
        if (step.iteration !== undefined) for (const code of codes) expect(code, key).toMatch(/\bi\b/);
        if (step.round !== undefined) expect(step.round, key).toBeGreaterThan(0);
      }
    }
  });

  test('a for-each loop shows a 1-based round instead of i', async ({ page }) => {
    await openLesson(page, 'Python', 'for-loops');
    const trace = await stepTo(page, 1);
    await expect(trace.locator('.trace-iteration')).toHaveText('SchleifenzählerDurchlauf 1');
    await expect(trace.locator('.trace-iteration')).not.toContainText('i =');
  });
});

test.describe('JavaScript sandbox', () => {
  async function run(page: Page, code: string) {
    await page.goto('/');
    await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
    await page.locator('.js-sandbox summary').click();
    await page.getByRole('textbox', { name: 'Code zum Ausprobieren' }).fill(code);
    await page.getByRole('button', { name: 'Ausführen' }).click();
    return page.locator('.js-sandbox-console pre');
  }

  test('is collapsed by default and says that only it runs code', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
    await expect(page.locator('.js-sandbox')).not.toHaveAttribute('open', '');
    await expect(page.getByRole('textbox', { name: 'Code zum Ausprobieren' })).toBeHidden();
    await page.locator('.js-sandbox summary').click();
    await expect(page.getByRole('textbox', { name: 'Code zum Ausprobieren' })).toBeVisible();
    await expect(page.locator('.js-sandbox-note')).toContainText('Nur dieser Kasten führt Code wirklich aus.');
    await expect(page.locator('.beginner-playground')).toContainText('Vorschau zum Nachvollziehen — sie führt den Code nicht aus.');
  });

  test('collects output from timers and promises', async ({ page }) => {
    const output = await run(page, [
      "console.log('sofort');",
      "setTimeout(() => console.log('timer'), 300);",
      "Promise.resolve().then(() => console.log('promise'));",
      "new Promise(resolve => setTimeout(resolve, 100)).then(() => console.log('später'));",
    ].join('\n'));
    await expect(output).toHaveText('sofort\npromise\nspäter\ntimer\n');
    await expect(page.locator('iframe')).toHaveCount(0);
  });

  test('reports unhandled rejections and errors thrown in timers', async ({ page }) => {
    const output = await run(page, "Promise.reject(new Error('kaputt'));\nsetTimeout(() => { throw new TypeError('auch kaputt'); }, 20);");
    await expect(output.locator('.js-sandbox-error')).toHaveCount(2);
    await expect(output).toContainText('Error: kaputt');
    await expect(output).toContainText('auch kaputt');
    await expect(page.locator('iframe')).toHaveCount(0);
  });
});
